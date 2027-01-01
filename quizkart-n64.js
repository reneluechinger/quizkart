
/* Original low-poly scenery for 16 N64-reference circuits.
 * Only the active track is built. Decorations never enter simulation or packets.
 */
(() => {
  'use strict';
  const specs=globalThis.QuizKartN64Data||[];
  const byId=new Map(specs.map(c=>[c.id,c]));
  const groups=['Mushroom Cup','Flower Cup','Star Cup','Special Cup'];
  const markers={
    stand:[0x334978,'□'],grandstand:[0xb45442,'□'],sign:[0x805f37,'▰'],tower:[0x6b6284,'▥'],
    barn:[0xc44c45,'⌂'],silo:[0xdcd5bc,'●'],cow:[0xded9cb,'•'],hay:[0xd8ae56,'▪'],
    tree:[0x429169,'▲'],windmill:[0xc58962,'✣'],lagoon:[0x55bad9,'≈'],palm:[0x479a55,'▲'],
    rock:[0x937f7e,'◈'],hut:[0xc88d4b,'⌂'],mesa:[0xc27659,'▰'],cactus:[0x568551,'✚'],
    train:[0x406783,'▬'],signal:[0xef8f5c,'•'],lamp:[0xffd58b,'•'],building:[0x3f7191,'■'],
    pine:[0x44768a,'▲'],snowman:[0xefefff,'●'],floodlight:[0xf1c67f,'•'],iceberg:[0x81d4e3,'▲'],
    penguin:[0x40548a,'•'],castle:[0xe0bbaa,'▥'],fountain:[0x69abc9,'≈'],hedge:[0x69a387,'■'],
    fortress:[0x5b5061,'▥'],lava:[0xf08a4d,'≈'],egg:[0xf5ecbb,'●'],lantern:[0xefb779,'•'],star:[0xffee98,'✦']
  };
  const lights={
    city:['#172845','#456784','#ffc081','#8294ad'],
    mountain:['#242b51','#7a626d','#f3b589','#886b5c'],
    dirt:['#2d2a50','#80566b','#ffad73','#a27253'],
    ice:['#13315a','#477d9d','#e8eaff','#8ea6bd'],
    snow:['#1b4073','#5d9ac3','#e5dcf6','#879fc0'],
    lava:['#200f36','#63376b','#ff884b','#776075'],
    haunted:['#0f1431','#353c6a','#bda6c9','#564d70'],
    rainbow:['#080c28','#282b64','#b77bee','#312d56'],
    garden:['#385287','#6097b3','#ffe1a6','#9cb39a'],
    valley:['#263c50','#709997','#ffd3a3','#90a18a'],
    jungle:['#14384b','#4b8584','#f3d18b','#577c60'],
    desert:['#3c3854','#b97561','#ffd396','#b07d64'],
    beach:['#21698e','#57aabf','#ffecbd','#7ab8a8'],
    farm:['#225787','#5f99b4','#fce6af','#9bb58e'],
    stadium:['#244471','#6097b4','#fdd4a0','#899f9d']
  };
  // Authored by arc length on the reference profiles. Each turbo station has
  // native pads on both halves of the road, so there is no forced merge.
  // The stock kicker renderer and physics handle the marked jumps.
  const raceFeatures={
    'n64-luigi-raceway':      {pads:[.097,.409,.635],       jumps:[.119,.445], hills:[]},
    'n64-moo-moo-farm':        {pads:[.105,.519,.599],       jumps:[.122,.626], hills:[[.590,.655,40]]},
    'n64-koopa-troopa-beach':  {pads:[.156,.399,.856],       jumps:[.371,.435,.889], hills:[[.405,.463,40]]},
    'n64-kalimari-desert':     {pads:[.265,.406,.804],       jumps:[.294,.830], hills:[[.269,.319,55]]},
    'n64-toads-turnpike':      {pads:[.190,.551,.823],       jumps:[.582,.855], hills:[]},
    'n64-frappe-snowland':     {pads:[.323,.446,.684],       jumps:[.371,.718], hills:[[.673,.735,67]]},
    'n64-choco-mountain':      {pads:[.185,.547,.875],       jumps:[.212,.931], hills:[]},
    'n64-mario-raceway':       {pads:[.306,.506,.780],       jumps:[.540,.831], hills:[[.503,.566,86]]},
    'n64-wario-stadium':       {pads:[.095,.424,.625,.793],  jumps:[.116,.455,.653], hills:[]},
    'n64-sherbet-land':        {pads:[.227,.385,.822],       jumps:[.417,.853], hills:[]},
    'n64-royal-raceway':       {pads:[.420,.546,.656],       jumps:[.566], hills:[]},
    'n64-bowsers-castle':      {pads:[.118,.261,.352],       jumps:[.140,.294], hills:[[.247,.310,38]]},
    'n64-dk-jungle-parkway':   {pads:[.145,.232,.515,.748],  jumps:[.543,.780], hills:[]},
    'n64-yoshi-valley':        {pads:[.246,.703,.747],       jumps:[.774,.886], hills:[]},
    'n64-banshee-boardwalk':   {pads:[.212,.345,.885],       jumps:[.272,.927], hills:[]},
    'n64-rainbow-road':        {pads:[.473,.568,.603,.882],  jumps:[.498,.644], hills:[]}
  };
  const mainGaps={
    'n64-dk-jungle-parkway': {a:.242, lip:.256, land:.291, rise:30, apex:140, airtime:4, kind:'water'},
    'n64-royal-raceway':     {a:.661, lip:.687, land:.724, rise:25, apex:70, kind:'water'},
    'n64-wario-stadium':     {a:.798, lip:.815, land:.839, rise:22, apex:57, kind:'dirt'}
  };
  // Write to the same sampled roadway used by the browser and server. The native
  // gap bit means no pavement/collision mesh over the span and shared glide logic.
  function compileMainGap(spec,pts,gapBit){
    if(!spec)return null;
    const N=pts.length,a=Math.round(spec.a*N),lip=Math.round(spec.lip*N),land=Math.round(spec.land*N);
    if(a<1||!(a<lip&&lip+1<land)||land>=N-1)return null;
    const h0=pts[lip].h+spec.rise,h1=pts[land].h;
    for(let i=a;i<=lip;i++){
      const u=(i-a)/(lip-a);
      pts[i].h+=spec.rise*u*u*(3-2*u);
    }
    for(let i=lip+1;i<land;i++){
      const u=(i-lip)/(land-lip);
      pts[i].h=h0+(h1-h0)*u+spec.apex*Math.sin(Math.PI*u)**2;
      pts[i].z|=gapBit;
    }
    const gap={a,lip,land,kind:spec.kind};
    {
      const from=pts[lip],to=pts[land],length=Math.hypot(to.x-from.x,to.y-from.y);
      const tx=(to.x-from.x)/length,ty=(to.y-from.y)/length;
      // Ground physics enters the first flagged sample up to one frame
      // beyond the lip. Budget that small transition in the timed arc.
      const entryMargin=Math.hypot(pts[lip+1].x-from.x,pts[lip+1].y-from.y);
      gap.flight={from,to,length,tx,ty,pace:spec.airtime?(length-entryMargin)/spec.airtime:null};
    }
    return gap;
  }
  // Follow the ramp axis. Only DK uses a timed crossing. Derive its phase from the regular x/y
  // snapshot so a reconnect or guest prediction needs no separate timer.
  function stepMainGap(geom,k,dt){
    const g=geom.mainGap,f=g?.flight;
    if(!f||k.lastIdx<=g.lip||k.lastIdx>=g.land)return false;
    const {from,to,length,tx,ty,pace}=f;
    const dx=k.x-from.x,dy=k.y-from.y;
    const along=Math.min(length,Math.max(0,dx*tx+dy*ty)+(pace??Math.max(k.v,240))*dt);
    const limit=pace?78:geom.width/2-14;
    const lateral=Math.max(-limit,Math.min(limit,-dx*ty+dy*tx));
    // A gentle correction across the river keeps both lanes on the real deck.
    const drift=lateral*Math.exp(-.46*dt);
    k.x=from.x+tx*along-ty*drift;k.y=from.y+ty*along+tx*drift;
    k.a=k.mvA=along>=length?to.ang:Math.atan2(ty,tx);
    k.v=Math.max(k.v,240);
    k.onRail=false;k.railT=0;
    return true;
  }
  // Sample the marked ramp or river/drain bed as two original lightweight ribbons.
  function mainGapQuads(geom,roadWidth,under=false){
    const gap=geom.mainGap;
    if(!gap)return [];
    const p=geom.pts,out=[];
    const emit=(a,b,half,delta,flat)=>{
      const left=pt=>[pt.x-pt.nx*half,flat?delta:pt.h+delta,pt.y-pt.ny*half];
      const right=pt=>[pt.x+pt.nx*half,flat?delta:pt.h+delta,pt.y+pt.ny*half];
      return [left(a),right(a),right(b),left(b)];
    };
    if(under){
      // Draw below all driving decks, never an elevated wall across the path.
      const water=gap.kind==='water', colors=water?[0x226581,0x297491,0x30829b,0x3b93a6]:[0x5c352a,0x704330,0x805134,0x8b5a39];
      const from=p[gap.lip],to=p[gap.land],t=gap.kind==='water'?1.4:1.12;
      for(let n=-6;n<6;n++){
        const P=j=>({...from,x:from.x+(to.x-from.x)*j/4,y:from.y+(to.y-from.y)*j/4});
        const a=P((n+6)*t/3-.65),b=P((n+7)*t/3-.65);
        out.push([colors[(n+9)%4],emit(a,b,roadWidth*(water?1.68:1.18),1.15,true)]);
      }
    }else{
      const cols=[0xb0291b,0xffaf26,0xc1321b,0xffc842];
      for(let i=gap.a;i<gap.lip;i++)out.push([
        cols[Math.floor((i-gap.a)*12/(gap.lip-gap.a))%cols.length],emit(p[i],p[i+1],roadWidth*.435,.65,false)
      ]);
      out.push([0xffe8a4,emit(p[gap.land],p[gap.land+3],roadWidth*.455,.62,false)]);
    }
    return out;
  }
  // Mark only both existing road surfaces. No drawable mesh through the air.
  function airLaunchMarks(geom){
    return (geom.scs||[]).filter(sc=>sc.airOnly).flatMap(sc=>{
      const marks=[];
      const p=sc.iA-5,q=sc.iB,pts=geom.pts,step=geom.len/geom.N;
      const point=(i,x,y)=>{
        const f=i+x/step,j=Math.floor(f),u=f-j,m=pts[j],n=pts[j+1];
        const mix=k=>m[k]+(n[k]-m[k])*u;
        return [mix('x')+mix('nx')*y,mix('h')+.78,mix('y')+mix('ny')*y];
      };
      const emit=(i,x0,x1,w,lat,color)=>{
        for(let x=x0;x<x1;x+=8){
          const j=Math.min(x+8,x1);
          marks.push([color,[point(i,x,lat-w),point(i,x,lat+w),point(i,j,lat+w),point(i,j,lat-w)]]);
        }
      };
      emit(p,-33,39,30,sc.offset,0x602668);
      emit(p,-19,-12,24,sc.offset,0xfcd572);emit(p,2,9,20,sc.offset,0xfcd572);
      emit(p,24,31,15,sc.offset,0xffefbd);emit(q,0,16,34,sc.landingOffset,0xffde86);
      return marks;
    });
  }
  function mainGap2D(ctx,geom,width,under){
    const quads=[...mainGapQuads(geom,width,under),...(under?[]:airLaunchMarks(geom))];
    if(!quads.length)return;
    ctx.save();
    for(const [color,q] of quads){
      ctx.fillStyle='#'+color.toString(16).padStart(6,'0');ctx.beginPath();
      ctx.moveTo(q[0][0],q[0][2]);for(let i=1;i<q.length;i++)ctx.lineTo(q[i][0],q[i][2]);ctx.closePath();ctx.fill();
    }
    ctx.restore();
  }
  function mainGap3D(T,scene,geom,roadWidth,scale){
    const launch=airLaunchMarks(geom);
    if(!geom.mainGap&&!launch.length)return;
    const pos=[],rgb=[],tint=new T.Color();
    for(const [color,quad] of [...mainGapQuads(geom,roadWidth,true),...mainGapQuads(geom,roadWidth),...launch]){
      tint.setHex(color);
      for(const n of [0,1,2,0,2,3]){
        const v=quad[n];pos.push(v[0]*scale,v[1]*scale,v[2]*scale);rgb.push(tint.r,tint.g,tint.b);
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
    const m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}));
    m.name=geom.mainGap?'QK race ramp and gap':'QK Rainbow Road launch markers';scene.add(m);
  }
  function authoredRace(c){
    const race=raceFeatures[c.id];
    return {
      feats:[...c.feats.map(f=>({...f})),
        ...(race?.hills||[]).map(([a,b,h])=>({t:'hill',a,b,h}))],
      pads:[...((race?.pads||[]).flatMap(f=>[{f,side:-1},{f,side:1}])),...(c.id==='n64-koopa-troopa-beach'?[{sc:true,scK:0,side:0}]:[])],
      authoredKickers:race?.jumps.slice(),
      authoredGap:mainGaps[c.id]
    };
  }
  function courses(){
    return specs.map((c,i)=>({
      id:c.id,name:c.name,level:c.level,cup:groups[Math.floor(i/4)],
      ctrl:c.ctrl.map(p=>p.slice()),profile:c.profile,...authoredRace(c),
      shortcuts:c.id==='n64-rainbow-road'
        ? [{airOnly:true,a:.287,b:.441,offset:55,landingOffset:55,apex:103,name:'Sternsprung'}]
        : globalThis.QuizKartN64BranchData?.[c.id],
      gates:[.084,.222,.362,.510,.644,.789,.926]
    }));
  }
  function visual(id){
    const c=byId.get(id);if(!c)return null;
    const [zenith,upper,band,horizon]=lights[c.theme]||lights.stadium;
    const p=c.colors;
    return {zenith,upper,band,horizon,ridge:[horizon,upper,zenith],bottom:p.ground,sun:p.line,
      night:['rainbow','haunted','city'].includes(c.theme),
      rainbow:c.theme==='rainbow', road:p.road,near:p.line,far:p.railB,grass:p.ground,curb:p.curbA};
  }
  function palette(id){
    const c=byId.get(id);
    return c?{...c.colors,deco:c.colors.railA,decoEdge:c.colors.railB}:null;
  }
  function groupOptions(select,courses){
    if(!specs.length||select.querySelector('optgroup[data-qk-n64]'))return;
    const options=[...select.options], original=document.createElement('optgroup');
    original.label='Quiz Kart · bisherige Strecken';original.dataset.qkN64='base';
    select.append(original);
    const named=new Map();
    options.forEach((op,i)=>{
      const cup=courses[i]?.cup;
      if(!cup){original.append(op);return;}
      if(!named.has(cup)){const container=document.createElement('optgroup');container.label='N64-inspiriert · '+cup;container.dataset.qkN64=cup;select.append(container);named.set(cup,container);}
      named.get(cup).append(op);
    });
  }
  function decorate2D(ctx,id,branches){
    const c=byId.get(id);if(!c)return;
    ctx.save();ctx.scale(1.1,1.1);
    if(c.theme==='rainbow'){
      ctx.fillStyle='#b4aaf6';ctx.globalAlpha=.42;
      for(let i=0;i<110;i++)ctx.fillRect((i*1513+31)%4000,(i*917+123)%2250,i%3?3:7,i%3?3:7);
      ctx.globalAlpha=1;
    }
    for(const [kind,x,z] of propsFor(c,branches).filter((p,i)=>i<c.props.length||i%2===0)){
      if(c.id==='n64-kalimari-desert'&&kind==='train'&&globalThis.QuizKartKalimariTrain)continue;
      const proxy={
        raceflag:'sign',beachflag:'sign',ski:'sign',flowers:'hay',fence:'sign',woodfence:'sign',
        shrub:'tree',brush:'tree',junglebrush:'tree',umbrella:'hut',shells:'rock',pebbles:'rock',scree:'mesa',
        rockwall:'mesa',ridge:'mesa',highrise:'building',roadlamp:'lamp',barrier:'stand',soundwall:'stand',
        roadstripe:'sign',podium:'stand',posts:'tower',routepost:'sign',warning:'sign',gardenpost:'tree',
        pierpost:'lantern',snowbank:'snowman',icecrystal:'iceberg',dirtberm:'mesa',tirestack:'rock',
        chevrons:'sign',topiary:'tree',torch:'lava',ruin:'fortress',basalt:'rock',rootpile:'rock',
        vinepole:'palm',canopy:'palm',wisp:'star',deadwood:'tree',neonpost:'star',sparkles:'star',neonarch:'star'
      }[kind]||kind;
      const iconRadius=proxy==='lagoon'?65:proxy==='lava'||proxy==='fountain'?46:34;
      if(branchClearance(branches,x*1.1,z*1.1)<iconRadius*1.1)continue;
      if(roadWidth(id)>210){
        const safe=(roadWidth(id)/2+20)/1.1+iconRadius;
        if(centreLine(c).some(([px,pz])=>(px-x)**2+(pz-z)**2<safe*safe))continue;
      }
      const [color]=markers[proxy]||markers.rock;
      ctx.save();ctx.translate(x,z);
      ctx.fillStyle='#'+color.toString(16).padStart(6,'0');ctx.strokeStyle='#233144';ctx.lineWidth=3.5;
      ctx.beginPath();
      const path=pts=>{ctx.moveTo(...pts[0]);for(const p of pts.slice(1))ctx.lineTo(...p);ctx.closePath();};
      const pool=['lagoon','lava','fountain'].includes(proxy);
      if(pool)ctx.ellipse(0,0,proxy==='lagoon'?64:43,proxy==='lagoon'?40:28,0,0,tau);
      else if(proxy==='star')path(Array.from({length:10},(_,i)=>[Math.sin(i*Math.PI/5)*(i%2?12:25),-Math.cos(i*Math.PI/5)*(i%2?12:25)]));
      else if(['tree','pine','palm','cactus'].includes(proxy)){
        if(proxy==='pine')path([[0,-30],[22,15],[9,15],[9,23],[-9,23],[-9,15],[-22,15]]);
        else if(proxy==='palm')path(Array.from({length:12},(_,i)=>[Math.sin(i*Math.PI/6)*(i%2?10:28),Math.cos(i*Math.PI/6)*(i%2?10:28)]));
        else if(proxy==='cactus')path([[-5,-25],[5,-25],[5,-5],[14,-5],[14,-17],[23,-17],[23,3],[5,3],[5,24],[-5,24],[-5,12],[-22,12],[-22,-11],[-13,-11],[-13,4],[-5,4]]);
        else ctx.ellipse(0,0,25,21,0,0,tau);
      }else if(['castle','fortress','tower'].includes(proxy))path([[-27,-23],[-12,-23],[-12,-11],[12,-11],[12,-23],[27,-23],[27,21],[-27,21]]);
      else if(['stand','grandstand','train','building','barn','hut','hedge','sign'].includes(proxy))ctx.rect(-27,-15,54,30);
      else if(['iceberg','rock','mesa'].includes(proxy))path([[-24,15],[-29,-6],[-13,-21],[12,-22],[27,-4],[20,18]]);
      else ctx.ellipse(0,0,18,16,0,0,tau);
      ctx.fill();ctx.stroke();ctx.lineWidth=4;ctx.strokeStyle='#fff0c2';ctx.globalAlpha=.65;
      ctx.beginPath();if(pool)ctx.ellipse(-12,-6,17,7,0,0,tau);else if(['stand','grandstand','train'].includes(kind)){ctx.moveTo(-19,-7);ctx.lineTo(19,-7);ctx.moveTo(-19,3);ctx.lineTo(19,3);}
      else{ctx.moveTo(-7,-8);ctx.lineTo(4,-11);}ctx.stroke();ctx.restore();
    }
    ctx.restore();
  }
  // Cached clearance envelope in stock, unscaled map coordinates. No simulation hooks.
  const centreLines=new Map();
  function centreLine(c) {
    if(centreLines.has(c.id))return centreLines.get(c.id);
    const n=c.ctrl.length, result=[];
    for(let i=0;i<n;i++)for(let k=0;k<24;k++){
      const t=k/24, t2=t*t, t3=t2*t, points=[-1,0,1,2].map(j=>c.ctrl[(i+j+n)%n]);
      result.push([0,1].map(a=>{
        const [p,q,r,s]=points.map(v=>v[a]);
        return (2*q+(-p+r)*t+(2*p-5*q+4*r-s)*t2+(-p+3*q-3*r+s)*t3)/2;
      }));
    }
    centreLines.set(c.id,result);
    return result;
  }
  // Each course gets its own near and far scenery bands, not one generic foliage scatter.
  // World-unit widths shared by walls, 2D, 3D and the race engine.
  // The tight boardwalk and legacy haunted hairpins retain their proven clearance.
  const roadWidths=Object.freeze({
    wiese:240,candy:234,vulkan:230,grusel:210,xmas:226,'dirt-stadium':234,
    'n64-luigi-raceway':252,'n64-moo-moo-farm':248,'n64-koopa-troopa-beach':240,
    'n64-kalimari-desert':248,'n64-toads-turnpike':244,'n64-frappe-snowland':226,
    'n64-choco-mountain':226,'n64-mario-raceway':246,'n64-wario-stadium':230,
    'n64-sherbet-land':222,'n64-royal-raceway':228,'n64-bowsers-castle':226,
    'n64-dk-jungle-parkway':232,'n64-yoshi-valley':232,'n64-banshee-boardwalk':210,
    'n64-rainbow-road':210
  });
  const roadWidth=id=>roadWidths[id]??210;
  const roadsidePlans={
    'n64-luigi-raceway': [139,['raceflag','barrier','shrub','raceflag'],['stand','tower','shrub','podium']],
    'n64-moo-moo-farm': [139,['fence','flowers','fence','hay'],['tree','cow','hay','barn','fence']],
    'n64-koopa-troopa-beach': [141,['beachflag','shells','palm','shells'],['palm','umbrella','lagoon','rock']],
    'n64-kalimari-desert': [141,['pebbles','cactus','brush','posts'],['mesa','brush','cactus','signal']],
    'n64-toads-turnpike': [135,['roadlamp','soundwall','roadlamp','roadstripe'],['highrise','soundwall','building','highrise']],
    'n64-frappe-snowland': [140,['snowbank','pine','snowbank','ski'],['pine','pine','snowman','snowbank']],
    'n64-choco-mountain': [143,['scree','rockwall','scree','warning'],['rockwall','ridge','ridge','rockwall']],
    'n64-mario-raceway': [130,['raceflag','raceflag','barrier','flowers'],['stand','podium','tree','tower','shrub']],
    'n64-wario-stadium': [136,['dirtberm','tirestack','chevrons','dirtberm'],['dirtberm','floodlight','stand','podium']],
    'n64-sherbet-land': [141,['icecrystal','snowbank','icecrystal','penguin'],['iceberg','icecrystal','iceberg','snowbank']],
    'n64-royal-raceway': [133,['gardenpost','flowers','hedge','flowers'],['topiary','fountain','hedge','castle','tree']],
    'n64-bowsers-castle': [144,['torch','ruin','basalt','ruin'],['tower','ruin','lava','basalt']],
    'n64-dk-jungle-parkway': [131,['junglebrush','rootpile','junglebrush','vinepole'],['canopy','canopy','palm','hut','junglebrush']],
    'n64-yoshi-valley': [140,['fence','scree','brush','routepost'],['ridge','tree','rockwall','egg','brush']],
    'n64-banshee-boardwalk': [140,['pierpost','woodfence','wisp','pierpost'],['lantern','deadwood','rock','wisp','woodfence']],
    'n64-rainbow-road': [136,['sparkles','sparkles'],['star','neonarch','sparkles','star']]
  };
  // Geometry is supplied by the engine when the chosen course has alternate lanes.
  // Engine XY and full width are already scaled (unlike the original prop coordinates).
  const branchCache=new WeakMap(), branchPropCache=new WeakMap();
  function branchClearance(branches,x,y) {
    if(!Array.isArray(branches)||!branches.length)return Infinity;
    let rows=branchCache.get(branches);
    if(!rows){
      rows=[];
      for(const {pts,W,airOnly} of branches){
        if(airOnly)continue;
        if(!Array.isArray(pts)||pts.length<2||!Number.isFinite(W)||W<=0)continue;
        const segments=[];
        for(let i=1;i<pts.length;i++){
          const p=pts[i-1],q=pts[i],dx=q.x-p.x,dy=q.y-p.y;
          if(![p.x,p.y,dx,dy].every(Number.isFinite))continue;
          segments.push([p.x,p.y,dx,dy,dx*dx+dy*dy]);
        }
        rows.push([W/2+16,segments]); // also clear the visible edge/rail and blended entrance
      }
      branchCache.set(branches,rows);
    }
    let clearance=Infinity;
    for(const [edge,segments] of rows){
      let squared=Infinity;
      for(const [bx,by,dx,dy,length2] of segments){
        const ox=x-bx,oy=y-by;
        const f=length2?Math.min(1,Math.max(0,(ox*dx+oy*dy)/length2)):0;
        squared=Math.min(squared,(ox-f*dx)**2+(oy-f*dy)**2);
      }
      clearance=Math.min(clearance,Math.sqrt(squared)-edge);
    }
    return clearance;
  }
  const generatedProps=new Map();
  function propsFor(c,branches) {
    const plan=roadsidePlans[c.id];
    if(!plan)return c.props;
    let memo=generatedProps;
    if(Array.isArray(branches)&&branches.length){
      memo=branchPropCache.get(branches)||new Map();branchPropCache.set(branches,memo);
    }
    if(memo.has(c.id))return memo.get(c.id);
    const [step,near,far]=plan, points=centreLine(c), n=points.length, extras=[];
    let seed=0x1996b084;
    for(const ch of c.id)seed=Math.imul(1664525,seed+ch.charCodeAt(0))>>>0;
    const random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
    const positions=c.props.map(([,x,z])=>[x,z,82]), counts=new Map();
    const uniques={stand:2,castle:1,barn:1,fountain:2,egg:2,iceberg:8,lagoon:3,hut:3};
    const select=(list,k,side)=>list[(k+side+Math.floor(random()*list.length))%list.length];
    function add(i,side,distant,station,compact=false) {
      if(extras.length>=128)return;
      const p=points[i],a=points[(i-2+n)%n],b=points[(i+2)%n];
      const dx=b[0]-a[0], dz=b[1]-a[1],len=Math.hypot(dx,dz);
      if(len<1)return;
      const offset=(compact?151:distant?323:172)+random()*(compact?22:distant?115:47), along=(random()-.5)*67;
      const x=Math.round(p[0]+(-dz*side*offset+dx*along)/len);
      const z=Math.round(p[1]+ (dx*side*offset+dz*along)/len);
      if(x<42||x>3958||z<42||z>2208)return;
      const rr=compact?38:distant?100:53;
      if(positions.some(([ax,az,r])=>(x-ax)**2+(z-az)**2<Math.max(rr,r)**2))return;
      if(branchClearance(branches,x*1.1,z*1.1)<(distant?64:compact?18:28))return;
      const safe=(compact?139:distant?223:147)+(roadWidth(c.id)-210)/2.2;
      if(points.some(([ax,az])=>(x-ax)**2+(z-az)**2<safe*safe))return;
      const list=compact?['tirestack','chevrons','raceflag']:distant?far:near;
      let k=select(list,station,side+1);
      if((counts.get(k)||0)>=(uniques[k]??Infinity))k=list.find(key=>(counts.get(key)||0)<(uniques[key]??Infinity));
      if(!k)return;
      counts.set(k,(counts.get(k)||0)+1);
      positions.push([x,z,rr]);extras.push([k,x,z,compact?.66:distant?1.00:.80]);
    }
    const distance=[0];
    for(let i=0;i<n;i++)distance.push(distance[i]+Math.hypot(points[(i+1)%n][0]-points[i][0],points[(i+1)%n][1]-points[i][1]));
    // Round to a whole number of stations, to avoid a visibly sparse/doubled seam.
    const stations=Math.min(62,Math.max(1,Math.round(distance[n]/step))), d=distance[n]/stations, slots=[];
    let i=0;
    for(let k=0;k<stations;k++){
      const target=(k+.5)*d;
      while(i<n-2&&distance[i+1]<target)i++;
      slots.push(i);
    }
    for(const farBand of [false,true]) for(let k=0;k<slots.length;k++){
      const side=k%2?1:-1;
      if(!farBand||k%2===0)add(slots[k],side,farBand,k);
      if((farBand?k%3===0:random()>.20))add(slots[k],-side,farBand,k);
    }
    if(c.theme==='dirt')for(const [k,slot] of slots.entries()){
      add(slot,1,false,k,true);add(slot,-1,false,k,true);
    }
    const result=c.props.concat(extras);
    memo.set(c.id,result);return result;
  }
  const rgb=str=>Number.parseInt(str.slice(1),16);
  const tau=Math.PI*2;
  function landmark(kind,c,i,p) {
    const [color]=markers[kind]||markers.rock;
    const accent=rgb(c.colors.line), rail=rgb(c.colors.railB);
    const box=(...a)=>p('box',...a), ball=(...a)=>p('ball',...a), tube=(...a)=>p('tube',...a),
      cone=(...a)=>p('cone',...a), rock=(...a)=>p('rock',...a), roof=(...a)=>p('roof',...a);
    const dark=0x233144, cream=0xf3dfb4, wood=0x694936, metal=0x717883;
    if(kind==='stand'||kind==='grandstand') {
      const a=c.theme==='dirt'?0x188ca1:c.id.includes('luigi')?0x31965f:0xde6245;
      const b=c.theme==='dirt'?0x1b4659:c.id.includes('luigi')?0x244d82:0xffc95d;
      box(dark,0,.55,0,12,1.1,6);
      for(let row=0;row<4;row++){
        const h=.9+row*.66,z=1.8-row*1.3;
        box(0x43505b,0,h/2,z,11.8,h,1.35);
        for(let col=0;col<12;col++)box((Math.floor(col/3)+row)%2?a:b,(col-5.5)*.94,h+.22,z,.88,.42,1.03);
      }
      for(const x of [-5.35,5.35])box(metal,x,2.6,-3,.18,5.2,.18);
      box(a,0,5,-1.8,12.25,.29,3.15);
      box(accent,0,4.88,-.19,12.3,.16,.08);
      for(let col=0;col<12;col++)box(col%2?a:b,(col-5.5)*.98,.92,3.05,.98,.55,.14);
      return;
    }
    switch(kind){
      case 'raceflag': case 'beachflag': case 'ski': {
        const beach=kind==='beachflag', ski=kind==='ski', h=beach?3.9:ski?3.1:4.7;
        const cols=beach?[0xf27261,0xffe4a0]:ski?[0x5296c4,0xdaf4fa]:
          c.id.includes('luigi')?[0x35b983,0xf3f0ce]:[0xeb6146,0xffd773];
        tube(0x7f8994,0,h*.50,0,.15,h,.15);
        for(let x=0;x<4;x++)for(let y=0;y<2;y++)box(cols[(x+y)%2],.24+x*.41,h-.17-y*.30,0,.41,.30,.085);
        return;
      }
      case 'barrier': case 'soundwall': case 'roadstripe':{
        const tall=kind==='soundwall', stripe=kind==='roadstripe', h=tall?3.8:stripe?.2:.84,w=tall?7.8:4.2;
        const body=tall?0x4c6077:stripe?0xf3b352:c.id.includes('luigi')?0x2e8868:0xc9604d;
        box(body,0,h/2,0,w,h,.72);
        for(let j=0;j<5;j++)box(tall?0x7a95a5:accent,(j-2)*w/5,h*.61,.40,tall?.12:w/9,tall?h*.78:h*.45,.07);
        if(tall)box(0x8198a6,0,h,.12,w,.29,.55);
        return;
      }
      case 'podium':
        for(const [x,h,paint] of [[-1.15,.97,0x687c91],[0,1.36,0xf9c76c],[1.15,.67,0x9f6f60]])
          box(paint,x,h/2,0,1.14,h,1.33);
        return;
      case 'flowers': {
        for(let j=0;j<5;j++){
          const angle=j*2.4+i,x=Math.cos(angle)*(1.25+j*.18),z=Math.sin(angle)*(1.0+j*.14);
          tube(0x53866b,x,.35,z,.13,.65,.13);
          rock([0xffc54e,0xec7490,0xf6e7bd,0x9d9cdb][j%4],x,.69,z,.44,.32,.41,angle);
        }return;
      }
      case 'fence': case 'woodfence':{
        const haunted=kind==='woodfence', beam=haunted?0x684b4b:0x9a7352, highlight=haunted?0x9e6955:0xd3af78;
        for(const x of [-2.1,0,2.1])box(beam,x,.88,0,.28,1.76,.35,0,haunted?x*.05:0);
        for(const h of [.59,1.28])box(highlight,0,h,.08,4.25,.18,.22,0,haunted?.09:0);
        return;
      }
      case 'shrub': case 'brush': case 'junglebrush':{
        const jungle=kind==='junglebrush', dry=kind==='brush';
        const cc=jungle?[0x285949,0x448854,0x5f9d5c]:dry?[0x86734b,0x9d8656,0xc09763]:[0x48934e,0x5ca363,0x8cbc6e];
        for(let j=0;j<4;j++)rock(cc[j%3],(j-1.5)*.71,.52+j*.11,Math.sin(j*1.7)*.50,1.38,1.08+j*.27,1.55,j*1.23);
        return;
      }
      case 'umbrella':{
        tube(0xd29261,0,1.67,0,.18,3.34,.18);
        cone(i%2?0xea7963:0x31a9c4,0,3.25,0,3.97,1.06,3.97);
        tube(0xffddaa,0,2.77,0,3.97,.12,3.97);
        box(0xeccf93,1.11,.34,.68,2.32,.17,1.07,.40);
        box(0x92cdd0,1.11,.46,.68,2.11,.07,.85,.40);
        return;
      }
      case 'shells': case 'pebbles':case 'scree':{
        const coast=kind==='shells', mountain=kind==='scree';
        const cols=coast?[0xf5dcb0,0xe69984,0xf6e8cb]:mountain?[0xb1815b,0x78604d,0xc9a47e]:[0xa96749,0xd39461,0xcda07a];
        for(let j=0;j<5;j++){
          const x=Math.sin(j*2.4)*(1.25+j*.16), z=Math.cos(j*2.4)*(1.2+j*.13);
          rock(cols[j%3],x,.18+j*.076,z,.61+j*.17,.32+j*.15,.58+j*.14,j*2.4);
        }return;
      }
      case 'posts':case 'routepost':case 'warning':case 'gardenpost':case 'pierpost':{
        const dock=kind==='pierpost', garden=kind==='gardenpost', warn=kind==='warning', trail=kind==='routepost';
        const h=dock?2.56:garden?2.25:2.87,b=dock?0x805944:garden?0xc8a888:0x7e6c62;
        box(b,0,h*.5,0,dock?.41:.20,h,dock?.45:.21,0,dock?.08:0);
        if(dock){box(0xce9c65,0,h-.13,0,.50,.23,.53);box(0xa78a64,0,h*.55,0,.45,.12,.49);return;}
        if(garden){ball(0xdcc39a,0,h,.02,.49,.52,.49);return;}
        box(0x473a46,0,h-.27,0,1.64,.69,.24);
        box(warn?0xf8b75c:trail?0x65a991:0xe9c486,0,h-.27,.14,1.38,.45,.065);
        box(warn?0x8a483e:0xffe5aa,0,h-.27,.19,.91,.14,.05,0,i%2?.35:-.35);
        return;
      }
      case 'roadlamp':{
        const h=6.7;
        tube(0x658194,0,h/2,0,.21,h,.21);box(0x788993,0,h,1.05,.20,.18,2.20);
        box(0x34445d,0,h-.13,2.14,.70,.26,.72);box(0xffc288,0,h-.29,2.14,.64,.085,.63);
        return;
      }
      case 'highrise':{
        const h=7.6+i%5*1.3, west=i%2===0;
        box(west?0x33415f:0x435c78,0,h/2,0,4.7,h,3.4);
        box(0x607e8d,0,h,.04,4.9,.33,3.49);
        for(let y=1.1;y<h-.3;y+=1.4)for(const x of [-1.23,0,1.23])
          box((i+x+Math.floor(y/1.4))%3<1?0xf4bd78:0x6494b1,x,y,1.72,.61,.53,.075);
        return;
      }
      case 'snowbank':{
        rock(0xc5e2ef,-.58,.43,-.17,3.3,.97,2.77,.4);
        rock(0xeaf4f7,.88,.60,.15,2.94,1.33,2.54,.38);
        return;
      }
      case 'rockwall':case 'ridge':{
        const valley=c.theme==='valley', h=kind==='ridge'?7.8:5.5, w=kind==='ridge'?8.2:6.6;
        const cols=valley?[0x7f563d,0xb47955,0xc79766]:[0x594236,0x906a4b,0xa98460];
        rock(cols[0],-.6,h*.39,-.48,w,h*.86,4.86,.25,0,.09);
        rock(cols[1],.12,h*.64,-.27,w*.88,h*.60,4.42,.13,.08,.1);
        rock(cols[2],.58,h*.88,-.66,w*.73,h*.39,3.87,-.15,.18,.14);
        for(const x of [-2.4,1.9])rock(cols[1],x,.88,.96,2.6,1.85,1.73,x);
        return;
      }
      case 'dirtberm':{
        rock(0x7c4b37,0,.8,0,6.9,1.81,3.7,.12);
        rock(0xbd764a,.15,1.0,.12,6.68,1.58,3.02,.10);
        return;
      }
      case 'tirestack':
        for(const x of [-.91,.48])for(let j=0;j<3;j++)
          tube([0x2c2d3b,0x454354,0x333743][j],x,.21+j*.37,0,1.15,.35,1.15);
        return;
      case 'chevrons':
        box(0x3d3040,0,1.06,0,4.1,.93,.33);
        for(const x of [-1.27,0,1.27]){
          box(0xffcc77,x,1.23,.19,.64,.16,.07,0,.65);
          box(0xffcc77,x,.91,.19,.64,.16,.07,0,-.65);
        }
        return;
      case 'icecrystal': {
        rock(0x7ab8cb,0,.49,0,3.4,1.1,2.59);
        for(let j=0;j<3;j++)rock([0x9ae2ee,0xc8f0f5,0x80c8df][j],(j-1)*.8,1.05+j*.21,.13*j,1.06,2.1+j*.48,1.07,j*.41,.24*(j-1));
        return;
      }
      case 'topiary':{
        tube(0xaa856b,0,.28,0,1.78,.52,1.78);
        tube(wood,0,1.41,0,.27,2.4,.27);
        ball(0x447762,0,2.79,.02,2.4,2.27,2.33);
        ball(0x77a586,-.53,3.35,.27,1.62,1.38,1.27);
        return;}
      case 'torch':{
        tube(0x65525f,0,1.20,0,.24,2.39,.24);
        tube(0x956b61,0,2.32,0,.76,.31,.73);
        rock(0xf88e47,0,2.72,0,.64,.89,.69,i*.6);
        rock(0xffdb77,.08,2.98,.12,.37,.64,.40,i*.7);
        return;}
      case 'ruin':{
        box(0x625469,0,1.21,0,4.88,2.41,.89);
        for(let k=-2;k<=2;k++)box(0x847381,k*.93,2.54,.03,.62,.55,.84);
        for(const y of [.52,1.18,1.83])box(0x453e54,0,y,.455,4.76,.069,.062);
        return;}
      case 'basalt':{
        for(let j=0;j<4;j++)tube([0x4f465b,0x655268,0x7f6380][j%3],(j-1.5)*.71,(1.35+j*.38)/2,.21*(j%2),.85,1.35+j*.38,.81,j*.91);
        return;}
      case 'rootpile':
        for(let j=0;j<4;j++)box(j%2?0x805e4d:0x684845,(j-1.5)*.43,.22+j*.11,.23*j,.44,.38,3.51,.38+j*.48);
        return;
      case 'vinepole': case 'canopy':{
        const canopy=kind==='canopy', h=canopy?7.7:4.65;
        tube(0x6a5347,0,h*.47,0,canopy?.65:.43,h,.65,0,.12);
        for(let j=0;j<(canopy?6:4);j++){
          const theta=j*2.4;
          rock([0x246e4b,0x389364,0x579d61][j%3],Math.sin(theta)*1.6,h-(j%3)*.54,Math.cos(theta)*1.57,
            canopy?2.75:1.98,.85,2.66,theta,.11);
        }
        for(const x of [-.96,.99])tube(0x3d8054,x,h*.65,.51,.14,h*.52,.13,0,x*.18);
        return;}
      case 'wisp':
        rock(0xa0cccf,0,1.41,0,.48,.67,.43,i);rock(0x6e8fa5,0,1.04,.03,.32,.51,.32,i);
        return;
      case 'deadwood':
        tube(0x705354,0,1.94,0,.39,3.89,.40,0,-.15);
        for(const x of [-1,1])tube(0x77555c,x*.55,2.64+.16*x,.05,.23,1.79,.25,0,-.66*x);
        return;
      case 'neonpost': case 'sparkles': case 'neonarch':{
        const u=[0xffb3dd,0x6feef0,0xffe692,0xbfa4ff][i%4];
        if(kind==='sparkles'){for(let j=0;j<4;j++)
          rock(j%2?u:0xfff5dd,(j-1.5)*.82,.72+((i+j*2)%5)*.81,Math.sin(j)*.61,.31,.49,.29,j*.71);return;}
        if(kind==='neonarch'){
          for(let j=0;j<9;j++){
            const a=j*Math.PI/8, x=Math.cos(a)*2.0,y=Math.sin(a)*2.0+.61;
            rock(j%2?u:0xe9d3ff,x,y,0,.51,.56,.48,j*.70);
          }
          return;
        }
        tube(0x473b77,0,.67,0,.20,1.34,.21);
        rock(u,0,1.46,0,.63,.93,.63,i*.34);
        return;
      }

      case 'sign':
        for(const x of [-2.6,2.6])box(dark,x,1.8,0,.24,3.6,.26);
        box(dark,0,3.45,0,7.1,1.9,.25);box(rail,0,3.45,.15,6.78,1.6,.05);
        for(const x of [-1.9,0,1.9]){
          box(accent,x,3.45,.19,1.55,.17,.07,-.02,.54);
          box(accent,x+.11,3.45,.20,1.26,.17,.07,.02,-.61);
        }
        return;
      case 'barn':
      case 'hut':{
        const farm=kind==='barn', base=farm?0xad4237:0x97724a;
        box(base,0,1.72,0,6.4,3.4,4.5);roof(farm?0x70312d:0xc49a52,0,4.1,0,7.2,2.45,5.25);
        for(const x of [-2.75,2.75])box(cream,x,1.7,2.28,.17,3.38,.1);
        box(wood,0,1.12,2.29,2.35,2.2,.12);
        for(const x of [-.6,.6])box(cream,x,1.16,2.38,.10,2.05,.08,0,x>0?.50:-.50);
        if(farm){
          box(dark,0,3.5,2.28,1.1,.75,.12);
          for(const x of [-2,2])box(0xeec376,x,1.9,2.3,.65,.69,.09);
          for(const x of [-2.1,0,2.1])box(0x7f2e28,x,1.72,-2.29,.1,3.4,.08);
        }
        return;
      }
      case 'silo':
        tube(0xc8c1a9,0,2.5,0,2.55,5,2.55);
        for(const y of [1,2,3,4])tube(0xa9a38e,0,y,0,2.61,.10,2.61);
        cone(0x86939e,0,5.48,0,2.8,1.08,2.8);box(wood,.84,1.08,1.03,.58,2.1,.2);
        return;
      case 'windmill':
        tube(cream,0,2.5,0,2.6,5,2.6);cone(0x9d6459,0,5.53,0,3.15,1.77,3.15);
        box(wood,0,1,1.27,.74,1.58,.14);
        tube(metal,0,4.67,1.59,.72,.68,.72,0,0,Math.PI/2);
        for(let j=0;j<4;j++){const a=.47+j*Math.PI/2;
          box(wood,Math.sin(a)*1.13,4.67+Math.cos(a)*1.13,1.91,.16,2.43,.15,0,-a);
          box(cream,Math.sin(a)*1.70,4.67+Math.cos(a)*1.70,1.93,.58,1.31,.12,0,-a);}
        return;
      case 'cow':
        ball(0xe9dcd1,0,1.4,0,2.14,1.18,1.1);ball(0x553f39,.27,1.48,.39,1.17,.91,.64);
        ball(0xf0e6d2,1.05,1.57,.03,1,.86,.82);ball(0xdb9c94,1.42,1.40,0,.55,.39,.68);
        for(const x of [-.67,.71])for(const z of [-.33,.33])box(0x57423a,x,.49,z,.19,.91,.19);
        for(const z of [-.37,.37])ball(0x704b42,1,1.94,z,.39,.22,.38);
        return;
      case 'hay':
        for(const [x,y,z] of [[-.65,.54,0],[.66,.54,.16],[0,1.42,.03]]){
          tube(0xd2a845,x,y,z,1.24,1.05,1.24,0,0,Math.PI/2);
          tube(0xf3d078,x+.54,y,z,1.03,.10,1.03,0,0,Math.PI/2);
          tube(0xb18332,x+.6,y,z,.54,.025,.54,0,0,Math.PI/2);
        } return;
      case 'tree':
        tube(wood,0,1.5,0,.66,3,.66);
        ball(0x286c43,0,3,0,3,3,3);ball(0x479253,-.9,3.32,-.3,2.4,2.55,2.35);ball(0x68ab5c,.71,4.07,.36,2.18,2.26,1.94);
        return;
      case 'pine':
        tube(wood,0,.62,0,.59,1.24,.59);
        for(let j=0;j<3;j++){
          const width=3.47-j*.76,y=2.05+j*1.19;
          cone([0x27586b,0x397486,0x4a8896][j],0,y,0,width,2.35,width);
          cone(0xe2f2ef,0,y+.30,0,width*.78,1.83,width*.78);
        }return;
      case 'palm': {
        const jungle=c.theme==='jungle', height=jungle?6.5:5.5;
        tube(jungle?0x756144:0x9b6b44,0,height*.48,0,.48,height,.48,0,.13);
        for(let j=0;j<(jungle?8:6);j++){
          const a=j*tau/(jungle?8:6),x=Math.sin(a),z=Math.cos(a);
          rock([0x43aa64,0x238955,0x57bd59][j%3],x*1.10-.32,height-.13,z*1.10,.83,.54,2.98,a,0,.13);
          rock(jungle?0x348b50:0x5bb966,x*2.15-.32,height-.43,z*2.15,.47,.34,1.28,a,0,.18);
        }
        ball(0x8e5441,-.31,height-.33,0,.88,.61,.70);
        if(jungle){rock(0x157449,1.82,.65,1.03,2.3,1.4,2.64);rock(0x236b40,-1.94,.56,-.8,2.84,1.23,1.87);}
        return;
      }
      case 'hedge':
        box(0x356959,0,.89,0,4.8,1.75,2.25);
        for(const x of [-1.68,0,1.68])ball(0x5d9672,x,1.68,.1,1.9,1.25,2.15);
        return;
      case 'lagoon':
      case 'fountain':
      case 'lava':{
        const fountain=kind==='fountain', lava=kind==='lava', w=fountain?6.1:lava?7.2:9.5,d=fountain?w:lava?4.8:6.7;
        tube(lava?0x452d43:fountain?0xa1aba9:0xe1bb77,0,.14,0,w+.68,.33,d+.62);
        tube(lava?0xf65b22:fountain?0x59cad9:0x3899a8,0,.34,0,w,.14,d);
        tube(lava?0xffb740:0x6ccbd2,.54,.43,.18,w*.64,.08,d*.68);
        for(let j=0;j<4;j++)box(lava?0xffdb68:0xc1f4e6,-w*.33+j*w*.20,.50,Math.sin(j*2)*d*.21,1.11+j*.13,.04,.10,.2+j*.30);
        if(fountain){tube(0x738f99,0,.92,0,.55,1.4,.55);ball(0x8fe3e5,0,1.88,0,1.35,.91,1.31);}
        return;
      }
      case 'mesa':
        tube(0x7d4936,0,1.21,0,6.4,2.42,4.84);tube(0xc88359,-.32,2.65,.12,6,1.42,4.45);
        tube(0xa25943,-.48,3.6,.15,5.34,.52,4.08);tube(0xd49764,-.54,4.17,.07,5.13,.82,3.91);
        rock(0x9c6248,1.91,.55,1.76,2.3,1.2,1.62);
        return;
      case 'cactus':
        tube(0x387048,0,1.61,0,.82,3.23,.81);ball(0x5f9e5e,0,3.18,0,.84,.85,.84);
        for(const [sign,y] of [[-1,1.49],[1,1.95]]){
          tube(0x42844c,sign*.53,y,0,.51,1.32,.51,0,Math.PI/2);
          tube(0x498b55,sign*1.16,y+.48,0,.51,1.16,.51);
          ball(0x69a760,sign*1.16,y+1.0,0,.52,.49,.52);
        }
        return;
      case 'train':{
        const red=0xb85242,steel=0x333b49;
        box(steel,0,.88,0,10.2,.43,2.2);
        tube(0x424b55,2.64,1.7,0,1.4,3.85,1.4,0,Math.PI/2);
        box(red,.03,1.88,0,1.92,2.30,2.15);box(cream,-.2,2.27,1.10,.85,.62,.07);
        box(steel,.02,3.03,0,2.35,.22,2.43);tube(steel,3.51,2.39,0,.43,1.24,.44);
        box(0x9e6746,-3.7,1.58,0,4.05,1.27,2.08);box(0xb97d51,-3.67,2.23,0,4.29,.15,2.19);
        for(const x of [-4.88,-2.43,.25,2.18,4.22])for(const side of [-1,1])
          tube(0x242630,x,.53,side*1.02,1.02,.24,1.02,0,0,Math.PI/2);
        for(const z of [-.94,.94])box(0x554843,0,.045,z,12.2,.10,.13);
        for(let j=-5;j<=5;j++)box(0x87553a,j*1.07,.025,0,.36,.08,2.14);
        return;}
      case 'signal':
        tube(0xc7bfa3,0,1.82,0,.22,3.64,.22);box(0x524959,0,3.31,0,.49,.91,.32);
        ball(0xe66f57,0,3.42,.18,.26,.27,.12);
        for(const angle of [-.73,.73])box(cream,0,2.76,.26,1.5,.16,.08,0,angle);
        return;
      case 'building':{
        if(i%3===1){
          box(0xe4cda3,0,1.45,0,5.6,2.1,2.15);box(0x405987,2.94,1.08,0,1.5,1.58,2.02);
          box(0xa6d3dc,3.34,1.54,.01,.71,.49,1.82);
          box(0xd79c43,-.21,1.62,1.08,3.5,.24,.055);
          for(const x of [-1.9,.79,2.91])for(const z of [-1.01,1.01])tube(dark,x,.43,z,.81,.25,.81,0,0,Math.PI/2);
          return;
        }
        const h=5.7+(i%4)*1.53;
        box(0x3e4b68,0,h/2,0,4.3,h,3.45);box(0x687f8d,0,h+.13,0,4.48,.25,3.5);
        for(let y=1.38;y<h-.4;y+=1.1)for(let x=-1.35;x<=1.35;x+=1.35)
          box((Math.floor(y*3+2*x+i)%4===0)?0xdca368:0x6c9db1,x,y,1.75,.61,.47,.055);
        return;}
      case 'lamp':
      case 'floodlight':
      case 'lantern': {
        const flood=kind==='floodlight', haunted=kind==='lantern', h=flood?10.6:haunted?3.89:6.5;
        tube(haunted?wood:metal,0,h/2,0,.26,h,.26);tube(0x48515c,0,.16,0,.55,.32,.55);
        if(flood){
          box(dark,0,h-.18,.23,3.55,1.55,.46);
          for(let row=0;row<2;row++)for(let j=0;j<5;j++)box(0xffebbd,(j-2)*.61,h-.47+row*.55,.49,.49,.35,.08);
        }else if(haunted){
          box(wood,0,h-.19,.48,.18,.18,.99);box(0xb06844,0,h-.60,.88,.54,1.04,.57);
          box(0xffc96c,0,h-.60,1.18,.37,.66,.06);box(0xffd38a,.29,h-.60,.88,.06,.66,.37);
          cone(0x47313b,0,h+.02,.88,.76,.39,.73);
        }else{
          box(0x657b87,0,h-.08,.51,.2,.19,1.1);box(dark,0,h-.22,1.01,.68,.28,.8);
          box(0xffca87,0,h-.38,1.01,.57,.08,.67);
        }return;
      }
      case 'castle':
      case 'fortress':
      case 'tower':{
        const royal=kind==='castle', fortress=kind==='fortress'||c.theme==='lava';
        const wall=royal?0xe1c6b4:fortress?0x6c6575:0x555e70,h=kind==='tower'?4.5:4.4;
        const width=kind==='tower'?3.10:8.25, d=kind==='tower'?2.9:4.65;
        box(wall,0,h/2,0,width,h,d);
        for(let y=.78;y<h-.12;y+=.79)box(royal?0xb8968c:0x474957,0,y,d*.503,width,.08,.042);
        box(0x2c2535,0,1.25,d*.512,kind==='tower'?.78:2.11,2.51,.10);
        if(royal){
          roof(0xa8494b,0,4.99,0,8.7,1.93,5.05);
          for(const x of [-3.18,3.18]){
            tube(0xe9d1ba,x,2.61,1.74,2.2,5.22,2.21);
            cone(0xb54b52,x,6.10,1.74,2.58,2.01,2.60);
            box(0x614157,x,3.70,2.76,.41,.77,.12);
            tube(0xffd99a,x,7.22,1.74,.19,.43,.19);
          }
          box(0x597d9a,0,3.38,2.42,.75,1.08,.14);
        }else{
          for(let j=0;j<(kind==='tower'?3:7);j++)box(0x817784,(j-((kind==='tower'?3:7)-1)/2)*width/(kind==='tower'?3:7),h+.30,d*.44,.57,.62,.58);
          for(const x of [-1,1])box(fortress?0xff9d57:accent,x,1.9,d*.523,.23,.56,.09);
          if(kind==='fortress')for(const x of [-3.38,3.38]){
            box(0x53495d,x,2.79,1.42,1.89,5.58,2.16);
            box(0x947485,x,5.55,1.42,2.06,.19,2.32);
          }
        }
        return;}
      case 'snowman':
        ball(0xf4f5f5,0,1.03,0,2.0,2.12,2.0);ball(0xf2f8ff,0,2.59,0,1.48,1.48,1.59);
        tube(0x45517c,0,3.25,0,1.62,.16,1.62);tube(0x45517c,0,3.6,0,1.17,.59,1.17);
        for(const x of [-.26,.26])ball(dark,x,2.78,.71,.20,.19,.12);
        cone(0xf1844b,0,2.57,.86,.25,.54,.25,0,0,Math.PI/2);
        for(const side of [-1,1])box(wood,side*1.13,1.7,0,.12,1.25,.12,0,side*-.68);
        return;
      case 'iceberg':
        rock(0x75c4d8,0,1.03,0,6.34,2.1,4.8);
        rock(0xa7eaf6,-.80,2.52,-.44,3.47,4.57,3.04,.41,.24);
        rock(0xd4f7fa,1.05,2.68,.11,2.76,3.6,2.4,.19,.42);
        return;
      case 'penguin':
        ball(0x294664,0,1.27,0,1.73,2.38,1.45);ball(0xe9f5f1,0,1.09,.54,1.15,1.63,.61);
        ball(0x354c75,0,2.24,0,1.44,1.22,1.35);
        for(const x of [-.23,.23])ball(0xe9f4f1,x,2.39,.59,.29,.34,.14);
        ball(0xe4aa51,0,2.13,.74,.55,.23,.43);
        for(const x of [-.36,.36])ball(0xe1a052,x,.18,.43,.51,.24,.73);
        return;
      case 'egg':
        ball(0xf3efd7,0,2.02,0,3.21,4.21,3.16);
        for(let j=0;j<8;j++){
          const turn=j*2.40, y=.88+(j%4)*.72;
          const frac=Math.sqrt(1-((y-2.02)/2.105)**2),r=1.57*frac;
          ball(0x66a26e,r*Math.sin(turn),y,r*Math.cos(turn),.84,.66,.24,turn);
        }
        return;
      case 'star': {
        const hues=[0xffd27f,0x72ddea,0xffaadb,0xab9fff];
        const h=hues[i%hues.length];
        p('star',h,0,3.9+(i%3)*.75,0,5.04,5.04,.53);
        p('star',0x372657,0,3.9+(i%3)*.75,.36,3.85,3.85,.10);
        for(let j=0;j<4;j++)rock(j%2?h:0xfff4bc,(j-1.5)*1.83,1.26+(j%3)*1.11,.65,.43,.60,.37);
        return;}
      case 'rock':
      default:
        if(c.theme==='haunted'){
          for(const x of [-1.5,1.5])for(const z of [-1,1])box(wood,x,.61,z,.29,1.21,.29);
          box(0x614957,0,2.09,0,4.31,2.2,2.92);roof(0x422f45,0,3.5,0,4.95,1.85,3.58);
          box(0x251c34,0,2.02,1.48,1.08,1.52,.14);
          for(const angle of [-.89,.76])box(0x96684c,0,2.12,1.59,1.57,.25,.13,0,angle);
          return;
        }
        if(c.theme==='mountain'||c.theme==='valley'){
          const w=c.theme==='mountain'?5.97:4.94, h=c.theme==='mountain'?4.7:3.18;
          rock(c.theme==='mountain'?0x805c42:0x995834,0,h*.46,0,w,h,4.6,.27);
          rock(0xae7953,-.14,h*.70,.10,w*.83,h*.63,4.13,.11);
          rock(0x624332,1.82,h*.22,.75,w*.61,h*.49,2.46,-.31);
          rock(0xd3a077,-1.42,.38,1.54,1.47,.84,1.40,.76);
          return;
        }
        rock(color,0,.8,0,3.8,1.92,3.06,.35);
        rock(c.theme==='jungle'?0x3a8650:0xb99677,1.21,1.03,-.34,2.6,1.99,2.34,.75);
    }
  }
  function scenery(T,scene,id,scale,branches){
    const c=byId.get(id);if(!c)return;
    const root=new T.Group();root.name='QK N64 scenery';root.userData.landmarks=0;
    const centre=centreLine(c), pieces=new Map(), unit=scale*1.1, dummy=new T.Object3D();
    propsFor(c,branches).forEach(([kind,px,pz,propScale=1],i)=>{
      if(c.id==='n64-kalimari-desert'&&kind==='train'&&globalThis.QuizKartKalimariTrain)return;
      // Orient readable facades toward the nearest piece of road.
      let near=null, dist=Infinity;
      for(const point of centre){const d=(point[0]-px)**2+(point[1]-pz)**2;
        if(d<dist){dist=d;near=point;}
      }
      const yaw=Math.atan2(near[0]-px,near[1]-pz), cs=Math.cos(yaw),sn=Math.sin(yaw);
      const parts=[];
      landmark(kind,c,i,(...a)=>parts.push(a));
      const radius=Math.max(...parts.map(([, ,x,y,z,w,h,d,ry=0,rz=0,rx=0])=>
        Math.hypot(x,z)+.5*Math.hypot(w,d,h*(Math.abs(Math.sin(rz))+Math.abs(Math.sin(rx))))));
      const available=Math.min((Math.sqrt(dist)-8)*unit-(roadWidth(id)/2+20)*scale-0.55,
        branchClearance(branches,px*1.1,pz*1.1)*scale-0.48,
        Math.min(px,pz,4000-px,2250-pz)*unit-0.35);
      // Leave a margin around the rail; scale uniformly so tipped parts cannot intrude.
      if(available<=.36)return;
      root.userData.landmarks++;(root.userData.sites||(root.userData.sites=[])).push([px*1.1,pz*1.1,Math.min(propScale,available/(1.10*radius))*radius/scale]);
      const footprint=Math.min(propScale,available/(1.10*radius)), tall=footprint;
      for(const [shape,col,x,y,z,w,h,d,ry=0,rz=0,rx=0] of parts){
        if(!pieces.has(shape))pieces.set(shape,[]);
        pieces.get(shape).push([col,px*unit+footprint*(cs*x+sn*z),y*tall,pz*unit+footprint*(cs*z-sn*x),w*footprint,h*tall,d*footprint,yaw+ry,rz,rx]);
      }
    });
    const makers={
      box:()=>new T.BoxGeometry(1,1,1),tube:()=>new T.CylinderGeometry(.5,.5,1,6),
      cone:()=>new T.ConeGeometry(.5,1,7),rock:()=>new T.IcosahedronGeometry(.5),
      ball:()=>new T.SphereGeometry(.5,6,4),
      roof:()=>{const g=new T.CylinderGeometry(.5,.5,1,3);g.rotateZ(Math.PI/2);g.rotateX(Math.PI/2);g.scale(1,1.34,1.15);return g;},
      star:()=>{
        const shape=new T.Shape();for(let j=0;j<10;j++){const a=j*Math.PI/5,r=j%2?.229:.5,x=Math.sin(a)*r,y=Math.cos(a)*r;if(j)shape.lineTo(x,y);else shape.moveTo(x,y);}
        shape.closePath();const g=new T.ExtrudeGeometry(shape,{depth:1,bevelEnabled:false});g.translate(0,0,-.5);return g;
      }
    };
    for(const [shape,list] of pieces){
      const g=makers[shape](), ns=g.getAttribute('normal'), colors=new Float32Array(ns.count*3);
      for(let i=0;i<ns.count;i++){const brightness=.79+.21*Math.max(-.55,ns.getY(i)*.84+ns.getZ(i)*.25+ns.getX(i)*.25);
        colors.fill(brightness,i*3,i*3+3);
      }
      g.setAttribute('color',new T.BufferAttribute(colors,3));
      const mat=new T.MeshBasicMaterial({color:0xffffff,vertexColors:true});
      // Some shapes have caps/sides with material indices. Use one material/one draw per batch.
      g.clearGroups();
      const instanced=new T.InstancedMesh(g,mat,list.length), tint=new T.Color();
      instanced.frustumCulled=false;instanced.name='QK landmark '+shape;
      list.forEach(([color,x,y,z,w,h,d,yaw,rz,rx],i)=>{
        dummy.position.set(x,y,z);dummy.rotation.set(rx,yaw,rz,'YXZ');dummy.scale.set(w,h,d);
        dummy.updateMatrix();instanced.setMatrixAt(i,dummy.matrix);instanced.setColorAt(i,tint.setHex(color));
      });
      instanced.instanceMatrix.needsUpdate=true;if(instanced.instanceColor)instanced.instanceColor.needsUpdate=true;
      g.addEventListener('dispose',()=>instanced.dispose());
      root.add(instanced);
    }
    scene.add(root);
  }
  globalThis.QuizKartN64=Object.freeze({roadWidth,courses,visual,palette,groupOptions,decorate2D,scenery,compileMainGap,stepMainGap,mainGap2D,mainGap3D});
})();

