const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {test}=require('node:test'),a=require('node:assert/strict');
const root=path.join(__dirname,'..');
const scope=vm.createContext({TextEncoder,TextDecoder},{codeGeneration:{strings:false,wasm:false}});
const optional=['quizkart-n64-branches-data.js','quizkart-branch-routes.js'].filter(f=>fs.existsSync(path.join(root,f)));
for(const f of ['quizkart-dirt-stadium.js','quizkart-n64-data.js',...optional,'quizkart-n64.js','quizkart-wall-contact.js','quizkart-netlite.js']){
  new vm.Script(fs.readFileSync(path.join(root,f),'utf8')).runInContext(scope);
}
const inline=[...fs.readFileSync(path.join(root,'index.html'),'utf8').matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .find(m=>m[1].includes('class _0x257d87'))[1];
new vm.Script(inline.slice(0,inline.indexOf('const _0x1c5d68='))+
  'globalThis.qa={defs:_0x2e5f59,geometry:i=>_0x565521(_0x2e5f59[i]),select:_0xf6043d,project:_0x11c7de,step:_0x1918c7,engine:new _0x257d87(),allowed:_0x364e71};}()));'+inline.slice(inline.indexOf('function a0_0x5d4e('))).runInContext(scope);
const {qa}=scope;
const dt=1/60;
function fromHere(g,i,shift=0,speed=265,offset=-18){
 const p=g.pts[i];
 return {x:p.x+p.tx*offset+p.nx*shift,y:p.y+p.ty*offset+p.ny*shift,a:p.ang,mvA:p.ang,v:speed,lastIdx:i,
   padT:0,hopT:0,flyH:0,fell:0,squishT:0,onSc:false,air:0};
}
test('both lanes trigger ordinary native turbo; unchanged six stock track definitions',()=>{
 for(let i=0;i<22;i++){
  qa.select(i);
  const def=qa.defs[i],g=qa.geometry(i);
  if(i<6){
   a.ok(!def.authoredKickers,def.name+' stock jump behavior retained');continue;
  }
  a.ok(g.pads.filter(p=>!p.sc).length>=4,def.name);
  for(const pad of g.pads.filter(p=>!p.sc)){
   const p=g.pts[pad.i];
   const lat=(pad.x-p.x)*p.nx+(pad.y-p.y)*p.ny;
   const k=fromHere(g,pad.i,lat);
   qa.step(k,1,dt,{});
   a.ok(k.padT>0,def.name+' turbo did not start '+pad.i+'/'+lat);
   const old=k.v;
   qa.step(k,1,dt,{});
   a.ok(k.v>old,def.name+' turbo did not accelerate '+pad.i);
  }
 }
});
test('authored native jumps launch and land safely on signed lanes at cruise and turbo speeds',()=>{
 for(let i=6;i<22;i++){
  qa.select(i);
  const def=qa.defs[i],g=qa.geometry(i);
  a.ok(g.kickers.length>=1,def.name+' no ramp');
  for(const {i:at} of g.kickers){
    for(const shift of [-32,0,32])for(const speed of [245,450]){
      const k=fromHere(g,at,shift,speed,-5);
      let n=0;
      while(!k.hopT&&n++<4)qa.step(k,1,dt,{turbo:speed>265});
      a.ok(k.hopT,def.name+' did not launch '+at+'/'+shift+'/'+speed);
      for(let tick=0;tick<72&&k.hopT>0;tick++)qa.step(k,1,dt,{turbo:speed>265});
      const projected=qa.project(k.x,k.y,k.lastIdx);
      const laneAdvance=(projected.i-at+g.N)%g.N;
      a.ok(k.hopT<=0 && !k.air && !k.fell && projected.d<102 && laneAdvance<g.N*.07,
       def.name+' unsafe landing '+JSON.stringify({at:at/g.N,shift,speed,d:projected.d,laneAdvance,N:g.N,air:k.air,fell:k.fell}));
    }
  }
 }
});
test('open DK, Royal and Wario flights keep isolated deck, progress and landing at real race speeds',()=>{
 const delta=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
 for(const i of [14,16,18]){
  qa.select(i);
  const def=qa.defs[i],g=qa.geometry(i), {lip,land,a:approach}=g.mainGap;
  const sample=g.len/g.N;
  a.ok((land-lip)*sample>=315,def.name+' short gap');
  a.ok(g.pts.slice(lip+1,land).every(p=>(p.z&128)!==0),def.name+' must use native open span');
  a.ok(g.pts[land].h<Math.max(...g.pts.slice(lip,land).map(p=>p.h))-45,def.name+' no meaningful altitude');
  a.ok(!g.kickers.some(k=>k.i>=approach-Math.ceil(100/sample)&&k.i<=land),def.name+' overlaps ordinary ramp');
  for(const shift of [-72,-36,0,36,72])for(const speed of [0,140,245,450]){
    const start=approach-Math.round(26/sample);
    const k=fromHere(g,start,shift,speed,0);
    let maxAt=start, minSpeed=Infinity, sawGap=false, ticks=0, flightTicks=0;
    let flags=1;
    for(;ticks<600;ticks++){
      const at=k.lastIdx,p=g.pts[at],isAir=Boolean(p.z&128);
      if(isAir){sawGap=true;flightTicks++;minSpeed=Math.min(minSpeed,k.v);}
      if(sawGap&&at>=land+2)break;
      a.ok(Number.isFinite(k.x+k.y+k.v+k.a),def.name+' non-finite motion');
      a.ok(!k.fell&&!k.onSc,def.name+' no fall or cross-deck transfer');
      a.ok(at>maxAt-3&&at<=maxAt+6,def.name+' projection jumped decks '+JSON.stringify({at,maxAt,shift,speed,ticks}));
      maxAt=Math.max(maxAt,at);
      // Real input bits: keep accelerating and use steering only before takeoff.
      const tgt=g.pts[(at+14)%g.N];
      const targetAngle=Math.atan2(tgt.y+tgt.ny*shift-k.y,tgt.x+tgt.nx*shift-k.x);
      const err=delta(targetAngle,k.a);
      flags=1|(isAir||Math.abs(err)<.10?0:err>0?8:4);
      qa.step(k,flags,dt,{turbo:speed===450});
      k.lastIdx=qa.project(k.x,k.y,k.lastIdx).i;
    }
    const match=qa.project(k.x,k.y,k.lastIdx);
    if(i===18)a.ok(flightTicks*dt>3.85&&flightTicks*dt<4.1,def.name+' airtime '+flightTicks*dt);
    else a.ok(flightTicks*dt<2.2,def.name+' should retain its shorter jump');
    a.ok(sawGap&&match.i>=land&&ticks<600&&minSpeed>=150&&match.d<108,
      def.name+' unsafe actual gap exit '+JSON.stringify({shift,speed,ticks,sawGap,minSpeed,index:match.i/g.N,d:match.d}));
  }
 }
});
test('real DK engine flight is 4 seconds, including fresh snapshots and rejected mid-air position updates',()=>{
  const {engine:e,allowed,pack}=require('../race-server/engine.cjs').createEngine();
  const pid=e.addPlayer('Kart','dk-timer',()=>{}).pid;
  e.startRace([],2,0,18,allowed,0,0);
  for(let i=0;i<240;i++)e.tick(dt);
  const g=qa.geometry(18),gap=g.mainGap,k=e.kart(pid);
  Object.assign(k,fromHere(g,gap.lip-3,35,440,0),{prog:(gap.lip-3)/g.N,inp:1});
  let entered,exited,checked=false;
  for(let tick=0;tick<360;tick++){
    e.tick(dt);
    const airborne=(g.pts[k.lastIdx].z&128)!==0;
    if(airborne&&entered==null)entered=e.raceT;
    if(airborne&&!checked&&e.raceT-entered>1.5){
      const before=[k.x,k.y,k.lastIdx],landing=g.pts[gap.land];
      e.acceptPos(k,{x:landing.x,y:landing.y,a:landing.ang,v:440,e:k.epoch,s:100});
      a.deepEqual([k.x,k.y,k.lastIdx],before);
      const snap=e.snapshot();snap.n=261;
      const decoded=require('../quizkart-netlite.js').unpack(Uint8Array.from(new Uint8Array(pack(snap))).buffer);
      a.equal(decoded.k[0][14],k.lastIdx);
      checked=true;
    }
    a.equal(k.state,'race');
    if(!airborne&&entered!=null){exited=e.raceT;break;}
  }
  a.ok(checked&&entered!=null&&exited!=null);
  a.ok(exited-entered>3.85&&exited-entered<4.1,'authoritative flight: '+(exited-entered));
  a.ok(Math.abs(k.lastIdx-gap.land)<=2);
});
test('all 24-player rooms keep normal track IDs and NetLite roundtrip',()=>{
 const {engine,allowed,pack}=require('../race-server/engine.cjs').createEngine();
 for(let j=0;j<24;j++)engine.addPlayer('Driver '+j,'test-'+j,()=>{});
 for(let i=6;i<22;i++){
  engine.startRace([],2,0,i,allowed,0,0);
  for(let n=0;n<325;n++)engine.tick(dt);
  const snap=engine.snapshot();
  a.equal(snap.tr,i); a.equal(snap.k.length,24); a.equal(snap.ph,'race');
  for(const kart of snap.k)a.ok(kart.slice(1,9).every(Number.isFinite),qa.defs[i].name);
  const packet=pack({...snap,n:320+i});
  a.ok(packet);a.equal(require('../quizkart-netlite.js').unpack(Uint8Array.from(new Uint8Array(packet)).buffer).tr,i);
 }
});
