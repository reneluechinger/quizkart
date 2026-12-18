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
