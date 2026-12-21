/* Browser entry replay. No external service or roster; both authority and guest are real game classes. */
const assert=require('node:assert/strict'),{chromium}=require('playwright-core');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const {execFileSync}=require('node:child_process');
const root=path.join(__dirname,'..');
const baseFile=process.env.QK_TURBO_BASE;
const legacy=baseFile?fs.readFileSync(baseFile,'utf8'):execFileSync('git',
 ['show','76fe4945:index.html'],{cwd:root,maxBuffer:2e6,encoding:'utf8'});
const modern=fs.readFileSync(path.join(root,'index.html'),'utf8');
const seam='function _0x5a20f0(_0x3455df,_0x425c75){';
function expose(source){
 assert.equal(source.split(seam).length,2);
 return source.replace(seam,'globalThis.qkTurboQa={newClient:()=>new _0x2377be(()=>{},{solo:false}),newHost:()=>new _0x257d87(),select:_0xf6043d,getTrack:()=>_0x1fe3a6};'+seam);
}
const server=http.createServer((req,res)=>{
 const p=new URL(req.url,'http://localhost').pathname;
 if(p==='/'||p==='/baseline'){res.setHeader('Content-Type','text/html; charset=utf-8');return res.end(expose(p==='/'?modern:legacy));}
 if(!/^\/(quizkart-[\w-]+|quiz-bank(?:-data)?|quiz-top3)\.(js|css|svg)$/.test(p))return res.writeHead(404).end();
 const f=path.join(root,p.slice(1));
 if(!fs.existsSync(f))return res.writeHead(404).end();
 res.setHeader('Content-Type',p.endsWith('.js')?'text/javascript':p.endsWith('.css')?'text/css':'image/svg+xml');
 return res.end(fs.readFileSync(f));
});
async function replay(p,url){
 await p.goto(url);
 return p.evaluate(()=>{
   const qa=qkTurboQa;
   let now=0;Object.defineProperty(performance,'now',{configurable:true,value:()=>now});
   qa.select(0);
   const g=qa.getTrack();
   const pick=g.pts.findIndex((d,i)=>{
     if(i<30||i>g.N-30||[i-15,i,i+15].some(k=>g.pts[k].z))return false;
     const ab=a=>Math.atan2(Math.sin(a),Math.cos(a));
     return [i-15,i+15].every(k=>Math.abs(ab(g.pts[k].ang-d.ang))<.09);
   });
   if(pick<0)throw Error('Need straight test lane');
   const pt=g.pts[pick], along=(x,y)=>(x-pt.x)*pt.tx+(y-pt.y)*pt.ty;
   const point=(forward,side=0)=>({x:pt.x+forward*pt.tx+side*pt.nx,y:pt.y+forward*pt.ty+side*pt.ny});
   function guest({lead=180,flags=1,epoch=0,speed=450,side=0,falls=false}={}){
     const c=qa.newClient();c.myId='p1';c.rtt=100;c.inp=1;c.updateHud=()=>{};c.updateOverlay=()=>{};
     const start=point(0);
     const ahead=point(lead,side);
     c.pred={...ahead,a:pt.ang,v:speed,lastIdx:pick,onSc:false,epoch:0,wasAir:false,
       fell:falls?1:0,hist:[{...ahead,t:0}]};
     now=125;
     const k=Array(21).fill(0);Object.assign(k,{0:'p1',1:start.x,2:start.y,3:pt.ang,5:flags,6:1,7:1,12:epoch,13:speed,14:pick});
     c.onSnap({t:'s',ph:'race',n:1,tr:0,rt:4,k:[k],laps:3});
     return {c,before:along(ahead.x,ahead.y),after:along(c.pred.x,c.pred.y),debt:c.pred.qkTurboDebt||0};
   }
   const boosted=guest();
   const realFall=guest({epoch:1,falls:true}), lateral=guest({lead:180,side:68}), notTurbo=guest({flags:0,speed:245});
   const air=guest({flags:0x201});
   const bounded=guest({lead:480});
   let minAdvance=Infinity, from=boosted.after;
   for(let i=0;i<6;i++){
     now+=1000/60;boosted.c.predictStep(1/60);
     const to=along(boosted.c.pred.x,boosted.c.pred.y);
     minAdvance=Math.min(minAdvance,to-from);from=to;
   }
   const host=qa.newHost();
   const {pid}=host.addPlayer('Driver','fixture',()=>{});
   host.startRace([],3,0,0,['turbo'],0,0);
   host.phase='race';
   const k=host.kart(pid);
   Object.assign(k,{...point(0),a:pt.ang,v:440,lastIdx:pick,turboT:.025,inp:1,prog:0});
   host.tick(1/60);host.tick(1/60);
   const expected=k.v;
   const pos={t:'pos',x:k.x,y:k.y,a:k.a,v:expected+120,e:k.epoch,s:1};
   host.onMsg(pid,pos);
   const after=k.v,accepted=k.repS===1;

   host.forced(k);
   host.tick(1/60);
   const oldEpoch={...pos,e:k.epoch-1,s:2};
   const forcedBefore=k.v;
   host.onMsg(pid,oldEpoch);
   const staleKept=forcedBefore===k.v&&k.repS!==2;
   const sourceFlags=['turboT','padT','ultraT'].map(key=>{
     Object.assign(k,{turboT:0,padT:0,ultraT:0,[key]:1});
     return host.snapshot().k[0][5]&1;
   });
   return {host:{expected,after,accepted,staleKept,sourceFlags},guest:{
     before:boosted.before,after:boosted.after,debt:boosted.debt,minAdvance,
     debtAfter:boosted.c.pred.qkTurboDebt||0,realFall:realFall.after,lateral:lateral.after,
     notTurbo:notTurbo.after,air:air.after,bounded:bounded.after,
   }};
 });
}
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,args:['--no-sandbox']});
 try {
   const ctx=await browser.newContext(),p=await ctx.newPage(),errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   await ctx.route(/unpkg\.com|\/vendor\//,r=>r.fulfill({body:'',contentType:'text/javascript'}));
   const url='http://127.0.0.1:'+server.address().port;
   const old=await replay(p,url+'/baseline'),current=await replay(p,url+'/');
   console.log(JSON.stringify({old,current},null,2));
   assert.deepEqual(errors,[]);
   assert.ok(old.guest.before-old.guest.after>150);
   assert.ok(old.host.accepted&&old.host.expected-old.host.after>45);
   assert.ok(current.host.accepted&&current.host.expected===current.host.after);
   assert.ok(current.host.staleKept);
   assert.deepEqual(current.host.sourceFlags,[1,1,1]);
   assert.ok(Math.abs(current.guest.before-current.guest.after)<1e-8);
   assert.ok(current.guest.minAdvance>0&&current.guest.debtAfter<current.guest.debt);
   for(const k of ['realFall','lateral','notTurbo','air','bounded'])assert.ok(Math.abs(current.guest[k])<1e-8,k);
 } finally {await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
