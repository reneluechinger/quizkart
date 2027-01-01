/* Quiz Kart Pistenrand: eigene Low-Poly-Details für die 16 N64-inspirierten Kurse.
   Reine Optik. Keine Kollision, kein Einfluss auf Strecken, Physik, Netzcode oder Rennuhr.
   Alles ist aus einfachen Formen neu modelliert, ohne fremde Modelle, Figuren, Texturen oder Logos.
   Aufbau: je Grafikstufe (0 niedrig, 1 mittel, 2 hoch) zusammengefasste Netze in Kacheln, damit wenig Zeichenaufrufe anfallen. */
(() => {
  'use strict';
  const TAU=Math.PI*2;
  const DARK=0x2a3142,WOOD=0x7c5a40,WOODL=0xa67c52,STEEL=0x8b95a1,CREAM=0xf3e6c8,WHITE=0xf7f7f2;
  const SHIRTS=[0xe8554e,0x3f8fd8,0xf6c445,0x4fb477,0xf28b3c,0x9a6bd0,0xf4f1e6,0x38b6b0,0xe878a8];
  const SKIN=[0xf2c9a0,0xd9a06c,0x9c6540,0x6f4630,0xf7d9bd],HAIR=[0x3a2a22,0x6b4528,0xd7a54a,0x1e1c22,0x9b4a2c];

  /* ---------- Grundformen: einmal je Three-Instanz ---------- */
  const shapeCache=new WeakMap();
  function shapes(T){
    if(shapeCache.has(T))return shapeCache.get(T);
    const pull=(g,drop)=>{
      const q=g.index?g.toNonIndexed():g,p=q.getAttribute('position').array,n=q.getAttribute('normal').array,P=[],N=[];
      for(let i=0;i<p.length;i+=9){
        if(drop&&n[i+1]<-.95&&n[i+4]<-.95&&n[i+7]<-.95)continue;       // Unterseiten sieht niemand
        const ax=p[i+3]-p[i],ay=p[i+4]-p[i+1],az=p[i+5]-p[i+2],bx=p[i+6]-p[i],by=p[i+7]-p[i+1],bz=p[i+8]-p[i+2];
        if(Math.hypot(ay*bz-az*by,az*bx-ax*bz,ax*by-ay*bx)<1e-7)continue;
        for(let k=0;k<9;k++){P.push(p[i+k]);N.push(n[i+k]);}
      }
      g.dispose();if(q!==g)q.dispose();
      return {P,N};
    };
    const flat=(pts,both)=>{
      const P=[],N=[];
      for(const t of pts){P.push(...t);for(let k=0;k<3;k++)N.push(0,.45,.9);
        if(both){P.push(t[0],t[1],t[2],t[6],t[7],t[8],t[3],t[4],t[5]);for(let k=0;k<3;k++)N.push(0,.45,.9);}}
      return {P,N};
    };
    const star=[];for(let j=0;j<10;j++){const at=k=>{const a=k*Math.PI/5,r=k%2?.22:.5;return [Math.sin(a)*r,Math.cos(a)*r,0];};star.push([0,0,0,...at(j+1),...at(j)]);}
    const s={
      box:pull(new T.BoxGeometry(1,1,1),true),
      slab:pull(new T.BoxGeometry(1,1,1),false),
      tube:pull(new T.CylinderGeometry(.5,.5,1,6),true),
      drum:pull(new T.CylinderGeometry(.5,.5,1,10),true),
      taper:pull(new T.CylinderGeometry(.34,.5,1,6),true),
      cone:pull(new T.ConeGeometry(.5,1,6,1,true)),
      blade:pull(new T.ConeGeometry(.5,1,3,1,true)),
      pyra:pull(new T.ConeGeometry(.7071,1,4,1,true).rotateY(Math.PI/4)),
      rock:pull(new T.IcosahedronGeometry(.5)),
      gem:pull(new T.OctahedronGeometry(.5)),
      ball:pull(new T.SphereGeometry(.5,8,6)),
      dome:pull(new T.SphereGeometry(.5,10,4,0,TAU,0,Math.PI/2)),
      disc:pull(new T.CircleGeometry(.5,12).rotateX(-Math.PI/2)),
      ring:pull(new T.TorusGeometry(.5,.05,4,18)),
      hoop:pull(new T.TorusGeometry(.5,.045,3,9)),
      roof:pull((()=>{const g=new T.CylinderGeometry(.5,.5,1,3);g.rotateZ(Math.PI/2);g.rotateX(Math.PI/2);g.scale(1,1.34,1.15);return g;})()),
      flag:flat([[0,0,0,1,-.5,0,0,-1,0]],true),                          // Wimpel, am linken Rand befestigt
      pennant:flat([[-.5,0,0,0,-1,0,.5,0,0]],true),
      quad:flat([[-.5,-.5,0,.5,-.5,0,.5,.5,0],[-.5,-.5,0,.5,.5,0,-.5,.5,0]],true),
      star:flat(star,true)
    };
    shapeCache.set(T,s);return s;
  }

  /* ---------- Modellbau ---------- */
  function model(T,draw,variant,seed){
    const S=shapes(T),P=[],C=[],M=[],mx=new T.Matrix4(),nm=new T.Matrix3(),o=new T.Object3D(),v=new T.Vector3(),n=new T.Vector3(),col=new T.Color();
    let state=seed>>>0||1,offset=[0,0,0,0],spin=null;
    const rnd=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/4294967296);
    // p(Form, Farbe, x,y,z, Breite,Höhe,Tiefe, {ry,rz,rx, glow, sway, hop, bob, ph})
    const p=(shape,color,x,y,z,w,h=w,d=w,a={})=>{
      const src=S[shape];
      o.position.set(x,y,z);o.rotation.set(a.rx||0,a.ry||0,a.rz||0,'YXZ');o.scale.set(w||1e-3,h||1e-3,d||1e-3);o.updateMatrix();
      mx.copy(o.matrix);
      if(offset[3]||offset[0]||offset[1]||offset[2]){const m=new T.Matrix4().makeRotationY(offset[3]).setPosition(offset[0],offset[1],offset[2]);mx.premultiply(m);}
      nm.getNormalMatrix(mx);col.setHex(color);
      for(let i=0;i<src.P.length;i+=3){
        v.fromArray(src.P,i).applyMatrix4(mx);n.fromArray(src.N,i).applyMatrix3(nm).normalize();
        const light=a.glow?1:.80+.24*Math.max(-.75,n.x*.33+n.y*.84+n.z*.36);
        P.push(v.x,v.y,v.z);C.push(Math.min(1,col.r*light),Math.min(1,col.g*light),Math.min(1,col.b*light));
        // sway: nur das freie Ende der Form bewegt sich
        const free=a.sway?(shape==='flag'?src.P[i]:shape==='pennant'?-src.P[i+1]:src.P[i+1]+.5):0;
        M.push(a.sway?a.sway*free:0,a.bob?-a.bob:a.hop||0,(a.ph||0)+(a.sway?x*.9:0));
      }
    };
    const at=(x,y,z,r,fn)=>{const old=offset;offset=[x,y,z,r];fn();offset=old;};
    draw({p,at,i:variant,rnd,pick:l=>l[Math.floor(rnd()*l.length)],spin:x=>{spin=x;}});
    let r=0,top=0;for(let i=0;i<P.length;i+=3){r=Math.max(r,Math.hypot(P[i],P[i+2]));top=Math.max(top,P[i+1]);}
    return {P:new Float32Array(P),C:new Float32Array(C),M:new Float32Array(M),moving:M.some((x,i)=>i%3<2&&x),r,top,spin};
  }

  /* ---------- Bausteine ---------- */
  function person({p,rnd,pick},x,y,z,o={}){
    const shirt=o.shirt??pick(SHIRTS),skin=pick(SKIN),hair=pick(HAIR),ph=rnd()*6.28,hop=rnd()<.62?.14+rnd()*.16:0,m={hop,ph},k=.9+rnd()*.22,up=rnd();
    p('box',pick([0x33415e,0x4b4038,0x2e2f3a,0x6a7686]),x,y+.30*k,z,.34,.60*k,.25,m);
    p('box',shirt,x,y+.86*k,z,.44,.58*k,.29,m);
    p('gem',skin,x,y+1.38*k,z,.44,.50,.44,m);
    p('gem',hair,x,y+1.57*k,z-.05,.43,.28,.43,m);for(const s of [-1,1])p('box',0x2a2230,x+s*.07,y+1.40*k,z+.17,.05,.07,.05,m);
    if(up<.62)for(const s of [-1,1])p('box',shirt,x+s*.33,y+1.32*k,z,.11,.56,.12,{...m,rz:-s*.42});
    else for(const s of [-1,1])p('box',shirt,x+s*.28,y+.84*k,z,.11,.52,.13,{...m,rz:s*.12});
    if(o.hat==='straw'){p('tube',0xe5c77c,x,y+1.56*k,z,.72,.05,.72,m);p('tube',0xd8b25f,x,y+1.66*k,z,.36,.18,.36,m);}
    if(o.hat==='wool'){p('gem',pick(SHIRTS),x,y+1.58*k,z,.52,.44,.52,m);p('gem',WHITE,x,y+1.84*k,z,.17,.17,.17,m);p('box',pick(SHIRTS),x,y+1.13*k,z,.38,.12,.34,m);}
    if(o.hat==='cap'&&rnd()<.5)p('box',pick(SHIRTS),x,y+1.60*k,z+.05,.40,.14,.50,m);
    if(o.hat==='lamp'){p('gem',0xffd58a,x+.42,y+1.05*k,z+.14,.24,.32,.24,{...m,glow:1});}
    if(!o.hat&&rnd()<.16){p('box',WOODL,x+.36,y+1.72*k,z,.05,.9,.05,m);p('quad',pick(SHIRTS),x+.66,y+2.0*k,z,.6,.38,1,{...m,sway:.1,ph});}
  }
  const gem=(p,c,x,y,z,s,a)=>p('gem',c,x,y,z,s,s*1.15,s,a);
  function tuft(c1,c2,tall=1){return ({p,rnd})=>{for(let j=0;j<6;j++){const a=j*2.4+rnd(),r=.12+rnd()*.42,h=(.45+rnd()*.5)*tall;
    p('blade',j%2?c1:c2,Math.cos(a)*r,h/2,Math.sin(a)*r,.17,h,.17,{rx:Math.sin(a)*.35,rz:-Math.cos(a)*.35,ry:a,sway:.05,ph:a});}};}
  function flowerbed(cols,leaf){return ({p,rnd,pick})=>{for(let j=0;j<7;j++){const a=j*2.4,r=.2+j*.14,x=Math.cos(a)*r,z=Math.sin(a)*r,h=.3+rnd()*.3;
    p('blade',leaf,x,h/2,z,.14,h,.14);gem(p,pick(cols),x,h+.05,z,.27);if(j%3===0)p('blade',leaf,x+.2,.16,z,.3,.32,.1,{ry:a});}};}
  function stones(cols,size=1){return ({p,rnd,pick})=>{for(let j=0;j<4;j++){const a=j*2.1+rnd(),r=.15+j*.24,s=(.28+rnd()*.5)*size;
    p('rock',pick(cols),Math.cos(a)*r*size,s*.26,Math.sin(a)*r*size,s*1.25,s*.8,s,{ry:a});}};}
  function bush(cols,bloom){return ({p,rnd,pick})=>{for(let j=0;j<3;j++){const a=j*2.2;p('rock',cols[j%cols.length],Math.cos(a)*.5,.42+j*.14,Math.sin(a)*.45,1.35,1.0+rnd()*.3,1.25,{ry:a});}
    if(bloom)for(let j=0;j<6;j++){const a=j*1.05;gem(p,pick(bloom),Math.cos(a)*.92,.5+rnd()*.5,Math.sin(a)*.86,.22);}};}
  function roundTree(cols,tall=1){return ({p,rnd,i})=>{const h=(2.1+rnd()*.8)*tall;p('taper',WOOD,0,h/2,0,.6,h,.6);
    p('rock',cols[0],0,h+.9,0,3.2,2.7,3.1,{ry:i});p('rock',cols[1],.8,h+1.5,.45,2.2,2.0,2.1,{ry:1});p('rock',cols[2%cols.length],-.75,h+1.8,-.3,1.9,1.8,1.9,{ry:2});};}
  function poplar(cols){return ({p,rnd})=>{const h=5.5+rnd()*2;p('tube',WOOD,0,.5,0,.35,1,.35);p('rock',cols[0],0,h*.48,0,1.7,h*.85,1.7);p('rock',cols[1],.18,h*.62,.2,1.3,h*.62,1.3,{ry:1});};}
  function pineTree(snow,cols=[0x23594f,0x2f7061,0x3c8271]){return ({p,rnd})=>{const k=.85+rnd()*.5;p('tube',WOOD,0,.5*k,0,.5,k,.5);
    for(let j=0;j<4;j++){const w=(3.3-j*.72)*k,y=(1.7+j*1.05)*k;p('cone',cols[j%3],0,y,0,w,1.9*k,w,{ry:j*.5});if(snow)p('cone',0xf0f8fb,0,y+.33*k,0,w*.68,1.3*k,w*.68,{ry:j*.5+.3});}};}
  function palmTree(cols,tall=5.4){return ({p,rnd})=>{const h=tall+rnd()*1.4,lean=.10+rnd()*.1;let x=0;
    for(let j=0;j<4;j++){p('taper',j%2?0x9b7049:0x8a613f,x,h*(j+.5)/4,0,.52-j*.05,h/4+.08,.52-j*.05,{rz:-lean*j*.6});x+=lean*h/4*(.3+j*.45);}
    for(let j=0;j<8;j++){const a=j*TAU/8;p('blade',cols[j%cols.length],x+Math.cos(a)*1.25,h-.12-(j%2)*.25,Math.sin(a)*1.25,.9,2.9,.22,{ry:-a-Math.PI/2,rx:1.95,sway:.07,ph:a});}
    for(let j=0;j<3;j++)p('gem',0x6e4a31,x+Math.cos(j*2.1)*.25,h-.3,Math.sin(j*2.1)*.25,.4);};}
  function hill(cols,w=34,h=10){return ({p,rnd})=>{p('dome',cols[0],0,-.2,0,w,h*2,w*.8);p('dome',cols[1],w*.27,-.2,w*.1,w*.62,h*1.3,w*.6);p('dome',cols[2%cols.length],-w*.28,-.2,w*.06,w*.55,h*1.05,w*.5);
    for(let j=0;j<7;j++){const a=rnd()*TAU,r=w*.27;const x=Math.cos(a)*r,z=Math.sin(a)*r*.8,y=h*.78;p('cone',cols[3]??cols[1],x,y+1,z,2,3.2,2);}};}
  function peak(cols,w=30,h=22,cap){return ({p,rnd})=>{p('rock',cols[0],0,h*.22,0,w,h*1.35,w*.85,{ry:rnd()*3});p('rock',cols[1],w*.33,h*.12,w*.12,w*.62,h*.8,w*.6,{ry:1});p('rock',cols[2%cols.length],-w*.36,h*.1,0,w*.56,h*.66,w*.6,{ry:2});
    if(cap)p('rock',cap,0,h*.62,0,w*.42,h*.62,w*.37,{ry:.3});};}
  function mesa(cols,w=15,h=11){return ({p,rnd})=>{let y=0;for(let j=0;j<5;j++){const t=h/5*(.8+rnd()*.4),k=w*(1-j*.055+(rnd()-.5)*.05);p('drum',cols[j%cols.length],(rnd()-.5)*.5,y+t/2,0,k,t,k*.72,{ry:.2*j});y+=t*.98;}
    for(let j=0;j<5;j++){const a=j*1.3;p('rock',cols[1],Math.cos(a)*w*.5,.5,Math.sin(a)*w*.38,2.8,2,2.4,{ry:a});}};}
  function tower(lit,body){return ({p,i,rnd,pick})=>{const h=11+((i*7)%5)*4.2,w=5+rnd()*2.4,d=4.6;p('box',body[i%body.length],0,h/2,0,w,h,d);p('box',0x202840,0,h+.25,0,w*1.03,.5,d*1.03);
    if(i%2)p('box',body[(i+1)%body.length],0,h+1.5,0,w*.6,2.6,d*.6);else{p('tube',STEEL,.8,h+2,0,.16,4,.16);p('gem',0xff6464,.8,h+4,0,.4,.4,.4,{glow:1});}
    for(let y=1.6;y<h-1;y+=1.7)for(const s of [1,-1])for(let k=0;k<3;k++)if(rnd()<.66)p('quad',pick(lit),(k-1)*w*.3,y,s*(d/2+.04),w*.2,.85,1,{glow:1});
    for(let y=2;y<h-1;y+=3.4)for(const s of [1,-1])if(rnd()<.8)p('quad',pick(lit),s*(w/2+.04),y,0,d*.7,.7,1,{ry:Math.PI/2,glow:1});};}
  function stand(colA,colB,hat){return ctx=>{const {p,rnd}=ctx;const W=11;
    for(let row=0;row<4;row++){p('box',row%2?colA:colB,0,.35+row*.35,-row*1.15,W,.7+row*.7,1.15);p('box',WHITE,0,.72+row*.7,-row*1.15+.5,W,.06,.1);
      for(let k=0;k<9;k++)if(rnd()<.8)person(ctx,(k-4)*1.16+(rnd()-.5)*.3,.7+row*.7,-row*1.15,{hat});}
    for(const x of [-5.4,0,5.4])p('tube',STEEL,x,3,-4.3,.2,6,.2);p('slab',colA,0,6,-2.2,W+.8,.22,5,{rx:.1});p('slab',WHITE,0,5.78,.25,W+.8,.34,.12);
    for(let k=0;k<10;k++)p('pennant',k%2?colA:0xffe08a,(k-4.5)*1.15,5.62,.32,.8,.7,1,{sway:.14,ph:k});};}
  function tent(a,b){return ({p})=>{for(let j=0;j<4;j++)p('tube',WHITE,j%2?1.6:-1.6,1.1,j<2?1.6:-1.6,.14,2.2,.14);p('pyra',a,0,2.95,0,3.9,1.6,3.9);p('pyra',b,0,3.35,0,2.3,1.05,2.3);
    p('box',b,0,2.15,1.9,3.8,.28,.06);p('box',WOODL,0,.55,1.3,3,1.1,.6);p('tube',DARK,0,4.0,0,.08,.9,.08);p('flag',a,.04,4.4,0,.9,.5,1,{sway:.16});
    for(let k=0;k<4;k++)gem(p,[0xf2624f,0xffd15c,0x6fc17a,0xf7f1dc][k],-1+k*.66,1.22,1.3,.34);};}
  function balloon(a,b){return ({p,i})=>{const m={bob:.55,ph:i*2},y=15+i*3.4;p('ball',a,0,y,0,6.4,6.8,6.4,m);p('drum',b,0,y+.2,0,6.55,1.5,6.55,m);p('cone',a,0,y-3.5,0,3.6,2.2,3.6,{...m,rz:Math.PI});
    for(const [x,z] of [[-.6,-.6],[.6,-.6],[.6,.6],[-.6,.6]])p('box',DARK,x,y-4.9,z,.06,2,.06,m);p('box',0x9b6a3c,0,y-6.1,0,1.5,1.1,1.5,m);p('box',0xc99354,0,y-5.55,0,1.65,.16,1.65,m);};}
  function house(wall,roof,lit){return ({p,i})=>{const w=4.6+i*.7;p('box',wall,0,1.4,0,w,2.8,4);p('roof',roof,0,3.45,0,w+.9,1.7,4.6);p('box',roof,w*.28,4.3,-.6,.6,1.6,.6);p('box',WOOD,0,.95,2.03,.95,1.9,.08);
    for(const x of [-1,1]){p('box',WHITE,x*w*.3,1.6,2.02,1.1,1.1,.07);p('box',lit||0x8fc4d8,x*w*.3,1.6,2.06,.85,.85,.06,{glow:lit?1:0});}};}
  function logs(c=WOOD){return ({p})=>{for(const [x,y] of [[-.55,.3],[.55,.3],[0,.82]]){p('tube',c,x,y,0,.6,2.6,.6,{rx:Math.PI/2});p('tube',0xd9ad74,x,y,1.31,.46,.03,.46,{rx:Math.PI/2});}};}
  function banner(a,b){return ({p})=>{for(const x of [-2.1,2.1])p('tube',STEEL,x,.85,0,.1,1.7,.1);p('slab',a,0,1.05,0,4.3,1.0,.1);for(let k=0;k<5;k++)p('quad',b,(k-2)*.78,1.05,.07,.28,.62,1,{rz:-.5});p('slab',WHITE,0,1.58,0,4.3,.08,.13);};}
  function marshal(c){return ctx=>{const {p}=ctx;p('slab',c,0,.5,.35,1.5,1,.1);p('slab',WHITE,0,.62,.41,1.5,.16,.03);person(ctx,0,0,-.2,{shirt:0xff8b35,hat:'cap'});
    p('tube',WHITE,.62,1.55,-.1,.06,1.6,.06);p('flag',0xffe14d,.64,2.3,-.1,1,.62,1,{sway:.26});};}
  function tyres(a,b){return ({p})=>{for(let k=0;k<4;k++)for(let j=0;j<3;j++)p('tube',(k+j)%2?a:b,(k-1.5)*.84,.17+j*.33,0,.82,.31,.82);};}
  function lampPost(c,light){return ({p})=>{p('tube',c,0,2.3,0,.14,4.6,.14);p('box',c,0,4.55,.45,.12,.12,1);p('box',light,0,4.42,.85,.42,.18,.42,{glow:1});};}
  function boat(hull,sail){return ({p,i})=>{const m={bob:.14,ph:i*1.9};p('box',hull,0,.35,0,4.6,.8,1.6,m);p('blade',hull,2.9,.38,0,1.6,1.5,.8,{...m,rz:-Math.PI/2});p('box',CREAM,-.3,.82,0,3.8,.14,1.3,m);
    if(sail){p('tube',WOOD,.2,3.2,0,.14,5,.14,m);p('flag',sail,.3,5.5,0,2.6,4.2,1,m);p('flag',WHITE,.1,5.1,.02,-1.9,3.6,1,m);}else{p('box',CREAM,-.7,1.35,0,1.5,1,1.1,m);p('box',0x8fc4d8,-.1,1.45,0,.4,.5,1.12,m);}};}
  function pillar(c1,c2,h=4.4,broken){return ({p,i,rnd})=>{const H=broken?h*(.4+.25*i):h;p('box',c1,0,.25,0,1.7,.5,1.7);p('drum',c2,0,H/2+.4,0,1.15,H,1.15);if(broken){p('rock',c2,.2,H+.4,0,1.15,.7,1.1);p('drum',c2,1.9,.5,.4,1,1.6,1,{rz:1.57,ry:rnd()*2});}else p('box',c1,0,H+.6,0,1.6,.45,1.6);};}
  function brazier(stone){return ({p})=>{p('taper',stone,0,.8,0,.9,1.6,.9);p('drum',DARK,0,1.7,0,1.2,.34,1.2);p('blade',0xff7a2c,0,2.35,0,.9,1.5,.9,{glow:1,sway:.22});p('blade',0xffd054,.08,2.2,.05,.5,1.05,.5,{glow:1,sway:.26,ry:1,ph:1});};}
  function pool(rim,c1,c2,w=8){return ({p})=>{p('drum',rim,0,.1,0,w+.9,.3,w*.7+.9);p('disc',c1,0,.28,0,w,1,w*.7,{glow:1});p('disc',c2,w*.1,.31,w*.05,w*.62,1,w*.4,{glow:1});for(let k=0;k<5;k++)p('disc',0xffffff,Math.cos(k*1.9)*w*.28,.34,Math.sin(k*1.9)*w*.2,.5,1,.16,{ry:k,glow:1});
    for(let k=0;k<7;k++)p('rock',rim,Math.cos(k*.9)*w*.52,.25,Math.sin(k*.9)*w*.38,1.2,.8,1,{ry:k});};}
  function planet(c1,c2,ring){return ({p,i})=>{const s=5+i*2.3,m={bob:.5,ph:i},y=5+i*4;p('ball',c1,0,y,0,s,s,s,m);p('rock',c2,s*.2,y+s*.14,s*.24,s*.56,s*.5,s*.56,m);
    if(ring)p('ring',ring,0,y,0,s*1.75,s*1.75,s*2,{...m,rx:1.25,ry:.3,glow:1});else for(let k=0;k<4;k++)p('gem',c2,Math.cos(k*1.7)*s*.43,y+Math.sin(k*2)*s*.2,Math.sin(k*1.7)*s*.43,s*.2,s*.2,s*.2,m);};}

  /* ---------- Themen-Objekte ---------- */
  const G1=[0x3f8a46,0x58a552,0x7cbd62],GD=[0x2b6b42,0x3d8450,0x5a9c5b];
  const lib={
    grass:tuft(0x6cb355,0x4c9647),grassTall:tuft(0x7dbb58,0x559a45,1.6),grassDark:tuft(0x3f8f54,0x2c7146,1.35),dry:tuft(0xc9a45e,0xa98348,1.15),reed:tuft(0x6b7f6a,0x4a5d5a,2.3),
    flowersWarm:flowerbed([0xffce4a,0xf2694f,0xfff2d0],0x4d9648),flowersCool:flowerbed([0xb89be8,0xf3a1c8,0xffffff,0x8fc5f2],0x4f9a58),flowersTropic:flowerbed([0xff5f8a,0xffb03b,0xe84f3d],0x2b8051),
    stonesGrey:stones([0xa9b0b2,0x8a9397,0xc2c8c6]),stonesSand:stones([0xd9ae78,0xb98457,0xe8c793]),stonesRed:stones([0xb9683f,0x93492f,0xd38a58],1.3),stonesBrown:stones([0x8a5f41,0x6d4932,0xab7d56],1.35),stonesDark:stones([0x574b5c,0x6c5b6b,0x40364a],1.3),stonesIce:stones([0xa5dcea,0xd6f2f8,0x7fc4da],1.2),
    bush:bush(G1),bushBloom:bush(GD,[0xffd35c,0xf27c8e,0xffffff]),bushRose:bush([0x2c7048,0x3f8856],[0xe8486a,0xffb1c3]),bushDry:bush([0xa98a51,0x8f7440,0xc4a566]),bushJungle:bush([0x1f6b45,0x2f8753,0x4ba05c],[0xff7b4f,0xffd24d]),
    tree:roundTree(G1),treeDark:roundTree(GD,1.2),treeFruit:roundTree([0x4b9a4b,0x66b256,0xe06a4e]),poplar:poplar([0x3a8349,0x58a056]),cypress:poplar([0x27644a,0x3a7c58]),
    pine:pineTree(false),pineSnow:pineTree(true),palm:palmTree([0x2f9a55,0x49b463,0x258a4c]),palmJungle:palmTree([0x1f7f4a,0x349a55,0x57b05a],7.5),
    tyresRed:tyres(0xe4573d,WHITE),tyresBlue:tyres(0x2d78b8,WHITE),tyresPlain:tyres(0x2b2d36,0x454953),
    logs:logs(),
    hayRoll:({p})=>{p('drum',0xd9ae4c,0,.8,0,1.6,1.7,1.6,{rx:Math.PI/2});p('drum',0xf0cf74,0,.8,.86,1.3,.04,1.3,{rx:Math.PI/2});p('drum',0xb98b35,0,.8,.89,.6,.04,.6,{rx:Math.PI/2});for(let k=0;k<4;k++)p('blade',0xe3bf62,-.7+k*.5,.14,1.0,.2,.3,.2);},
    sunflower:({p})=>{for(let k=0;k<5;k++){const x=(k-2)*.62,z=(k%2)*.5,h=1.7+(k*3%4)*.18;p('box',0x4f9443,x,h/2,z,.09,h,.09,{sway:.05,ph:k});p('blade',0x5ca84e,x+.2,h*.5,z,.45,.5,.1,{rz:-.9});p('tube',0xffc933,x,h,z+.06,.68,.1,.68,{rx:1.35});p('tube',0x6b4324,x,h+.02,z+.13,.34,.08,.34,{rx:1.35});}},
    scarecrow:({p})=>{p('box',WOOD,0,1.2,0,.14,2.4,.14);p('box',WOOD,0,1.75,0,2,.12,.12);p('box',0xc8543e,0,1.6,0,.75,.95,.4);for(const s of [-1,1])p('box',0xc8543e,s*.7,1.75,0,.7,.26,.3);p('ball',0xe9c98a,0,2.4,0,.6,.6,.6);p('tube',0xb98b3b,0,2.65,0,1,.06,1);p('cone',0xa87a30,0,2.95,0,.56,.6,.56);},
    cropRow:({p,i})=>{const c=[0x77b34a,0xe0c255,0x4f9a4a][i%3];p('box',0x7a5638,0,.08,0,9,.16,6.6);for(let r=0;r<5;r++)for(let k=0;k<9;k++)p('blade',k%2?c:0x8cc458,(k-4)*.96,.55,(r-2)*1.3,.5,.95,.5,{ry:k});},
    tractor:({p})=>{p('box',0x3e8c49,.6,1.15,0,2.2,.95,1.1);p('box',0x2e6d39,-.9,1.5,0,1.5,1.5,1.5);p('box',0x9fd3dd,-.9,2.35,0,1.4,.9,1.4);p('box',0x2e6d39,-.9,2.9,0,1.7,.16,1.7);for(const z of [-.95,.95]){p('drum',DARK,-1,.9,z,1.8,.5,1.8,{rx:Math.PI/2});p('drum',0xf2c441,-1,.9,z*1.04,.9,.52,.9,{rx:Math.PI/2});p('drum',DARK,1.2,.55,z*.8,1.1,.4,1.1,{rx:Math.PI/2});}p('tube',DARK,1.1,2,.3,.14,1,.14);},
    cowHerd:({p})=>{for(let k=0;k<3;k++){const x=(k-1)*2.9,z=(k%2)*1.9,b=k%2?0xf3ece1:0x9a623c,f=k%2?0x3d332e:0xf3ece1;p('box',b,x,1.15,z,1.9,.95,.9);p('rock',f,x-.3,1.3,z+.2,1,.8,.75);p('box',b,x+1.15,1.5,z,.68,.62,.6);p('box',0xe9b3a5,x+1.5,1.36,z,.22,.32,.5);for(const a of [-.7,.7])for(const c of [-.28,.28])p('box',f,x+a,.4,z+c,.22,.8,.22);}},
    sheep:({p})=>{for(let k=0;k<3;k++){const x=(k-1)*1.6,z=(k*2%3)*.8;p('rock',0xfaf6ec,x,.72,z,1.3,1,1);p('gem',0x3c3836,x+.72,.9,z,.5,.55,.45);for(const a of [-.3,.3])p('box',0x3c3836,x+a,.2,z,.14,.4,.4);}},
    picket:({p})=>{for(let k=0;k<7;k++){p('box',WHITE,(k-3)*.62,.5,0,.22,1,.09);p('blade',WHITE,(k-3)*.62,1.08,0,.25,.2,.12);}for(const y of [.35,.75])p('box',0xe7e2d4,0,y,-.07,4.3,.12,.07);},
    barnBig:({p})=>{p('box',0xb0412f,0,2.3,0,8,4.6,6.2);p('roof',0x5f3a34,0,5.7,0,8.8,2.7,7);for(const x of [-1,1])p('box',CREAM,x*1.05,1.5,3.12,.16,3,.08);p('box',0x7d2c22,0,1.5,3.1,2,3,.06);for(const s of [-1,1])p('box',CREAM,0,1.5,3.16,.15,3.4,.05,{rz:s*.58});p('box',CREAM,0,4.6,3.14,1.3,1.1,.08);p('box',DARK,0,4.6,3.18,1,.8,.06);p('box',CREAM,0,3.2,3.12,8,.16,.08);p('drum',0xcfcabd,6.2,3.6,-.6,3,7.2,3);p('dome',0x9eabb4,6.2,7.15,-.6,3.1,2.4,3.1);for(const y of [2,4,6])p('drum',0xa9a599,6.2,y,-.6,3.06,.12,3.06);},
    mill:({p,spin})=>{p('taper',CREAM,0,3.8,0,4.2,7.6,4.2);p('cone',0x9a4f3c,0,8.5,0,3.7,2.2,3.7);p('box',WOOD,0,.95,1.95,1,1.9,.3);for(const y of [3,5.2])p('box',0x7fb2c4,0,y,1.7-y*.08,.7,.9,.3);p('tube',WOOD,0,7.1,1.6,.34,1.5,.34,{rx:Math.PI/2});spin({kind:'sails',y:7.1,z:2.35,speed:.7});},
    turbine:({p,spin})=>{p('taper',0xe7ecee,0,6.5,0,.9,13,.9);p('box',0xe7ecee,0,13.1,.1,.7,.7,1.7);spin({kind:'rotor',y:13.1,z:1.1,speed:1.0});},
    wheel:({p,spin})=>{for(const z of [-1.2,1.2])for(const s of [-1,1])p('box',0xe9eef2,s*2.4,4.5,z,.34,9.9,.34,{rz:s*.5});p('box',0xc94f43,0,.4,0,7,.8,4.2);p('box',0xffd76c,0,.86,0,7.2,.12,4.4);spin({kind:'ferris',y:9,z:0,speed:.16});},
    tentRed:tent(0xe4573d,0xfff0cf),tentBlue:tent(0x2f86c6,0xfff0cf),tentGreen:tent(0x3b9f6b,0xffe38a),
    balloonWarm:balloon(0xef6748,0xffdd75),balloonCool:balloon(0x3a9fd0,0xf8f3de),balloonGreen:balloon(0x39a877,0xfff0b6),
    standGreen:stand(0x2b9063,0x2a5688,'cap'),standRed:stand(0xd9503c,0xf0b542,'cap'),standTeal:stand(0x1d8ba0,0xc96b35,'cap'),
    pit:({p})=>{p('box',0xe8ecef,0,2,0,14,4,4.6);p('box',0x2c4c74,0,4.2,0,14.6,.5,5.2);p('box',0x8cc2d6,0,3.15,2.33,13,.8,.06);for(let k=0;k<4;k++){const x=(k-1.5)*3.4;p('box',DARK,x,1.15,2.32,2.7,2.3,.06);p('box',[0xe4573d,0x3a9fd0,0xffcf4f,0x4db177][k],x,2.45,2.38,2.7,.3,.08);}for(let k=0;k<5;k++){p('tube',STEEL,(k-2)*3,5.6,0,.1,2.4,.1);p('flag',[0xe4573d,0xffcf4f,0x3a9fd0][k%3],(k-2)*3,6.7,0,1.4,.9,1,{sway:.25,ph:k});}},
    screen:({p})=>{for(const x of [-2.6,2.6])p('box',STEEL,x,2.4,0,.34,4.8,.34);p('box',DARK,0,6,0,8,4.4,.6);p('quad',0x63c7dc,0,6,.33,7.3,3.7,1,{glow:1});p('quad',0x3a8fb0,0,5.0,.35,7.3,1.6,1,{glow:1});for(let k=0;k<3;k++)p('quad',0xfff3c4,-1.9+k*1.9,6.4,.37,.9,1.9,1,{rz:-.55,glow:1});p('quad',0xf26a4b,0,4.5,.37,6.2,.24,1,{glow:1});},
    bannerRed:banner(0xe4573d,0xfff0cf),bannerBlue:banner(0x2b6fae,0xffe07a),bannerGreen:banner(0x2b8c60,0xfff0cf),bannerPurple:banner(0x6b4b9a,0xffd36b),bannerOrange:banner(0xe98a2f,0x3c2b3a),
    marshal:marshal(0xe9eef0),
    hillGreen:hill([0x4f9552,0x62a75a,0x3f8449,0x2f6f42]),hillFarm:hill([0x77a851,0x8fba5a,0x639548,0x3e7b40]),hillSnow:hill([0xdcebf4,0xf1f8fb,0xc2dcea,0x39766a],36,12),hillJungle:hill([0x24633f,0x317a48,0x1d5337,0x1b5a36],36,15),
    hillDune:({p})=>{p('dome',0xe2bd7c,0,-.2,0,30,7,18);p('dome',0xd1a867,8,-.2,4,20,5,12);p('dome',0xeccd92,-9,-.2,3,18,4.5,12);},
    peakBrown:peak([0x7a5136,0x93664a,0x5f3e2b],32,26,0xb58a63),peakSnow:peak([0x7f9fb8,0x9bb9cc,0x6a8ba6],34,30,0xf4fafc),peakIce:peak([0x8ccfe2,0xb4e5f0,0x6db6d0],26,24,0xf0fbfd),peakRed:peak([0xa4583a,0xbc7149,0x84432f],28,20),
    starfish:({p,rnd})=>{p('star',0xf27d4f,0,.09,0,.9,.9,1,{rx:-1.5});p('gem',0xffe3c2,.7,.1,.3,.4,.26,.34);p('gem',0xf3b6a8,-.6,.1,.45,.34,.24,.3);p('gem',0xffffff,.1,.08,-.7,.26,.2,.3);},
    sandcastle:({p})=>{p('box',0xe3bd78,0,.35,0,1.6,.7,1.3);for(const x of [-.75,.75])for(const z of [-.6,.6]){p('tube',0xd8ae67,x,.55,z,.5,1.1,.5);p('cone',0xe9c98a,x,1.3,z,.58,.45,.58);}p('box',0x8a6238,0,.3,.67,.34,.5,.04);p('tube',WOOD,0,1.15,0,.05,.9,.05);p('flag',0xef5a4a,.02,1.55,0,.55,.34,1,{sway:.14});p('tube',0x3a9fd0,1.5,.22,.5,.5,.44,.5);},
    beachSet:({p,i})=>{const c=[0xef5a4a,0x2f9fc4,0xffb938,0x6bbf73][i%4];p('tube',WHITE,0,1.5,0,.1,3,.1,{rz:.08});p('cone',c,-.1,3,0,3.3,.95,3.3);p('cone',WHITE,-.1,3.18,0,2,.72,2);p('box',c,1.3,.06,.5,1,.07,2.1);p('box',WHITE,1.3,.07,.5,.35,.08,2.1);p('box',0xd7a05f,-1.3,.35,.5,.9,.12,1.5);p('box',0xd7a05f,-1.3,.75,-.3,.9,.9,.12,{rx:-.4});p('ball',0xffe27a,1.5,.3,-1,.6,.6,.6);p('rock',0xef5a4a,1.5,.34,-.96,.42,.6,.5);},
    surf:({p})=>{for(let k=0;k<4;k++){const c=[0xffb938,0x2f9fc4,0xef5a4a,0x6bbf73][k];p('ball',c,(k-1.5)*.78,1.25,0,.6,2.6,.16,{rx:-.12});p('box',WHITE,(k-1.5)*.78,1.25,.09,.08,2.1,.05,{rx:-.12});}p('box',WOOD,0,.8,-.15,3.5,.12,.12);p('box',WOOD,-1.7,.5,-.15,.13,1,.13);p('box',WOOD,1.7,.5,-.15,.13,1,.13);},
    beachHut:({p,i})=>{const c=[0x49b3c0,0xf0866a,0xffc75a][i%3];for(const x of [-1.5,1.5])for(const z of [-1.3,1.3])p('tube',WOOD,x,.4,z,.2,.8,.2);p('box',c,0,1.9,0,3.6,2.2,3.1);p('roof',0xd9b46c,0,3.6,0,4.5,1.6,4);p('box',WHITE,0,1.7,1.57,1.9,1.1,.06);p('box',0x3c4a55,0,1.7,1.6,1.6,.9,.05);p('box',WOODL,0,1.15,1.85,2.2,.12,.6);for(let k=0;k<4;k++)p('pennant',k%2?c:WHITE,(k-1.5)*.9,2.9,2.05,.8,.5,1,{sway:.1,ph:k});},
    lighthouse:({p})=>{for(let k=0;k<5;k++)p('taper',k%2?0xe4503f:WHITE,0,1.6+k*3,0,5-k*.5,3.02,5-k*.5);p('drum',DARK,0,15.9,0,3.6,.4,3.6);p('drum',0xffe9a0,0,17,0,2,1.9,2,{glow:1});p('cone',0xe4503f,0,18.7,0,3,1.6,3);p('rock',0x93836f,0,.4,0,10,2.6,8);p('box',WHITE,4,1.8,1,3.4,2.4,3);p('roof',0xe4503f,4,3.5,1,4,1.2,3.6);},
    boatRed:boat(0xd9503c,0xffe6b3),boatBlue:boat(0x2c6ea3,0xff8f5e),boatOld:boat(0x4f4044),
    rockArch:({p})=>{for(const s of [-1,1]){p('rock',0xb98d62,s*4,2.4,0,4,6.4,3.6,{ry:s});p('rock',0xa17750,s*4.6,.9,.6,4.6,3,4);}p('rock',0xc99d70,0,5.7,0,11,2.9,3.4,{ry:.1});p('rock',0x4fa35c,-1,7,0,4,1.1,2.4);},
    crabs:({p})=>{for(let k=0;k<2;k++){const x=k*1.3-.6,z=k*.6;p('rock',0xe9603f,x,.3,z,.8,.42,.6);for(const s of [-1,1]){p('gem',0xf27d5a,x+s*.55,.45,z+.25,.3,.26,.24);p('box',0xc94d30,x+s*.42,.13,z,.3,.07,.5,{rz:s*.4});p('gem',WHITE,x+s*.14,.6,z+.2,.15);}}},
    cactus:({p,i})=>{const h=2.6+i*.55;p('tube',0x3b8a52,0,h/2,0,.72,h,.72);p('gem',0x4f9f5f,0,h,0,.74,.6,.74);for(const [s,y] of [[-1,.45],[1,.6]]){p('tube',0x3b8a52,s*.6,h*y,0,.44,.9,.44,{rz:Math.PI/2});p('tube',0x4f9f5f,s*1,h*y+.5,0,.44,1.2,.44);p('gem',0xf2729a,s*1,h*y+1.15,0,.34);}p('gem',0xffcf5c,0,h+.3,0,.4);},
    cactusSmall:({p})=>{for(let k=0;k<4;k++){const a=k*1.9;p('gem',k%2?0x4f9f5f:0x3b8a52,Math.cos(a)*.42,.4,Math.sin(a)*.4,.66,.86,.66,{ry:a});p('gem',k%2?0xf2729a:0xffcf5c,Math.cos(a)*.42,.84,Math.sin(a)*.4,.22);}},
    tumble:({p})=>{for(let k=0;k<3;k++)p('hoop',k%2?0xa87f45:0xc79d5c,0,.6,0,1.2,1.2,1.2,{ry:k*1.05,rx:k*.5});},
    ribs:({p})=>{for(let k=0;k<5;k++){const s=1.5-Math.abs(k-2)*.22;p('hoop',0xefe3c8,(k-2)*.85,.15,0,s*1.7,s*2.1,2,{ry:Math.PI/2});}p('box',0xe2d3b2,0,1.55,0,4.3,.2,.24);p('rock',0xf5ead0,2.8,.5,0,1.3,.9,.9);p('gem',0x6a4a38,3.1,.6,.35,.26);},
    telegraph:({p})=>{p('tube',WOOD,0,3.1,0,.22,6.2,.22);p('box',WOOD,0,5.6,0,2.4,.16,.16);p('box',WOOD,0,4.9,0,1.7,.14,.14);for(const x of [-1,-.5,.5,1])p('box',0x9fd3dd,x,5.78,0,.12,.22,.12);},
    saloon:({p,i})=>{const c=[0xb9744a,0x9a5d49,0xc79760][i%3];p('box',c,0,2.2,0,6,4.4,4.4);p('box',0x8a4f35,0,4.9,2.1,6.4,2,.3);p('box',0xf0cf8f,0,5,2.27,4.4,.8,.05);for(let k=0;k<4;k++)p('box',0x7d4a35,(k-1.5)*1.9,1.25,3.5,.18,2.5,.18);p('slab',0x8a4f35,0,2.6,2.9,6.6,.18,1.8,{rx:.12});p('box',WOOD,0,.15,3,6.4,.3,1.7);p('box',DARK,0,1.1,2.22,1.2,2,.05);for(const x of [-1.9,1.9]){p('box',0xffdf9a,x,1.4,2.22,1.1,1.1,.05);p('box',0xffdf9a,x,3.5,2.22,.9,.9,.05);}p('tube',WOOD,3.8,.6,2.4,1,1.2,1);},
    waterTower:({p})=>{for(const x of [-1.2,1.2])for(const z of [-1.2,1.2])p('box',WOOD,x,2.6,z,.24,5.2,.24);p('drum',0x9a6a45,0,6.5,0,3.8,2.8,3.8);for(const y of [5.6,7.3])p('drum',DARK,0,y,0,3.88,.14,3.88);p('cone',0x6c4b3a,0,8.5,0,4.3,1.3,4.3);p('box',WOOD,0,2.6,1.2,3,.14,.1,{rz:.8});p('box',WOOD,0,2.6,1.2,3,.14,.1,{rz:-.8});},
    mesaRed:mesa([0xa45738,0xc77b4c,0x8c4630,0xd99863],16,12),mesaSmall:mesa([0xb0643f,0xd18c57,0x94503a],7,5.5),mesaBrown:mesa([0x77503a,0x9b6f4d,0x5d3f2e,0xb78d64],13,12),
    spire:({p,i})=>{const h=7+i*2.4;let y=0;for(let k=0;k<5;k++){const t=h/5;p('drum',[0xa9653f,0xcf935f,0x8f5235][k%3],Math.sin(k)*.25,y+t/2,0,3.4-k*.42+(k===4?.9:0),t,3.1-k*.4+(k===4?.8:0),{ry:k*.5});y+=t;}},
    skyA:tower([0xffd98a,0xffc06a,0x8fd7ee],[0x2e3c5f,0x3e4d74,0x263250]),skyB:tower([0xff9fc0,0xffe3a3,0x9fe9e4],[0x473a66,0x2f4a66,0x553f5a]),
    billboard:({p,i})=>{const a=[0xff5f7e,0x46d3e0,0xffc247][i%3],b=[0xffd76c,0xff6fa8,0x5b57d6][i%3];for(const x of [-2,2])p('tube',STEEL,x,1.7,0,.26,3.4,.26);p('box',DARK,0,4.7,0,6.6,3,.4);p('quad',a,0,4.7,.23,6.1,2.55,1,{glow:1});p('quad',b,-1.5,4.7,.25,1.9,1.9,1,{rz:.785,glow:1});for(let k=0;k<3;k++)p('quad',WHITE,1.35,5.3-k*.6,.26,2.3-k*.5,.28,1,{glow:1});for(const x of [-2,0,2])p('box',0xfff3c4,x,6.35,.5,.5,.12,.25,{glow:1});},
    cityLamp:lampPost(0x5b6b84,0xffe3a0),carPark:({p,i})=>{for(let k=0;k<3;k++){const c=[0xe4573d,0x3a9fd0,0xf2c441,0xe7ecee,0x6bbf73][(i+k)%5],x=(k-1)*2.6;p('box',c,x,.6,0,1.7,.6,3.6);p('box',0x1f2a3d,x,1.1,-.1,1.5,.55,1.9);p('box',c,x,1.42,-.1,1.4,.1,1.6);for(const s of [-.55,.55]){p('box',0xfff0b8,x+s,.66,1.82,.34,.2,.05,{glow:1});p('box',0xff4a4a,x+s,.66,-1.82,.34,.2,.05,{glow:1});}for(const z of [-1.1,1.1])p('box',0x15181f,x,.28,z,1.8,.5,.6);}},
    containers:({p,i})=>{const c=[0xd4593f,0x2f86b0,0xe0a93a,0x4c9a6a];for(const [x,y,k] of [[-1.3,1.05,0],[1.3,1.05,1],[0,3.15,2]]){p('box',c[(k+i)%4],x,y,0,2.3,2.05,5.4);for(let j=0;j<4;j++)p('box',DARK,x,y,-1.9+j*1.27,2.34,1.8,.08);}},
    cones:({p})=>{for(let k=0;k<4;k++){const x=(k-1.5)*.85;p('box',0x2c2f3a,x,.05,0,.5,.1,.5);p('cone',0xff7a35,x,.45,0,.4,.8,.4);p('tube',WHITE,x,.45,0,.27,.13,.27);}},
    hydrant:({p})=>{p('tube',0xe4503f,0,.4,0,.34,.8,.34);p('dome',0xe4503f,0,.8,0,.42,.4,.42);p('box',0xf2c441,0,.55,0,.62,.18,.2);p('box',0x7d8896,1.1,.55,0,.9,1.1,.6);p('box',0x5b6673,1.1,1.13,0,1,.1,.7);},
    bollards:({p})=>{for(let k=0;k<4;k++){p('tube',0x39465f,(k-1.5)*1.05,.45,0,.24,.9,.24);p('tube',0x59e0e8,(k-1.5)*1.05,.82,0,.26,.1,.26,{glow:1});}},
    snowHeap:({p})=>{p('dome',0xf3f9fc,0,-.05,0,2.6,1.5,2.1);p('dome',0xdcecf5,1.1,-.05,.3,1.7,1,1.5);p('dome',0xffffff,-.9,-.05,.5,1.3,.8,1.2);},
    snowBushes:({p})=>{for(let k=0;k<3;k++){p('rock',0x3c7c70,(k-1)*.95,.42,(k%2)*.5,1.2,.95,1.1);p('rock',0xf3f9fc,(k-1)*.95,.72,(k%2)*.5,1,.6,.95);}for(let k=0;k<4;k++)gem(p,0xe4503f,(k-1.5)*.7,.5,.7+(k%2)*.3,.18);},
    snowFriend:({p})=>{p('ball',0xf7fbfd,0,.75,0,1.6,1.55,1.6);p('ball',0xffffff,0,1.85,0,1.15,1.1,1.15);p('box',0xe4573d,0,1.38,0,1,.2,.95);p('box',0xe4573d,.35,1.1,.5,.22,.6,.1);p('blade',0xff8b35,0,1.86,.75,.18,.6,.18,{rx:Math.PI/2});for(const x of [-.2,.2])p('gem',DARK,x,2.05,.5,.14);p('tube',0x3c4a77,0,2.35,0,1.15,.08,1.15);p('tube',0x3c4a77,0,2.65,0,.75,.55,.75);for(const s of [-1,1])p('box',WOOD,s*1,1.3,0,.09,1,.09,{rz:-s*.9});},
    cabin:({p})=>{for(let k=0;k<5;k++)p('box',k%2?0x8a5f41:0x9d7050,0,.3+k*.56,0,5.4,.56,4.2);p('roof',0xf3f9fc,0,3.8,0,6.5,2,5.2);p('box',0x5b4438,0,3.02,2.3,6.3,.2,.3);p('box',0x6b4a35,0,1,2.13,1,2,.06);for(const x of [-1.8,1.8]){p('box',0xffd57d,x,1.6,2.14,1,.9,.05,{glow:1});p('box',0x6b4a35,x,1.6,2.17,.08,.9,.04);}p('box',0x77706f,1.6,4.6,-.8,.7,1.6,.7);for(let k=0;k<3;k++)p('rock',0xe9eef3,1.7+k*.3,6+k*.9,-.8,.8+k*.35,.7+k*.3,.8,{bob:.18,ph:k});},
    igloo:({p})=>{p('dome',0xe4f3f9,0,-.05,0,4.6,4.4,4.6);for(const y of [.55,1.15])p('drum',0xb7dbe9,0,y,0,4.52-y*.55,.07,4.52-y*.55);p('tube',0xd0e9f3,0,.55,2.4,1.9,1.5,1.9,{rx:Math.PI/2});p('disc',0x3b6078,0,.55,3.17,1.3,1,1.3,{rx:Math.PI/2});},
    skiGate:({p})=>{for(const s of [-1,1]){const c=s<0?0xe4503f:0x2f78b8;for(const x of [0,.8])p('tube',c,s*1.5+x*s,1,0,.08,2,.08);p('quad',c,s*1.9,1.4,0,.75,.6,1,{sway:.1});}},
    sled:({p})=>{p('box',0xb0743f,0,.5,0,1,.12,2.3);for(const x of [-.4,.4])p('box',0xe4503f,x,.18,0,.1,.12,2.6);for(const [x,c] of [[-.2,0x3a9fd0],[.2,0xffcf4f]])p('box',c,x,.8,x*2,.55,.5,.55);},
    iceSpikes:({p,rnd})=>{for(let k=0;k<5;k++){const a=k*1.3,h=1.3+rnd()*1.9;p('gem',[0x8fdcec,0xc6f0f7,0x66bfd8][k%3],Math.cos(a)*.7,h*.42,Math.sin(a)*.6,.75,h,.7,{rz:Math.cos(a)*-.25,rx:Math.sin(a)*.25});}},
    icebergBig:({p})=>{p('rock',0x7ccbe0,0,2,0,13,7,9);p('rock',0xb7e9f3,-2,4.5,-.5,7.5,9,6,{ry:.5});p('rock',0xe2f8fc,2.2,4,.6,6,7.4,5,{ry:1.1});p('rock',0xffffff,-2,7.4,-.5,3.6,3,3.2);},
    penguins:({p,rnd})=>{for(let k=0;k<4;k++){const x=(k-1.5)*1.15,z=(k%2)*.7,m={hop:rnd()<.6?.12:0,ph:k*1.7},s=.8+rnd()*.3;p('ball',0x2b3d57,x,.75*s,z,.95*s,1.45*s,.85*s,m);p('ball',0xf6f9f8,x,.68*s,z+.2*s,.68*s,1.1*s,.6*s,m);p('gem',0x2b3d57,x,1.55*s,z,.78*s,.75*s,.75*s,m);p('blade',0xffa63d,x,1.5*s,z+.45*s,.2,.4,.2,{...m,rx:Math.PI/2});for(const q of [-1,1]){p('box',0x2b3d57,x+q*.5*s,.85*s,z,.12,.75*s,.35,{...m,rz:q*.3});p('box',0xffa63d,x+q*.2,.06,z+.3,.24,.1,.36,m);}}},
    fishHole:({p})=>{p('disc',0x2a6c8c,0,.06,0,2,1,1.8);p('ring',0xe8f6fb,0,.08,0,2.1,1.9,2,{rx:Math.PI/2});p('box',WOODL,1.6,.35,0,.7,.7,.6);p('tube',WOOD,1.1,1,.1,.07,2.2,.07,{rz:.9});p('box',0x3a9fd0,2,.25,.9,.5,.5,.5);p('gem',0xaec4cf,-1.5,.15,.6,.7,.26,.3);p('gem',0xaec4cf,-1.6,.15,.95,.6,.24,.3);},
    station:({p})=>{for(const x of [-2,2])for(const z of [-1,1])p('box',STEEL,x,.6,z,.2,1.2,.2);p('tube',0xe9604a,0,2.3,0,2.6,6,2.6,{rz:Math.PI/2});for(const x of [-1.8,0,1.8])p('tube',WHITE,x,2.3,0,2.68,.2,2.68,{rz:Math.PI/2});for(const x of [-.9,.9])p('box',0x3b6078,x,2.5,1.2,.8,.7,.3);p('tube',STEEL,2.2,5,0,.1,3,.1);p('dome',0xe8eef2,2.2,6.4,0,1.5,1,1.5,{rz:.7});p('tube',STEEL,-2.2,4.8,0,.08,2.6,.08);p('flag',0xffcf4f,-2.2,6,0,1.3,.8,1,{sway:.24});},
    scaffold:({p})=>{for(const x of [-2,0,2])for(const z of [-.8,.8])p('box',WOOD,x,2.3,z,.22,4.6,.22);for(const y of [1.5,3,4.4])p('box',WOODL,0,y,0,4.7,.14,2);for(const x of [-1,1])p('box',WOOD,x,2.3,.85,.14,3.2,.1,{rz:x*.75});p('box',0xe0a93a,1,4.8,0,.9,.7,.7);p('tube',WOOD,-1.4,4.9,0,.6,.9,.6);},
    mineCart:({p})=>{for(const z of [-.5,.5])p('box',STEEL,0,.12,z,5.4,.12,.12);for(let k=0;k<7;k++)p('box',WOOD,(k-3)*.82,.06,0,.24,.1,1.7);p('pyra',0x6a4a3a,0,.85,0,2.3,1.9,1.7,{rz:Math.PI});p('box',0x5b6069,0,.95,0,2.2,.9,1.4);for(let k=0;k<4;k++)p('rock',k%2?0xc98b52:0x8a5f41,(k-1.5)*.46,1.5,(k%2)*.3-.15,.8,.6,.7,{ry:k});for(const x of [-.7,.7])for(const z of [-.62,.62])p('tube',DARK,x,.38,z,.55,.14,.55,{rx:Math.PI/2});},
    rockCluster:({p})=>{p('rock',0x7a543b,0,1.2,0,4,3.4,3.4,{ry:.4});p('rock',0x9a7150,1.8,.8,.7,2.8,2.1,2.4,{ry:1});p('rock',0x5f402e,-1.7,.7,.5,2.5,1.9,2.2,{ry:2});p('rock',0xb58a63,.1,2.3,-.1,2.3,1.6,2);p('blade',0x86924f,1,1.5,1.5,.4,.8,.3);p('blade',0x86924f,1.3,1.4,1.4,.3,.6,.3);},
    dirtHeap:({p})=>{p('rock',0x8a4f35,0,.5,0,5.6,2.4,3.6,{ry:.2});p('rock',0xa96544,1.4,.5,.4,3.4,1.9,2.6);p('rock',0xbf7a52,-.9,1.1,0,2.8,1.3,2);},
    bigTruck:({p,i})=>{const c=[0xe4573d,0x3a9fd0,0xffcf4f][i%3];for(const x of [-1.6,1.6])for(const z of [-1.3,1.3]){p('drum',0x1e2028,x,1.1,z,2.2,.95,2.2,{rx:Math.PI/2});p('drum',STEEL,x,1.1,z*1.1,1,.8,1,{rx:Math.PI/2});}p('box',DARK,0,1.7,0,4,.3,1.4);p('box',c,0,2.4,0,5,.95,2.2);p('box',c,-.2,3.3,0,2.3,.95,2);p('box',0xa9dbe6,-.2,3.35,0,2.4,.6,1.9);for(let k=0;k<3;k++)p('blade',0xffe07a,1.3+k*.5,2.45,1.13,.4,.8,.06,{rz:-1.57});p('tube',STEEL,-1.9,3.6,.7,.16,1.6,.16);p('tube',STEEL,-1.9,3.6,-.7,.16,1.6,.16);},
    floodMast:({p})=>{p('taper',STEEL,0,6,0,.7,12,.7);p('box',DARK,0,12,.1,5,2.2,.4,{rx:-.2});for(let r=0;r<2;r++)for(let k=0;k<5;k++)p('box',0xfff4cf,(k-2)*.95,11.5+r*.95,.4,.75,.75,.1,{glow:1});},
    hedgeBlock:({p,i})=>{p('box',0x2f7350,0,.8,0,4,1.6,1.3);p('box',0x45905f,0,1.62,0,4.06,.12,1.36);for(let k=0;k<3;k++)p('rock',0x3c8558,(k-1)*1.3,1.5,.1,1.3,.7,1.3);if(i%2)for(let k=0;k<5;k++)gem(p,0xf5a8bd,(k-2)*.75,.7+(k%2)*.5,.7,.26);},
    topiaryDuo:({p})=>{for(const x of [-1,1]){p('box',0xe7d9c0,x,.35,0,1,.7,1);p('box',0xd1be9d,x,.72,0,1.12,.12,1.12);p('tube',WOOD,x,1.1,0,.14,.9,.14);p('ball',0x367c55,x,1.85,0,1.25,1.2,1.25);p('ball',0x4f9a67,x,2.8,0,.85,.8,.85);}},
    roseArch:({p})=>{for(const s of [-1,1])for(const z of [-.45,.45])p('box',WHITE,s*1.5,1.5,z,.14,3,.14);for(let k=0;k<11;k++){const a=Math.PI*k/10;p('rock',k%2?0x3b8257:0x4f9a67,Math.cos(a)*1.55,2.7+Math.sin(a)*1.2,0,.8,.7,1.1);gem(p,k%2?0xe8486a:0xffc3d0,Math.cos(a)*1.75,2.8+Math.sin(a)*1.35,.45,.32);}},
    fountainBig:({p})=>{p('drum',0xd8cdb9,0,.35,0,6,.7,6);p('disc',0x6fd0e0,0,.74,0,5.3,1,5.3);p('drum',0xd8cdb9,0,1.3,0,.8,1.7,.8);p('drum',0xe7dcc7,0,2.1,0,2.8,.3,2.8);p('disc',0x8fe0ec,0,2.28,0,2.5,1,2.5);p('taper',0xd8cdb9,0,2.9,0,.5,1.3,.5);for(let k=0;k<6;k++){const a=k*TAU/6;p('blade',0xc4f2f7,Math.cos(a)*.95,2.95,Math.sin(a)*.95,.26,1.6,.26,{bob:.14,ph:k,rz:Math.cos(a)*-.5,rx:Math.sin(a)*.5});}p('blade',0xe6fbfd,0,4.1,0,.4,1.5,.4,{bob:.2});},
    pavilion:({p})=>{p('drum',0xd8cdb9,0,.2,0,5,.4,5);for(let k=0;k<6;k++){const a=k*TAU/6;p('tube',WHITE,Math.cos(a)*2,1.9,Math.sin(a)*2,.28,3.2,.28);}p('drum',0xe7dcc7,0,3.6,0,4.9,.34,4.9);p('dome',0x4f8fb8,0,3.7,0,4.7,4,4.7);p('gem',0xffd25c,0,5.9,0,.5,.8,.5);},
    chateau:({p})=>{p('box',0xead9c4,0,4,0,18,8,8);p('roof',0x46688f,0,10,0,19,3.6,9);for(const x of [-9.5,9.5,-3.6,3.6]){const h=Math.abs(x)>5?13:16,z=Math.abs(x)>5?2:4;p('drum',0xf3e5d2,x,h/2,z,3.6,h,3.6);p('cone',0x3c5d86,x,h+2.4,z,4.6,5,4.6);p('tube',DARK,x,h+5.4,z,.1,1.6,.1);p('flag',0xe4573d,x,h+6.1,z,1.6,.9,1,{sway:.26,ph:x});for(const y of [4,8,11.5])if(y<h)p('box',0xffdf9a,x,y,z+1.75,.6,1.2,.2);}p('box',0x7c5a40,0,1.9,4.2,2.6,3.8,.3);for(const x of [-6.5,6.5])for(const y of [2.6,5.6])p('box',0xffdf9a,x,y,4.03,1.1,1.5,.06);},
    swans:({p})=>{p('disc',0x62bfd3,0,.07,0,7,1,4.6);p('ring',0xcfc2a4,0,.06,0,7.2,4.9,3,{rx:Math.PI/2});for(let k=0;k<3;k++){const x=(k-1)*1.9,z=(k%2)*1.1-.4,m={bob:.04,ph:k*2};p('gem',WHITE,x,.45,z,1.3,.7,.7,m);p('box',WHITE,x+.55,.95,z,.14,.9,.14,{...m,rz:-.2});p('gem',WHITE,x+.68,1.42,z,.34,.26,.26,m);p('blade',0xff9b3d,x+.95,1.4,z,.12,.3,.12,{...m,rz:-1.57});}for(let k=0;k<4;k++)p('tube',0x58a55e,-2.4+k*1.4,.1,1.5,.6,.03,.6);},
    obelisk:({p,i})=>{const h=5+i*1.6;p('box',0x453849,0,.4,0,2.2,.8,2.2);p('taper',0x5b4b5e,0,h/2+.6,0,1.7,h,1.7);p('blade',0x6f5c70,0,h+1.3,0,1.2,1.6,1.2);for(let k=0;k<3;k++)p('box',0xff7c34,0,1.9+k*1.2,.72-k*.06,.28,.65,.12,{glow:1});},
    lavaPool:pool(0x3d2f3c,0xf4581e,0xffb13c,8),jungleP:pool(0x6d7d5c,0x2b98a5,0x62c6cc,9),
    ironFence:({p})=>{for(let k=0;k<8;k++){p('box',0x2c2431,(k-3.5)*.6,.9,0,.1,1.8,.1);p('blade',0x4a3b4f,(k-3.5)*.6,1.95,0,.22,.4,.22);}for(const y of [.5,1.45])p('box',0x2c2431,0,y,0,4.7,.1,.12);},
    brazier:brazier(0x5b4b5e),
    pillarBroken:pillar(0x4b3e50,0x6a5869,5,true),columnRuin:pillar(0x877d66,0xa79b7e,4.6,true),
    chains:({p})=>{for(const x of [-1.9,1.9]){p('box',0x4b3e50,x,1,0,.6,2,.6);p('blade',0x6a5869,x,2.3,0,.8,.7,.8);}for(let k=0;k<7;k++){const u=(k-3)/3;p('hoop',0x8a8390,u*1.6,1.05+u*u*.65,0,.46,.36,1.4,{ry:k%2?1.57:0});}},
    guardTower:({p})=>{p('taper',0x53455a,0,5,0,6.5,10,6.5);p('drum',0x66566b,0,10.3,0,6,1.5,6);for(let k=0;k<6;k++){const a=k*TAU/6;p('box',0x7a687d,Math.cos(a)*2.6,11.4,Math.sin(a)*2.6,1,1.1,1,{ry:-a});}for(const y of [3.5,6.6])p('box',0xff8a3a,0,y,2.75-y*.1,.7,1.5,.6,{glow:1});p('tube',DARK,0,13,0,.16,4,.16);p('flag',0xc43f33,0,14.8,0,2.6,1.6,1,{sway:.3});},
    volcano:({p})=>{p('cone',0x3a2932,0,11,0,44,22,40);p('cone',0x4b333a,12,6,6,26,12,24);p('drum',0xff6a24,0,17.4,0,9.4,2.4,8.6,{glow:1});p('drum',0xffc04a,0,18.7,0,6.4,.4,5.8,{glow:1});for(let k=0;k<5;k++){const a=k*1.25+.5;p('blade',0xff7a2c,Math.cos(a)*9.5,11,Math.sin(a)*8.6,1.7,12,1.5,{rz:Math.cos(a)*.75,rx:-Math.sin(a)*.7,glow:1});}},
    castleDark:({p})=>{p('box',0x4b3e52,0,5,0,22,10,9);for(let k=0;k<9;k++)p('box',0x5d4e64,(k-4)*2.5,10.6,4.1,1.5,1.3,.9);for(const x of [-12,12,0]){const h=x?15:20;p('drum',0x574760,x,h/2,x?3:0,5.4,h,5.4);p('cone',0x8c332e,x,h+3,x?3:0,6.8,6.4,6.8);for(const y of [5,10,15])if(y<h)p('box',0xffa049,x,y,(x?3:0)+2.6,.8,1.7,.3,{glow:1});}p('box',0x211a26,0,2.6,4.6,4.2,5.2,.3);p('box',0xff7a2c,0,1.6,4.7,3,3,.2,{glow:1});},
    fern:({p,rnd})=>{for(let k=0;k<8;k++){const a=k*TAU/8;p('blade',k%2?0x2f9455:0x4cb063,Math.cos(a)*.62,.62,Math.sin(a)*.62,.42,1.7,.12,{ry:-a-Math.PI/2,rx:1.0,sway:.05,ph:a});}},
    bigLeaf:({p})=>{for(let k=0;k<5;k++){const a=k*1.26;p('box',0x2b7d49,Math.cos(a)*.3,.6,Math.sin(a)*.3,.08,1.3,.08,{rz:-Math.cos(a)*.4,rx:Math.sin(a)*.4});p('gem',k%2?0x3fa35a:0x2b8a4d,Math.cos(a)*.85,1.2,Math.sin(a)*.85,1.3,.16,.9,{ry:-a,rz:-.3});}gem(p,0xff5f4a,0,1.1,0,.4);},
    jungleTree:({p,rnd})=>{const h=9+rnd()*3;p('taper',0x6b4c37,0,h/2,0,1.7,h,1.7);for(let k=0;k<4;k++){const a=k*1.57;p('blade',0x5d412f,Math.cos(a)*.9,1,Math.sin(a)*.9,.8,2.6,.5,{ry:-a});}p('rock',0x1f6b45,0,h+.6,0,8,3.2,7.6);p('rock',0x2f8753,2.2,h+1.7,1,5.2,2.6,5);p('rock',0x4ba05c,-1.9,h+2.1,-.8,4.8,2.4,4.6);for(let k=0;k<5;k++){const a=k*1.3;p('box',0x3f8f4a,Math.cos(a)*2.6,h-2.2,Math.sin(a)*2.4,.11,4.6,.11,{sway:.12,ph:k});}},
    stiltHut:({p})=>{for(const x of [-1.6,1.6])for(const z of [-1.4,1.4])p('tube',WOOD,x,1.5,z,.26,3,.26);p('box',WOODL,0,3,0,4.4,.24,3.9);p('box',0xb98b55,0,4.1,-.2,3.4,2,2.8);p('pyra',0xd2a753,0,6,-.1,5.2,2.2,4.8);p('box',0x4a3527,0,3.9,1.23,.9,1.5,.05);p('box',WOOD,-2.1,1.5,1.8,.1,3.4,.1,{rx:-.2});p('box',WOOD,-1.5,1.5,1.8,.1,3.4,.1,{rx:-.2});for(let k=0;k<5;k++)p('box',WOOD,-1.8,.4+k*.6,2.05-k*.12,.7,.09,.1);},
    temple:({p})=>{for(let k=0;k<5;k++){const w=17-k*3;p('box',k%2?0xa79b7e:0x8d8368,0,1+k*2,0,w,2,w);p('box',0x5b9a59,w*.3,2.05+k*2,w*.44,w*.3,.3,.8);}p('box',0xb9ad8e,0,11.5,0,3.6,3,3.6);p('box',0x2d2a25,0,11.2,1.85,1.3,2,.06);p('box',0xc2b796,0,5,6.1,3,.5,8.5,{rx:.95});p('box',0xb9ad8e,0,13.2,0,4.4,.5,4.4);},
    totem:({p})=>{const c=[0xc86a3e,0x3b8f7c,0xe0ad4a];for(let k=0;k<3;k++){p('box',c[k],0,.75+k*1.35,0,1.2,1.3,1.1);for(const s of [-1,1]){p('box',WHITE,s*.3,.95+k*1.35,.57,.28,.28,.05);p('box',DARK,s*.3,.95+k*1.35,.6,.13,.16,.05);}p('box',DARK,0,.48+k*1.35,.57,.7,.14,.05);}for(const s of [-1,1])p('box',0xe0ad4a,s*1,3.5,0,1.1,.5,.3,{rz:s*.3});},
    waterfall:({p})=>{p('rock',0x5d6b58,0,6,-2.5,17,16,8);p('rock',0x6f7f66,-6.5,3.5,0,8,9,6);p('rock',0x6f7f66,6.5,3.5,0,8,9,6);p('rock',0x2f8753,0,13,-2,13,3,6);p('box',0x8fdbe6,0,6,1.9,4,11.6,.5,{rx:-.05});for(let k=0;k<4;k++)p('box',0xe9fbfd,(k-1.5)*.95,6+(k%2),2.25,.3,9.6,.2,{rx:-.05});p('disc',0x3aa5b4,0,.3,5,12,1,7);p('disc',0x83d6de,0,.34,3.8,6,1,3);for(let k=0;k<5;k++)p('rock',WHITE,(k-2)*1,.5,3,1.3,.9,1,{bob:.15,ph:k});},
    vineBridge:({p})=>{for(const x of [-3,3]){for(const z of [-.7,.7])p('tube',WOOD,x,1.5,z,.24,3,.24);}for(let k=0;k<9;k++){const u=(k-4)/4;p('box',WOODL,u*2.8,1.3+u*u*.7,0,.5,.1,1.5);}for(const z of [-.7,.7])for(let k=0;k<6;k++){const u=(k-2.5)/2.5;p('box',0x8fa35a,u*2.5,2.0+u*u*.7,z,1.05,.07,.07,{rz:u*.5});}},
    ropeFence:({p})=>{for(let k=0;k<4;k++){p('tube',WOOD,(k-1.5)*1.5,.6,0,.2,1.2,.2);if(k<3)for(const y of [.55,.95]){p('box',0xd9c08a,(k-1)*1.5-.37,y-.05,0,.78,.06,.06,{rz:-.16});p('box',0xd9c08a,(k-1)*1.5+.37,y-.05,0,.78,.06,.06,{rz:.16});}}},
    eggNest:({p})=>{for(let k=0;k<8;k++){const a=k*TAU/8;p('tube',k%2?0xa67c4b:0xc39a62,Math.cos(a)*.85,.26,Math.sin(a)*.85,.2,1.1,.2,{rz:1.5,ry:-a+1.5});}for(const [x,z,c] of [[-.35,0,0xf6efda],[.35,.15,0xbfe3ef],[0,-.4,0xf7d3da]]){p('ball',c,x,.65,z,.66,.9,.66,{rz:x*.5});gem(p,0xffffff,x+.1,.85,z+.28,.2);}},
    signPost:({p,i})=>{p('tube',WOOD,0,1.2,0,.18,2.4,.18);for(let k=0;k<2;k++){const s=(i+k)%2?1:-1;p('box',WOODL,s*.3,2-k*.55,.1,1.3,.38,.1,{rz:s*.06});p('blade',WOODL,s*1.1,2-k*.55+s*.05,.1,.4,.4,.1,{rz:-s*1.57});}},
    gravestones:({p})=>{for(let k=0;k<3;k++){const x=(k-1)*1.5;p('rock',0x3c4a44,x,-.1,.4,2.6,.8,2.4);p('box',[0x7f8599,0x6b7187,0x9196a6][k],x,.8,0,.75,1.2,.24,{rz:(k-1)*.13});p('tube',[0x7f8599,0x6b7187,0x9196a6][k],x-(k-1)*.17,1.4,0,.75,.24,.75,{rx:Math.PI/2});p('box',0x4b5064,x,.95,.14,.4,.07,.03);p('box',0x4b5064,x,.8,.14,.3,.07,.03);}gem(p,0xffc266,.75,.45,.6,.26,{glow:1});},
    ghosts:({p})=>{for(let k=0;k<3;k++){const x=(k-1)*1.7,y=1.9+(k%2)*.9,m={bob:.34,ph:k*2.1,glow:1};p('dome',0xdfe6fb,x,y,k%2,1.15,1.5,1.05,m);for(let j=0;j<4;j++)p('blade',0xc6d0ef,x+(j-1.5)*.28,y-.3,k%2,.42,-.75,.5,m);for(const s of [-1,1])p('gem',0x2a2450,x+s*.2,y+.34,k%2+.48,.17,.26,.1,m);p('gem',0x2a2450,x,y+.06,k%2+.52,.2,.16,.08,m);}},
    deadTree:({p,rnd})=>{p('taper',0x4a3b44,0,2.2,0,.75,4.4,.75,{rz:.06});for(let k=0;k<6;k++){const a=k*1.1,s=k%2?1:-1;p('blade',0x55444e,s*(.75+k*.06),2.6+k*.42,Math.sin(a)*.5,.3,2.1-k*.14,.3,{rz:-s*1.05,ry:a*.3});}p('rock',0x38433f,0,0,0,3.4,.9,3);gem(p,0xffb84d,-1.2,2.3,.2,.5,{glow:1,bob:.06});},
    pier:({p})=>{for(let k=0;k<7;k++)p('box',k%2?0x6f5548:0x7f6252,0,.75,(k-3)*.78,2.9,.16,.7);for(const x of [-1.25,1.25])for(const z of [-2.2,0,2.2]){p('tube',0x4f3d39,x,.6,z,.28,2,.28);p('tube',0x8c7868,x,1.64,z,.33,.1,.33);}p('box',0x4f3d39,1.25,2.4,2.2,.14,2,.14);p('box',0xffbf63,1.25,3.3,2.2,.42,.5,.42,{glow:1});p('tube',0x8a5d3c,-.5,1.2,-1.5,.75,.9,.75);},
    shipwreck:({p})=>{p('rock',0x2f3a3d,0,0,0,16,2.4,9);p('box',0x54423f,0,1.9,0,12,3.2,4,{rz:.16});p('blade',0x54423f,7.3,3.2,0,3.4,4.2,3,{rz:-1.4});p('box',0x69534b,0,3.6,0,11,.2,3.4,{rz:.16});for(const [x,h] of [[-2.5,10],[2.5,12]]){p('tube',0x4a3934,x,h/2+2,0,.4,h,.4,{rz:.14});p('box',0x4a3934,x-.9,h*.7+2,0,.2,.2,5,{rz:.14});p('quad',0x8d86a0,x-.95,h*.55+2,0,4.2,3.4,1,{ry:Math.PI/2,sway:.22});}for(let k=0;k<3;k++)p('box',0xffb657,-3+k*2.4,1.9+k*.35,2.02,.6,.6,.1,{rz:.16,glow:1});},
    mansion:({p})=>{p('rock',0x2c3740,0,-.4,0,30,4,22);p('box',0x4b4159,0,6,0,13,9,8);p('roof',0x2c2640,0,12.2,0,14.4,4.6,9.4);for(const x of [-7,7]){p('box',0x564a66,x,7.5,1.5,4,12,4);p('pyra',0x2c2640,x,16.3,1.5,5.2,6,5.2);}for(const x of [-7,-3,0,3,7])for(const y of [4.4,8.4])p('box',(x+y)%2?0xffc266:0xa9d86f,x,y,Math.abs(x)>5?3.55:4.05,1.1,1.8,.1,{glow:1});p('box',0x241e30,0,2.8,4.05,1.9,3,.1);p('box',0x564a66,3,14.5,-1,1.2,4,1.2);},
    lanternFloat:({p,i})=>{for(let k=0;k<3;k++){const m={bob:.1,ph:k*2+i};p('box',0x53413c,(k-1)*1.5,.16,(k%2)*.9,.8,.18,.8,m);p('box',[0xffbf63,0xff8f5a,0xbfe58a][k],(k-1)*1.5,.55,(k%2)*.9,.5,.62,.5,{...m,glow:1});p('pyra',0x53413c,(k-1)*1.5,1.0,(k%2)*.9,.7,.3,.7,m);}},
    lilies:({p})=>{for(let k=0;k<5;k++){const a=k*1.9,r=.5+k*.22;p('tube',k%2?0x3f6e5c:0x4f8068,Math.cos(a)*r,.07,Math.sin(a)*r,.95,.05,.95);}gem(p,0xd8b6ef,.5,.26,0,.44);gem(p,0xf0dcf8,-.7,.24,.6,.36);},
    rockSea:({p})=>{p('rock',0x3c4450,0,.3,0,2.6,1.8,2.1);p('rock',0x505a68,1.1,.3,.5,1.6,1.3,1.5);p('disc',0x8d9dbb,0,.05,0,3.7,1,3);},
    buoy:({p,i})=>{const m={bob:.16,ph:i*2};p('tube',i%2?0xe4573d:0x4bb0a8,0,.45,0,1.1,.9,1.1,m);p('tube',WHITE,0,.55,0,1.13,.2,1.13,m);p('cone',0x6f7686,0,1.45,0,.7,1.3,.7,m);gem(p,0xffe08a,0,2.2,0,.36,{...m,glow:1});},
    orbs:({p})=>{for(let k=0;k<4;k++){const c=[0xff8fd0,0x74eaf2,0xffe57a,0xb99bff][k];p('gem',c,(k-1.5)*.95,.9+(k%2)*.7,(k%3)*.5,.48,.55,.48,{bob:.3,ph:k*1.6,glow:1});}},
    crystal:({p,i})=>{const c=[[0xff9fd6,0xffd0ec],[0x7ce6f4,0xc9f7fb],[0xffe28a,0xfff4c9],[0xb39bff,0xded2ff]][i%4];for(let k=0;k<5;k++){const a=k*1.26,h=1.5+((k*3)%4)*.6;p('gem',c[k%2],Math.cos(a)*.6,h*.4,Math.sin(a)*.6,.7,h,.7,{rz:-Math.cos(a)*.3,rx:Math.sin(a)*.3,bob:.16,ph:i});}p('rock',0x4b3f86,0,-.3,0,2.1,1.1,2,{bob:.16,ph:i});},
    asteroid:({p,i})=>{const m={bob:.35,ph:i*1.5};p('rock',0x6b5d9b,0,1.1,0,2.6,2,2.2,m);p('rock',0x8a7bbd,.8,1.5,.4,1.5,1.2,1.3,m);p('gem',0x4b3f86,-.5,1.7,.7,.6,.34,.5,m);},
    starLamp:({p,i})=>{const c=[0xffe27a,0xff9fd6,0x86ecf4][i%3];p('star',c,0,2.3,0,2.3,2.3,1,{bob:.3,ph:i*2,glow:1});p('star',WHITE,0,2.3,.05,1.1,1.1,1,{bob:.3,ph:i*2,glow:1});p('star',WHITE,0,2.3,-.05,1.1,1.1,1,{bob:.3,ph:i*2,glow:1});},
    planetPink:planet(0xe98bc6,0xf7c0df,0xffe9a3),planetBlue:planet(0x4f9fe0,0x86d4b2),planetGold:planet(0xf0b45b,0xd98a4b,0xbff3f6),
    neonGate:({p})=>{const c=[0xff8f9e,0xffc27a,0xfff08f,0x93e6a8,0x84d8f5,0xb39bff];for(let j=0;j<6;j++)p('ring',c[j],0,0,0,26-j*1.9,26-j*1.9,7,{glow:1});},
    satellite:({p})=>{const m={bob:.4};p('tube',0xd6dbe8,0,4,0,1.5,2.6,1.5,{...m,rx:1.57});for(const s of [-1,1]){p('box',0x4a7fd0,s*2.6,4,0,3.2,.1,1.5,m);for(let k=0;k<3;k++)p('box',0xbfdcff,s*(1.5+k*1.05),4.07,0,.07,.05,1.5,m);}p('dome',0xffffff,0,4.6,1.1,1.5,1,1.5,{...m,rx:.9});p('gem',0xff6a6a,0,5.3,-.6,.3,.3,.3,{...m,glow:1});}
  };
  const spinners={
    sails:({p})=>{for(let j=0;j<4;j++){const a=j*Math.PI/2,c=Math.cos(a),s=Math.sin(a);p('slab',WOOD,-s*2,c*2,0,.2,4,.14,{rz:a});p('slab',0xfaf3e2,-s*2.3+c*.48,c*2.3+s*.48,.03,.85,3,.06,{rz:a});}p('gem',WOOD,0,0,.15,.7);},
    rotor:({p})=>{for(let j=0;j<3;j++){const a=j*TAU/3;p('slab',0xf4f7f8,-Math.sin(a)*2.9,Math.cos(a)*2.9,0,.42,5.6,.1,{rz:a});}p('gem',0xdfe5e8,0,0,.1,.9);},
    ferris:({p})=>{for(const z of [-.75,.75])p('ring',0xf4f7f8,0,0,z,14.6,14.6,3);for(let j=0;j<10;j++){const a=j*TAU/10;p('slab',0xdfe5e8,-Math.sin(a)*3.6,Math.cos(a)*3.6,0,.14,7.2,.14,{rz:a});p('ball',[0xe4573d,0xffcf4f,0x3a9fd0,0x4db177,0xf28bb0][j%5],-Math.sin(a)*7.2,Math.cos(a)*7.2,0,1.9,1.7,1.9);}p('gem',0xffcf4f,0,0,.5,1.5);}
  };

  /* ---------- Pläne je Kurs ----------
     ground: Kleines direkt neben der Piste · side: Ausstattung am Rand · mid: Kulisse im Innenfeld · rim: Randzone · far: Horizont
     Die Listen enthalten Objektnamen, mehrfach genannt heisst häufiger. */
  const plans={
    'n64-luigi-raceway':{ground:['grass','grass','grassTall','flowersWarm','bush','stonesGrey','flowersCool'],side:['tyresBlue','bannerGreen','marshal','bannerBlue','tentGreen'],mid:['standGreen','pit','tree','tree','tentGreen','tentBlue','screen','treeDark','bushBloom','poplar'],rim:['tree','treeDark','poplar','standGreen','tree'],far:['hillGreen','hillGreen','treeDark'],air:['balloonGreen','balloonWarm','balloonCool'],crowd:'cap',fest:[0x2fa271,0xfff0cf,0x2b6fae]},
    'n64-moo-moo-farm':{ground:['grassTall','grass','grass','flowersWarm','hayRoll','flowersCool','stonesSand','sunflower'],side:['picket','sunflower','hayRoll','bannerOrange','picket','scarecrow'],mid:['cropRow','cropRow','barnBig','cowHerd','sheep','treeFruit','tractor','mill','scarecrow','treeFruit','hayRoll'],rim:['treeFruit','cropRow','tree','poplar','house'],far:['hillFarm','hillFarm','mill'],air:['balloonWarm'],crowd:'straw',fest:[0xe4573d,0xfff0cf,0xf0b542]},
    'n64-koopa-troopa-beach':{ground:['starfish','stonesSand','dry','starfish','crabs','flowersTropic','stonesSand','grassTall'],side:['beachSet','surf','sandcastle','palm','beachSet','bannerBlue'],mid:['palm','palm','beachHut','beachSet','sandcastle','rockArch','surf','bushJungle','palm'],rim:['palm','palm','beachHut','bushJungle','beachSet'],far:['hillDune','lighthouse','rockArch'],sea:{color:0x39b3c6,foam:0xe9fbf7,items:['boatRed','boatBlue','boatRed']},air:['balloonCool'],crowd:'cap',fest:[0x2f9fc4,0xfff0cf,0xef5a4a]},
    'n64-kalimari-desert':{ground:['dry','stonesRed','cactusSmall','stonesRed','bushDry','tumble','dry'],side:['cactus','telegraph','tumble','bannerOrange','cactus','ribs'],mid:['mesaSmall','cactus','cactus','saloon','waterTower','ribs','spire','bushDry','mesaSmall','stonesRed'],rim:['cactus','mesaSmall','spire','saloon','cactus'],far:['mesaRed','mesaRed','peakRed'],air:['balloonWarm'],crowd:'straw',fest:[0xe98a2f,0xfff0cf,0x2f86b0]},
    'n64-toads-turnpike':{ground:['cones','hydrant','bollards','bush','bollards','tyresPlain'],side:['cityLamp','billboard','cityLamp','bannerPurple','cones'],mid:['skyA','skyB','skyA','carPark','billboard','containers','skyB','carPark'],rim:['skyA','skyB','skyA'],far:['skyA','skyB'],air:[],crowd:'cap',fest:[0xff5f7e,0xffe07a,0x46d3e0]},
    'n64-frappe-snowland':{ground:['snowHeap','snowHeap','snowBushes','stonesIce','snowHeap','snowBushes'],side:['skiGate','sled','snowFriend','bannerRed','pineSnow'],mid:['pineSnow','pineSnow','pineSnow','cabin','snowFriend','igloo','sled','pineSnow'],rim:['pineSnow','pineSnow','cabin','pineSnow'],far:['peakSnow','hillSnow','hillSnow'],air:['balloonWarm'],crowd:'wool',fest:[0xe4503f,0xffffff,0x2f78b8]},
    'n64-choco-mountain':{ground:['stonesBrown','dry','stonesBrown','bushDry','stonesBrown','grassTall'],side:['rockCluster','signPost','mineCart','logs','bannerOrange'],mid:['rockCluster','scaffold','mineCart','mesaBrown','rockCluster','bushDry','pine','rockCluster'],rim:['rockCluster','pine','mesaBrown','pine'],far:['peakBrown','peakBrown','mesaBrown'],air:['balloonWarm'],crowd:'cap',fest:[0xe98a2f,0xfff0cf,0x7a4a35]},
    'n64-mario-raceway':{ground:['grass','flowersWarm','grass','bush','flowersCool','grassTall','stonesGrey'],side:['tyresRed','bannerRed','marshal','tentRed','bannerBlue'],mid:['standRed','wheel','tentRed','tentBlue','tree','tree','screen','pit','bushBloom','hedgeBlock'],rim:['tree','standRed','tree','poplar','treeDark'],far:['hillGreen','hillGreen','treeDark'],air:['balloonWarm','balloonCool','balloonWarm'],crowd:'cap',fest:[0xe4573d,0xfff0cf,0xffcf4f]},
    'n64-wario-stadium':{ground:['stonesBrown','dry','tyresPlain','dirtHeap','cones','dry'],side:['tyresPlain','bannerPurple','marshal','hayRoll','bannerOrange'],mid:['dirtHeap','standTeal','bigTruck','containers','floodMast','bigTruck','dirtHeap','tentBlue'],rim:['standTeal','floodMast','containers','dirtHeap'],far:['peakRed','mesaBrown','floodMast'],air:['balloonCool'],crowd:'cap',fest:[0x6b4b9a,0xffd36b,0xe98a2f]},
    'n64-sherbet-land':{ground:['stonesIce','snowHeap','iceSpikes','stonesIce','snowHeap'],side:['penguins','iceSpikes','bannerBlue','skiGate','fishHole'],mid:['iceSpikes','penguins','igloo','icebergBig','fishHole','station','snowHeap','iceSpikes'],rim:['icebergBig','iceSpikes','igloo','icebergBig'],far:['peakIce','peakIce','icebergBig'],air:[],crowd:'wool',fest:[0x2f9fc4,0xffffff,0xff8fa8]},
    'n64-royal-raceway':{ground:['flowersCool','grass','flowersWarm','bushRose','grass','flowersCool'],side:['topiaryDuo','hedgeBlock','roseArch','bannerPurple','hedgeBlock'],mid:['hedgeBlock','fountainBig','pavilion','cypress','cypress','roseArch','swans','tree','topiaryDuo','bushRose'],rim:['cypress','tree','hedgeBlock','poplar','pavilion'],far:['hillGreen','hillGreen','chateau'],air:['balloonWarm','balloonCool'],crowd:'cap',fest:[0xe8486a,0xfff0cf,0x6b4b9a]},
    'n64-bowsers-castle':{ground:['stonesDark','stonesDark','brazier','stonesDark','dry'],side:['ironFence','brazier','chains','obelisk','ironFence'],mid:['lavaPool','obelisk','pillarBroken','brazier','guardTower','lavaPool','pillarBroken','deadTree'],rim:['obelisk','guardTower','lavaPool','pillarBroken'],far:['volcano','castleDark','volcano'],sea:{color:0xd94a1a,foam:0xffb13c,items:[]},air:[],crowd:'lamp',crowdShare:.5,fest:[0xc43f33,0xffb13c,0x3d2f3c]},
    'n64-dk-jungle-parkway':{ground:['fern','fern','bigLeaf','grassDark','flowersTropic','stonesGrey','bushJungle'],side:['bigLeaf','totem','ropeFence','logs','bannerGreen'],mid:['jungleTree','jungleTree','palmJungle','stiltHut','jungleP','bushJungle','totem','columnRuin','vineBridge','jungleTree'],rim:['jungleTree','palmJungle','jungleTree','bushJungle'],far:['hillJungle','temple','waterfall','hillJungle'],air:['balloonWarm'],crowd:'straw',fest:[0xe0ad4a,0xfff0cf,0x3b8f7c]},
    'n64-yoshi-valley':{ground:['grassTall','stonesSand','flowersCool','dry','bush','stonesSand'],side:['ropeFence','signPost','eggNest','bannerGreen','ropeFence'],mid:['spire','mesaSmall','tree','eggNest','vineBridge','bushBloom','spire','treeFruit','signPost'],rim:['spire','tree','mesaSmall','tree'],far:['mesaRed','hillFarm','peakRed'],air:['balloonGreen','balloonWarm'],crowd:'straw',fest:[0x3b9f6b,0xfff0cf,0xf28b3c]},
    'n64-banshee-boardwalk':{ground:['lilies','reed','rockSea','lilies','reed'],side:['lanternFloat','pier','buoy','ghosts','lanternFloat'],mid:['gravestones','deadTree','pier','boatOld','ghosts','lanternFloat','rockSea','deadTree'],rim:['deadTree','boatOld','gravestones','rockSea'],far:['mansion','shipwreck','deadTree'],air:[],crowd:null,lights:[0xffbf63,0xbfe58a,0xff8f5a],fest:[0x836bb4,0xffc266,0x4bb0a8]},
    'n64-rainbow-road':{space:true,ground:['orbs','crystal','orbs','starLamp','asteroid'],side:['starLamp','crystal'],mid:['planetBlue','asteroid','crystal','starLamp','planetPink','satellite','planetGold','asteroid'],rim:['planetPink','asteroid','planetGold','starLamp'],far:['planetPink','planetBlue','neonGate','planetGold'],air:[],crowd:null,lights:[0xff8fd0,0x74eaf2,0xffe57a,0xb99bff],fest:null}
  };
  lib.house=house(0xf3e6c8,0xb9553c);
  const bigOnes=new Set(['skyA','skyB']);

  const protoCache=new WeakMap();
  function proto(T,name,variant,table=lib){
    let all=protoCache.get(T);if(!all)protoCache.set(T,all=new Map());
    const key=(table===lib?'':'spin:')+name+variant;
    if(!all.has(key)){let s=99+variant*7919;for(const ch of name)s=(Math.imul(s,31)+ch.charCodeAt(0))>>>0;all.set(key,model(T,table[name],variant,s));}
    return all.get(key);
  }
  function crowdProto(T,hat,variant){
    let all=protoCache.get(T);if(!all)protoCache.set(T,all=new Map());
    const key='crowd:'+hat+variant;
    if(!all.has(key))all.set(key,model(T,ctx=>person(ctx,0,0,0,{hat}),variant,4049+variant*977));
    return all.get(key);
  }

  /* Zonen des Spielkerns ohne Böschung: Brücke, Kreuzung, Turm, offene Lücke */
  const FREE=2|8|64|128;
  const MAP_W=4400,MAP_H=2475;
  /* Planung: liefert nur Orte und Objekte. Wird auch von den Tests benutzt. */
  function plan(T,id,geom,width,opts={}){
    const def=plans[id];if(!def||!geom?.pts?.length)return null;
    const pts=geom.pts,N=pts.length,edge=width/2+20,space=!!def.space;
    let seed=0x51ab7;for(const ch of id)seed=(Math.imul(seed,31)+ch.charCodeAt(0))>>>0;
    const rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
    const pick=l=>l[Math.floor(rnd()*l.length)];
    const lines=[];                                                // alles, was frei bleiben muss: Linie, halbe Breite, Luftlinie
    const addLine=(list,half,air)=>{const L=[];for(let i=1;i<list.length;i++){const a=list[i-1],b=list[i],dx=b.x-a.x,dy=b.y-a.y;L.push([a.x,a.y,dx,dy,dx*dx+dy*dy]);}const xs=list.map(q=>q.x),ys=list.map(q=>q.y),pad=half+700;lines.push({L,half,air,box:[Math.min(...xs)-pad,Math.max(...xs)+pad,Math.min(...ys)-pad,Math.max(...ys)+pad]});};
    for(const sc of geom.scs||[])if(sc?.pts?.length>1)addLine(sc.pts.filter((_,i)=>i%2===0||i===sc.pts.length-1),sc.W/2+20,!!sc.airOnly);
    for(const r of geom.rails||[])if(r?.pts?.length>1)addLine(r.pts,40,false);
    if(opts.railway?.length){const q=opts.railway.map(([x,y])=>({x:x*1.1,y:y*1.1}));q.push(q[0]);addLine(q,58,false);}
    for(const w of opts.waters||[]){addLine([w.a,w.b],w.w/2+12,false);if(w.lake)addLine([w.lake,{x:w.lake.x+1,y:w.lake.y}],w.lake.r+12,false);}
    // Nächster Streckenpunkt über ein Raster, damit der Aufbau auf Schulgeräten schnell bleibt
    const BIN=160,bins=new Map();for(let i=0;i<N;i++){const k=Math.floor(pts[i].x/BIN)*1000+Math.floor(pts[i].y/BIN);if(!bins.has(k))bins.set(k,[]);bins.get(k).push(i);}
    const near=(x,y)=>{let best=Infinity,k=0;const test=i=>{const d=(pts[i].x-x)**2+(pts[i].y-y)**2;if(d<best){best=d;k=i;}},cx=Math.floor(x/BIN),cy=Math.floor(y/BIN);
      for(let R=0;R<4;R++){for(let a=-R;a<=R;a++)for(let b=-R;b<=R;b++)if(Math.max(Math.abs(a),Math.abs(b))===R)for(const i of bins.get((cx+a)*1000+cy+b)||[])test(i);
        if(best<(R*BIN)**2)return [Math.sqrt(best),k];}
      for(let i=0;i<N;i+=6)test(i);const c=k;for(let j=-5;j<=5;j++)test((c+j+N)%N);return [Math.sqrt(best),k];};
    const extra=(x,y,top)=>{let c=Infinity;for(const {L,half,air,box} of lines){if(air&&top<1.6||x<box[0]||x>box[1]||y<box[2]||y>box[3])continue;for(const [ax,ay,dx,dy,l2] of L){const f=l2?Math.min(1,Math.max(0,((x-ax)*dx+(y-ay)*dy)/l2)):0,d=Math.hypot(x-ax-f*dx,y-ay-f*dy)-half;if(d<c)c=d;}}return c;};
    // Böschung: gleiche Regel wie die Fahrbahndämme im Spielkern (Höhe mal 2.4, kürzer neben anderer Fahrbahn)
    const slopes=new Map();
    const slope=(i,side)=>{const key=i*2+(side>0?1:0);if(slopes.has(key))return slopes.get(key);
      const p=pts[i],want=p.h*2.4;let got=0;
      for(let s=16;s<=want+16;s+=16){const q=Math.min(s,want),x=p.x+p.nx*side*(edge+q),y=p.y+p.ny*side*(edge+q);let hit=false;
        const lim=width/2+40,a0=Math.floor((x-lim)/BIN),a1=Math.floor((x+lim)/BIN),b0=Math.floor((y-lim)/BIN),b1=Math.floor((y+lim)/BIN);
        for(let a=a0;a<=a1&&!hit;a++)for(let b=b0;b<=b1&&!hit;b++)for(const j of bins.get(a*1000+b)||[]){if(j%2)continue;const gap=Math.min(Math.abs(j-i),N-Math.abs(j-i));if(gap>=13&&(pts[j].x-x)**2+(pts[j].y-y)**2<lim*lim){hit=true;break;}}
        if(hit)break;got=q;if(q>=want)break;}
      slopes.set(key,got);return got;};
    // Bodenhöhe: höchste Böschung an dieser Stelle, auch von einer benachbarten Fahrbahn.
    // Brücken und Kreuzungen (FREE) haben keine Böschung, darunter ist flacher Boden.
    const reach=edge+pts.reduce((m,p)=>Math.max(m,p.h*2.4),0),step=(geom.len?geom.len/N:6)*.75+2;
    const groundY=(x,y,d,i)=>{if(space)return pts[i].h;let top=0;
      const a0=Math.floor((x-reach)/BIN),a1=Math.floor((x+reach)/BIN),b0=Math.floor((y-reach)/BIN),b1=Math.floor((y+reach)/BIN);
      for(let a=a0;a<=a1;a++)for(let b=b0;b<=b1;b++)for(const j of bins.get(a*1000+b)||[]){const p=pts[j];if(p.h<=.5||p.z&FREE||p.h<=top)continue;
        const dx=x-p.x,dy=y-p.y;if(Math.abs(dx*p.tx+dy*p.ty)>step)continue;
        const side=dx*p.nx+dy*p.ny,out=Math.abs(side)-edge;if(out<0||out>p.h*2.4)continue;
        const len=Math.min(p.h*2.4,slope(j,side>0?1:-1));if(out<len)top=Math.max(top,p.h*(1-out/len));}
      return top;};
    const taken=new Map(),cell=90,sites=(opts.sites||[]).map(([x,y,r])=>[x,y,r]);
    const mark=(x,y,r)=>{const k=Math.floor(x/cell)+':'+Math.floor(y/cell);if(!taken.has(k))taken.set(k,[]);taken.get(k).push([x,y,r]);};
    for(const s of sites)mark(...s);
    const free=(x,y,r)=>{const reach=Math.ceil((r+150)/cell),cx=Math.floor(x/cell),cy=Math.floor(y/cell);
      for(let a=-reach;a<=reach;a++)for(let b=-reach;b<=reach;b++)for(const [qx,qy,qr] of taken.get((cx+a)+':'+(cy+b))||[])if((qx-x)**2+(qy-y)**2<(qr+r)**2)return false;return true;};
    const out=[];
    /* Setzt ein Objekt, wenn Radius und Höhe zum freien Platz passen. Koordinaten in Karteneinheiten, 20 = 1 Welteinheit. */
    function put(model,x,y,o={}){
      const s=o.s||1,r=model.r*s*20,top=model.top*s,[d,i]=near(x,y),room=d-edge-r;
      if(room<(o.gap??8))return false;
      const side=extra(x,y,top)-r;if(side<(o.gap??8))return false;
      if(!o.tallOk&&top>2.4+Math.min(room,side)/20*.95)return false;             // Hohes nicht direkt neben engen Kurven
      if(!o.loose&&!free(x,y,r*(o.pack??.85)))return false;
      let h=space?0:groundY(x,y,d,i);if(h===null)return false;
      if(!space&&r>24&&h>0){if(r>52)return false;h=Math.max(0,h-Math.min(r*.40,top*6));}   // auf Böschungen nur Kleines
      let yaw=o.yaw;if(yaw===undefined)yaw=o.face?Math.atan2(pts[i].x-x,pts[i].y-y):rnd()*TAU;
      const lift=space?pts[i].h/20+(o.lift??0):h/20-(h>0?.06:0)+(o.lift||0);
      out.push({model,x:x/20,y:lift,z:y/20,yaw,s,tier:o.tier??0,shade:.9+rnd()*.16,ph:rnd()*6.28});
      if(!o.loose)mark(x,y,r*(o.pack??.85));
      return true;
    }
    const V=3,get=(name,v=Math.floor(rnd()*V))=>proto(T,name,v);
    // Reihenfolge: Grosses zuerst, dann Publikum und Randausstattung, am Schluss Kleines in die Lücken
    const stepLen=geom.len?geom.len/N:Math.hypot(pts[1].x-pts[0].x,pts[1].y-pts[0].y)||6;
    /* Horizont */
    if(def.far){
      const count=space?20:30,seen=new Map(),rare={lighthouse:1,chateau:1,mansion:2,castleDark:1,temple:1,waterfall:3,neonGate:3,shipwreck:3,volcano:3,mill:4};
      for(let k=0;k<count;k++){const a=(k+.5)/count*TAU+(rnd()-.5)*.12,c=Math.cos(a),s=Math.sin(a),m=space?900:1120+rnd()*260;
        const t=Math.min((MAP_W/2+m)/Math.max(1e-6,Math.abs(c)),(MAP_H/2+m)/Math.max(1e-6,Math.abs(s)));
        let name=def.far[k%def.far.length];const most=rare[name]??99,n=seen.get(name)||0;
        if(n>=most)name=pick(def.far.filter(q=>!rare[q]).concat(def.rim.slice(0,1)));else seen.set(name,n+1);
        const x=MAP_W/2+c*t,y=MAP_H/2+s*t;
        put(get(name),x,y,{face:true,tier:k%2?0:1,tallOk:true,loose:true,s:bigOnes.has(name)?1.7:name.length&&/tree|Tree|mill|flood/.test(name)?1.8:1,lift:space?-10+rnd()*34:0});}
    }
    /* Wasser, Eis oder Lava hinter dem Kartenrand */
    const sea=def.sea?{...def.sea}:null;
    if(sea)for(let k=0;k<16&&sea.items.length;k++){const a=k/16*TAU+.1,c=Math.cos(a),s=Math.sin(a),m=560+rnd()*420,t=Math.min((MAP_W/2+m)/Math.max(1e-6,Math.abs(c)),(MAP_H/2+m)/Math.max(1e-6,Math.abs(s)));
      put(get(sea.items[k%sea.items.length]),MAP_W/2+c*t,MAP_H/2+s*t,{tier:1,tallOk:true,s:1.5,lift:.1});}
    /* Heissluftballone */
    (def.air||[]).forEach((name,k)=>{for(let tries=0;tries<30;tries++){const x=300+rnd()*(MAP_W-600),y=200+rnd()*(MAP_H-400),[d]=near(x,y);if(d<edge+190||extra(x,y,20)<150)continue;
      const m=proto(T,name,k%3);out.push({model:m,x:x/20,y:0,z:y/20,yaw:rnd()*6,s:1,tier:1,shade:1,ph:k*2});break;}});
    /* Kulisse im Innenfeld, grosse Plätze zuerst */
    const spots=[];for(let x=70;x<MAP_W;x+=118)for(let y=70;y<MAP_H;y+=118){const px=x+(rnd()-.5)*80,py=y+(rnd()-.5)*80,[d]=near(px,py);if(d>edge+34)spots.push([d,px,py,rnd()]);}
    spots.sort((a,b)=>b[0]-a[0]);
    let mids=0,spins=0;const used=new Map(),rank=def.mid.map((n,i)=>[proto(T,n,0).r,n,i]);
    for(const [d,x,y,q] of spots){if(mids>=(space?46:92))break;
      const choices=rank.filter(([r])=>r*20*1.05<d-edge-8);if(!choices.length)continue;
      for(let t=0;t<3;t++){const c=choices[Math.floor(rnd()*choices.length)],name=c[1],n=used.get(name)||0;
        if(/stand|pit|wheel|barn|mill|screen|temple|guardTower|station|saloon|waterTower|fountain|pavilion|cabin|igloo|rockArch/.test(name)&&n>=(/stand|saloon|cabin|igloo/.test(name)?5:3))continue;
        const m=get(name);if(m.spin&&spins>=3)continue;
        if(put(m,x,y,{face:true,tier:mids%5<2?0:mids%5<4?1:2,gap:10,lift:space?-3+rnd()*6:0})){used.set(name,n+1);mids++;if(m.spin)spins++;break;}}
    }
    /* Randzone zwischen Karte und Horizont */
    let rims=0;const ring=(space?26:64);
    for(let k=0;k<ring*2&&rims<ring;k++){const a=k/(ring*2)*TAU*2+rnd()*.06,c=Math.cos(a),s=Math.sin(a),m=(k%2?60:190)+rnd()*130,t=Math.min((MAP_W/2+m)/Math.max(1e-6,Math.abs(c)),(MAP_H/2+m)/Math.max(1e-6,Math.abs(s)));
      if(sea&&m>300)continue;
      if(put(get(pick(def.rim)),MAP_W/2+c*t,MAP_H/2+s*t,{face:true,tier:k%3,tallOk:true,s:1.15,lift:space?-8+rnd()*20:0}))rims++;}
    /* Festzonen: Publikum hinter der Leitplanke und Wimpelketten darüber */
    const walk=(from,to,every,fn)=>{let k=0;for(let i=from;i<to;i+=Math.max(1,Math.round(every/stepLen)))fn(pts[((i%N)+N)%N],k++,((i%N)+N)%N);};
    const zoneN=space?0:7,zoneLen=Math.round(N*.062);let people=0;
    if(def.fest)for(let z=0;z<zoneN;z++){const start=z===0?-Math.round(zoneLen*.35):Math.round(N*(z/zoneN)+(rnd()-.5)*N*.04),side=z%2?1:-1;
      const dress=new Map();
      for(const sd of z===0?[1,-1]:[side]){let prev=null;
        walk(start,start+zoneLen,86,(p,k)=>{                                     // Masten mit Wimpelkette
          const x=p.x+p.nx*sd*(edge+20),y=p.y+p.ny*sd*(edge+20),[d,i]=near(x,y);
          const ok=d>edge+14&&extra(x,y,3)>14&&groundY(x,y,d,i)!==null&&p.h<90;
          const here=ok?{x:x/20,z:y/20,y:(groundY(x,y,d,i)||0)/20}:null;
          if(here)out.push({pole:true,...here,tier:z%2?1:0,c:def.fest});
          if(here&&prev&&Math.hypot(here.x-prev.x,here.z-prev.z)<7)out.push({chain:true,a:prev,b:here,tier:z%2?1:0,c:def.fest,k});
          prev=here;});
        if(def.crowd)walk(start,start+zoneLen,21,(p,k)=>{for(let row=0;row<3;row++){if(rnd()>(row?.72:.9)*(def.crowdShare||1))continue;
          const o=edge+40+row*21+rnd()*8,x=p.x+p.nx*sd*o+(rnd()-.5)*9,y=p.y+p.ny*sd*o+(rnd()-.5)*9;
          if(put(crowdProto(T,def.crowd,Math.floor(rnd()*9)),x,y,{face:true,pack:.5,gap:14,tier:(k+row)%5===0?0:(k+row)%5<3?1:2}))people++;}});
      }
    }
    if(def.lights)walk(0,N,space?150:120,(p,k)=>{for(const sd of [-1,1]){const x=p.x+p.nx*sd*(edge+(space?26:16)),y=p.y+p.ny*sd*(edge+(space?26:16)),[d]=near(x,y);
      if(d<edge+12||extra(x,y,2)<12)continue;out.push({light:true,x:x/20,z:y/20,y:space?p.h/20+.25:p.h/20,c:def.lights[(k+(sd>0?1:0))%def.lights.length],tier:k%2,space,ph:k});}});
    /* Randausstattung */
    walk(Math.round(N*.01),N,178,(p,k)=>{for(const sd of k%3?[k%2?1:-1]:[1,-1]){const m=get(def.side[(k*2+(sd>0?1:0)+Math.floor(rnd()*2))%def.side.length]),o=edge+18+m.r*20+rnd()*16;
      put(m,p.x+p.nx*sd*o,p.y+p.ny*sd*o,{face:true,gap:8,tier:k%3===0?0:k%3,lift:space?-.6:0,tallOk:m.top<4.8});}});
    /* Kleines direkt neben der Piste */
    let small=0;const cap=space?190:760;
    for(let pass=0;pass<4&&small<cap;pass++)walk(pass*3,N,space?104:38,(p,k)=>{for(const sd of [-1,1]){if(small>=cap||rnd()<.12)continue;
      const m=get(pick(def.ground)),s=.85+rnd()*.5,o=edge+12+m.r*s*20+(pass===0?rnd()*18:rnd()*rnd()*250),a=(rnd()-.5)*30;
      if(put(m,p.x+p.nx*sd*o+p.tx*a,p.y+p.ny*sd*o+p.ty*a,{s,pack:.62,gap:6,tier:small%10<3?0:small%10<6?1:2,lift:space?-1.5+rnd()*2.6:0}))small++;}});
    return {items:out,sea,stats:{mids,rims,people,small},def};
  }

  /* ---------- Netze bauen ---------- */
  function draw(T,scene,id,scale,geom,width,opts={}){
    const data=plan(T,id,geom,width,opts);if(!data)return null;
    const root=new T.Group();root.name='QK trackside';
    const tiers=[0,1,2].map(i=>{const g=new T.Group();g.name='QK trackside '+i;root.add(g);return g;});
    const buckets=new Map();
    const bucket=(tier,moving,x,z)=>{const cx=Math.max(0,Math.min(3,Math.floor((x+10)/60))),cz=z<62?0:1,key=tier+(moving?'m':'s')+cx+cz;
      if(!buckets.has(key))buckets.set(key,{tier,moving,parts:[],n:0});return buckets.get(key);};
    const spins=[];
    const addModel=it=>{const b=bucket(it.tier,it.model.moving,it.x,it.z);b.parts.push(it);b.n+=it.model.P.length;
      if(it.model.spin)spins.push({it,...it.model.spin});};
    const loose=new Map();                                         // Masten, Ketten und Lichter als eigene kleine Modelle je Farbe
    const own=(key,fn)=>{if(!loose.has(key))loose.set(key,model(T,fn,0,7));return loose.get(key);};
    for(const it of data.items){
      if(it.pole)addModel({model:own('pole',({p})=>{p('tube',0xe9edef,0,1.75,0,.11,3.5,.11);p('gem',it.c[0],0,3.55,0,.28);}),x:it.x,y:it.y,z:it.z,yaw:0,s:1,tier:it.tier,shade:1,ph:0});
      else if(it.chain){const {a,b}=it,dx=b.x-a.x,dz=b.z-a.z,len=Math.hypot(dx,dz),dy=b.y-a.y,n=Math.max(3,Math.round(len/.62)),k=it.k%3;
        const m=own('chain'+n+'_'+len.toFixed(1)+'_'+dy.toFixed(2)+k,({p})=>{for(let j=0;j<n;j++){const u=(j+.5)/n,sag=.5*4*u*(1-u);p('slab',0xf2f2ea,u*len,3.42-sag+dy*u,0,len/n,.035,.035,{rz:Math.atan2(dy/n-2*(1-2*u)/n,len/n)});p('pennant',it.c[(j+k)%it.c.length],u*len,3.40-sag+dy*u,0,.46,.56,1,{sway:.15,ph:j*.6});}});
        addModel({model:m,x:a.x,y:a.y,z:a.z,yaw:-Math.atan2(dz,dx),s:1,tier:it.tier,shade:1,ph:it.k});}
      else if(it.light)addModel({model:own('light'+it.c+it.space,({p})=>{if(it.space)p('gem',it.c,0,0,0,.55,.7,.55,{glow:1,bob:.18});else{p('tube',0x4f3d39,0,.7,0,.18,1.4,.18);p('box',it.c,0,1.6,0,.34,.44,.34,{glow:1});p('pyra',0x3a2d33,0,1.95,0,.5,.26,.5);}}),x:it.x,y:it.y,z:it.z,yaw:0,s:1,tier:it.tier,shade:1,ph:it.ph});
      else addModel(it);
    }
    const still=new T.MeshBasicMaterial({vertexColors:true}),clock={value:0};
    const live=new T.MeshBasicMaterial({vertexColors:true});
    live.onBeforeCompile=sh=>{sh.uniforms.qkTime=clock;
      sh.vertexShader='uniform float qkTime;\nattribute vec3 qkMove;\n'+sh.vertexShader.replace('#include <begin_vertex>',
        `#include <begin_vertex>
         float qkS=sin(qkTime*3.1+qkMove.z);
         transformed.x+=qkMove.x*qkS;transformed.z+=qkMove.x*.7*sin(qkTime*2.3+qkMove.z*1.7);
         transformed.y+=qkMove.y>0.?qkMove.y*abs(sin(qkTime*4.2+qkMove.z)):-qkMove.y*sin(qkTime*.95+qkMove.z);`);};
    live.customProgramCacheKey=()=>'qk-trackside';
    let triangles=0,meshes=0;
    for(const b of buckets.values()){
      const P=new Float32Array(b.n),C=new Float32Array(b.n),M=b.moving?new Float32Array(b.n):null;let o=0;
      for(const {model:m,x,y,z,yaw,s,shade,ph} of b.parts){const c=Math.cos(yaw)*s,q=Math.sin(yaw)*s;
        for(let i=0;i<m.P.length;i+=3,o+=3){const a=m.P[i],e=m.P[i+2];
          P[o]=x+c*a+q*e;P[o+1]=y+m.P[i+1]*s;P[o+2]=z-q*a+c*e;
          C[o]=Math.min(1,m.C[i]*shade);C[o+1]=Math.min(1,m.C[i+1]*shade);C[o+2]=Math.min(1,m.C[i+2]*shade);
          if(M){M[o]=m.M[i]*s;M[o+1]=m.M[i+1]*s;M[o+2]=m.M[i+2]+ph;}}}
      const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('color',new T.BufferAttribute(C,3));if(M)g.setAttribute('qkMove',new T.BufferAttribute(M,3));
      g.computeBoundingSphere();g.boundingSphere.radius+=1;
      const mesh=new T.Mesh(g,b.moving?live:still);mesh.name='QK trackside netz';mesh.matrixAutoUpdate=false;
      tiers[b.tier].add(mesh);triangles+=b.n/9;meshes++;
    }
    if(data.sea){                                                  // Fläche ausserhalb der Karte, mit hellem Saum
      const strip=(pad,y,color)=>{const x0=-pad,x1=MAP_W/20+pad,z0=-pad,z1=MAP_H/20+pad,R=300,V=[];
        const rect=(a,b,c,d)=>V.push(a,y,b,a,y,d,c,y,b,c,y,b,a,y,d,c,y,d);
        rect(x0-R,z0-R,x1+R,z0);rect(x0-R,z1,x1+R,z1+R);rect(x0-R,z0,x0,z1);rect(x1,z0,x1+R,z1);
        const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(V,3));
        const mesh=new T.Mesh(g,new T.MeshBasicMaterial({color}));mesh.name='QK trackside wasser';mesh.matrixAutoUpdate=false;tiers[0].add(mesh);triangles+=8;meshes++;};
      strip(20,.05,data.sea.foam);strip(21.4,.16,data.sea.color);
    }
    const turning=[];
    for(const {it,kind,y,z,speed} of spins){const m=proto(T,kind,0,spinners),g=new T.BufferGeometry();
      g.setAttribute('position',new T.BufferAttribute(m.P.slice(),3));g.setAttribute('color',new T.BufferAttribute(m.C.slice(),3));
      const mesh=new T.Mesh(g,still);mesh.name='QK trackside dreher';mesh.position.set(it.x+Math.sin(it.yaw)*z*it.s,it.y+y*it.s,it.z+Math.cos(it.yaw)*z*it.s);mesh.rotation.set(0,it.yaw,0,'YXZ');mesh.scale.setScalar(it.s);
      tiers[it.tier].add(mesh);turning.push([mesh,speed]);triangles+=m.P.length/9;meshes++;}
    root.userData.stats={...data.stats,items:data.items.length,triangles,meshes};
    const calm=(()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches;}catch{return false;}})();
    let shown=-1;
    // Je Bild: nur Sichtbarkeit und eine Uhr. Stufe «niedrig» zeigt den Grundbestand ohne Bewegung.
    scene.userData.qkTrackside=(seconds,quality)=>{
      if(quality!==shown){shown=quality;tiers[1].visible=quality>=1;tiers[2].visible=quality>=2;}
      if(calm||quality<1)return;
      clock.value=seconds%3600;for(const [mesh,speed] of turning)mesh.rotation.z=seconds*speed%TAU;
    };
    scene.userData.qkTrackside(0,opts.quality??2);
    scene.add(root);return root;
  }
  globalThis.QuizKartTrackside=Object.freeze({draw,plan,ids:Object.keys(plans)});
})();
