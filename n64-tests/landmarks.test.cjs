const {test}=require('node:test'),a=require('node:assert/strict'),T=require('three'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),ctx=vm.createContext({TextEncoder,TextDecoder});
for(const f of ['quizkart-n64-data.js','quizkart-n64.js'])new vm.Script(fs.readFileSync(path.join(root,f),'utf8')).runInContext(ctx);
const api=ctx.QuizKartN64, scale=.05, mx=new T.Matrix4(), pt=new T.Vector3();
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const g=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].find(m=>m[1].includes('class _0x257d87'))?.[1];
new vm.Script(g.slice(0,g.indexOf('const _0x1c5d68='))+
  'globalThis.tests={tracks:_0x2e5f59,geometry:_0x565521};}()));'+g.slice(g.indexOf('function a0_0x5d4e('))).runInContext(ctx);
test('all 16 stock scenes: small batch budget and exact model vertices outside the race lane',()=>{
  for(const course of api.courses()){
    const scene=new T.Scene();
    api.scenery(T,scene,course.id,scale);
    const collection=scene.getObjectByName('QK N64 scenery');
    a.ok(collection.userData.landmarks>=60&&collection.userData.landmarks<=146,course.id+' roadside landmark count');
    a.ok(collection.children.length>0&&collection.children.length<=7);
    const {pts}=ctx.tests.geometry(ctx.tests.tracks.find(x=>x.id===course.id));
    let min=Infinity,batches=0,prims=0,tris=0;
    for(const group of collection.children){
      a.ok(group.isInstancedMesh&&group.material.vertexColors);
      a.equal(group.geometry.groups.length,0);
      batches++;prims+=group.count;
      const position=group.geometry.getAttribute('position');
      tris+=group.count*(group.geometry.index?.count??position.count)/3;
      for(let i=0;i<group.count;i++){
        group.getMatrixAt(i,mx);
        // The bounds check uses vertices of each real Three.js model, not its anchor point.
        for(let j=0;j<position.count;j++){
          pt.fromBufferAttribute(position,j).applyMatrix4(mx);
          a.ok(pt.x>=0 && pt.x<=4000*scale*1.1 && pt.z>=0 && pt.z<=2250*scale*1.1);
          for(const p of pts){
            const d=(pt.x-p.x*scale)**2+(pt.z-p.y*scale)**2;
            if(d<min)min=d;
          }
        }
      }
    }
    a.ok(Math.sqrt(min)>6.8,course.id+' intersects the rail');
    a.ok(prims>=140&&prims<=1650&&tris<25000,course.id+' scenic batch budget');
    console.log(course.name,{landmarks:collection.userData.landmarks,batches,prims,tris,clearance:Math.sqrt(min).toFixed(2)});
  }
});
