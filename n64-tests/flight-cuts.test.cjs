const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const flight=require('../quizkart-flight-cut.js');
const root=path.join(__dirname,'..'), ctx=vm.createContext({TextEncoder,TextDecoder});
for(const f of ['quizkart-dirt-stadium.js','quizkart-n64-data.js','quizkart-n64-branches-data.js','quizkart-branch-routes.js','quizkart-n64.js','quizkart-kalimari-train.js','quizkart-track-interactions.js','quizkart-wall-contact.js','quizkart-netlite.js','quizkart-flight-cut.js'])
  new vm.Script(fs.readFileSync(path.join(root,f),'utf8')).runInContext(ctx);
const game=[...fs.readFileSync(path.join(root,'index.html'),'utf8').matchAll(/<script>([\s\S]*?)<\/script>/g)].find(m=>m[1].includes('class _0x257d87'))[1];
new vm.Script(game.slice(0,game.indexOf('const _0x1c5d68='))+'globalThis.qa={select:_0xf6043d,live:()=>_0x1fe3a6,engine:()=>new _0x257d87(),fuel:()=>_0x1fd9fc};}()));'+game.slice(game.indexOf('function a0_0x5d4e('))).runInContext(ctx);
const q=ctx.qa;
function fixture(track,i,j){
  q.select(track);const g=q.live(),a=g.pts[i],b=g.pts[j];
  const e=q.engine(),{pid}=e.addPlayer('Pilot','one',()=>{});
  e.startRace([],3,0,track,[],0,0);e.phase='race';
  const k=e.kart(pid),angle=Math.atan2(b.y-a.y,b.x-a.x);
  Object.assign(k,{x:a.x,y:a.y,a:angle,mvA:angle,lastIdx:i,prog:i/g.N,v:430,inp:33,boost:q.fuel()});
  return {g,e,k,a,b};
}
test('powered flight uses exactly one third of the old four-second fuel',()=>{
  assert.equal(q.fuel(),4/3);
  const {e,k}=fixture(21,774,1060);
  let frames=0;
  while(k.boost>0&&frames<150){e.tick(1/60);frames++;}
  assert.ok(frames>=79&&frames<=81,`fuel lasted ${frames} frames`);
});
for(const [label,t,i,j,release,save,gate] of [
  ['Rainbow Road',21,774,1060,420,1400,true],
  ['Sherbet Land',15,798,885,200,350,false]
])test(label+' allows a free cross-course landing and real race progress',()=>{
  const {g,e,k,a,b}=fixture(t,i,j);
  const start=k.prog;
  let detached=false, anchor=null;
  for(let f=0;f<190&&k.state==='race';f++){
    if(detached&&Math.hypot(k.x-b.x,k.y-b.y)<release)k.inp=1;
    e.tick(1/60);
    if(k.qkFreeFlight){
      if(!detached)anchor=k.prog;
      detached=true;
      assert.equal(k.prog,anchor,'progress must stay fixed while detached');
    }
    if(detached&&k.flyH===0)break;
  }
  assert.ok(detached);assert.equal(k.state,'race');assert.equal(k.flyH,0);
  assert.equal(k.qkVoid,false);
  assert.ok((k.prog-start)*g.len-Math.hypot(a.x-b.x,a.y-b.y)>save);
  if(gate)assert.ok(k.gateOwed>0,'a skipped quiz is queued rather than removed');
});
test('void does not count, and an airborne snapshot can restore then clear its void visual',()=>{
  const {g,k}=fixture(21,774,1060);
  Object.assign(k,{x:1e7,y:1e7,flyH:45});
  flight.restore(g,k,210);
  assert.equal(k.qkFreeFlight.origin,774);assert.equal(k.qkVoid,true);
  k.flyH=0;flight.restore(g,k,210);
  assert.equal(k.qkFreeFlight,null);assert.equal(k.qkVoid,false);
  k.qkFreeFlight={origin:774};
  assert.equal(flight.step(g,k,210,false,1),true);
  assert.equal(k.qkEdgeFall,true);assert.equal(k.qkSafeI,774);assert.equal(k.qkFlightLanding,null);
});
test('landing cannot skip the finish line or land against traffic',()=>{
  const {g,k}=fixture(21,774,1060);
  const at=(i)=>Object.assign(k,{x:g.pts[i].x,y:g.pts[i].y,a:g.pts[i].ang,flyH:0});
  at(40);k.qkFreeFlight={origin:g.N-12};
  assert.equal(flight.landing(g,k,210,1),null);
  at(1060);k.qkFreeFlight={origin:774};k.a+=Math.PI;
  assert.equal(flight.landing(g,k,210,1),null);
});
