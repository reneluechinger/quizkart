/* Check actual Three.js model meshes against each compiled branch/shortcut polyline. */
const {test}=require('node:test'),a=require('node:assert/strict'),T=require('three'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),ctx=vm.createContext({TextEncoder,TextDecoder});
for(const f of ['quizkart-n64-data.js','quizkart-n64-branches-data.js','quizkart-branch-routes.js','quizkart-n64.js'])
  new vm.Script(fs.readFileSync(path.join(root,f),'utf8')).runInContext(ctx);
const api=ctx.QuizKartN64, scale=.05, mx=new T.Matrix4(), pt=new T.Vector3();
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const g=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].find(m=>m[1].includes('class _0x257d87'))?.[1];
new vm.Script(g.slice(0,g.indexOf('const _0x1c5d68='))+
  'globalThis.tests={tracks:_0x2e5f59,geometry:_0x565521};}()));'+g.slice(g.indexOf('function a0_0x5d4e('))).runInContext(ctx);
const compileCases=()=>Object.entries(ctx.QuizKartN64BranchData).map(([id,specs])=>{
  const main=ctx.tests.geometry(ctx.tests.tracks.find(x=>x.id===id));
  return [id,specs.map((s,i)=>ctx.QuizKartBranchRoutes.compile(s,main,i))];
});
const distance=(x,y,seg)=>{
  const [bx,by,dx,dy,d2]=seg, ox=x-bx, oy=y-by;
  const f=d2?Math.min(1,Math.max(0,(ox*dx+oy*dy)/d2)):0;
  return (ox-f*dx)**2+(oy-f*dy)**2;
};
test('five real branches have completely unobstructed scenery, anchors and 2D icons in actual geometry',()=>{
  let checked=0;
  for(const [id,branches] of compileCases()){
    a.ok(branches.length>=2&&branches.every(b=>b?.pts.length>10));
    checked+=branches.length;
    const scene=new T.Scene(), normal=new T.Scene();
    api.scenery(T,scene,id,scale,branches);api.scenery(T,normal,id,scale);
    const group=scene.getObjectByName('QK N64 scenery'), original=normal.getObjectByName('QK N64 scenery');
    a.ok(group.userData.landmarks>=45);
    a.notDeepEqual(group.children.map(b=>b.count),original.children.map(b=>b.count));
    const roads=branches.map(b=>({limit:b.W/2+16, segs:b.pts.slice(1).map((q,i)=>{
      const p=b.pts[i], dx=q.x-p.x, dy=q.y-p.y;
      return [p.x,p.y,dx,dy,dx*dx+dy*dy];
    })}));
    const check=(x,y,pad)=>{
      let clearance=Infinity;
      for(const road of roads){
        let d=Infinity;
        for(const s of road.segs)d=Math.min(d,distance(x,y,s));
        clearance=Math.min(clearance,Math.sqrt(d)-road.limit);
      }
      a.ok(clearance>=pad,id+' geometry clearance '+clearance+' < '+pad);
      return clearance;
    };
    let min=Infinity;
    for(const batch of group.children)for(let i=0;i<batch.count;i++){
      batch.getMatrixAt(i,mx);
      const vertices=batch.geometry.getAttribute('position');
      for(let j=0;j<vertices.count;j++){
        pt.fromBufferAttribute(vertices,j).applyMatrix4(mx);
        min=Math.min(min,check(pt.x/scale,pt.z/scale,5.0));
      }
    }
    let symbols=0;
    const canvas={translate(x,y){check(x*1.1,y*1.1,34*1.1);symbols++;}};
    api.decorate2D(new Proxy(canvas,{get:(t,k)=>t[k]||(()=>{})}),id,branches);
    a.ok(symbols>20);
    console.log(id,{branches:branches.length,landmarks:group.userData.landmarks,minEdgeMargin:min.toFixed(2),icons:symbols});
  }
  a.equal(checked,5);
});
