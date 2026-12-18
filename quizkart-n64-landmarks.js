/* Original visual-only landmarks for Quiz Kart. No moving obstacles or collision shapes. */
(() => {
  'use strict';
  const rails=globalThis.QuizKartKalimariTrain?.rails||[];
  function railway(T,scene,scale,main){
    const vertex=[],rgb=[],shift=1.1, color=new T.Color();
    function point(a,b,f){return {x:(a[0]+f*(b[0]-a[0]))*shift,y:(a[1]+f*(b[1]-a[1]))*shift};}
    function world(p){
      let d2=Infinity,h=0;
      for(let i=0;i<main.length;i+=2){
        const q=main[i], dd=(q.x-p.x)**2+(q.y-p.y)**2;
        if(dd<d2){d2=dd;h=q.h;}
      }
      // Set the crossing flush with the road, not hidden below its embankment.
      const d=Math.sqrt(d2),lift=Math.min(1,Math.max(0,(181-d)/64));
      return [p.x*scale,.10+h*scale*lift,p.y*scale];
    }
    function strip(a,b,nx,ny,left,right,col,dy=0){
      const p=world({x:a.x+nx*left,y:a.y+ny*left}),q=world({x:a.x+nx*right,y:a.y+ny*right});
      const r=world({x:b.x+nx*left,y:b.y+ny*left}),s=world({x:b.x+nx*right,y:b.y+ny*right});
      for(const xyz of [p,q,r,r,q,s]){vertex.push(xyz[0],xyz[1]+dy,xyz[2]);color.setHex(col);rgb.push(color.r,color.g,color.b);}
    }
    let since=0;
    for(let i=0;i<rails.length;i++){
      const a=rails[i],b=rails[(i+1)%rails.length],dx=b[0]-a[0],dz=b[1]-a[1],d=Math.hypot(dx,dz);
      if(d<1)continue;
      const tx=dx/d,ty=dz/d,nx=-ty,ny=tx,m=Math.max(1,Math.ceil(d/23));
      for(let j=0;j<m;j++){
        const p=point(a,b,j/m),q=point(a,b,(j+1)/m);
        strip(p,q,nx,ny,-26,26,0x875745,-.014);
        strip(p,q,nx,ny,-14,-11,0x6f747a,.012);
        strip(p,q,nx,ny,11,14,0x6f747a,.012);
      }
      for(;since<d;since+=26){
        const p=point(a,b,since/d);
        strip({x:p.x-3*tx,y:p.y-3*ty},{x:p.x+3*tx,y:p.y+3*ty},nx,ny,-21,21,0x593d39,.004);
      }
      since-=d;
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(vertex,3));
    g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
    const mesh=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}));
    mesh.name='QK Kalimari railway';scene.add(mesh);
  }
  function cave(T,scene,scale,branch){
    if(!branch?.pts?.length)return;
    const stone=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshLambertMaterial(),8),v=new T.Object3D();
    const start=Math.max(20,branch.rampI0-23), color=new T.Color();
    let k=0;
    for(let ix of [start,start+9]){
      const p=branch.pts[ix],clear=branch.W*scale/2+1.12,depth=1.54,left=clear+.65;
      const x=p.x*scale,z=p.y*scale,h=p.h*scale;
      function add(lat,y,w,height,d,c){
        v.position.set(x+p.nx*lat,h+y,z+p.ny*lat);v.rotation.y=-p.ang;
        v.scale.set(d,height,w);v.updateMatrix();
        stone.setMatrixAt(k,v.matrix);stone.setColorAt(k++,color.setHex(c));
      }
      add(-left,2.82,1.24,5.64,depth,0x6a5855);
      add(left,2.82,1.24,5.64,depth,0x806d68);
      add(0,5.94,left*2+1.85,1.24,depth+.5,0x6f5f62);
      add(0,6.72,left*1.42,.62,depth+.66,0x8f7b78);
    }
    stone.name='QK Koopa cave gates';scene.add(stone);
  }
  function draw(T,scene,id,scale,geom){
    if(id==='n64-kalimari-desert')railway(T,scene,scale,geom.pts);
    else if(id==='n64-koopa-troopa-beach')cave(T,scene,scale,geom.scs?.[0]);
  }
  globalThis.QuizKartN64Landmarks={draw};
})();
