
/* Free flight shortcuts, shared by host and guest. No extra snapshot fields. */
((root,factory)=>{
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.QuizKartFlightCut=api;
})(globalThis,()=>{
  'use strict';
  const CELL=240, LEAVE_HEIGHT=20, MAX_FRACTION=.36, MAX_ARC=2800, LAND_CLEARANCE=16;
  const clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
  const mod=(v,n)=>(v%n+n)%n;
  const grids=new WeakMap();
  function segment(g,j,x,y){
    const k=(j+1)%g.N,a=g.pts[j],b=g.pts[k],dx=b.x-a.x,dy=b.y-a.y,l2=dx*dx+dy*dy||1;
    const u=clamp(((x-a.x)*dx+(y-a.y)*dy)/l2,0,1),lx=x-a.x-dx*u,ly=y-a.y-dy*u;
    const i=u<.5?j:k;
    return {i,d2:lx*lx+ly*ly,h:a.h+(b.h-a.h)*u};
  }
  function grid(g){
    let q=grids.get(g);
    if(q)return q;
    q=new Map();
    for(let j=0;j<g.N;j++){
      const a=g.pts[j],b=g.pts[(j+1)%g.N];
      for(let x=Math.floor(Math.min(a.x,b.x)/CELL);x<=Math.floor(Math.max(a.x,b.x)/CELL);x++)
      for(let y=Math.floor(Math.min(a.y,b.y)/CELL);y<=Math.floor(Math.max(a.y,b.y)/CELL);y++){
        const key=x+','+y;let list=q.get(key);
        if(!list){list=[];q.set(key,list);}list.push(j);
      }
    }
    grids.set(g,q);return q;
  }
  function closeToOrigin(g,k,width){
    const limit=(width/2+6)**2;
    const i=k.lastIdx|0;
    for(let j=-22;j<=22;j++)if(segment(g,mod(i+j,g.N),k.x,k.y).d2<=limit)return true;
    return false;
  }
  function restore(g,k,width){
    const wasDetached=Boolean(k.qkFreeFlight);
    k.qkFreeFlight=k.flyH>0&&!k.onSc&&!k.air&&!closeToOrigin(g,k,width)?{origin:mod(k.lastIdx|0,g.N)}:null;
    if(k.qkFreeFlight)k.qkVoid=true;
    else if(wasDetached)k.qkVoid=false;
    k.qkFlightLanding=null;
  }
  function landing(g,k,width,gapBit){
    const origin=k.qkFreeFlight.origin,data=grid(g),ground=g.pts[origin].h;
    const limit2=(width/2-11)**2, max=Math.round(Math.min(g.N*MAX_FRACTION,MAX_ARC*g.N/g.len));
    const cellX=Math.floor(k.x/CELL),cellY=Math.floor(k.y/CELL),facing=[Math.cos(k.a),Math.sin(k.a)];
    let pick=null;
    for(let cx=cellX-1;cx<=cellX+1;cx++)for(let cy=cellY-1;cy<=cellY+1;cy++){
      for(const j of data.get(cx+','+cy)||[]){
        const p=segment(g,j,k.x,k.y);
        // Match the signed distance used by lap and checkpoint accounting.
        const advance=mod(p.i-origin+g.N/2,g.N)-g.N/2;
        if(p.d2>limit2||advance< -8||advance>max||g.pts[p.i].z&gapBit)continue;
        const road=g.pts[p.i], delta=p.h-ground, a=facing[0]*road.tx+facing[1]*road.ty;
        if(a<.05||delta>Math.max(20,k.flyH+11)||delta< -95||k.flyH>Math.max(LAND_CLEARANCE,delta+LAND_CLEARANCE))continue;
        // Prefer the surface immediately below the kart rather than a lower overpass.
        const score=p.d2+Math.max(0,k.flyH-delta)*4;
        if(!pick||score<pick.score)pick={...p,score,delta:advance};
      }
    }
    return pick;
  }
  function step(g,k,width,rising,gapBit){
    if(k.onSc||k.air||k.hopT>0){k.qkFreeFlight=null;return false;}
    if(!k.qkFreeFlight){
      if(k.flyH<LEAVE_HEIGHT||closeToOrigin(g,k,width))return false;
      k.qkFreeFlight={origin:mod(k.lastIdx|0,g.N)};
    }
    k.onRail=false;k.railT=0;k.qkVoid=true;
    if(rising)return true;
    const road=landing(g,k,width,gapBit);
    if(road){
      k.qkFlightLanding={i:road.i,d:Math.sqrt(road.d2),delta:road.delta};
      k.qkFreeFlight=null;k.qkVoid=false;k.flyH=0;k.flyRise=false;
      return true;
    }
    if(k.flyH<=0){
      // Grounded off-track: keep the validated take-off index for the usual fall/respawn.
      const origin=k.qkFreeFlight.origin;
      k.qkFreeFlight=null;k.qkFlightLanding=null;k.flyH=0;k.v=0;k.qkSafeI=origin;k.qkEdgeFall=true;k.fell=1;
    }
    return true;
  }
  return Object.freeze({step,landing,restore});
});

