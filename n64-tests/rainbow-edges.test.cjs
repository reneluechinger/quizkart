const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {test}=require('node:test'),a=require('node:assert/strict');
const root=path.join(__dirname,'..');
const scope=vm.createContext({TextEncoder,TextDecoder},{codeGeneration:{strings:false,wasm:false}});
for(const f of ['quizkart-dirt-stadium.js','quizkart-n64-data.js','quizkart-n64-branches-data.js','quizkart-branch-routes.js','quizkart-n64.js','quizkart-wall-contact.js','quizkart-netlite.js'])
 new vm.Script(fs.readFileSync(path.join(root,f),'utf8')).runInContext(scope);
const game=[...fs.readFileSync(path.join(root,'index.html'),'utf8').matchAll(/<script>([\s\S]*?)<\/script>/g)].find(m=>m[1].includes('class _0x257d87'))[1];
const expose='globalThis.qa={defs:_0x2e5f59,select:_0xf6043d,live:()=>_0x1fe3a6,project:_0x11c7de,engine:()=>new _0x257d87()};}()));';
new vm.Script(game.slice(0,game.indexOf('const _0x1c5d68='))+expose+game.slice(game.indexOf('function a0_0x5d4e('))).runInContext(scope);
const {qa}=scope;
function launch(i,sign,lat=75,hop=0){
 const sent=[],e=qa.engine(),{pid}=e.addPlayer('Test','unique',m=>sent.push(m));
 e.startRace([],2,0,i,[],0,0);e.phase='race';
 const road=qa.live(),idx=Math.round(road.N*.071),p=road.pts[idx],k=e.kart(pid);
 Object.assign(k,{x:p.x+p.nx*lat*sign,y:p.y+p.ny*lat*sign,a:p.ang+sign*Math.PI/2,lastIdx:idx,prog:idx/road.N,v:235,inp:1,hopT:hop});
 k.mvA=k.a;
 return {e,road,idx,p,k,sent};
}
test('only Rainbow Road opts into open edges, the centre lane is drivable',()=>{
 for(let i=0;i<qa.defs.length;i++){qa.select(i);a.equal(!!qa.live().openEdges,i===21);}
 const {e,p,k}=launch(21,1,0);k.a=p.ang;k.mvA=p.ang;
 for(let i=0;i<28;i++)e.tick(1/60);
 a.equal(k.state,'race');a.equal(k.fell,0);a.ok(k.prog>.071);
});
for(const sign of [-1,1])test('Rainbow edge '+sign+': drive off, play standard fall and recover behind safely',()=>{
 const {e,road,idx,p,k,sent}=launch(21,sign);
 let epoch=(k.epoch||0);
 for(let i=0;i<35&&k.state!=='fall';i++)e.tick(1/60);
 const lateral=((k.x-p.x)*p.nx+(k.y-p.y)*p.ny)*sign;
 a.equal(k.state,'fall');a.ok(lateral>105,'not reflected inside the edge');a.equal(k.v,0);
 a.equal(k.onRail,false);a.ok(k.epoch>epoch);a.ok(k.qkEdgeFall);
 a.ok(sent.some(m=>m.t==='fx'&&m.text.includes('Von der Strecke gefallen')));
 const drop=e.snapshot();drop.n=77;
 const round=scope.QuizKartNetLite.unpack(scope.QuizKartNetLite.pack(drop));
 a.equal(round.k[0][4],8);a.equal(round.tr,21);
 const before=k.prog;
 for(let i=0;i<70;i++)e.tick(1/60);
 a.ok(k.respawned);a.ok(k.epoch>epoch+1);a.ok(k.prog<=before);
 a.ok(Math.abs(k.lastIdx-idx)<16);
 a.ok(qa.project(k.x,k.y,k.lastIdx).d<.5,'returns to centre of the same road');
});
test('an existing hop can cross unsupported air but falls if it ends over the void',()=>{
 const {e,k}=launch(21,1,101,.25),before=k.prog;
 for(let i=0;i<6;i++)e.tick(1/60);
 a.equal(k.state,'race');a.ok(k.qkVoid);a.ok(k.hopT>0);
 a.ok(Math.abs(k.prog-before)<.004);
 for(let i=0;i<20&&k.state!=='fall';i++)e.tick(1/60);
 a.equal(k.state,'fall');
});
test('the same outward driving input still hits rails on other tracks',()=>{
 for(const id of [6,8,19])for(const sign of [-1,1]){
  const {e,k}=launch(id,sign);
  for(let i=0;i<22;i++)e.tick(1/60);
  a.equal(k.state,'race');a.ok(!k.qkEdgeFall);
  a.ok(qa.project(k.x,k.y,k.lastIdx).d<122,'inside guarded lane '+id);
 }
});
