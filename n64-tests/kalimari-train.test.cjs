const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {test}=require('node:test'),a=require('node:assert/strict');
const root=path.join(__dirname,'..');
const scope=vm.createContext({TextEncoder,TextDecoder},{codeGeneration:{strings:false,wasm:false}});
for(const f of ['quizkart-dirt-stadium.js','quizkart-n64-data.js','quizkart-n64-branches-data.js','quizkart-branch-routes.js','quizkart-n64.js','quizkart-kalimari-train.js','quizkart-wall-contact.js','quizkart-netlite.js'])
 new vm.Script(fs.readFileSync(path.join(root,f),'utf8')).runInContext(scope);
const game=[...fs.readFileSync(path.join(root,'index.html'),'utf8').matchAll(/<script>([\s\S]*?)<\/script>/g)].find(m=>m[1].includes('class _0x257d87'))[1];
const exportsLine='globalThis.qa={defs:_0x2e5f59,select:_0xf6043d,live:()=>_0x1fe3a6,project:_0x11c7de,engine:()=>new _0x257d87()};}()));';
new vm.Script(game.slice(0,game.indexOf('const _0x1c5d68='))+exportsLine+game.slice(game.indexOf('function a0_0x5d4e('))).runInContext(scope);
const api=scope.QuizKartKalimariTrain,{qa}=scope;
qa.select(9);
const track=qa.live().train,cycle=track.length/track.speed;
const atCross=c=>((c.s-track.txStart)/track.speed+cycle)%cycle;
const wrap=t=>(t%cycle+cycle)%cycle;
test('surveyed railway intersects the active road at exactly two distinct crossings',()=>{
 a.equal(qa.defs[9].id,'n64-kalimari-desert');a.equal(track.crossings.length,2);
 a.ok(Math.hypot(track.crossings[0].x-track.crossings[1].x,track.crossings[0].y-track.crossings[1].y)>1000);
 for(const c of track.crossings){
  const t=atCross(c);
  a.equal(api.state(track,c,t).occupied,true);
  const before=wrap(t-2.05);
  a.equal(api.state(track,c,before).warning,true);
  a.equal(api.state(track,c,before).occupied,false);
  a.equal(api.state(track,c,wrap(t+3)).occupied,false);
  const q=api.sample(track,api.head(track,t));
  a.ok(Math.hypot(q.x-c.x,q.y-c.y)<.002);
  const r=api.sample(track,api.head(track,t+cycle));
  a.ok(Math.hypot(q.x-r.x,q.y-r.y)<.002);
  a.ok(api.warn(track,c.x-c.tx*180,c.y-c.ty*180,t).occupied);
  a.equal(api.warn(track,c.x+c.nx*290,c.y+c.ny*290,t),null);
 }
 qa.select(8);a.equal(qa.live().train,undefined);qa.select(9);
});
test('stock race physics slows in the occupied corridor and drives through after release',()=>{
 for(const c of track.crossings)for(const sign of [-1,1]){
  const e=qa.engine(),{pid}=e.addPlayer('Train Test','train'+sign,()=>{});
  e.startRace([],1,0,9,[],0,0);e.phase='race';
  const k=e.kart(pid);
  const stand=(t,d)=>{
   e.raceT=t;Object.assign(k,{x:c.x+d*c.tx,y:c.y+d*c.ty,a:Math.atan2(-sign*c.ty,-sign*c.tx),v:285,inp:1});
   k.mvA=k.a;k.onRail=false;k.railT=0;k.lastIdx=qa.project(k.x,k.y).i;k.prog=k.lastIdx/qa.live().N;
  };
  const signed=()=>sign*((k.x-c.x)*c.tx+(k.y-c.y)*c.ty);
  const t=atCross(c);
  stand(t,sign*145);
  for(let frame=0;frame<26;frame++)e.tick(1/60);
  a.ok(k.v<110);a.ok(signed()>=api.STOP-.25,'no jump through the stop line');
  a.equal(k.state,'race');a.ok(k.prog<1);
  for(let frame=0;frame<245;frame++)e.tick(1/60);
  a.ok(signed()<-105,'drives normally after the train clears');
  stand(wrap(t+3.3),sign*145);
  for(let frame=0;frame<42;frame++)e.tick(1/60);
  const open={pos:signed(),speed:k.v};
  const geom=qa.live(),save=geom.train;
  geom.train=null;
  try{
   stand(wrap(t+3.3),sign*145);k.onRail=false;
   for(let frame=0;frame<42;frame++)e.tick(1/60);
   a.ok(open.pos<0,'can drive through the open crossing');
   a.ok(Math.abs(open.pos-signed())<5&&Math.abs(open.speed-k.v)<12,'same traversal with/without the unoccupied train');
  }finally{geom.train=save;}
 }
});
test('authoritative host rejects a position report that skips an occupied crossing but accepts normal motion',()=>{
 const c=track.crossings[1],t=atCross(c),e=qa.engine(),{pid}=e.addPlayer('Client','report',()=>{});
 e.startRace([],1,0,9,[],0,0);e.phase='race';
 const k=e.kart(pid);const a0=Math.atan2(-c.ty,-c.tx);
 const move=(d)=>({x:c.x+d*c.tx,y:c.y+d*c.ty,a:a0,v:250});
 Object.assign(k,move(79),{lastIdx:qa.project(c.x+c.tx*79,c.y+c.ty*79).i});
 e.raceT=t;k.budget=100;k.budT=t;e.tickN=500;
 const report={t:'pos',...move(36),e:k.epoch|0,s:1};
 e.onMsg(pid,report);
 a.ok(k.repS==null);
 a.ok(Math.hypot(k.x-report.x,k.y-report.y)>30);
 e.raceT=wrap(t+3);e.tickN=501;
 e.onMsg(pid,report);
 a.equal(k.repS,1);
 a.ok(Math.hypot(k.x-report.x,k.y-report.y)<1);
});
test('existing NetLite race time alone reconstructs the exact same train phase',()=>{
 const e=qa.engine();e.startRace([],1,1,9,[],0,0);e.phase='race';e.raceT=10.53;
 const snap=e.snapshot();snap.n=91;
 const round=scope.QuizKartNetLite.unpack(scope.QuizKartNetLite.pack(snap));
 const same=api.head(track,snap.rt)===api.head(track,round.rt);
 a.ok(same);a.equal(round.o.length,0);
});
test('render clock reacquires the authoritative phase immediately when joining midrace',()=>{
 const memo={};
 a.equal(api.renderClock(memo,{ph:'lobby',rt:0},0),0);
 a.equal(api.renderClock(memo,{ph:'race',rt:12.4},40),12.4);
 const smooth=api.renderClock(memo,{ph:'race',rt:12.4},60);
 a.ok(smooth>12.4&&smooth<12.51);
 a.equal(api.renderClock(memo,{ph:'race',rt:12.4,pause:1},90),12.4);
});
