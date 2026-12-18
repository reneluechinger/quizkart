/* Quiz Kart original low-poly obstacles driven by the existing authoritative race clock. */
((root,factory)=>{
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.QuizKartTrackInteractions=api;
})(globalThis,()=>{
  'use strict';
  // f/arc distance, signed lateral position, period, phase offset, sweep in world units.
  const specs={
    'n64-luigi-raceway':     [['balloon',.215,-60,8,0,17]],
    'n64-moo-moo-farm':       [['mole',.365,50,4.4,0,0],['mole',.411,-48,5.5,1.1,0],['mole',.472,20,4.9,2,0]],
    'n64-koopa-troopa-beach': [['crab',.484,-18,6.2,0,55],['crab',.531,24,7.4,2,51]],
    'n64-toads-turnpike':     [['van',.139,-53,9.6,1.3,680],['truck',.294,52,10.4,5.2,750],['van',.622,-51,9.1,4.4,710],['truck',.751,52,11.1,8,720]],
    'n64-frappe-snowland':    [['snow',.531,58,0,0,0],['snow',.591,-55,0,0,0],['snow',.634,22,0,0,0]],
    'n64-choco-mountain':     [['rock',.374,0,7.8,0,118],['rock',.451,0,9.1,3,118]],
    'n64-mario-raceway':      [['plant',.367,-45,4.9,0,23],['plant',.701,50,6,2,21]],
    'n64-sherbet-land':       [['penguin',.311,0,7.6,0,70],['penguin',.551,12,8.8,3,64],['penguin',.685,-9,6.8,4,68]],
    'n64-royal-raceway':      [['plant',.297,56,5.9,1,24],['plant',.795,-58,6.4,0,24]],
    'n64-bowsers-castle':     [['crusher',.459,-49,5.8,0,0],['crusher',.517,47,6.4,1.8,0],['crusher',.594,-42,5.4,2.1,0]],
    'n64-dk-jungle-parkway':  [['seed',.409,40,5.8,0,54],['seed',.700,-42,6.5,2,52]],
    'n64-yoshi-valley':       [['egg',.562,0,7.8,0,68]],
    'n64-banshee-boardwalk':  [['bat',.478,0,6.4,0,88],['bat',.543,0,7.7,2.2,85]],
    'n64-rainbow-road':       [['orb',.553,0,8.5,0,68],['orb',.714,0,9.1,4,70]]
  };
  // width and length are half-extents in track units. All objects leave an outside line.
  const shapes={
    balloon:[22,22,0x81dce3,'🎈 Turbo-Ballon'],mole:[20,20,0x8b492a,'Maulwürfe'],
    crab:[19,24,0xed6e54,'Krabben'],van:[47,24,0x4d97bf,'Verkehr'],truck:[64,29,0xdf9b53,'Verkehr'],
    snow:[24,24,0xe7f6ff,'Schneemänner'],rock:[27,26,0x8d7265,'Rollende Felsen'],plant:[26,21,0xdc6547,'Schnapp-Pflanzen'],
    penguin:[22,20,0x494974,'Pinguine'],crusher:[27,32,0x8f8291,'Fallende Steinblöcke'],seed:[15,17,0xbd8b4b,'Dschungelfrüchte'],
    egg:[33,28,0xf5e4ae,'Rollendes Ei'],bat:[18,22,0x824daa,'Fledermäuse'],orb:[24,23,0xc370ec,'Sternwächter']
  };
  const tau=Math.PI*2,wrap=(a,n)=>((a%n)+n)%n,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  const smooth=(a,b,x)=>{const u=clamp((x-a)/(b-a),0,1);return u*u*(3-2*u);};
  const circular=(a,b,n)=>Math.abs(wrap(a-b+n/2,n)-n/2);
  function build(id,pts,width=210){
    if(!specs[id]||!pts?.length)return undefined;
    const segments=pts.length, step=Math.hypot(pts[1].x-pts[0].x,pts[1].y-pts[0].y)||6;
    const shifted=specs[id].map(([type,f,side,period,phase,span])=>{
      const [length,radius,color,label]=shapes[type];
      return {type,f:f*segments,side,period,phase,span,length,radius,color,label};
    });
    return {id,pts,width,segments,step,entries:shifted,lastTime:NaN,positions:[]};
  }
  function state(g,o,t){
    const type=o.type, u=o.period?wrap((t+o.phase)/o.period,1):0, a=u*tau;
    let f=o.f,side=o.side,vertical=0,live=true,signal=false;
    if(type==='truck'||type==='van'){
      // Linear, repeatable traffic. Fade while merging, never collide with a hidden vehicle.
      f+=(u-.5)*o.span/g.step;live=u>.07&&u<.93;signal=live;
    }else if(type==='rock'||type==='seed'){
      side+=(2*u-1)*o.span;
      vertical=type==='seed'?Math.max(0,45-100*u):Math.max(0,75-220*u);
      live=u>.08&&u<.90&&vertical<31; signal=u<.32;
    }else if(type==='crusher'){
      vertical=97*(1-smooth(.27,.39,u)+smooth(.64,.84,u));
      live=vertical<23;signal=u>.12&&u<.67;
    }else if(type==='mole'){
      const out=smooth(.17,.33,u)*(1-smooth(.65,.83,u));
      vertical=-30+30*out;live=out>.65;signal=u>.12&&u<.80;
    }else if(type==='plant'){
      const reach=smooth(.22,.42,u)*(1-smooth(.63,.81,u));
      side-=Math.sign(side)*reach*o.span;live=reach>.66;signal=u>.16&&u<.74;
    }else if(type==='balloon'){
      side+=Math.sin(a)*o.span;vertical=25+20*Math.sin(a+.8);live=vertical<22;
    }else{
      side+=Math.sin(a)*o.span;
      if(type==='bat'){vertical=31+24*Math.cos(a);live=vertical<39;signal=live;}
      if(type==='orb'){vertical=7+15*(.5+.5*Math.cos(a*2));signal=true;}
    }
    const ix=wrap(Math.floor(f),g.segments), p=g.pts[ix], q=g.pts[(ix+1)%g.segments], l=f-Math.floor(f);
    const dir=Math.atan2(q.y-p.y,q.x-p.x),nx=-Math.sin(dir),ny=Math.cos(dir);
    return {type,ix,x:p.x+(q.x-p.x)*l+nx*side,y:p.y+(q.y-p.y)*l+ny*side,
      h:p.h+(q.h-p.h)*l,dir,vertical,live,signal,length:o.length,radius:o.radius,color:o.color,label:o.label,
      visible:type==='van'||type==='truck'?live:type==='seed'||type==='rock'?u<.91:true};
  }
  function at(g,t){
    if(t!==g.lastTime){g.positions=g.entries.map(o=>state(g,o,t));g.lastTime=t;}
    return g.positions;
  }
  function contains(o,x,y,margin=0){
    const dx=x-o.x,dy=y-o.y,c=Math.cos(o.dir),s=Math.sin(o.dir);
    return (Math.abs(dx*c+dy*s)<o.length+margin)&&(Math.abs(dy*c-dx*s)<o.radius+margin);
  }
  function deck(g,o,k){
    return !k.onSc&&(k.lastIdx==null||circular(o.ix,k.lastIdx,g.segments)*g.step<460)&&(!k.flyH||k.flyH<34);
  }
  function drive(g,k,t,dt,heading){
    if(!Number.isFinite(t)||!Number.isFinite(k.v)||!k.v||k.air||k.hopT>0)return false;
    const angle=Number.isFinite(heading)?heading:k.a, ox=k.x+Math.cos(angle)*k.v*dt,oy=k.y+Math.sin(angle)*k.v*dt;
    let speed=k.v, touched=false;
    for(const o of at(g,t)){
      if(!o.live||!deck(g,o,k)||!contains(o,ox,oy,10))continue;
      if(o.type==='balloon') {
        if(speed>0&&speed<335){speed=335;touched=true;}
      } else {
        // A brush slows, rather than teleporting, pinning or spinning a kart.
        const cap=o.type==='crusher'?90:o.type==='truck'?106:132;
        if(Math.abs(speed)>cap){speed=Math.sign(speed)*cap;touched=true;}
      }
    }
    if(touched)k.v=speed;
    return touched;
  }
  function blocksReport(g,k,x,y,v,t){
    if(!Number.isFinite(t)||k.air||k.hopT>0||k.flyH>33)return false;
    const dx=x-k.x,dy=y-k.y,span=Math.hypot(dx,dy),n=clamp(Math.ceil(span/16),1,14);
    for(const o of at(g,t)){
      if(!o.live||o.type==='balloon'||!deck(g,o,k)||Math.abs(v)<=150&&span<=31)continue;
      for(let i=0;i<=n;i++){
        if(contains(o,k.x+dx*i/n,k.y+dy*i/n,6))return true;
      }
    }
    return false;
  }
  function warning(g,x,y,t){
    let best=null,d0=330*330;
    for(const o of at(g,t)){
      if(o.type==='balloon'||!o.visible||(!o.signal&&!o.live))continue;
      const dx=o.x-x,dy=o.y-y,d=dx*dx+dy*dy;
      if(d<d0){d0=d;best=o;}
    }
    return best?'⚠ '+best.label:'';
  }
  const hex=c=>'#'+c.toString(16).padStart(6,'0');
  function circle(ctx,x,y,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill();}
  function draw2D(ctx,g,t){
    for(const o of at(g,t)){
      if(!o.visible)continue;
      ctx.save();ctx.translate(o.x,o.y);ctx.rotate(o.dir);
      if(o.signal||o.type==='mole'||o.type==='crusher'){
        ctx.strokeStyle=o.live?'#ffb175':'#ffda55';ctx.lineWidth=2.6;ctx.setLineDash([5,5]);
        ctx.strokeRect(-o.length-7,-o.radius-7,2*o.length+14,2*o.radius+14);
        ctx.setLineDash([]);
      }
      if(o.type==='mole'&&o.vertical< -24){ctx.restore();continue;}
      const lift=-Math.max(0,o.vertical)*.19;
      ctx.translate(0,lift);
      if(o.type==='van'||o.type==='truck'||o.type==='crusher'){
        ctx.fillStyle='#1d2531';ctx.fillRect(-o.length-3,-o.radius-2,2*o.length+6,2*o.radius+4);
        ctx.fillStyle=hex(o.color);ctx.fillRect(-o.length,-o.radius,2*o.length,2*o.radius);
        ctx.fillStyle='#c9e6e9';ctx.fillRect(o.length*.45,-o.radius*.74,o.length*.45,o.radius*1.48);
        if(o.type!=='crusher'){ctx.fillStyle='#fff0a2';ctx.fillRect(o.length-4,-o.radius+3,6,9);ctx.fillRect(o.length-4,o.radius-12,6,9);}
      }else{
        circle(ctx,0,0,o.radius+1,'#20263c');circle(ctx,0,0,o.radius-2,hex(o.color));
        if(['mole','crab','plant','penguin','bat','orb'].includes(o.type)){
          circle(ctx,6,-6,4,'#f9ead7');circle(ctx,6,6,4,'#f9ead7');
          circle(ctx,8,-6,2,'#1a2340');circle(ctx,8,6,2,'#1a2340');
        }
        if(o.type==='penguin'||o.type==='snow')circle(ctx,-3,1,o.radius*.48,'#fbfdff');
        if(o.type==='egg'){circle(ctx,-4,-6,6,'#81b96f');circle(ctx,8,5,6,'#81b96f');}
        if(o.type==='balloon'){circle(ctx,0,0,8,'#fff1b0');}
      }
      ctx.restore();
    }
  }
  function draw3D(T,scene,scale,g){
    const group=new T.Group();group.name='Quiz Kart Streckenhindernisse';
    const box=new T.BoxGeometry(1,1,1),sphere=new T.IcosahedronGeometry(1,1);
    const mats=new Map();
    const material=color=>{if(!mats.has(color))mats.set(color,new T.MeshLambertMaterial({color}));return mats.get(color);};
    const models=g.entries.map(o=>{
      const obj=new T.Group();obj.name='QK '+o.type;group.add(obj);
      const add=(geo,color,x,y,z,l,h,w)=>{
        const m=new T.Mesh(geo,material(color));m.position.set(x*scale,y*scale,z*scale);m.scale.set(l*scale,h*scale,w*scale);obj.add(m);return m;
      };
      const W=o.radius,L=o.length,C=o.color,chunk=['van','truck','crusher'].includes(o.type);
      if(chunk){
        const H=o.type==='crusher'?69:43;
        add(box,C,0,H/2,0,2*L,H,W*2);
        add(box,0x353744,0,10,0,2*L+4,10,W*2+3);
        if(o.type!=='crusher'){
          add(box,0xbbdbdf,L*.56,H*.74,0,L*.70,H*.52,W*1.55);
          for(const z of [-W*.66,W*.66])add(box,0xffeea8,L+.7,15,z,4,8,9);
        }else for(const z of [-10,10])add(box,0xf6b477,L+.8,46,z,4,9,8);
      }else{
        const ball=['orb','balloon','egg','rock','seed'].includes(o.type);
        const H=o.type==='egg'?W*1.4:o.type==='penguin'?W*1.39:W;
        add(sphere,C,0,H,0,L,H,W);
        if(['snow','penguin'].includes(o.type)){
          add(sphere,0xf8fbff,5,H*.73,0,L*.60,H*.64,W*.74);
          add(sphere,C,3,H*1.79,0,L*.63,W*.62,W*.62);
        }
        if(o.type==='egg')for(const [x,z] of [[8,17],[-13,-17],[18,-9]])add(sphere,0x77af62,x,H,z,9,10,8);
        if(o.type==='bat'||o.type==='crab'){
          for(const sign of [-1,1])add(sphere,C,-1,H*.73,sign*W*.9,L*.65,H*.28,W*.57);
        }
        if(!ball||o.type==='orb')for(const sign of [-1,1]){
          add(sphere,0xfdf4d7,L*.69,H*1.12,sign*W*.34,5,5,5);
          add(sphere,0x202c43,L*.85,H*1.11,sign*W*.35,2.4,3.4,3.2);
        }
        if(o.type==='balloon')add(box,0xfbd172,0,-16,0,12,15,12);
      }
      const marker=new T.Mesh(box,new T.MeshBasicMaterial({color:0xffab56,transparent:true,opacity:.63}));
      marker.scale.set(o.length*2.3*scale,1.5*scale,o.radius*2.32*scale);group.add(marker);
      return {obj,marker};
    });
    function update(t){
      at(g,t).forEach((o,i)=>{
        const {obj,marker}=models[i];obj.visible=o.visible&&!(o.type==='mole'&&o.vertical< -24);
        obj.position.set(o.x*scale,(o.h+o.vertical)*scale+.04,o.y*scale);obj.rotation.y=-o.dir;
        marker.visible=o.visible&&o.signal&&o.type!=='truck'&&o.type!=='van';
        marker.position.set(o.x*scale,o.h*scale+.06,o.y*scale);marker.rotation.y=-o.dir;
        if(marker.visible)marker.material.color.setHex(o.live?0xef754d:0xffce62);
      });
    }
    update(0);scene.userData.qkTrackInteractions=update;scene.add(group);
  }
  return Object.freeze({build,state,at,drive,blocksReport,warning,draw2D,draw3D});
});
