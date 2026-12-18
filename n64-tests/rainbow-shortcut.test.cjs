const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {test}=require('node:test'),a=require('node:assert/strict');const root=path.join(__dirname,'..');
const scope=vm.createContext({TextEncoder,TextDecoder},{codeGeneration:{strings:false,wasm:false}});
for(const f of ['quizkart-dirt-stadium.js','quizkart-n64-data.js','quizkart-n64-branches-data.js','quizkart-branch-routes.js','quizkart-n64.js','quizkart-wall-contact.js','quizkart-netlite.js']){
  new vm.Script(fs.readFileSync(path.join(root,f),'utf8')).runInContext(scope);
}
const inline=[...fs.readFileSync(path.join(root,'index.html'),'utf8').matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .find(m=>m[1].includes('class _0x257d87'))[1];
new vm.Script(inline.slice(0,inline.indexOf('const _0x1c5d68='))+
  'globalThis.qa={defs:_0x2e5f59,select:_0xf6043d,live:()=>_0x1fe3a6,project:_0x11c7de,wall:_0x4b7b9f,engine:()=>new _0x257d87()};}()));'+inline.slice(inline.indexOf('function a0_0x5d4e('))).runInContext(scope);
const {qa,QuizKartNetLite:net,QuizKartBranchRoutes:rules}=scope;
const dt=1/60;
function place(k,road,i,offset,speed,back=false){
 const p=road.pts[i],angle=p.ang+(back?Math.PI:0);
 Object.assign(k,{x:p.x+p.nx*offset,y:p.y+p.ny*offset,a:angle,mvA:angle,v:speed,
  lastIdx:i,prog:i/road.N,state:'race',onSc:false,air:0,hopT:0,flyH:0,fell:0});
}
function makeRoom(seats=1){
 const e=qa.engine();
 for(let i=0;i<seats;i++)e.addPlayer('Kart '+i,'key-'+i,()=>{});
 e.startRace([],2,0,21,[],0,0);
 for(let i=0;i<240;i++)e.tick(dt);
 const g=qa.live(),sc=g.scs.find(s=>s.airOnly);
 return {e,g,sc,k:e.karts[0]};
}
test('the optional flight crosses real empty space, lands on a lower road, and leaves other courses alone',()=>{
 const {g,sc}=makeRoom();
 a.ok(sc&&sc.airOnly);
 a.ok(sc.len>650&&sc.len<900);
 a.ok(sc.iA/g.N>.26&&sc.iB/g.N<.45);
 a.ok(sc.entry.h-sc.exit.h>=25);
 a.ok(sc.pts[Math.round(sc.N*.5)].h>sc.entry.h+55);
 a.ok(Math.abs(sc.pts.at(-1).h-sc.exit.h)<1e-8);
 a.equal(sc.map[0],sc.iA);a.equal(sc.map.at(-1),sc.iB);
 for(let i=1;i<sc.N;i++)a.ok(sc.map[i]>=sc.map[i-1]);
 let overVoid=false;
 for(let i=20;i<sc.N-20;i++){
   const p=sc.pts[i];
   if(Math.min(...g.pts.map(r=>Math.hypot(r.x-p.x,r.y-p.y)))>110)overVoid=true;
 }
 a.ok(overVoid,'the branch is not a disguised ground shortcut');
 for(let i=0;i<21;i++){qa.select(i);a.ok(!qa.live().scs.some(s=>s.airOnly));}
});
test('authoritative launch from marker, hands-off flight, queued checkpoints and no backward position snap',()=>{
 for(const offset of [35,55,72])for(const initial of [224,265,380]){
  const {e,g,sc,k}=makeRoom(24);
  place(k,g,sc.iA-13,offset,initial);
  k.turboT=initial>265?2:0; k.inp=1;const takeoffEpoch=k.epoch|0;
  let t=0,airborne=false,landed=false,prog=k.prog,prevIndex=k.lastIdx,midFrame=null;
  for(;t<400;t++){
    if(!airborne){
      const at=qa.project(k.x,k.y,k.lastIdx).i, p=g.pts[Math.min(sc.iA,at+7)];
      const theta=Math.atan2(p.y+p.ny*offset-k.y,p.x+p.nx*offset-k.x)-k.a;
      const err=Math.atan2(Math.sin(theta),Math.cos(theta));
      k.inp=1|(Math.abs(err)>.06?(err>0?8:4):0);
    }else k.inp=0;
    e.tick(dt);
    if(k.onSc&&k.air)airborne=true;
    if(airborne&&k.onSc){
      a.ok(!k.fell&&k.state==='race');
      a.ok(k.prog>=prog-1e-5&&k.lastIdx>=prevIndex);
      if(k.lastIdx/g.N>.397 && midFrame===null){
        a.ok(k.gateOwed>0,'crossed the existing checkpoint while airborne');
        const old={x:k.x,y:k.y,p:k.prog};
        e.acceptPos(k,{x:sc.start.x,y:sc.start.y,a:sc.ang,v:265,e:k.epoch,s:1});
        a.deepEqual([k.x,k.y,k.prog],[old.x,old.y,old.p]);
        const snap=e.snapshot();snap.n=205;
        midFrame=net.unpack(net.pack(snap));
        const row=midFrame.k.find(r=>r[0]===k.id);
        a.ok((row[5]&0x300)===0x300);a.equal(midFrame.k.length,24);
        a.ok(Math.abs(row[14]-k.lastIdx)<=1);
      }
    }
    if(airborne&&!k.onSc){landed=true;break;}
    prog=k.prog;prevIndex=k.lastIdx;
  }
  a.ok(airborne&&landed&&midFrame,'real flight failed for lane='+offset+' speed='+initial+', at '+k.lastIdx+'/'+g.N+' state '+k.state);
  a.ok(!k.air&&!k.onSc&&!k.fell);
  a.ok(Math.hypot(k.x-sc.end.x,k.y-sc.end.y)<20);
  a.ok(Math.abs(k.prog-sc.iB/g.N)<.012);
  a.equal(k.gateOwed,0,'checkpoint settles after landing rather than in the air');
  a.equal(Math.floor(k.prog),0,'no artificial lap increment');
  a.equal(k.epoch,takeoffEpoch+1,'committed landing advances the normal reconciliation epoch');
  const before=[k.x,k.y,k.prog], p=g.pts[sc.iB-3];
  e.acceptPos(k,{x:p.x,y:p.y,a:p.ang,v:245,e:takeoffEpoch,s:500});
  a.deepEqual([k.x,k.y,k.prog],before,'late reports from before landing do not drag the kart back');
 }
});
test('wrong side, braking, reverse, distant deck and too-slow approaches do not authorize a flight',()=>{
 const {sc}=makeRoom();
 for(const [shift,v,angle,inp,idx] of [
   [-55,265,sc.entry.ang,1,sc.iA],[55,150,sc.entry.ang,1,sc.iA],[55,245,sc.entry.ang+Math.PI,1,sc.iA],
   [55,245,sc.entry.ang,2,sc.iA],[55,265,sc.entry.ang,1,sc.iB]
 ]){
  const p=sc.entry,k={x:p.x+p.tx*3+p.nx*shift,y:p.y+p.ty*3+p.ny*shift,
   a:angle,lastIdx:idx,v,air:0,onSc:false};
  a.equal(rules.tryAirLaunch(k,p.x-p.tx*3+p.nx*shift,p.y-p.ty*3+p.ny*shift,sc,inp),false);
  a.equal(k.onSc,false);
 }
 const bogus={...sc.end,x:sc.end.x+900,y:sc.end.y+900,onSc:true,air:1,scI:2,v:265};
 a.equal(rules.stepAir(bogus,sc,dt),true);
 a.ok(bogus.fell&&!bogus.onSc&&!bogus.air);
});

test('eight racing bots and item objects do not use the airborne guide as road surface',()=>{
 const {engine:e,allowed}=require('../race-server/engine.cjs').createEngine();
 const player=e.addPlayer('Mensch','rainbow-human',()=>{});
 e.startRace([],1,8,21,allowed,0,0);
 for(let i=0;i<240;i++)e.tick(dt);
 a.equal(e.karts.length,9);
 const k=e.kart(player.pid);
 for(let i=0;i<5200;i++){
   // Ordinary item types, including a rocket aimed straight out of the road.
   if(i%180===0){
     k.item=i%360===0?'rocket':'oil';e.useItem(k);
   }
   e.tick(dt);
 }
 const snap=e.snapshot();
 a.ok(snap.rt>60);
 a.equal(snap.k.length,9);a.equal(snap.tr,21);
 for(const row of snap.k)a.ok(row.slice(1,9).every(Number.isFinite));
});
