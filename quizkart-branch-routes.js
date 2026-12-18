/* Adapt optional surveyed guide points to Quiz Kart's existing shortcut lanes. */
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.QuizKartBranchRoutes=api;
})(globalThis,()=>{
  'use strict';
  const mod=(n,m)=>(n%m+m)%m;
  const near=(i,j,n)=>Math.min(mod(i-j,n),mod(j-i,n));
  const clamp=(a,min,max)=>Math.max(min,Math.min(max,a));
  const norm=(a,b)=>Math.hypot(b.x-a.x,b.y-a.y);
  function spline(points){
    const out=[];
    for(let i=0;i<points.length-1;i++){
      const a=points[Math.max(0,i-1)],b=points[i],c=points[i+1],d=points[Math.min(points.length-1,i+2)];
      for(let j=0;j<8;j++){
        const t=j/8,tt=t*t,ttt=tt*t;
        const sat=k=>(2*b[k]+(-a[k]+c[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*tt+(-a[k]+3*b[k]-3*c[k]+d[k])*ttt)/2;
        out.push({x:sat('x'),y:sat('y'),h:sat('h')});
      }
    }
    return [...out,points.at(-1)];
  }
  function compile(spec,main,k){
    const {N,pts:line,len:mainLen}=main;
    const iA=Math.round(spec.a*N)%N,iB=Math.round(spec.b*N)%N,span=mod(iB-iA,N);
    if(spec.ctrl?.length<3||span<=0||span>N*.45)return null;
    const ctrl=spec.ctrl.map(([x,y,h])=>({x:x*1.1,y:y*1.1,h:Math.max(0,h)}));
    ctrl[0]={...line[iA]};ctrl[ctrl.length-1]={...line[iB]};
    const raw=spline(ctrl), cum=[0];
    for(let i=1;i<raw.length;i++)cum.push(cum[i-1]+norm(raw[i-1],raw[i]));
    const len=cum.at(-1),count=Math.max(8,Math.round(len/8)),step=len/count;
    const pts=[];
    for(let j=0,i=1;j<=count;j++){
      const s=j*step;while(i<raw.length-1&&cum[i]<s)i++;
      const f=clamp((s-cum[i-1])/(cum[i]-cum[i-1]||1),0,1);
      const mix=k=>raw[i-1][k]+f*(raw[i][k]-raw[i-1][k]);
      pts.push({x:mix('x'),y:mix('y'),h:Math.max(0,mix('h'))});
    }
    let rampI0=-1,lipI=-1,holeEnd=-1;
    if(Number.isFinite(spec.ramp)){
      rampI0=Math.round(count*spec.ramp);
      lipI=rampI0+Math.round(85/step);
      holeEnd=lipI+Math.round(125/step);
      for(let i=rampI0;i<=lipI;i++)pts[i].h+=36*(i-rampI0)/(lipI-rampI0);
    }
    for(let i=0;i<=count;i++){
      const a=pts[Math.max(0,i-1)],b=pts[Math.min(count,i+1)],d=norm(a,b)||1;
      const tx=(b.x-a.x)/d,ty=(b.y-a.y)/d;
      Object.assign(pts[i],{tx,ty,nx:-ty,ny:tx,ang:Math.atan2(ty,tx)});
    }
    const mouth=Math.min(Math.round(116/step),Math.floor(count/6));
    const entrance=Math.min(Math.round(280/step),Math.floor(count/3));
    const side=Math.sign((pts[mouth].x-pts[0].x)*line[iA].nx+(pts[mouth].y-pts[0].y)*line[iA].ny)||1;
    // Equal start/end progress on every route. Intermediate rankings advance
    // monotonically along the route, never by nearest overlapping main-road point.
    const map=pts.map((_,i)=>(iA+Math.round(span*i/count))%N);
    return {pts,N:pts.length,iA,iB,span,mouthA:mouth,mouthB:count-mouth,W:spec.w,
      rampI0,lipI,holeEnd,step,len,map,side,type:'route',k,route:true,entrance,
      approach:Math.ceil(360*N/mainLen),name:spec.name,respawnI:Math.max(1,mouth+1)};
  }
  function candidate(kart,sc,main,nearest,isBot){
    if(!sc.route)return null;
    const n=main.N,center=nearest.i;
    const atStart=near(kart.lastIdx??center,sc.iA,n)<=sc.approach;
    const atEnd=near(kart.lastIdx??center,sc.iB,n)<=sc.approach;
    if(!atStart&&!atEnd)return null;
    const h=main.pts[center].h;
    let best=null;
    function check(first,last){
      for(let i=first;i<=last;i++){
        const p=sc.pts[i],dx=kart.x-p.x,dy=kart.y-p.y,d=Math.hypot(dx,dy);
        const along=dx*p.tx+dy*p.ty;
        if(i===first&&along<-sc.step*.55||i===last&&along>sc.step*.55)continue;
        if(d>(sc.W/2+(isBot?-8:12))||Math.abs(p.h-h)>66||d+8>=nearest.d||best&&d>=best.d)continue;
        if(Math.abs(Math.cos(kart.a-p.ang))<.36)continue;
        best={i,d,lat:(kart.x-p.x)*p.nx+(kart.y-p.y)*p.ny,p,sc};
      }
    }
    if(atStart)check(8,sc.entrance);
    if(atEnd)check(sc.N-1-sc.entrance,sc.N-9);
    return best;
  }
  const indexFromFlags=f=>((f&0x400)?1:0)|((f&0x2000)?2:0);
  const indexFlags=i=>((i&1)?0x400:0)|((i&2)?0x2000:0);
  return Object.freeze({compile,candidate,indexFromFlags,indexFlags});
});
