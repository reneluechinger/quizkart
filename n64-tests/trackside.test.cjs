/* Pistenrand: jeder Eckpunkt bleibt neben Fahrbahn und Abzweigungen, Strecken bleiben unverändert, Budget eingehalten. */
const {test}=require('node:test'),a=require('node:assert/strict'),T=require('three'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),ctx=vm.createContext({TextEncoder,TextDecoder,console});
for(const f of ['quizkart-n64-data.js','quizkart-n64-branches-data.js','quizkart-branch-routes.js','quizkart-flight-cut.js','quizkart-n64.js','quizkart-kalimari-train.js','quizkart-track-interactions.js','quizkart-trackside.js'])
  new vm.Script(fs.readFileSync(path.join(root,f),'utf8')).runInContext(ctx);
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const g=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].find(m=>m[1].includes('class _0x257d87'))?.[1];
new vm.Script(g.slice(0,g.indexOf('const _0x1c5d68='))+'globalThis.tests={tracks:_0x2e5f59,geometry:_0x565521};}());').runInContext(ctx);
const scale=.05,api=ctx.QuizKartTrackside,main=ctx.QuizKartN64;
const segDist=(x,y,L)=>{let m=Infinity;for(const [px,py,dx,dy,l2] of L){const f=l2?Math.min(1,Math.max(0,((x-px)*dx+(y-py)*dy)/l2)):0;m=Math.min(m,(x-px-f*dx)**2+(y-py-f*dy)**2);}return Math.sqrt(m);};
const line=p=>p.slice(1).map((q,i)=>{const o=p[i],dx=q.x-o.x,dy=q.y-o.y;return [o.x,o.y,dx,dy,dx*dx+dy*dy];});
test('Pistenrand der 16 Kurse',()=>{
  a.deepEqual([...api.ids].sort(),[...main.courses().map(c=>c.id)].sort());
  for(const course of main.courses()){
    const width=main.roadWidth(course.id),geom=ctx.tests.geometry(ctx.tests.tracks.find(t=>t.id===course.id));
    const before=JSON.stringify(geom.pts),scene=new T.Scene();main.scenery(T,scene,course.id,scale,geom.scs);
    const t0=performance.now(),group=api.draw(T,scene,course.id,scale,geom,width,{sites:scene.getObjectByName('QK N64 scenery').userData.sites,railway:geom.train&&ctx.QuizKartKalimariTrain.rails});
    const ms=performance.now()-t0;
    a.equal(JSON.stringify(geom.pts),before,course.id+': Strecke verändert');
    const road=line([...geom.pts,geom.pts[0]]),rail=geom.train?line(ctx.QuizKartKalimariTrain.rails.map(([x,y])=>({x:x*1.1,y:y*1.1}))):null,side=(geom.scs||[]).filter(s=>!s.airOnly).map(s=>[line(s.pts),s.W/2]);
    let min=Infinity,branch=Infinity;const tris=[0,0,0],seen=new Map();
    group.children.forEach((tier,ti)=>tier.children.forEach(mesh=>{
      mesh.updateMatrixWorld(true);const p=mesh.geometry.attributes.position,v=new T.Vector3();tris[ti]+=p.count/3;
      if(mesh.name.includes('wasser'))return;
      for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);if(mesh.name.includes('dreher'))v.applyMatrix4(mesh.matrixWorld);
        a.ok(Number.isFinite(v.x+v.y+v.z));const key=Math.round(v.x*10)+':'+Math.round(v.z*10);if(seen.has(key))continue;seen.set(key,1);
        const x=v.x/scale,y=v.z/scale;if(x<-200||y<-200||x>4600||y>2700)continue;
        let near=false;for(let k=0;k<geom.pts.length;k+=10)if((geom.pts[k].x-x)**2+(geom.pts[k].y-y)**2<300**2){near=true;break;}
        if(near)min=Math.min(min,segDist(x,y,road)-width/2);
        if(rail)a.ok(segDist(x,y,rail)>40,course.id+': steht auf dem Bahngleis');
        for(const [L,h] of side)if(Math.abs(L[0][0]-x)<2500)branch=Math.min(branch,segDist(x,y,L)-h);}
    }));
    const s=group.userData.stats;
    console.log(course.name.padEnd(22),{objekte:s.items,publikum:s.people,netze:s.meshes,dreiecke:tris,frei:min.toFixed(1),abzweig:branch===Infinity?'-':branch.toFixed(1),ms:Math.round(ms)});
    a.ok(min>20,course.id+': ragt über die Leitplanke, '+min);a.ok(branch>18,course.id+': ragt in eine Abzweigung, '+branch);
    a.ok(s.items>=400,course.id+': zu wenig Details');
    a.ok(tris[0]<60000&&tris[0]+tris[1]+tris[2]<130000,course.id+': Budget '+tris);a.ok(s.meshes<=70);
    scene.userData.qkTrackside(1,0);a.deepEqual(group.children.map(c=>c.visible),[true,false,false]);
    scene.userData.qkTrackside(1,2);a.deepEqual(group.children.map(c=>c.visible),[true,true,true]);
    const again=api.plan(T,course.id,geom,width,{sites:scene.getObjectByName('QK N64 scenery').userData.sites});a.ok(again.items.length>0);
  }
});
