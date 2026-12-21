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
const {execFileSync} = require('node:child_process');
const repo = path.join(__dirname, '..');
const legacy = process.env.QK_LEGACY_HTML ? fs.readFileSync(process.env.QK_LEGACY_HTML) :
  execFileSync('git', ['show', '0d873adfb636e0b74a696aeb119b9d50ae9cf8c6:index.html'], {cwd:repo,maxBuffer:2e6});
const patched = fs.readFileSync(path.join(repo,'index.html'));
const codec = fs.readFileSync(path.join(repo,'quizkart-netlite.js'));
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
  send(d){if(!this.open)throw Error('link not open'); netProbe.ctl.push({dir:'out',id:this.id,t:d?.t});wire({e:'data',id:this.id,d});}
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
    if(m.e==='data'){netProbe.ctl.push({dir:'in',id:m.id,t:m.d?.t,ph:m.d?.ph,pid:m.d?.id});c.emit('data',m.d);}
    if(m.e==='fast'){
      netProbe.receive.push({id:m.id,d:m.d});
      if(netProbe.dropFast){
        const f=typeof m.d==='string'?JSON.parse(m.d):window.QuizKartNetLite?.unpack(m.d);
        if(f?.ph==='countdown'||f?.ph==='race')return;
      }
      c.fast?.onmessage?.({data:m.d});
    }
    if(m.e==='close'){c.open=false;c.fast?.close();c.emit('close');}
  }
};
`;
const serve=http.createServer((req,res)=>{
  const pathname=new URL(req.url,'http://localhost').pathname;
  const visualFiles={'/quizkart-wall-contact.js':'text/javascript','/quizkart-race-server.js':'text/javascript','/quizkart-dirt-stadium.js':'text/javascript','/quizkart-render-sync.js':'text/javascript','/quiz-top3.js':'text/javascript','/quiz-top3.css':'text/css','/quizkart-apex.js':'text/javascript','/quizkart-apex.css':'text/css','/quizkart-apex-poster.svg':'image/svg+xml','/quiz-bank.js':'text/javascript','/quiz-bank-data.js':'text/javascript','/quiz-bank.css':'text/css'};
  if(Object.hasOwn(visualFiles,pathname)||(/^[\/][a-z0-9-]+\.(js|css)$/.test(pathname)&&fs.existsSync(path.join(repo,pathname.slice(1))))){
    res.setHeader('Content-Type',visualFiles[pathname]||(pathname.endsWith('.css')?'text/css':'text/javascript'));res.end(fs.readFileSync(path.join(repo,pathname.slice(1))));return;
  }
  if(pathname==='/quizkart-netlite.js'){
    res.setHeader('Content-Type','text/javascript');res.end(codec);return;
  }
  res.setHeader('Content-Type','text/html; charset=utf-8');
  res.end(pathname==='/old'?legacy:patched);
});
async function run(){
  await new Promise(r=>serve.listen(0,'127.0.0.1',r));
  const base='http://127.0.0.1:'+serve.address().port;
  const mini = !process.env.CHROME_PATH && require('@sparticuz/chromium');
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH || await mini.executablePath(),
    args:[...(mini?mini.args:[]),'--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  try{
    const context=await browser.newContext({viewport:{width:1024,height:800},hasTouch:true});
    await context.addInitScript(()=>localStorage.setItem('quizkart-3d','0'));
    const errors=[];
    await context.route(/unpkg\.com|\/vendor\//, r=>r.fulfill({contentType:'text/javascript',
      body:r.request().url().includes('peerjs')?mock:fs.readFileSync(require.resolve('three'),'utf8')}));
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
    async function starts(h,bots,track){
      // Lower presentation cost in CI without changing network behavior.
      if(track) await h.locator('#sTrack').selectOption(track);
      await h.locator('#sGfx').selectOption('1');
      await h.locator('#sBots').fill(String(bots));
      await h.locator('#btnStart').click();
    }
    const h=await host('/new');
    const p=await guest(h,'/new','Neu');
    const old=await guest(h,'/old','Alt');
    await starts(h,1);
    await p.waitForFunction(()=>netProbe.receive.some(({d})=>d instanceof ArrayBuffer&&QuizKartNetLite.unpack(d)?.ph==='race'));
    await h.locator('#btnFinish').click();
    for (const g of [p,old]) await g.locator('#overlay').getByText('Rangliste').waitFor();
    // Keep the old leaderboard up, but blackhole the unordered channel just as the next race starts.
    // Both modern and cached clients must get the phase update through reliable PeerJS.
    for (const g of [p,old]) await g.evaluate(()=>{netProbe.dropFast=true;netProbe.ctl.length=0;});
    await starts(h,1);
    for (const g of [p,old]) {
      await g.waitForFunction(()=>netProbe.ctl.some(x=>x.dir==='in'&&x.t==='s'&&x.ph==='countdown'),null,{timeout:4000});
      assert.ok(await g.evaluate(()=>{
        const phase=netProbe.ctl.findIndex(x=>x.dir==='in'&&x.ph==='countdown');
        const fallback=netProbe.ctl.findIndex(x=>x.dir==='out'&&x.t==='nofast');
        return fallback<0||phase<fallback;
      }));
      assert.doesNotMatch(await g.locator('#overlay').textContent(),/Rangliste/);
      await g.evaluate(()=>{netProbe.dropFast=false;});
      await g.waitForFunction(()=>!document.querySelector('#hud').classList.contains('hidden'));
    }
    await Promise.all([p,old,h].map(x=>x.close()));

    // A new join on the results screen gets current results. Reopening that same tab preserves its seat.
    const repeatHost=await host('/new');
    const repeat=await guest(repeatHost,'/new','Rundenwechsel');
    await starts(repeatHost,1);
    await repeat.waitForFunction(()=>!document.querySelector('#hud').classList.contains('hidden'));
    await repeatHost.locator('#btnFinish').click();
    await repeat.locator('#overlay').getByText('Rangliste').waitFor();
    const between=await guest(repeatHost,'/new','Zwischenrennen');
    await between.locator('#overlay').getByText('Rangliste').waitFor();
    assert.ok(await between.evaluate(()=>netProbe.ctl.some(x=>x.dir==='in'&&x.t==='s'&&x.ph==='results')));
    const originalSeat=await repeat.evaluate(()=>netProbe.ctl.find(x=>x.dir==='in'&&x.pid)?.pid);
    assert.ok(originalSeat);
    await repeat.evaluate(()=>sessionStorage.setItem('qk-auto','1'));
    await repeat.reload();
    await repeat.locator('#overlay').getByText('Rangliste').waitFor();
    assert.equal(await repeat.evaluate(()=>netProbe.ctl.find(x=>x.dir==='in'&&x.pid)?.pid),originalSeat);
    await starts(repeatHost,1);
    for (const g of [repeat,between]) {
      await g.waitForFunction(()=>!document.querySelector('#hud').classList.contains('hidden'));
      assert.doesNotMatch(await g.locator('#overlay').textContent(),/Rangliste/);
      assert.doesNotMatch(await g.locator('body').innerText(),/Du schaust zu/);
    }
    await Promise.all([repeat,between,repeatHost].map(x=>x.close()));
    console.log('Reliable round handover clears old standings even with fast packets dropped; new and returning guests drive the next round.');

    // Current match still gains a racing kart rather than a spectator.
    const activeHost=await host('/new');
    const original=await guest(activeHost,'/new','Frühstarter');
    await starts(activeHost,1);
    await original.waitForFunction(()=>netProbe.receive.some(({d})=>d instanceof ArrayBuffer&&QuizKartNetLite.unpack(d)?.ph==='race'));
    const late=await guest(activeHost,'/new','Spätstarter');
    await late.waitForFunction(()=>!document.querySelector('#hud').classList.contains('hidden'));
    assert.doesNotMatch(await late.locator('body').innerText(),/Du schaust zu/);
    assert.ok(await late.evaluate(()=>netProbe.ctl.some(x=>x.dir==='in'&&x.t==='s'&&x.ph==='race')));
    await Promise.all([activeHost,original,late].map(x=>x.close()));
    assert.deepEqual(errors,[]);
  }finally{await browser.close();serve.close();}
}
run().catch(e=>{console.error(e);serve.close();process.exitCode=1;});
