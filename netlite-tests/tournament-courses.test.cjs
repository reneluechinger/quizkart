/*
  Run against a local checkout. Set CHROME_PATH to a Chromium executable, or
  install @sparticuz/chromium and omit it. PeerJS transport is mocked in-page;
  buttons, simulation, renderer, fast-path dispatch and client decoding are real.
*/
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const repo = path.join(__dirname, '..');
const patched = fs.readFileSync(path.join(repo,'index.html'));
const mock = String.raw`
window.netProbe={send:[],receive:[],ctl:[]};
let i=0;
const channels=new BroadcastChannel('qk-test');
const connections=new Map();
const peers=new Map();
netProbe.peerIds=()=>[...peers.keys()];
const peerId=()=>crypto.randomUUID();
function wire(event){channels.postMessage(event);}
class Emitter {
  listeners=new Map();
  on(e,fn){if(!this.listeners.has(e))this.listeners.set(e,[]);this.listeners.get(e).push(fn);return this;}
  emit(e,...args){for(const f of this.listeners.get(e)||[])f(...args);}
}
class Link extends Emitter{
  open=false;
  dataChannel={bufferedAmount:0};
  constructor(id,metadata){
    super();this.id=id;this.metadata=metadata;connections.set(id,this);
    this.peerConnection={createDataChannel:(name,options)=>{
      if(new URLSearchParams(location.search).has('nofast')) throw Error('fast channel disabled in fixture');
      const fast={
        readyState:'connecting',bufferedAmount:0,
        send:d=>{if(fast.readyState!=='open')throw Error('channel not open');netProbe.send.push({id,d});wire({e:'fast',id,d});},
        close(){fast.readyState='closed';fast.onclose?.();}
      };
      this.fast=fast;
      setTimeout(()=>{
        if(fast.readyState==='connecting'){fast.readyState='open';fast.onopen?.();}
      },60);
      return fast;
    }};
  }
  send(d){if(!this.open)throw Error('link not open'); netProbe.ctl.push({dir:'out',id:this.id,t:d?.t,ph:d?.ph,tr:d?.tr,seats:d?.k?.map(k=>k[0])});wire({e:'data',id:this.id,d});}
  close(){this.open=false;this.fast?.close();wire({e:'close',id:this.id});this.emit('close');}
}
window.Peer=class Peer extends Emitter {
  constructor(id){super();this.id=typeof id==='string'?id:peerId();peers.set(this.id,this);setTimeout(()=>this.emit('open',this.id),0);}
  connect(to,opts){
    const id=peerId(), c=new Link(id,opts.metadata);
    wire({e:'new',to,id,metadata:opts.metadata});return c;
  }
  destroy(){peers.delete(this.id);this.destroyed=true;}
  reconnect(){}
};
channels.onmessage=({data:m})=>{
  const c=connections.get(m.id);
  if(m.e==='new'&&peers.has(m.to)){
    const l=new Link(m.id,m.metadata);
    peers.get(m.to).emit('connection',l);
    l.open=true;wire({e:'open',id:m.id});l.emit('open');
  }else if(c){
    if(m.e==='open'){c.open=true;c.emit('open');}
    if(m.e==='data'){netProbe.ctl.push({dir:'in',id:m.id,t:m.d?.t,ph:m.d?.ph,pid:m.d?.id,tr:m.d?.tr});c.emit('data',m.d);}
    if(m.e==='fast'){netProbe.receive.push({id:m.id,d:m.d});c.fast?.onmessage?.({data:m.d});}
    if(m.e==='close'){c.open=false;c.fast?.close();c.emit('close');}
  }
};
`;
const serve=http.createServer((req,res)=>{
  const pathname=new URL(req.url,'http://localhost').pathname;
  const name=pathname.slice(1);
  if(/^[a-z0-9-]+\.(js|css)$/.test(name)&&fs.existsSync(path.join(repo,name))){
    res.setHeader('Content-Type',name.endsWith('.css')?'text/css':'text/javascript');
    let body=fs.readFileSync(path.join(repo,name),'utf8');
    if(name==='quizkart-tournament-peer.js')body+=`
      {const api=globalThis.QuizKartPeerTournament;
      globalThis.QuizKartPeerTournament={...api,attach:(e,f,o)=>api.attach(e,f,{...o,random:()=>.30})};}`;
    if(name==='quizkart-n64.js')body+=`
      {const api=globalThis.QuizKartN64;
      globalThis.QuizKartN64={...api,decorate2D(ctx,id){api.decorate2D(ctx,id);window.qkPainted2D=id;}};}`;
    res.end(body);return;
  }
  res.setHeader('Content-Type','text/html; charset=utf-8');res.end(patched);
});
async function run(){
  await new Promise(r=>serve.listen(0,'127.0.0.1',r));
  const base='http://127.0.0.1:'+serve.address().port;
  const moduleChromium = !process.env.CHROME_PATH && require('@sparticuz/chromium');
  const mini=moduleChromium.default||moduleChromium;
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH || await mini.executablePath(),
    args:[...(mini?mini.args:[]),'--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  try{
    const context=await browser.newContext({viewport:{width:1024,height:800},hasTouch:true});
    await context.addInitScript(()=>localStorage.setItem('quizkart-3d','0'));
    const errors=[];
    const gfxProbe=`(()=>{const R=THREE.WebGLRenderer;THREE.WebGLRenderer=function(...args){const r=new R(...args),render=r.render.bind(r);
      r.render=(scene,camera)=>{render(scene,camera);if(scene.getObjectByName('QK N64 scenery'))window.qkPainted3D=scene.background?.name;};return r;};})();`;
    const three=fs.readFileSync(path.join(path.dirname(require.resolve('three')),'three.min.js'),'utf8');
    await context.route(/unpkg\.com|\/vendor\//, r=>r.fulfill({contentType:'text/javascript',
      body:r.request().url().includes('peerjs')?mock:three+gfxProbe}));
    async function page(url){
      const p=await context.newPage();p.on('pageerror',e=>errors.push(e.message));await p.goto(base+url);return p;
    }
    async function host(url){
      const h=await page(url);
      await h.locator('#btnHost').click();
      await h.waitForFunction(()=>document.querySelector('#pStatus').textContent.includes('bereit')||document.querySelector('#pStatus').textContent.includes('Bereit'));
      return h;
    }
    async function guest(h,url,name) {
      const p=await page(url);
      await p.locator('#inCode').fill((await h.locator('#pCode').textContent()).trim());
      await p.locator('#inName').fill(name);
      await p.locator('#btnJoin').click();
      await h.waitForFunction(name=>document.querySelector('#pPlayers').textContent.includes(name),name);
      return p;
    }
    const h=await host('/');
    const p=await guest(h,'/','Fahrer');
    const target=await h.evaluate(()=>netProbe.peerIds()[0]);
    const synthetic=await page('/');
    await synthetic.evaluate(target=>{
      const client=new Peer();
      window.testSeats=Array.from({length:7},(_,i)=>client.connect(target,{metadata:{
        name:'Fahrer '+(i+2),token:crypto.randomUUID(),qkSnap:1,qkSnapMax:24
      },reliable:true}));
      // Bots here model connected classroom devices, not silent disconnected links.
      // Real guests send these heartbeats; the slow software 3D render can exceed
      // the host's idle lease while the test-only links would otherwise send nothing.
      setInterval(()=>{for(const seat of testSeats)if(seat.open)
        seat.send({t:'ping',ts:performance.now(),rtt:0,fps:0});
      },500);
    },target);
    await h.waitForFunction(()=>document.querySelector('#pCount').textContent.trim()==='8');
    await h.locator('#sTrack').selectOption('6');
    await h.locator('#sGfx').selectOption('1');
    await h.locator('#qkPeerTournamentMode').check();
    const mapIds=await h.evaluate(()=>QuizKartN64.courses().map(c=>c.id));
    const received=(p,tr)=>p.waitForFunction(tr=>netProbe.receive.some(({d})=>d instanceof ArrayBuffer&&QuizKartNetLite.unpack(d)?.tr===tr),tr);
    // Count kart seats, not transient PeerJS link IDs. The software-rendered guest
    // can refresh its transport while keeping its seat; one snapshot represents a
    // whole heat and the real guests' display/NetLite paths are checked separately.
    const lanes=(p,tr,count)=>p.waitForFunction(([tr,count])=>new Set(netProbe.ctl.filter(
      m=>m.dir==='out'&&m.t==='s'&&m.ph==='countdown'&&m.tr===tr
    ).flatMap(m=>m.seats||[])).size===count,[tr,count]);
    await h.locator('#btnStart').click();
    await lanes(h,6,8);
    await received(p,6);
    await p.waitForFunction(id=>window.qkPainted2D===id,mapIds[0]);
    const mode=p.locator('#modeBtn');
    if(await p.locator('#cv3').evaluate(e=>e.classList.contains('hidden'))) await mode.click();
    await p.waitForFunction(id=>window.qkPainted3D==='QK sky '+id,mapIds[0]);
    // Stock host ends all qualifier heats and advances together.
    const end=h.locator('#qkPeerTournamentEnd'),next=h.locator('#qkPeerTournamentNext');
    await end.click();
    await next.click();
    await lanes(h,7,8);
    await received(p,7);
    await p.waitForFunction(id=>window.qkPainted3D==='QK sky '+id,mapIds[1]);
    await mode.click();
    await p.waitForFunction(id=>document.querySelector('#cv3').classList.contains('hidden')&&window.qkPainted2D===id,mapIds[1]);
    const oldSeat=await p.evaluate(()=>netProbe.ctl.find(x=>x.dir==='in'&&x.pid)?.pid);
    assert.ok(oldSeat);
    await p.evaluate(()=>sessionStorage.setItem('qk-auto','1'));
    await p.reload();
    await p.waitForFunction(()=>netProbe.ctl.some(x=>x.dir==='in'&&x.t==='s'&&x.tr===7));
    assert.equal(await p.evaluate(()=>netProbe.ctl.find(x=>x.dir==='in'&&x.pid)?.pid),oldSeat);
    const late=await guest(h,'/','Späte Fahrerin');
    await late.waitForFunction(()=>netProbe.ctl.some(x=>x.dir==='in'&&x.t==='s'&&x.tr===7));
    await late.waitForFunction(()=>document.querySelector('#qkPeerTournamentBanner').textContent.includes('Loser-Bracket'));
    await end.click();
    await next.click();
    await lanes(h,8,9);
    await received(p,8);
    await received(late,8);
    assert.deepEqual(errors,[]);
    console.log('Eight original seats share deterministic courses 6 → 7 → 8; real 2D/3D changes, same-seat rejoin, late join, and NetLite verified.');
  }finally{await browser.close();serve.close();}
}
run().catch(e=>{console.error(e);serve.close();process.exitCode=1;});
