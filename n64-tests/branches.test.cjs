const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {test}=require('node:test'),a=require('node:assert/strict');
const root=path.join(__dirname,'..');
const scope=vm.createContext({TextEncoder,TextDecoder},{codeGeneration:{strings:false,wasm:false}});
for(const f of ['quizkart-dirt-stadium.js','quizkart-n64-data.js','quizkart-n64-branches-data.js','quizkart-branch-routes.js','quizkart-n64.js','quizkart-wall-contact.js','quizkart-netlite.js']){
  new vm.Script(fs.readFileSync(path.join(root,f),'utf8')).runInContext(scope);
}
const inline=[...fs.readFileSync(path.join(root,'index.html'),'utf8').matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .find(m=>m[1].includes('class _0x257d87'))[1];
new vm.Script(inline.slice(0,inline.indexOf('const _0x1c5d68='))+
  'globalThis.qa={defs:_0x2e5f59,select:_0xf6043d,live:()=>_0x1fe3a6,project:_0x11c7de,wall:_0x4b7b9f,shot:qkBranchFlags,read:qkBranchIndex,engine:()=>new _0x257d87()};}()));'+inline.slice(inline.indexOf('function a0_0x5d4e('))).runInContext(scope);

for(const [id,expected] of [[19,3],[8,2]])test('all alternative lanes of '+scope.qa.defs[id].name+' have real entrances, exits and progress',()=>{
 scope.qa.select(id);
 const road=scope.qa.live();
 a.equal(road.scs.length,expected);
 for(const sc of road.scs){
   const p0=sc.pts[0],pZ=sc.pts.at(-1),axis=Math.cos(p0.ang-road.pts[sc.iA].ang);
   a.ok(Math.hypot(road.pts[sc.iB].x-pZ.x,road.pts[sc.iB].y-pZ.y)<.01,sc.name);
   a.ok(Math.hypot(road.pts[sc.iA].x-p0.x,road.pts[sc.iA].y-p0.y)<.01,sc.name);
   a.ok(axis>-.4,sc.name+' has a reasonably directed first metre');
   for(let i=1;i<sc.N;i++)a.ok(sc.map[i]>=sc.map[i-1]&&sc.map[i]-sc.map[i-1]<10,sc.name);
   const probes=[];
   for(let j=2;j<sc.entrance;j++){
     const q=sc.pts[j], kart={...q,a:q.ang,v:600,lastIdx:Math.min(sc.iA+19,sc.map[j]),onSc:false};
     scope.qa.wall(kart,false);
     if(kart.onSc&&kart.scK===sc.k)probes.push(j);
   }
   a.ok(probes.length>=2,sc.name+' usable fork mouth ('+probes+')');
   const kart={x:0,y:0,v:600,lastIdx:sc.iA,onSc:true,scK:sc.k,scI:probes[0],air:0};
   let jumped=false;
   for(let j=probes[0];j<sc.N;j++){
     Object.assign(kart,sc.pts[j],{a:sc.pts[j].ang,lastIdx:sc.map[j]});
     scope.qa.wall(kart,false);
     if(kart.air)jumped=true;
     if(j<sc.N-9)a.ok(kart.onSc&&kart.scK===sc.k,sc.name+' keeps its driving lane at sample '+j);
   }
   a.equal(kart.onSc,false,sc.name+' rejoins');
   if(sc.lipI>=0)a.ok(jumped,sc.name+' launch physics');
 }
});
test('three branch IDs fit existing snapshots and the NetLite codec',()=>{
 const e=scope.qa.engine(),codec=scope.QuizKartNetLite;
 for(let i=0;i<3;i++)e.addPlayer('Fahrer'+i,'key'+i,()=>{});
 e.startRace([],2,0,19,[],0,0);
 const road=scope.qa.live();
 for(let i=0;i<3;i++){
   const sc=road.scs[i], p=sc.pts[sc.entrance+4];
   Object.assign(e.karts[i],{x:p.x,y:p.y,a:p.ang,onSc:true,scK:i,lastIdx:sc.map[sc.entrance+4]});
 }
 const snap=e.snapshot();snap.n=100;
 const unpack=codec.unpack(codec.pack(snap));
 a.equal(unpack.tr,19);
 a.deepEqual(Array.from(unpack.k,x=>scope.qa.read(x[5])),[0,1,2]);
 a.deepEqual([0,1,2].map(scope.qa.shot),[0,0x400,0x2000]);
});
test('optional LAN engine loads the same branch geometry and boost pad',()=>{
 const {engine}=require('../race-server/engine.cjs').createEngine();
 engine.addPlayer('LAN','lane',()=>{});
 engine.startRace([],1,0,8,[],0,0);
 const order=engine.snapshot();
 a.equal(order.tr,8);
 // Exact server/client compatibility for the additional branch-index bits.
 for(let i=0;i<2;i++){
   engine.karts[0].onSc=true;engine.karts[0].scK=i;
   a.equal(scope.qa.read(engine.snapshot().k[0][5]),i);
 }
 scope.qa.select(8);const p=scope.qa.live();
 a.ok(p.pads.some(x=>x.sc&&x.scK===0));
});
for(const id of [19,8])test('continuous steering can drive each fork of '+scope.qa.defs[id].name+' and remerge',()=>{
  const e=scope.qa.engine(),{pid}=e.addPlayer('Steer','route-test',()=>{});
  const count=id===19?3:2;
  for(let idx=0;idx<count;idx++){
    e.startRace([],2,0,id,[],0,0);
    for(let i=0;i<240;i++)e.tick(1/60);
    const road=scope.qa.live(),sc=road.scs[idx],kart=e.kart(pid),entry=road.pts[sc.iA];
    // One start placement at the junction. All subsequent positioning is real engine physics.
    Object.assign(kart,{x:entry.x,y:entry.y,a:sc.pts[0].ang,mvA:sc.pts[0].ang,v:160,lastIdx:sc.iA,prog:sc.iA/road.N});
    let hadBranch=false,rejoined=false,maxIdx=0;
    for(let frame=0;frame<1800;frame++){
      const local=kart.onSc?kart.scI:0;
      let j=local,d=Infinity;
      for(let i=Math.max(0,local-8);i<Math.min(sc.N,local+42);i++){
        const p=sc.pts[i],near=Math.hypot(kart.x-p.x,kart.y-p.y);
        if(near<d){j=i;d=near;}
      }
      if(kart.onSc&&kart.scK===idx){hadBranch=true;maxIdx=Math.max(maxIdx,kart.scI);}
      if(hadBranch&&!kart.onSc&&maxIdx>sc.N-10){rejoined=true;break;}
      const horizon=kart.air?19:Math.max(6,Math.round(kart.v/46));
      const aim=sc.pts[Math.min(sc.N-1,j+horizon)];
      const delta=Math.atan2(aim.y-kart.y,aim.x-kart.x)-kart.a;
      const err=Math.atan2(Math.sin(delta),Math.cos(delta));
      const slow=Math.abs(err)>.45&&kart.v>140&&!(sc.lipI>0&&j>sc.rampI0-12&&j<sc.holeEnd);
      kart.inp=(slow?2:1)|(err>.045?8:err<-.045?4:0);
      e.tick(1/60);
      if(kart.state==='fall')break;
    }
    a.ok(rejoined,`${sc.name} (mounted=${hadBranch}, reached=${maxIdx}/${sc.N}, state=${kart.state})`);
    a.ok(Math.abs(kart.prog-sc.iB/road.N)<.06,sc.name+' does not add phantom progress');
  }
});
test('Yoshi and Koopa junctions keep continuous asphalt to the full join',()=>{
  for(const id of [8,19]){
    scope.qa.select(id);const road=scope.qa.live();
    for(const sc of road.scs){
      a.ok(sc.joinA>sc.mouthA+3&&sc.joinB<sc.mouthB-3,sc.name);
      a.ok(sc.joinA<sc.joinB,sc.name+' middle stays separate');
      a.equal(sc.pts[0].h,road.pts[sc.iA].h);
      a.equal(sc.pts.at(-1).h,road.pts[sc.iB].h);
      a.ok(sc.W>=124);
      for(let i=0;i<sc.N;i+=3){
        const seed=scope.QuizKartBranchRoutes.hint(sc,sc.map[i]);
        a.ok(Math.abs(seed-i)<=2,'restore stays on the same section of the signed branch');
      }
    }
  }
});
test('Yoshi interior crossings are vertically separated and never forced into another route',()=>{
  scope.qa.select(19);
  const road=scope.qa.live();let crossings=0;
  for(let aIdx=0;aIdx<road.scs.length;aIdx++)for(let bIdx=aIdx+1;bIdx<road.scs.length;bIdx++){
    const ar=road.scs[aIdx],br=road.scs[bIdx];
    for(let i=Math.ceil(ar.N*.16);i<ar.N*.84;i++){
      const p=ar.pts[i];
      for(let j=Math.ceil(br.N*.16);j<br.N*.84;j++){
        const q=br.pts[j];if(Math.hypot(p.x-q.x,p.y-q.y)>12)continue;
        crossings++;a.ok(Math.abs(p.h-q.h)>70,'separate road decks');
        const k={x:p.x,y:p.y,a:p.ang,v:220,lastIdx:ar.map[i],onSc:true,scK:ar.k,scI:i};
        scope.qa.wall(k,false);a.equal(k.scK,ar.k);a.ok(Math.abs(k.scI-i)<2);
      }
    }
  }
  a.ok(crossings>30,'fixture covers both overpasses');
});
test('most main courses widen while every centreline is closed; only authored gaps remain',()=>{
  let widened=0;
  for(const [i,d] of scope.qa.defs.entries()){
    scope.qa.select(i);const g=scope.qa.live();
    if(g.width>210)widened++;
    a.equal(g.width,scope.QuizKartN64.roadWidth(d.id));
    a.ok(g.width<=252);
    for(let j=0;j<g.N;j++){
      const p=g.pts[j],q=g.pts[(j+1)%g.N];
      a.ok(Math.hypot(p.x-q.x,p.y-q.y)<8.1,d.name+' closed sample '+j);
    }
    a.equal(g.pts.some(p=>p.z&128),[4,14,16,18].includes(i),d.name+' contains only deliberate jumps');
  }
  a.equal(widened,19);
});
