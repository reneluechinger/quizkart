const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {test}=require('node:test'),a=require('node:assert/strict');
const root=path.join(__dirname,'..');
const scope=vm.createContext({TextEncoder,TextDecoder},{codeGeneration:{strings:false,wasm:false}});
for(const f of ['quizkart-dirt-stadium.js','quizkart-n64-data.js','quizkart-n64.js','quizkart-wall-contact.js','quizkart-netlite.js']){
  new vm.Script(fs.readFileSync(path.join(root,f),'utf8')).runInContext(scope);
}
const inline=[...fs.readFileSync(path.join(root,'index.html'),'utf8').matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .find(m=>m[1].includes('class _0x257d87'))[1];
new vm.Script(inline.slice(0,inline.indexOf('const _0x1c5d68='))+
  'globalThis.qa={defs:_0x2e5f59,geometry:i=>_0x565521(_0x2e5f59[i])};}()));'+inline.slice(inline.indexOf('function a0_0x5d4e('))).runInContext(scope);

test('16 original named courses in four cups; six prior indices untouched',()=>{
 const names=Array.from(scope.qa.defs,x=>x.name);
 a.equal(names.length,22);a.equal(names[5],'Dust Bowl Arena');
 a.deepEqual(names.slice(6),['Luigi Raceway','Moo Moo Farm','Koopa Troopa Beach','Kalimari Desert',
  "Toad's Turnpike",'Frappe Snowland','Choco Mountain','Mario Raceway','Wario Stadium','Sherbet Land',
  'Royal Raceway',"Bowser's Castle","DK's Jungle Parkway",'Yoshi Valley','Banshee Boardwalk','Rainbow Road']);
 a.equal(new Set(Array.from(scope.qa.defs,x=>x.id)).size,22);
 a.equal(new Set(Array.from(scope.qa.defs.slice(6),x=>x.cup)).size,4);
});
test('continuously sampled spline leaves clearance and legal climbs on every new track',()=>{
 for(let i=6;i<22;i++){
  const {pts,N,len,kickers}=scope.qa.geometry(i);
  let clearance=Infinity,slope=0;
  const apart=Math.ceil(460/(len/N));
  for(let a0=0;a0<N;a0++){
   const a1=pts[a0],a2=pts[(a0+1)%N];
   slope=Math.max(slope,Math.abs(a1.h-a2.h)/(len/N));
   for(let j=a0+apart;j<N&&N-j+a0>=apart;j++) clearance=Math.min(clearance,Math.hypot(a1.x-pts[j].x,a1.y-pts[j].y));
   a.ok(a1.x>145&&a1.x<4255&&a1.y>145&&a1.y<2330,'bounds '+i);
  }
  console.log(scope.qa.defs[i].name,Math.round(len),Math.round(clearance),slope.toFixed(2),kickers.length);
  a.ok(len>=5750&&len<14000,'length '+i);
  a.ok(clearance>250,'adjacent lanes conflict '+i);
  a.ok(slope<.70,'steep native hill '+i);
 }
});
test('every new track starts 24 drivers, ticks, and retains its ID in NetLite',()=>{
 const r=require('../race-server/engine.cjs').createEngine();
 for(let j=0;j<24;j++)r.engine.addPlayer('Test '+j,'token-'+j,()=>{});
 for(let i=6;i<22;i++){
  r.engine.startRace([],2,0,i,r.allowed,0,0);
  for(let n=0;n<290;n++)r.engine.tick(1/60);
  const snap=r.engine.snapshot();
  a.equal(snap.ph,'race');
  a.equal(snap.k.length,24);a.equal(snap.tr,i);
  for(const row of snap.k)a.ok(row.slice(1,9).every(Number.isFinite),'finite steering position '+i);
  const packet=r.pack({...snap,n:300+i});
  a.ok(packet);a.equal(require("../quizkart-netlite.js").unpack(Uint8Array.from(new Uint8Array(packet)).buffer).tr,i);
 }
});
