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
const repo=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(repo,'index.html'),'utf8');
const seam='let qkTrainFrame=0;let qkTrainClock={};';
assert.equal(html.split(seam).length,2);
const patched=html.replace(seam,seam+`
window.trainQa={
 time:()=>qkTrainFrame,
 startWarning(){
   const g=_0x1fe3a6.train,c=g.crossings[1],k=_0x348df1.karts.find(k=>k.name==='Trainfahrer');
   const cycle=g.length/g.speed,start=((c.s-g.txStart)/g.speed+cycle)%cycle;
   _0x348df1.raceT=start-1.7;
   Object.assign(k,{x:c.x-170*c.tx,y:c.y-170*c.ty,a:Math.atan2(c.ty,c.tx),v:0,inp:0});
   k.mvA=k.a;k.lastIdx=_0x11c7de(k.x,k.y).i;
   _0x348df1.forced(k);
 },
};`);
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
 const url=new URL(req.url,'http://localhost').pathname,name=url.slice(1);
 if(/^[a-z0-9-]+\.(js|css|svg)$/.test(name)&&fs.existsSync(path.join(repo,name))){
   res.setHeader('Content-Type',name.endsWith('.css')?'text/css':name.endsWith('.svg')?'image/svg+xml':'text/javascript');
   return res.end(fs.readFileSync(path.join(repo,name)));
 }
 res.setHeader('Content-Type','text/html; charset=utf-8');res.end(patched);
});
(async()=>{
 await new Promise(r=>serve.listen(0,'127.0.0.1',r));
 const url='http://127.0.0.1:'+serve.address().port+'/';
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,args:['--no-sandbox','--disable-renderer-backgrounding','--disable-background-timer-throttling','--disable-backgrounding-occluded-windows','--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 try{
  const c=await b.newContext({viewport:{width:1024,height:730},hasTouch:true});
  await c.addInitScript(()=>{
    window.trainProbe={twoD:0};const fill=CanvasRenderingContext2D.prototype.fillRect;
    CanvasRenderingContext2D.prototype.fillRect=function(...args){if(this.fillStyle==='#b32d3e')window.trainProbe.twoD++;return fill.apply(this,args);};
  });
  const three=fs.readFileSync(path.join(path.dirname(require.resolve('three')),'three.min.js'),'utf8');
  const probe=`(()=>{const R=THREE.WebGLRenderer;THREE.WebGLRenderer=function(...args){
    const r=new R(...args),render=r.render.bind(r);
    r.render=(scene,camera)=>{render(scene,camera);const train=scene.getObjectByName('QK Kalimari train');
      if(train){const loco=train.children[0];trainProbe.threeD={x:loco.position.x,z:loco.position.z,cars:train.children.filter(x=>x.name.startsWith('Kalimari ')).length};}};return r;
  };})();`;
  await c.route(/unpkg\.com|\/vendor\//,r=>r.fulfill({contentType:'text/javascript',body:r.request().url().includes('peerjs')?mock:three+probe}));
  const errors=[];
  async function page(){const p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));await p.goto(url);return p;}
  const h=await page(),g=await page();
  await h.locator('#btnHost').click();
  await h.waitForFunction(()=>/bereit/i.test(document.querySelector('#pStatus').textContent));
  await g.locator('#inCode').fill((await h.locator('#pCode').textContent()).trim());
  await g.locator('#inName').fill('Trainfahrer');await g.locator('#btnJoin').click();
  await h.waitForFunction(()=>document.querySelector('#pPlayers').textContent.includes('Trainfahrer'));
  await h.bringToFront();await h.locator('#sTrack').selectOption('9');await h.locator('#sGfx').selectOption('1');await h.locator('#btnStart').click();
  await g.waitForFunction(()=>netProbe.receive.some(({d})=>d instanceof ArrayBuffer&&QuizKartNetLite.unpack(d)?.tr===9&&QuizKartNetLite.unpack(d)?.ph==='race'));
  await g.bringToFront();
  const mode=g.locator('#modeBtn');
  if(await g.locator('#cv3').evaluate(e=>e.classList.contains('hidden')))await mode.click();
  await g.waitForFunction(()=>window.trainProbe.threeD?.cars===3);
  const first=await g.evaluate(()=>window.trainProbe.threeD);
  await g.waitForFunction(b=>Math.hypot(trainProbe.threeD.x-b.x,trainProbe.threeD.z-b.z)>2,first);
  const timeH=await h.evaluate(()=>trainQa.time()),timeG=await g.evaluate(()=>trainQa.time());
  assert.ok(Math.abs(timeG-timeH)<.72,'host and guest see the race-clock phase');
  await mode.click();
  await g.waitForFunction(()=>document.querySelector('#cv3.hidden')&&trainProbe.twoD>0);
  await h.evaluate(()=>trainQa.startWarning());
  const warning=g.locator('#qkTrainWarning');
  await g.waitForFunction(()=>{const el=document.querySelector('#qkTrainWarning');return !el.classList.contains('hidden')&&el.textContent.includes('Zug nähert sich');});
  await g.waitForFunction(()=>{const el=document.querySelector('#qkTrainWarning');return !el.classList.contains('hidden')&&el.textContent.includes('Zug am Übergang');});
  await warning.waitFor({state:'hidden'});
  assert.deepEqual(errors,[]);
  console.log('Kalimari train moves in actual Three.js and Canvas2D; PeerJS guest follows same race clock and sees advance/blocked/clear signals.');
 }finally{await b.close();serve.close();}
})().catch(e=>{console.error(e);serve.close();process.exitCode=1;});
