/* Deterministic Kalimari crossing. Geometry and clock are shared by rendering and physics. */
((root,factory)=>{
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.QuizKartKalimariTrain=api;
})(globalThis,()=>{
  'use strict';
  const rails=[[1624,1648],[1613,1649],[1458,1674],[1143,1722],[1098,1726],[1060,1725],[1023,1724],[976,1721],[939,1715],[907,1709],[875,1700],[838,1689],[806,1675],[777,1662],[747,1644],[719,1626],[694,1604],[669,1584],[642,1560],[622,1535],[602,1507],[579,1475],[562,1439],[547,1410],[522,1344],[499,1281],[486,1214],[475,1147],[478,1078],[484,1012],[499,949],[520,897],[547,836],[584,779],[627,727],[677,681],[737,642],[801,608],[875,577],[956,557],[1040,540],[1114,531],[2070,378],[2142,365],[2229,351],[2310,348],[2393,355],[2464,364],[2533,387],[2588,416],[2654,451],[2702,495],[2747,544],[2781,587],[2818,642],[2844,709],[2865,769],[2878,839],[2885,903],[2885,973],[2882,1040],[2866,1109],[2849,1181],[2822,1239],[2786,1301],[2741,1351],[2693,1398],[2635,1435],[2568,1472],[2495,1501],[2414,1521],[2333,1535],[2255,1549],[1777,1622],[1643,1646]];
  const ID='n64-kalimari-desert',SPEED=315,STOP=62,WARN=2.05,CLEARANCE=30;
  const cars=[{offset:0,len:106,w:53,color:0xb32d3e},{offset:115,len:96,w:54,color:0x334766},{offset:222,len:96,w:54,color:0x386454}];
  const ahead=cars[0].len/2,tail=cars.at(-1).offset+cars.at(-1).len/2;
  const wrap=(s,len)=>(s%len+len)%len;
  const cr=(ax,ay,bx,by)=>ax*by-ay*bx;
  function build(id,main,width=210){
    if(id!==ID)return null;
    const seg=[],crossings=[];
    let length=0;
    for(let j=0;j<rails.length;j++){
      const [px,py]=rails[j],[qx,qy]=rails[(j+1)%rails.length],x=px*1.1,y=py*1.1,dx=(qx-px)*1.1,dy=(qy-py)*1.1,d=Math.hypot(dx,dy);
      seg.push({x,y,dx,dy,d,s:length});
      for(let i=0;i<main.length;i++){
        const a=main[i],b=main[(i+1)%main.length],rx=b.x-a.x,ry=b.y-a.y,rlen=Math.hypot(rx,ry),cross=cr(dx,dy,rx,ry);
        if(Math.abs(cross)<d*rlen*.28)continue;
        const u=cr(a.x-x,a.y-y,rx,ry)/cross,v=cr(a.x-x,a.y-y,dx,dy)/cross;
        if(u<0||u>=1||v<0||v>=1)continue;
        if(crossings.some(q=>Math.abs(q.s-(length+u*d))<30))continue;
        const tx=rx/rlen,ty=ry/rlen;
        crossings.push({x:x+u*dx,y:y+u*dy,h:a.h+(b.h-a.h)*v,tx,ty,nx:-ty,ny:tx,s:length+u*d,
          // Bound the projection of the full road corridor onto the tracks, including the car body.
          railSpan:Math.min(185,(width/2+27)/Math.abs(cross/(d*rlen))),roadHalf:width/2+38});
      }
      length+=d;
    }
    // Start on the far side of the loop. Same phase in replay, tournament and reconnect.
    return {seg,crossings,length,speed:SPEED,txStart:length*.303};
  }
  function head(g,t){return wrap(g.txStart+Math.max(0,Number.isFinite(t)?t:0)*SPEED,g.length);}
  function state(g,c,t){
    const delta=wrap(c.s-head(g,t),g.length),past=g.length-delta;
    const lead=c.railSpan+ahead+CLEARANCE,after=c.railSpan+tail+CLEARANCE;
    const occupied=delta<=lead||past<=after;
    return {occupied,warning:occupied||delta-lead<=WARN*SPEED,eta:Math.max(0,(delta-lead)/SPEED)};
  }
  function sample(g,s){
    s=wrap(s,g.length);
    let i=0,j=g.seg.length-1;
    while(i<j){const m=Math.ceil((i+j)/2);if(g.seg[m].s<=s)i=m;else j=m-1;}
    const p=g.seg[i],f=(s-p.s)/p.d,x=p.x+p.dx*f,y=p.y+p.dy*f;
    let h=0;
    for(const c of g.crossings){const d=Math.min(wrap(s-c.s,g.length),wrap(c.s-s,g.length));h=Math.max(h,c.h*Math.max(0,1-d/245));}
    return {x,y,h,a:Math.atan2(p.dy,p.dx)};
  }
  function nearby(c,x,y){
    return {u:(x-c.x)*c.tx+(y-c.y)*c.ty,v:(x-c.x)*c.nx+(y-c.y)*c.ny};
  }
  function warn(g,x,y,t){
    for(const c of g.crossings){const p=nearby(c,x,y);if(Math.abs(p.u)>530||Math.abs(p.v)>c.roadHalf+36)continue;
      const s=state(g,c,t);if(s.warning)return s;}
    return null;
  }
  function brake(g,k,t,dt){
    const v=k.v;if(!Number.isFinite(v)||!v||!Number.isFinite(t))return false;
    const a=k.mvA??k.a,dx=Math.cos(a)*Math.sign(v),dy=Math.sin(a)*Math.sign(v);
    let speed=Math.abs(v);
    for(const c of g.crossings){
      const p=nearby(c,k.x,k.y),u=Math.abs(p.u),dot=dx*c.tx+dy*c.ty;
      if(u<STOP-.25||u>575||Math.abs(p.v)>c.roadHalf||dot*p.u>=0||Math.abs(dot)<.13||!state(g,c,t).occupied)continue;
      const remaining=Math.max(0,u-STOP);
      // Braking envelope plus swept-step cap: never place a kart or move it backwards.
      speed=Math.min(speed,Math.sqrt(2*1100*remaining),remaining/(Math.max(.005,dt)*Math.abs(dot)));
    }
    if(speed===Math.abs(v))return false;
    k.v=Math.sign(v)*speed;return true;
  }
  function blocksReport(g,k,x,y,t){
    if(!Number.isFinite(t))return false;
    for(const c of g.crossings){
      const a=nearby(c,k.x,k.y),b=nearby(c,x,y);
      if(Math.abs(a.u)<STOP-.25||Math.abs(a.u)>650||Math.abs(b.v)>c.roadHalf||
        Math.sign(a.u)*b.u>=STOP-.3||Math.abs(a.v)>c.roadHalf+22)continue;
      if(state(g,c,t).occupied)return true;
    }
    return false;
  }
  function rails2D(ctx){
    ctx.save();ctx.beginPath();
    for(let i=0;i<rails.length;i++){const [x,y]=rails[i];i?ctx.lineTo(x*1.1,y*1.1):ctx.moveTo(x*1.1,y*1.1);}
    ctx.closePath();ctx.lineWidth=29;ctx.strokeStyle='#7b5045';ctx.stroke();
    ctx.lineWidth=18;ctx.strokeStyle='#424959';ctx.stroke();
    ctx.setLineDash([2,19]);ctx.lineWidth=23;ctx.strokeStyle='#af8e71';ctx.stroke();ctx.restore();
  }
  function draw2D(ctx,g,t){
    const s=head(g,t);
    for(const c of g.crossings){
      const light=state(g,c,t),color=light.occupied?'#fa5a55':light.warning?'#ffd15c':'#a8e58d';
      ctx.save();ctx.translate(c.x,c.y);ctx.rotate(Math.atan2(c.ty,c.tx));
      ctx.fillStyle=color;
      for(const p of [-1,1]){ctx.beginPath();ctx.arc(p*STOP,p*(c.roadHalf-17),9,0,Math.PI*2);ctx.fill();}
      if(light.warning){ctx.strokeStyle=color;ctx.lineWidth=4;ctx.setLineDash([12,7]);ctx.beginPath();
        for(const p of [-1,1]){ctx.moveTo(p*STOP,-c.roadHalf+30);ctx.lineTo(p*STOP,c.roadHalf-30);}ctx.stroke();}
      ctx.restore();
    }
    cars.forEach((car,i)=>{
      const p=sample(g,s-car.offset);
      ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a);
      ctx.fillStyle='#221e23';ctx.fillRect(-car.len/2-3,-car.w/2-3,car.len+6,car.w+6);
      ctx.fillStyle=i===0?'#b32d3e':i===1?'#334766':'#386454';ctx.fillRect(-car.len/2,-car.w/2,car.len,car.w);
      ctx.fillStyle='#e7d4b0';ctx.fillRect(-car.len/2+8,-car.w*.30,car.len-16,car.w*.60);
      if(i===0){ctx.fillStyle='#2f3039';ctx.fillRect(7,-10,33,20);ctx.fillStyle='#ffd469';ctx.fillRect(car.len/2-7,-9,8,18);}
      ctx.restore();
    });
  }
  // Interpolate visually and converge to existing race time on pause/rejoin; no network fields.
  function renderClock(memory,snap,now){
    const target=Number.isFinite(snap?.rt)?snap.rt:0;
    const running=snap?.ph==='race'&&!snap.pause;
    if(!running||!memory.init||target+.35<memory.target||target>memory.t+.45){memory.init=true;memory.t=target;}
    else memory.t=Math.max(memory.t,Math.min(target+.11,memory.t+Math.max(0,Math.min(.1,(now-memory.now)/1000))+Math.min(.03,Math.max(0,target-memory.t)*.2)));
    memory.now=now;memory.target=target;return memory.t;
  }
  function draw3D(T,scene,scale,g){
    if(!g)return;
    const root=new T.Group(), boxGeo=new T.BoxGeometry(1,1,1);
    root.name='QK Kalimari train';
    const materials=new Map(),models=[],signals=[];
    function box(parent,x,y,z,w,h,d,color){
      if(!materials.has(color))materials.set(color,new T.MeshLambertMaterial({color}));
      const m=new T.Mesh(boxGeo,materials.get(color));m.position.set(x,y,z);m.scale.set(w,h,d);parent.add(m);return m;
    }
    cars.forEach((car,i)=>{
      const group=new T.Group();group.name=i?'Kalimari wagon':'Kalimari locomotive';root.add(group);models.push(group);
      const l=car.len*scale,w=car.w*scale;
      box(group,0,.25,0,l,.42,w*.82,0x342c35);
      box(group,0,.84,0,l,1.02,w,car.color);
      box(group,0,1.43,0,l*.88,.20,w*1.05,0xc4a77e);
      for(const x of [-.34,.34])for(const side of [-1,1])box(group,x*l,.25,side*w*.47,l*.15,.50,.19,0x241f27);
      if(i===0){
        box(group,l*.23,1.35,0,l*.41,.61,w*.56,0x333343);
        box(group,l*.31,1.77,0,.31,.41,.31,0x362c32);
        box(group,l*.50,1.14,0,.15,.32,.35,0xffd469);
        box(group,-l*.28,1.18,0,l*.20,.42,w*1.01,0xd2dfdf);
      }else for(const x of [-.28,0,.28])box(group,x*l,1.02,0,l*.15,.37,w*1.02,0xcce0d1);
    });
    for(const c of g.crossings){
      const lights=[];
      for(const sign of [-1,1]){
        const angle=Math.atan2(c.ty,c.tx);
        const x=(c.x+sign*(c.roadHalf+13)*c.nx+sign*STOP*c.tx)*scale;
        const y=(c.y+sign*(c.roadHalf+13)*c.ny+sign*STOP*c.ty)*scale;
        const pole=new T.Group();pole.position.set(x,c.h*scale,y);pole.rotation.y=-angle;root.add(pole);
        box(pole,0,.97,0,.12,1.94,.12,0x393642);
        box(pole,0,1.84,0,.26,.70,.64,0x302d37);
        const bulb=box(pole,0,1.85,0,.29,.28,.32,0xffffff);
        bulb.material=new T.MeshBasicMaterial({color:0x93ce76});lights.push(bulb);
      }
      signals.push(lights);
    }
    root.userData.update=t=>{
      const s=head(g,t);
      models.forEach((m,i)=>{
        const p=sample(g,s-cars[i].offset);
        m.position.set(p.x*scale,p.h*scale+.12,p.y*scale);m.rotation.y=-p.a;
      });
      g.crossings.forEach((c,i)=>{
        const light=state(g,c,t),color=light.occupied?0xff5147:light.warning?0xffcc54:0x93ce76;
        for(const bulb of signals[i])bulb.material.color.setHex(color);
      });
    };
    root.userData.update(0);scene.userData.qkKalimariTrain=root.userData.update;scene.add(root);
  }
  return Object.freeze({rails,build,head,sample,state,brake,blocksReport,warn,rails2D,draw2D,draw3D,renderClock,STOP,WARN});
});
