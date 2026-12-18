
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
    if(spec.airOnly)return compileAir(spec,main,k);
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
    // Split crossing routes vertically. Ease in and out without moving the join.
    if(spec.overpass){
      const [start,topA,topB,end,height]=spec.overpass;
      const ease=v=>{v=clamp(v,0,1);return v*v*(3-2*v);};
      for(let j=1;j<count;j++){
        const t=j/count;pts[j].h+=height*ease((t-start)/(topA-start))*ease((end-t)/(end-topB));
      }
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
    // 2D junction paint and 3D curb cut-outs share the same overlap extent.
    // Restrict it to the adjoining deck; a bridge above a road is not a junction.
    function overlap(j){
      const p=pts[j],i=map[j],width=(main.width||210)/2+spec.w/2+20;
      for(let k=-42;k<=42;k++){
        const q=line[mod(i+k,N)];
        if(Math.abs(p.h-q.h)<38&&norm(p,q)<width)return true;
      }
      return false;
    }
    let joinA=0,joinB=count;
    for(let j=0;j<=count*.43&&overlap(j);j++)joinA=j;
    for(let j=count;j>=count*.57&&overlap(j);j--)joinB=j;
    return {pts,N:pts.length,iA,iB,span,mouthA:mouth,mouthB:count-mouth,joinA:Math.max(mouth+3,joinA),joinB:Math.min(count-mouth-3,joinB),W:spec.w,
      rampI0,lipI,holeEnd,step,len,map,side,type:'route',k,route:true,entrance,
      approach:Math.ceil(360*N/mainLen),name:spec.name,respawnI:Math.max(1,mouth+1)};
  }
  // An optional marked launch to another real road deck. This is not a road
  // branch: the centreline exists only to map position, flight height and race progress.
  function compileAir(spec,main,k){
    const {N,pts:road,len:mainLen}=main;
    const iA=Math.round(spec.a*N),iB=Math.round(spec.b*N),span=iB-iA;
    if(iA<1||iB>=N-1||span<N*.035||span>N*.18)return null;
    const entry=road[iA],exit=road[iB],offset=spec.offset;
    const start={x:entry.x+entry.nx*offset,y:entry.y+entry.ny*offset,h:entry.h};
    const landingOffset=clamp(spec.landingOffset||0,-72,72);
    const end={x:exit.x+exit.nx*landingOffset,y:exit.y+exit.ny*landingOffset,h:exit.h};
    const length=norm(start,end),tx=(end.x-start.x)/length,ty=(end.y-start.y)/length,nx=-ty,ny=tx;
    if(length<250||length>1100||length/(mainLen*span/N)>.70||entry.h-exit.h<24)return null;
    if(tx*entry.tx+ty*entry.ty<.77||tx*exit.tx+ty*exit.ty<.77)return null;
    const count=Math.ceil(length/8),ang=Math.atan2(ty,tx);
    const pts=Array.from({length:count+1},(_,i)=>{
      const t=i/count;
      return {x:start.x+(end.x-start.x)*t,y:start.y+(end.y-start.y)*t,
        h:start.h+(end.h-start.h)*t+Math.sin(Math.PI*t)*spec.apex,tx,ty,nx,ny,ang};
    });
    // Reject overlaps with other decks in mid-air. The approach/landing
    // footprints are intentionally on their ordinary roadway.
    for(let i=Math.floor(count*.18);i<=count*.82;i+=3){
      const p=pts[i];
      for(let j=0;j<N;j+=3){
        if(Math.abs(iA-j)<30||Math.abs(iB-j)<30)continue;
        if(norm(p,road[j])<125&&p.h-road[j].h<42)return null;
      }
    }
    return {airOnly:true,type:'air-shortcut',k,pts,N:pts.length,iA,iB,span,len:length,
      map:pts.map((_,i)=>iA+Math.round(span*i/count)),W:68,step:length/count,lipI:-1,
      entrance:0,mouthA:0,mouthB:count,approach:Math.ceil(150*N/mainLen),
      offset,landingOffset,entry,exit,start,end,tx,ty,nx,ny,ang,name:spec.name,respawnI:0};
  }
  function tryAirLaunch(k,oldX,oldY,sc,inp){
    if(!sc?.airOnly||k.onSc||k.air||k.hopT>0||k.flyH>0||k.fell||!(inp&1)||k.v<215)return false;
    if(Math.abs(k.lastIdx-sc.iA)>sc.approach||Math.cos(k.a-sc.ang)<.83)return false;
    const p=sc.entry,u0=(oldX-p.x)*p.tx+(oldY-p.y)*p.ty,u1=(k.x-p.x)*p.tx+(k.y-p.y)*p.ty;
    if(!(u0<0&&u1>=0&&u1-u0<30))return false;
    const f=-u0/(u1-u0),x=oldX+(k.x-oldX)*f,y=oldY+(k.y-oldY)*f;
    const lat=(x-p.x)*p.nx+(y-p.y)*p.ny;
    if(Math.abs(lat-sc.offset)>30)return false;
    // Normal forward launch; no ability to attach from the void or a later road.
    k.onSc=true;k.scK=sc.k;k.scI=0;k.air=1;k.hopT=0;k.flyH=0;k.fell=0;
    k.x=x;k.y=y;k.v=Math.max(291,k.v);
    return true;
  }
  function stepAir(k,sc,dt){
    if(!sc?.airOnly||!k.onSc)return false;
    if(!k.air||k.fell){k.onSc=false;k.air=0;k.fell=1;return true;}
    const dx=k.x-sc.start.x,dy=k.y-sc.start.y;
    const along=dx*sc.tx+dy*sc.ty,side=dx*sc.nx+dy*sc.ny;
    if(!Number.isFinite(along+side)||along<-46||along>sc.len+22||Math.abs(side)>84){
      k.onSc=false;k.air=0;k.fell=1;return true;
    }
    // Hold the exact terminal branch index for one tick so the normal
    // checkpoint crossing and snapshot mapping update lastIdx before release.
    if(along>=sc.len-.01){
      k.x=sc.end.x;k.y=sc.end.y;k.air=0;k.onSc=false;k.scI=0;
      k.a=k.mvA=sc.exit.ang;
      k.epoch=(k.epoch|0)+1;k.repT=null;
      return true;
    }
    const speed=clamp(k.v||0,291,460),s=Math.min(sc.len,Math.max(0,along)+speed*dt);
    const t=s/sc.len,lat=s===sc.len?0:side*Math.exp(-dt*3.3);
    k.x=sc.start.x+sc.tx*s+sc.nx*lat;k.y=sc.start.y+sc.ty*s+sc.ny*lat;
    const delta=Math.atan2(Math.sin(sc.exit.ang-sc.ang),Math.cos(sc.exit.ang-sc.ang));
    k.a=k.mvA=sc.ang+delta*Math.max(0,t-.75)*4;
    k.scI=Math.min(sc.N-1,Math.round(s/sc.step));k.v=speed;
    return true;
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
    // A forward kart on the main road must not attach to a branch exit.
    // Use travel direction so reversing into an exit still works.
    const forward=Math.cos(kart.a-main.pts[center].ang)*(kart.v<0?-1:1);
    if(atStart&&forward>0)check(8,sc.entrance);
    if(atEnd&&forward<0)check(sc.N-1-sc.entrance,sc.N-9);
    return best;
  }
  const indexFromFlags=f=>((f&0x400)?1:0)|((f&0x2000)?2:0);
  const indexFlags=i=>((i&1)?0x400:0)|((i&2)?0x2000:0);
  function hint(sc, mainIndex){
    if(!sc?.route||!Number.isInteger(mainIndex))return undefined;
    const first=sc.map[0],last=sc.map.at(-1);
    if(first>=last||mainIndex<first-6||mainIndex>last+6)return undefined;
    return clamp(Math.round((mainIndex-first)/(last-first)*(sc.N-1)),0,sc.N-1);
  }
  return Object.freeze({compile,candidate,hint,indexFromFlags,indexFlags,tryAirLaunch,stepAir});
});

