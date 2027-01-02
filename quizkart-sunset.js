/**
 * Quiz Kart · Abendlicht für Koopa Troopa Beach.
 * Reine Optik: Strecke, Physik, Quiz und Netzcode bleiben unberührt. Keine externen Dateien.
 *
 * Aufbau (einmal je Streckenwechsel): Abendhimmel, Spiegelungskarte aus diesem Himmel, warmes Licht,
 * ein einziges fest berechnetes Schattenbild für die ganze Strecke, Meer mit Himmelsspiegelung.
 * Je Bild: Uhr für die Wellen, Position der Sonne und der Kartschatten.
 *
 * Vergleich mit der bisherigen Ansicht: ?qkabend=0
 */
(() => {
  'use strict';
  const query=new URLSearchParams(location.search);
  if(query.get('qkabend')==='0'||query.get('qklook')==='classic')return;
  const ID='n64-koopa-troopa-beach';
  const TAU=Math.PI*2;
  // Richtung zur Sonne. Flach genug für lange Schatten, hoch genug für gute Sicht auf die Piste.
  const AZ=.5,EL=.47;                                   // Bogenmass, AZ von +x nach +z
  const SUN=[Math.cos(EL)*Math.cos(AZ),Math.sin(EL),Math.cos(EL)*Math.sin(AZ)];
  // Die sichtbare Sonnenscheibe steht tiefer, damit sie über dem Meer hängt.
  const DISC_EL=.17,DISC=[Math.cos(DISC_EL)*Math.cos(AZ),Math.sin(DISC_EL),Math.cos(DISC_EL)*Math.sin(AZ)];
  const MAP_W=220,MAP_H=123.75;
  let broken=false,shared=null,sun=null,rebuild=null;
  const watched=new WeakSet();
  function giveUp(why){broken=true;console.warn('Quiz Kart: Abendlicht auf diesem Gerät nicht möglich, bisherige Ansicht aktiv.',why||'');const again=rebuild;setTimeout(()=>again?.(),0);}

  /* ---------- Bilder ---------- */
  function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');if(!g)throw Error('Canvas 2D fehlt');return [c,g];}
  function random(seed){return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);}
  function paintSky(T){
    const W=2048,H=1024,[c,g]=canvas(W,H),mid=H/2,rnd=random(0x5eaf00d);
    const sunX=(AZ/TAU+.5)*W,sunY=(.5-DISC_EL/Math.PI)*H;
    const wash=g.createLinearGradient(0,0,0,mid+6);
    [[0,'#2c3f86'],[.34,'#4a57a3'],[.55,'#8a69b0'],[.71,'#d0789f'],[.84,'#f59a81'],[.94,'#fcb277'],[1,'#ffc88a']].forEach(([k,v])=>wash.addColorStop(k,v));
    g.fillStyle=wash;g.fillRect(0,0,W,mid+6);
    // Gegenüber der Sonne wird der Himmel kühler
    const away=(sunX+W/2)%W;
    for(const x of [away-W,away,away+W]){const s=g.createRadialGradient(x,mid-20,10,x,mid-20,620);s.addColorStop(0,'rgba(120,98,186,.50)');s.addColorStop(1,'rgba(120,98,186,0)');g.fillStyle=s;g.fillRect(x-620,0,1240,mid+6);}
    // Leuchten rund um die Sonne
    g.globalCompositeOperation='lighter';
    for(const [r,col] of [[520,'rgba(255,96,40,.17)'],[230,'rgba(255,130,70,.16)'],[90,'rgba(255,170,110,.20)']])for(const x of [sunX-W,sunX,sunX+W]){
      const s=g.createRadialGradient(x,sunY,0,x,sunY,r);s.addColorStop(0,col);s.addColorStop(1,col.replace(/[\d.]+\)$/,'0)'));g.fillStyle=s;g.fillRect(x-r,Math.max(0,sunY-r),2*r,mid+6-Math.max(0,sunY-r));}
    g.globalCompositeOperation='source-over';
    // Gemalte Wolkenbänke: violetter Rücken, von unten golden angestrahlt
    const puff=(x,y,w,h,near)=>{
      const [d,q]=canvas(Math.ceil(w*1.3),Math.ceil(h*2.2)),n=7+Math.floor(rnd()*6);
      for(let j=0;j<n;j++){const u=(j+.5)/n,r=h*(.34+.62*Math.sin(Math.PI*u))*(.72+rnd()*.5);q.beginPath();q.ellipse(w*.15+u*w,h*1.45-r*.55,r*1.7,r,0,0,TAU);q.fillStyle='#fff';q.fill();}
      q.clearRect(0,h*1.5,d.width,h);
      q.globalCompositeOperation='source-in';
      const s=q.createLinearGradient(0,h*.3,0,h*1.5);
      s.addColorStop(0,near?'#f7b9a6':'#a98ac6');s.addColorStop(.45,near?'#f59a8c':'#c98bb4');s.addColorStop(1,near?'#ffe0a0':'#f3ac97');
      q.fillStyle=s;q.fillRect(0,0,d.width,d.height);
      g.globalAlpha=near?.86:.66;for(const o of [-W,0,W])g.drawImage(d,x+o-w*.65,y-h*1.5);g.globalAlpha=1;};
    for(let k=0;k<30;k++){const x=rnd()*W,y=mid-58-rnd()*190,dx=Math.abs(((x-sunX+W*1.5)%W)-W/2);const s=.45+(mid-y)/260;
      if(dx<110&&y>sunY-70)continue;puff(x,y,(90+rnd()*170)*s,(13+rnd()*17)*s,dx<430);}
    for(let k=0;k<26;k++){const x=rnd()*W,y=mid-26-rnd()*70,w=130+rnd()*300;const s=g.createLinearGradient(x,0,x+w,0);s.addColorStop(0,'rgba(255,236,190,0)');s.addColorStop(.5,'rgba(255,236,190,.42)');s.addColorStop(1,'rgba(255,236,190,0)');g.fillStyle=s;const t=1.5+rnd()*3;for(const o of [-W,0]){g.save();g.translate(o,0);g.fillRect(x,y,w,t);g.restore();}}
    // Ferne Inseln als Silhouette, rund um die Sonne bleibt der Blick frei
    for(const [x0,w,h,col] of [[.05,210,25,'#a5719f'],[.16,120,13,'#b97f9f'],[.33,250,30,'#9a6a9e'],[.43,110,12,'#c08a9c'],[.70,170,17,'#bb7b8f'],[.80,260,33,'#96679f'],[.93,140,15,'#a877a4']]){
      const x=x0*W;g.beginPath();g.moveTo(x-w/2,mid+2);for(let j=0;j<=40;j++){const u=j/40,e=Math.sin(Math.PI*u);g.lineTo(x-w/2+u*w,mid+2-h*Math.pow(e,.7)*(.74+.2*Math.sin(u*9+x)+.1*Math.sin(u*23)));}g.closePath();g.fillStyle=col;g.fill();}
    // Unter dem Horizont liegt Dunst, dort liegt im Spiel der Boden davor
    const low=g.createLinearGradient(0,mid,0,H);low.addColorStop(0,'#f3b68c');low.addColorStop(.12,'#d79a8d');low.addColorStop(1,'#96728a');g.fillStyle=low;g.fillRect(0,mid+2,W,H/2);
    const t=new T.CanvasTexture(c);t.name='QK sky '+ID;t.mapping=T.EquirectangularReflectionMapping;t.wrapS=T.RepeatWrapping;t.generateMipmaps=false;t.minFilter=T.LinearFilter;return t;
  }
  function disc(T,stops,size=128){const [c,g]=canvas(size,size),s=g.createRadialGradient(size/2,size/2,0,size/2,size/2,size/2);stops.forEach(([k,v])=>s.addColorStop(k,v));g.fillStyle=s;g.fillRect(0,0,size,size);const t=new T.CanvasTexture(c);t.minFilter=T.LinearFilter;t.generateMipmaps=false;return t;}

  function resources(T,renderer){
    if(shared?.renderer===renderer)return shared;
    const sky=paintSky(T),pm=new T.PMREMGenerator(renderer),env=pm.fromEquirectangular(sky).texture;pm.dispose();
    shared={renderer,sky,env,time:{value:0},quality:{value:2},eye:{value:new T.Vector3()},
      blob:new T.MeshBasicMaterial({color:0x24122e,transparent:true,depthWrite:false,map:null,alphaMap:disc(T,[[0,'#fff'],[.45,'#9a9a9a'],[1,'#000']]),opacity:.62}),
      cast:new T.MeshBasicMaterial({color:0x2a1540,transparent:true,opacity:.44,depthWrite:false,side:T.DoubleSide,
        stencilWrite:true,stencilRef:1,stencilFunc:T.NotEqualStencilFunc,stencilZPass:T.ReplaceStencilOp,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),
      discTex:disc(T,[[0,'#fffbe6'],[.33,'#fff0b8'],[.365,'rgba(255,196,110,.50)'],[.55,'rgba(255,140,70,.16)'],[1,'rgba(255,120,60,0)']],256),
      glowTex:disc(T,[[0,'rgba(255,176,100,.55)'],[.2,'rgba(255,140,80,.26)'],[.5,'rgba(255,110,80,.08)'],[1,'rgba(255,100,80,0)']],256)};
    return shared;
  }

  /* ---------- Licht auf Flächen ---------- */
  const SKYFN=`
    uniform sampler2D qkSky;
    vec3 qkSkyAt(vec3 d){return texture2D(qkSky,vec2(atan(d.z,d.x)*0.15915494+0.5,asin(clamp(d.y,-1.,1.))*0.31830989+0.5)).rgb;}`;
  // Dunst am Horizont, zur Sonne hin golden, gegenüber violett
  const HAZE=`
    vec3 qkHaze(vec3 d){float s=dot(normalize(d.xz+vec2(1e-5)),vec2(${Math.cos(AZ).toFixed(4)},${Math.sin(AZ).toFixed(4)}))*.5+.5;return mix(vec3(.77,.58,.63),vec3(1.,.80,.53),s*s);}`;
  const DISCGL='vec3('+DISC.map(v=>v.toFixed(4)).join(',')+')';
  // Weiche Kante aus vier Abtastungen, weil das Schattenbild nur einmal berechnet wird
  const SOFT=`if(qkQ<.5)shadow=texture2DCompare(shadowMap,shadowCoord.xy,shadowCoord.z);else{vec2 qs=shadowMapSize,qt=shadowCoord.xy*qs-.5,qf=fract(qt);qt=(floor(qt)+.5)/qs;vec2 qe=1./qs;
      qf=qf*qf*(3.-2.*qf);
      shadow=mix(mix(texture2DCompare(shadowMap,qt,shadowCoord.z),texture2DCompare(shadowMap,qt+vec2(qe.x,0.),shadowCoord.z),qf.x),
                 mix(texture2DCompare(shadowMap,qt+vec2(0.,qe.y),shadowCoord.z),texture2DCompare(shadowMap,qt+qe,shadowCoord.z),qf.x),qf.y);}`;
  const SHORE=`
    float qkShore(vec2 p){                                   // >0 im Meer, <0 auf dem Strand
      vec2 c=vec2(${(MAP_W/2).toFixed(1)},${(MAP_H/2).toFixed(2)}),q=abs(p-c)-c+vec2(26.);
      float d=length(max(q,0.))+min(max(q.x,q.y),0.)-48.5;
      return d-1.5*sin(p.x*.083+1.3)*cos(p.y*.071)-.9*sin(p.x*.21+p.y*.17);
    }`;
  function light(T,mat,kind,res){
    const prior=mat.onBeforeCompile,hadMotion=kind==='motion';
    mat.onBeforeCompile=sh=>{
      if(hadMotion)prior.call(mat,sh);
      sh.uniforms.qkT=res.time;sh.uniforms.qkQ=res.quality;sh.uniforms.qkEye=res.eye;   // Lambert bekommt in r128 keine cameraPosition
      sh.vertexShader='varying vec3 vQk;\n'+sh.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
        {vec4 qw=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          qw=instanceMatrix*qw;
        #endif
        vQk=(modelMatrix*qw).xyz;}`);
      let f=sh.fragmentShader;
      f=f.replace('#include <shadowmap_pars_fragment>',T.ShaderChunk.shadowmap_pars_fragment.replace('shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );',SOFT));
      // Ferne Flächen gehen in den Dunst am Horizont über
      f=f.replace('#include <fog_fragment>',`
        #ifdef USE_FOG
          vec3 qkV=vQk-qkEye;
          float fogFactor=smoothstep(fogNear,fogFar,fogDepth);
          if(fogFactor>0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,qkHaze(qkV),fogFactor);
        #endif`);
      let extra='';
      if(kind==='sand')extra=`
        vec2 qo=abs(vQk.xz-vec2(${MAP_W/2}.,${(MAP_H/2).toFixed(2)}))-vec2(${MAP_W/2}.,${(MAP_H/2).toFixed(2)});
        float wet=0.;
        if(max(qo.x,qo.y)>0.)wet=smoothstep(-5.2,-.9,qkShore(vQk.xz));
        if(qkQ>.5)outgoingLight*=1.+.045*sin(vQk.x*2.1+sin(vQk.z*.9)*1.3)*sin(vQk.z*1.7+vQk.x*.35)*(1.-wet);
        if(wet>0.)outgoingLight=mix(outgoingLight,outgoingLight*.66+qkHaze(vQk-qkEye)*.30,wet);`;
      if(kind==='road')extra=`if(qkQ>.5){
        vec3 qv=normalize(vQk-qkEye),qh=normalize(${DISCGL}-qv);
        float gl=pow(clamp(qh.y,0.,1.),240.)*smoothstep(.70,1.,diffuseColor.g/max(.01,diffuse.g));
        outgoingLight+=vec3(1.,.60,.28)*gl*.42*smoothstep(4.,26.,length(vQk-qkEye))*(.3+.7*getShadowMask());
        outgoingLight=mix(outgoingLight,qkHaze(qv),.42*pow(1.-clamp(-qv.y,0.,1.),11.));}`;
      f=f.replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );',extra+'\n gl_FragColor = vec4( outgoingLight, diffuseColor.a );');
      sh.fragmentShader='varying vec3 vQk;\nuniform float qkT,qkQ;\nuniform vec3 qkEye;\n'+HAZE+(kind==='sand'?SHORE:'')+f;
    };
    mat.customProgramCacheKey=()=>'qk-abend-'+kind;
    return mat;
  }
  function slopeShare(T,g){                                   // Anteil steiler Flächen: entscheidet, ob etwas Schatten wirft
    const n=g.attributes.normal;let s=0,step=Math.max(1,Math.floor(n.count/900)),k=0;for(let i=0;i<n.count;i+=step){s+=Math.abs(n.getY(i));k++;}return 1-s/Math.max(1,k);}

  /* ---------- Meer ---------- */
  function water(T,res,pool){
    return new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{qkSky:{value:res.sky},qkT:res.time,qkQ:res.quality,fogNear:{value:70},fogFar:{value:190}},
      vertexShader:`varying vec3 vQk;varying vec2 vP;void main(){vec4 w=vec4(position,1.);
        #ifdef USE_INSTANCING
          w=instanceMatrix*w;
        #endif
        w=modelMatrix*w;vQk=w.xyz;vP=position.xz;gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader:`precision highp float;varying vec3 vQk;varying vec2 vP;uniform float qkT,qkQ,fogNear,fogFar;${SKYFN}${HAZE}${SHORE}
        vec2 wave(vec2 p,vec2 d,float l,float a,float s){float k=6.2832/l;return d*a*k*cos(dot(d,p)*k+qkT*s);}
        void main(){
          ${pool?'float d=3.5*(1.-length(vP)*2.);':'float d=qkShore(vQk.xz);if(d<-.6)discard;'}
          vec3 v=vQk-cameraPosition;float dist=length(v);v/=dist;vec2 p=vQk.xz;
          float calm=1./(1.+dist*.012);
          vec2 n=wave(p,vec2(.8,.6),${pool?'2.6':'9.'},${pool?'.014':'.085'},1.1)+wave(p,vec2(-.45,.89),${pool?'1.7':'5.3'},${pool?'.010':'.045'},1.5)+wave(p,vec2(.97,-.24),${pool?'1.1':'3.1'},${pool?'.006':'.026'},2.1);
          if(qkQ>.5)n+=(wave(p+n*2.,vec2(.3,.95),1.33,.010,2.9)+wave(p-n*2.,vec2(-.86,.5),.83,.0055,3.7))*calm*${pool?'.6':'1.'};
          n*=calm;
          vec3 N=normalize(vec3(-n.x,1.,-n.y)),R=reflect(v,N);R.y=abs(R.y)+.012;R=normalize(R);
          float F=${pool?'.34+.66*pow(1.-clamp(dot(-v,N),0.,1.),2.2)':'.07+.93*pow(1.-clamp(dot(-v,N),0.,1.),3.6)'};
          float deep=1.-exp(-max(0.,d)*.16);
          vec3 body=mix(vec3(.25,.66,.66),vec3(.13,.27,.47),deep)*vec3(1.,.93,.95);
          vec3 col=mix(body,qkSkyAt(R),clamp(F*.92,0.,1.));
          // Glitzernder Sonnenweg
          float g=max(0.,dot(R,${DISCGL}));
          col+=vec3(1.,.72,.38)*(pow(g,420.)*2.2+pow(g,60.)*.42+pow(g,11.)*.13);
          float a=1.;
          ${pool?'a=smoothstep(0.,.5,d)*.96;':`
          // Auslaufende Wellen am Strand
          float run=sin(qkT*.55+p.x*.05+p.y*.04)*.55,e=d+run;
          float lace=.5+.5*sin(p.x*1.9+sin(p.y*1.3+qkT*.3)*1.6)*sin(p.y*2.3-p.x*.4);
          float foam=smoothstep(.05,.3,e)*(1.-smoothstep(.45,1.1+lace*.8,e));
          float second=smoothstep(.0,.25,e-3.1-run)*(1.-smoothstep(.25,.95,e-3.1-run))*lace*.55;
          col=mix(col,vec3(1.,.93,.86),clamp(foam+second,0.,.94));
          a=smoothstep(0.,.28,e)*mix(.72,1.,smoothstep(0.,4.5,d));`}
          col=mix(col,qkHaze(v),smoothstep(fogNear,fogFar,dist)*.94);
          gl_FragColor=vec4(col,a);
        }`});
  }

  /* ---------- Aufbau ---------- */
  function dress(T,scene,id,o){
    rebuild=id===ID?o.rebuild:null;
    if(!watched.has(o.renderer)){
      watched.add(o.renderer);
      // Nach einem Verlust des Grafikkontexts (App-Wechsel, Speicherdruck) Schattenbild und Spiegelung neu berechnen
      o.renderer.domElement.addEventListener('webglcontextrestored',()=>{shared=null;if(sun)sun.shadow.map=null;const again=rebuild;setTimeout(()=>again?.(),0);});
    }
    try{return build(T,scene,id,o);}catch(err){if(id===ID)giveUp(err);return false;}
  }
  function build(T,scene,id,o){
    const renderer=o.renderer;
    if(id!==ID||broken){                                     // andere Strecken bleiben, wie sie sind
      renderer.shadowMap.enabled=false;sun?.shadow.map?.dispose();if(sun)sun.shadow.map=null;return false;}
    const res=resources(T,renderer);
    scene.background=res.sky;
    scene.fog.color.setHex(0xf0b08c);                          // nur für Flächen, die nicht umgestellt werden
    // Warmes Hauptlicht, kühles Himmelslicht
    for(const l of scene.children.slice()){
      if(l.isHemisphereLight){l.color.setHex(0xb6a4e2);l.groundColor.setHex(0xe89c78);l.intensity=.66;}
      if(l.isDirectionalLight)scene.remove(l);
    }
    if(!sun){sun=new T.DirectionalLight(0xffc07a,1.34);sun.castShadow=true;sun.shadow.mapSize.set(3072,1536);}
    const keep=new Set(o.keep||[]),skip=new Set(o.skip||[]),basics=new Map(),meshes=[];
    scene.traverse(m=>{if((m.isMesh||m.isInstancedMesh)&&!skip.has(m))meshes.push(m);});
    const sand=meshes.find(m=>m.material.map?.name==='QK terrain');
    for(const m of meshes){
      const a=m.material;
      if(Array.isArray(a)||keep.has(a)||!(a.isMeshBasicMaterial||a.isMeshLambertMaterial))continue;
      if(a.transparent||m.name==='QK trackside wasser')continue;
      const g=m.geometry,motion=!!g.attributes.qkMove;
      if(!g.attributes.normal){
        g.computeVertexNormals();
        const n=g.attributes.normal;
        // Fahrbahn und Böschung: kleine Neigungen dämpfen, sonst wirkt das flache Licht fleckig
        if(!motion&&slopeShare(T,g)<.3)for(let i=0;i<n.count;i++){const s=n.getY(i)<0?-1:1,x=n.getX(i)*.4,y=n.getY(i)*.4+s*.6,z=n.getZ(i)*.4,l=Math.hypot(x,y,z)||1;n.setXYZ(i,x/l,y/l,z/l);}
      }
      const road=a.map?.name==='QK asphalt',kind=m===sand?'sand':motion?'motion':road?'road':'ding';
      let b=basics.get(a);
      if(!b){
        b=new T.MeshLambertMaterial({color:a.color.clone(),map:a.map||null,vertexColors:a.vertexColors,side:a.side,transparent:a.transparent,opacity:a.opacity,depthWrite:a.depthWrite});
        b.shadowSide=T.DoubleSide;
        if(motion)b.onBeforeCompile=a.onBeforeCompile;
        light(T,b,kind,res);basics.set(a,b);
      }
      m.material=b;m.receiveShadow=true;
      const named=/^QK (trackside netz|landmark|Koopa cave)/.test(m.name);
      m.castShadow=kind!=='sand'&&kind!=='road'&&(named||slopeShare(T,g)>.55);
    }
    for(const a of basics.keys())a.dispose();
    if(sand)sand.material.color.setHex(0xf3cf98);
    // Ein Schattenbild für die ganze Karte, passend auf die Sonnenrichtung zugeschnitten
    const dir=new T.Vector3(...SUN),mid=new T.Vector3(MAP_W/2,0,MAP_H/2),cam=sun.shadow.camera;
    sun.target.position.copy(mid);sun.position.copy(mid).addScaledVector(dir,190);
    const view=new T.Matrix4().lookAt(sun.position,mid,new T.Vector3(0,1,0)).setPosition(sun.position).invert(),p=new T.Vector3();
    let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
    for(const x of [-9,MAP_W+9])for(const z of [-9,MAP_H+9])for(const y of [0,6]){p.set(x,y,z).applyMatrix4(view);x0=Math.min(x0,p.x);x1=Math.max(x1,p.x);y0=Math.min(y0,p.y);y1=Math.max(y1,p.y);}
    Object.assign(cam,{left:x0,right:x1,bottom:y0,top:y1,near:20,far:400});cam.updateProjectionMatrix();
    sun.shadow.bias=-.0012;sun.shadow.normalBias=.03;
    scene.add(sun,sun.target);
    renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.BasicShadowMap;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
    for(const m of o.skip||[])if(m?.material)m.material.visible=false;       // die Wolken sind im Himmel gemalt
    // Meer
    const root=new T.Group();root.name='QK Abendlicht';scene.add(root);
    for(const m of meshes)if(m.name==='QK trackside wasser')m.visible=false;
    // Rahmen statt Vollfläche: unter der Insel muss das Meer nicht gerechnet werden
    const ix=MAP_W/2+6,iz=MAP_H/2+6,R=750,V=[],quad=(a,b,c,d)=>V.push(a,0,b, a,0,d, c,0,b, c,0,b, a,0,d, c,0,d);
    quad(-R,-R,R,-iz);quad(-R,iz,R,R);quad(-R,-iz,-ix,iz);quad(ix,-iz,R,iz);
    const ring=new T.BufferGeometry();ring.setAttribute('position',new T.Float32BufferAttribute(V,3));
    const sea=new T.Mesh(ring,water(T,res,false));
    sea.position.set(MAP_W/2,.1,MAP_H/2);sea.renderOrder=-5;sea.name='QK Abendmeer';root.add(sea);
    // Lagunen neben der Piste spiegeln ebenfalls
    const tubes=meshes.find(m=>m.name==='QK landmark tube'),mats=[];
    if(tubes?.instanceColor){const c=new T.Color(),m=new T.Matrix4();
      for(let i=0;i<tubes.count;i++){tubes.getColorAt(i,c);if(Math.hypot(c.r-.2196,c.g-.6,c.b-.6588)<.01){tubes.getMatrixAt(i,m);mats.push(m.clone());}}}
    let pools=null;
    if(mats.length){
      pools=new T.InstancedMesh(new T.CircleGeometry(.5,28).rotateX(-Math.PI/2),water(T,res,true),mats.length);
      const lift=new T.Matrix4().makeTranslation(0,2.6,0);mats.forEach((m,i)=>pools.setMatrixAt(i,m.multiply(lift)));
      pools.frustumCulled=false;pools.name='QK Abendlagune';root.add(pools);
    }
    // Sonnenscheibe und weicher Lichtschein
    const sprite=(tex,size,depth,opacity)=>{const s=new T.Sprite(new T.SpriteMaterial({map:tex,blending:T.AdditiveBlending,transparent:true,depthWrite:false,depthTest:depth,fog:false,opacity}));s.scale.set(size,size,1);s.frustumCulled=false;root.add(s);return s;};
    const ball=sprite(res.discTex,44,true,1),glow=sprite(res.glowTex,170,false,.5);glow.renderOrder=20;
    // Möwen, nur auf mittlerer und hoher Stufe
    const birds=new T.Group();root.add(birds);
    {const P=[],F=[];for(let k=0;k<9;k++){const a=k*2.4,r=18+k*6,x=MAP_W/2+Math.cos(a)*r*1.7,z=MAP_H/2+Math.sin(a)*r,y=13+k%4*2.2;
      for(const s of [-1,1]){P.push(0,0,.45, 0,0,-.35, s*1.7,0,-.25);F.push(0,k,s, 0,k,s, 1,k,s);P.splice(P.length-9,9,...[[0,0,.45],[0,0,-.35],[s*1.7,0,-.25]].flatMap(q=>[x+q[0],y,z+q[2]]));}}
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('qkB',new T.Float32BufferAttribute(F,3));
      const m=new T.Mesh(g,new T.ShaderMaterial({side:T.DoubleSide,uniforms:{qkT:res.time},vertexShader:`attribute vec3 qkB;uniform float qkT;varying float vS;void main(){vec3 p=position;float t=qkT*.35+qkB.y*1.7;
        p.y+=qkB.x*(.25+.75*sin(qkT*5.5+qkB.y*2.))+sin(t)*1.2;p.xz+=vec2(cos(t),sin(t))*9.;vS=qkB.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
        fragmentShader:'precision mediump float;varying float vS;void main(){gl_FragColor=vec4(mix(vec3(1.,.93,.88),vec3(.46,.37,.52),smoothstep(.55,1.,vS)),1.);}'}));
      m.frustumCulled=false;m.name='QK Möwen';birds.add(m);}
    const calm=(()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches;}catch{return false;}})();
    const karts=new Set(),inv=new T.Quaternion(),L=new T.Vector3(),flat=new T.Matrix4(),eye=new T.Vector3(),look=new T.Vector3(),toSun=new T.Vector3(...DISC);
    let frames=0,level=-1;
    scene.userData.qkSunsetKarts=karts;
    scene.userData.qkSunset=(seconds,quality,camera)=>{
      if(!calm)res.time.value=seconds%3600;
      if(quality!==level){level=quality;frames=0;renderer.shadowMap.needsUpdate=true;}      // neue Stufe zeigt andere Kulissen
      res.quality.value=quality;birds.visible=quality>=1&&!calm;
      const far=scene.fog.far,near=scene.fog.near;
      for(const m of [sea,pools])if(m){m.material.uniforms.fogNear.value=near;m.material.uniforms.fogFar.value=far;}
      camera.getWorldPosition(eye);res.eye.value.copy(eye);const reach=Math.min(camera.far*.9,234);
      ball.position.copy(eye).addScaledVector(toSun,reach);ball.scale.setScalar(44*reach/234);
      glow.position.copy(ball.position);camera.getWorldDirection(look);
      glow.visible=quality>=1;glow.material.opacity=.5*Math.max(0,Math.min(1,(look.dot(toSun)-.35)/.5));
      for(const k of karts){
        if(!k.g.parent){karts.delete(k);continue;}
        k.shade.visible=quality>=1;if(!k.g.visible||quality<1)continue;
        // Umriss entlang der Sonnenstrahlen auf die Fahrbahn drücken
        L.set(...SUN).applyQuaternion(inv.copy(k.g.quaternion).invert()).divide(k.g.scale);
        const y=k.blob.position.y+.01,ly=Math.max(.3/k.g.scale.y,L.y),a=L.x/ly,b=L.z/ly;
        flat.set(1,-a,0,a*y, 0,0,0,y, 0,-b,1,b*y, 0,0,0,1);
        k.inner.updateMatrix();k.shade.matrix.multiplyMatrices(flat,k.inner.matrix);k.shade.matrixWorldNeedsUpdate=true;
      }
      // Sicherheitsnetz: meldet ein Gerät einen Shaderfehler, kommt die bisherige Ansicht zurück
      if(frames<90&&++frames%10===3&&renderer.info.programs.some(q=>q.diagnostics&&q.diagnostics.runnable===false))giveUp();
    };
    return true;
  }
  function paint(T,mat){                                      // Lack und Chrom spiegeln den Abendhimmel
    mat.envMap=shared.env;mat.envMapIntensity=mat.userData.qkEnv??.7;mat.needsUpdate=true;}
  /* Nach dem Bau eines Karts: gespiegelter Himmel im Lack und ein Schatten in Kartform. */
  function kart(T,scene,k){
    const karts=scene.userData.qkSunsetKarts;if(!karts||!shared)return;
    const old=k.bodyMat,lack=new T.MeshStandardMaterial({color:old.color.clone(),roughness:.27,metalness:.12});
    lack.userData.qkEnv=.62;paint(T,lack);
    k.g.traverse(m=>{if(!m.isMesh)return;if(m.material===old)m.material=lack;else if(m.material.isMeshStandardMaterial&&m.material!==lack)paint(T,m.material);});
    old.dispose();k.bodyMat=lack;
    k.blob.material=shared.blob;
    const shade=new T.Mesh(k.hull,shared.cast);shade.matrixAutoUpdate=false;shade.frustumCulled=false;shade.renderOrder=-1;shade.name='QK Kartschatten';
    k.g.add(shade);karts.add({g:k.g,inner:k.inner,blob:k.blob,shade});
  }
  globalThis.QuizKartSunset=Object.freeze({dress,kart,id:ID});
})();
