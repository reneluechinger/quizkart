const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {test}=require('node:test'),a=require('node:assert/strict');
const root=path.join(__dirname,'..'), scope=vm.createContext({TextEncoder,TextDecoder},{codeGeneration:{strings:false,wasm:false}});
for(const f of ['quizkart-dirt-stadium.js','quizkart-n64-data.js','quizkart-n64-branches-data.js','quizkart-branch-routes.js','quizkart-n64.js','quizkart-kalimari-train.js','quizkart-track-interactions.js','quizkart-wall-contact.js','quizkart-netlite.js'])
 new vm.Script(fs.readFileSync(path.join(root,f),'utf8')).runInContext(scope);
const game=[...fs.readFileSync(path.join(root,'index.html'),'utf8').matchAll(/<script>([\s\S]*?)<\/script>/g)].find(m=>m[1].includes('class _0x257d87'))[1];
new vm.Script(game.slice(0,game.indexOf('const _0x1c5d68='))+
 'globalThis.qa={defs:_0x2e5f59,select:_0xf6043d,live:()=>_0x1fe3a6,engine:()=>new _0x257d87()};}()));'+game.slice(game.indexOf('function a0_0x5d4e('))).runInContext(scope);
const I=scope.QuizKartTrackInteractions,{qa}=scope;
test('all 16 circuits have real dynamic features or keep their train / stadium gap; stock tracks unaffected',()=>{
 let count=0;
 for(let i=0;i<22;i++){
  qa.select(i);const road=qa.live();
  if(i<6){a.equal(road.qkInteractions,undefined);continue;}
  if(!road.qkInteractions){a.ok(i===9?road.train.crossings.length===2:i===14&&road.mainGap);continue;}
  count++;
  const g=road.qkInteractions;
  for(const h of g.entries){
   let active=0;
   for(let j=0;j<150;j++){
    const t=j/150*(h.period||1),p=I.state(g,h,t);
    a.ok([p.x,p.y,p.dir,p.h].every(Number.isFinite));
    if(p.live&&p.visible)active++;
    const w=g.pts[p.ix];
    // All relevant objects span only part of the racing width.
    a.ok(Math.hypot(p.x-w.x,p.y-w.y)<160);
   }
   a.ok(active>0, h.type+' active window');
  }
 }
 a.equal(count,14);
});
test('real stock physics slows on a pop-up, but not on the open line or other deck',()=>{
 const E=qa.engine(),{pid}=E.addPlayer('Test','t',()=>{});
 E.startRace([],3,0,7,[],0,0);E.phase='race';const road=qa.live(),g=road.qkInteractions,k=E.kart(pid);
 function run(t,lat){
  E.raceT=t;const o=I.at(g,t)[0];const c=Math.cos(o.dir),s=Math.sin(o.dir);
  Object.assign(k,{x:o.x-c*27-s*lat,y:o.y-s*27+c*lat,a:o.dir,mvA:o.dir,lastIdx:o.ix,prog:o.ix/road.N,v:300,inp:1,onRail:false,railT:0,hopT:0,air:null});
  for(let i=0;i<6;i++)E.tick(1/60);
  a.equal(k.state,'race');
  return k.v;
 }
 a.ok(run(2,0)<180,'active mole slows');
 a.ok(run(0,0)>220,'hidden mole is passable');
 a.ok(run(2,-72)>220,'other lane is passable');
 const o=I.at(g,2)[0],copy={x:o.x,y:o.y,lastIdx:(o.ix+road.N/2)|0,v:300,a:o.dir};
 a.equal(I.drive(g,copy,2,1/60),false);
 a.equal(copy.v,300);
});
test('traffic motion uses race time; sweep report and pause do not add fields to NetLite',()=>{
 qa.select(10);const road=qa.live(),g=road.qkInteractions;
 const o=I.at(g,5)[0],q=I.at(g,6)[0];
 a.ok(o.live&&q.live);a.ok(Math.hypot(q.x-o.x,q.y-o.y)>10);
 const k={x:o.x-90*Math.cos(o.dir),y:o.y-90*Math.sin(o.dir),lastIdx:o.ix,a:o.dir};
 a.ok(I.blocksReport(g,k,o.x+20*Math.cos(o.dir),o.y+20*Math.sin(o.dir),300,5));
 a.equal(I.blocksReport(g,k,k.x,k.y,80,5),false);
 const e=qa.engine();e.startRace([],1,1,10,[],0,0);e.phase='race';e.raceT=5;
 const snap=e.snapshot();snap.n=91;
 const wire=scope.QuizKartNetLite.unpack(scope.QuizKartNetLite.pack(snap));
 a.deepEqual(JSON.stringify(I.at(g,snap.rt)),JSON.stringify(I.at(g,wire.rt)));a.equal(wire.o.length,0);
});
test('crusher warns before closing and leaves time to drive underneath',()=>{
 qa.select(17);const g=qa.live().qkInteractions,o=g.entries[0];
 const rising=I.state(g,o,0),warning=I.state(g,o,1),down=I.state(g,o,3);
 a.equal(rising.live,false);a.equal(warning.signal,true);a.equal(warning.live,false);a.equal(down.live,true);
});
