/* Quiz Kart Garage: all choices and render assets are local to this browser. */
(function (root) {
  'use strict';
  const STORAGE = 'quizkart.garage.v1';
  const DEFAULT = Object.freeze({ body:0, paint:0, wheels:0, wing:0, sticker:-1 });
  const catalog = Object.freeze({
    body: ['Sprint', 'Keil', 'Rallye', 'Retro', 'Falke', 'Komet'],
    paint: ['Lagunenblau', 'Karmesinrot', 'Honiggold', 'Minzgrün', 'Auroraviolett', 'Bergweiss'],
    wheels: ['Aero', 'Radar', 'Gravel', 'Stern', 'Turbine', 'Neon'],
    wing: ['Sprintlippe', 'Breitflügel', 'Doppelflügel', 'Pfeil', 'Rallyebügel', 'Leitwerk'],
    sticker: ['Blitz', 'Stern', 'Flamme', 'Pfote', 'Berg', 'Zielflagge']
  });
  Object.values(catalog).forEach(Object.freeze);
  const label = { body:'Karosserie', paint:'Lack', wheels:'Räder', wing:'Heckflügel', sticker:'Sticker' };
  const paint = [
    ['#178bc7','#123c71','#d6fbff','#d5fafe'], ['#d9294b','#37132d','#fff0ea','#ffd253'],
    ['#f6bd4b','#22314c','#fff3d6','#ff7848'], ['#43cbb2','#163e42','#daffeb','#ffe15e'],
    ['#9876ec','#312051','#eee6ff','#fc87d3'], ['#f1f5ff','#287cb3','#ffffff','#8054d5']
  ];
  const presets = Object.freeze([
    {name:'Laguna GT',body:0,paint:0,wheels:0,wing:0,sticker:0},
    {name:'Glutkeil',body:1,paint:1,wheels:1,wing:3,sticker:2},
    {name:'Sandsturm',body:2,paint:2,wheels:2,wing:4,sticker:4},
    {name:'Mint 72',body:3,paint:3,wheels:3,wing:1,sticker:3},
    {name:'Nachtfalke',body:4,paint:4,wheels:4,wing:5,sticker:1},
    {name:'Eiskomet',body:5,paint:5,wheels:5,wing:2,sticker:5}
  ].map(Object.freeze));
  // Coordinates are [lateral X, forward Z], shared by the preview and race mesh.
  const bodies = [
    [[0,1.95],[.48,1.8],[.81,.69],[.92,-.75],[.67,-1.46]],
    [[0,2.13],[.26,1.87],[.67,.68],[.97,-1.19],[.84,-1.45]],
    [[0,1.82],[.7,1.82],[.85,1.60],[1.02,.57],[1.03,-1.30],[.8,-1.51]],
    [[0,1.92],[.53,1.92],[.8,1.66],[.81,-1.32],[.52,-1.58]],
    [[0,1.94],[.62,1.69],[.73,1.22],[.49,.54],[1.03,.25],[1.00,-1.35],[.68,-1.57]],
    [[0,2.11],[.36,1.94],[.56,1.46],[.56,.83],[.95,.47],[.98,-1.13],[.55,-1.66]]
  ];
  const rims = [
    [5,'#b7cddc',.17], [8,'#f26257',.18], [3,'#d4c4a5',.22],
    [6,'#ffce62',.16], [12,'#c5a8ff',.19], [4,'#45e6ba',.18]
  ];
  const wings = [
    [[0,-1.18],[.88,-1.20],[.88,-1.47]], [[0,-1.12],[1.35,-1.17],[1.30,-1.51]],
    [[0,-1.10],[1.08,-1.12],[1.00,-1.64]], [[0,-1.08],[1.25,-1.36],[1.17,-1.66]],
    [[0,-1.06],[.89,-1.11],[1.15,-1.58],[.72,-1.64]], [[0,-1.09],[.52,-1.16],[1.21,-1.43],[1.10,-1.72]]
  ];
  const sanitize = value => {
    const safe = { ...DEFAULT };
    for (const key of Object.keys(catalog)) {
      const n = value?.[key];
      if (Number.isInteger(n) && n >= (key === 'sticker' ? -1 : 0) && n < catalog[key].length) safe[key] = n;
    }
    return safe;
  };
  const signature = value => Object.keys(catalog).map(k => value[k]).join(',');
  const load = storage => {
    let raw;
    try { raw = (storage ?? root.localStorage)?.getItem(STORAGE); } catch {}
    if (!raw) return null;
    try { return sanitize(JSON.parse(raw)); } catch { return null; }
  };
  const store = (value, storage) => {
    try {
      storage ??= root.localStorage;
      if (!storage) return false;
      storage.setItem(STORAGE, JSON.stringify(sanitize(value)));
      return true;
    } catch { return false; }
  };
  let chosen = load(), memoryOnly = false, sprite = null, spriteKey = '';
  function setSelection(next) {
    chosen = next == null ? null : sanitize(next);
    if (chosen) memoryOnly = !store(chosen);
    else {
      try { root.localStorage?.removeItem(STORAGE); } catch {}
      memoryOnly = false;
    }
    return chosen;
  }
  function selection() { return chosen ? { ...chosen } : null; }
  function activeKey() { return chosen ? signature(chosen) : ''; }
  const outline = half => [...half, ...half.slice(1).reverse().map(([x,z]) => [-x,z])];
  function path(ctx, points) {
    ctx.beginPath();
    for (const [i,[x,y]] of points.entries()) if (i) ctx.lineTo(x,y); else ctx.moveTo(x,y);
    ctx.closePath();
  }
  function ellipse(ctx, x, y, rx, ry, fill) {
    ctx.beginPath(); ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2); ctx.fillStyle = fill; ctx.fill();
  }
  function rounded(ctx,x,y,w,h,r) {
    ctx.beginPath(); ctx.moveTo(x+r,y); ctx.lineTo(x+w-r,y); ctx.quadraticCurveTo(x+w,y,x+w,y+r);
    ctx.lineTo(x+w,y+h-r); ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h); ctx.lineTo(x+r,y+h);
    ctx.quadraticCurveTo(x,y+h,x,y+h-r); ctx.lineTo(x,y+r); ctx.quadraticCurveTo(x,y,x+r,y); ctx.closePath();
  }
  function sticker(ctx, id) {
    if (id < 0) return;
    ctx.lineWidth = .085; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.fillStyle = '#10213a';
    ctx.beginPath(); ctx.arc(0,0,.53,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.stroke();
    ctx.fillStyle = '#fffafa';
    if (id === 0) { path(ctx,[[-.12,-.36],[.20,-.36],[.02,-.05],[.30,-.05],[-.17,.39],[-.01,.09],[-.27,.09]]); ctx.fillStyle='#ffdb63'; ctx.fill(); }
    if (id === 1) {
      path(ctx,Array.from({length:10},(_,i)=>[Math.cos(i*Math.PI/5-Math.PI/2)*(i%2?.17:.37),Math.sin(i*Math.PI/5-Math.PI/2)*(i%2?.17:.37)]));
      ctx.fillStyle='#ffdf77'; ctx.fill();
    }
    if (id === 2) {
      ctx.fillStyle='#ff795c'; ctx.beginPath(); ctx.moveTo(0,-.39); ctx.bezierCurveTo(.38,-.17,.42,.06,.25,.25);
      ctx.bezierCurveTo(.02,.48,-.37,.30,-.29,.04); ctx.quadraticCurveTo(-.27,-.13,-.13,-.24);
      ctx.quadraticCurveTo(-.20,.06,-.05,.04); ctx.quadraticCurveTo(.07,-.15,0,-.39); ctx.fill();
      ellipse(ctx,.01,.18,.10,.14,'#fff0a9');
    }
    if (id === 3) {
      ellipse(ctx,0,.12,.23,.17,'#ffe0d9');
      for (const [x,y] of [[-.26,-.10],[-.095,-.24],[.095,-.24],[.26,-.10]]) ellipse(ctx,x,y,.076,.113,'#ffe0d9');
    }
    if (id === 4) { path(ctx,[[-.39,.24],[-.14,-.16],[-.04,-.01],[.13,-.30],[.39,.24]]); ctx.fillStyle='#69e9d0'; ctx.fill();
      path(ctx,[[.038,-.135],[.13,-.30],[.235,-.125],[.14,-.16],[.10,-.115]]); ctx.fillStyle='#f1fffb'; ctx.fill(); }
    if (id === 5) {
      ctx.strokeStyle='#f1fffb'; ctx.beginPath(); ctx.moveTo(-.29,.30); ctx.lineTo(-.29,-.29); ctx.stroke();
      for(let y=0;y<3;y++) for(let x=0;x<4;x++) { ctx.fillStyle=(x+y)%2?'#91c0eb':'#ffffff'; ctx.fillRect(-.26+x*.145,-.29+y*.125,.145,.125); }
    }
  }
  // Each finish also defines a distinct motorsport livery, not only a colour swap.
  // These instructions draw in chassis coordinates: lateral X, forward Z.
  function livery(ctx, value) {
    const [,shade,light,ink] = paint[value.paint];
    const fill = (points,color) => { path(ctx,points);ctx.fillStyle=color;ctx.fill(); };
    const line = (points,color,w) => {
      ctx.beginPath();for(const [i,[x,z]] of points.entries()) i?ctx.lineTo(x,z):ctx.moveTo(x,z);
      ctx.strokeStyle=color;ctx.lineWidth=w;ctx.stroke();
    };
    ctx.save();
    path(ctx,outline(bodies[value.body]));ctx.clip();
    switch(value.paint) {
      case 0: // Double pearl racing stripe, split by paint.
        fill([[-.30,-1.7],[-.08,-1.7],[-.08,2.2],[-.30,2.2]],ink);
        fill([[.02,-1.7],[.13,-1.7],[.13,2.2],[.02,2.2]],light);
        break;
      case 1: // Black cherry side flashes and diagonal cream pinstriping.
        for(const s of [-1,1]) {
          fill([[s*.44,-1.65],[s*1.15,-1.65],[s*1.15,1.71],[s*.34,1.13],[s*.62,.22],[s*.41,-.2],[s*.79,-.65]],shade);
          line([[s*.43,1.06],[s*.74,.48],[s*.52,.17],[s*.97,-.33]],ink,.078);
        }
        break;
      case 2: // Heritage endurance, two offset chevrons on a midnight nose.
        fill([[-1.2,.46],[0,.20],[1.2,.46],[1.2,2.2],[-1.2,2.2]],shade);
        for(const z of [.55,.91]) {
          line([[-1.17,z],[-.19,z+.29],[.04,z+.29],[1.15,z+.04]],ink,.19);
        }
        break;
      case 3: // Black anodised rear with contrasting diagonal mint piping.
        fill([[-1.2,-1.72],[1.2,-1.72],[1.2,.26],[-1.2,-.36]],shade);
        line([[-1.2,-.38],[1.2,.27]],ink,.115);
        line([[-1.2,-.56],[1.2,.09]],light,.045);
        break;
      case 4: // Lilac arrowhead and a pair of dusk-purple sweep lines.
        fill([[0,1.95],[1.17,.38],[.58,-1.66],[0,-.8],[-.58,-1.66],[-1.17,.38]],shade);
        line([[-1.17,.14],[0,1.86],[1.15,.14]],ink,.16);
        line([[-1.03,-.19],[0,1.42],[1.03,-.19]],light,.055);
        break;
      case 5: // Glacier blue/purple split across a pearl base.
        fill([[.23,-1.8],[1.19,-1.8],[1.16,2.18],[.25,2.18],[-.29,.45],[-.36,-.66]],shade);
        line([[.24,-1.85],[-.25,-.63],[-.17,.42],[.35,2.18]],ink,.17);
        line([[.42,-1.85],[-.084,-.63],[-.02,.42],[.49,2.18]],light,.071);
        break;
    }
    // Tiny side vents, serial lozenge and rear marker pair.
    for(const s of [-1,1]) {
      for(let i=0;i<3;i++) line([[s*.55,-.12-i*.16],[s*.79,-.17-i*.16]],'#101a2acb',.063);
      line([[s*.48,1.48],[s*.65,1.17]],light,.078);
      line([[s*.42,-1.30],[s*.64,-1.30]],'#ff4b73',.10);
    }
    if(value.sticker>=0) {
      ctx.translate(0,1.06);ctx.rotate(Math.PI);ctx.scale(.58,.58);sticker(ctx,value.sticker);
    }
    ctx.restore();
  }

  function art(ctx, value) {
    const [primary,shade,light,ink] = paint[value.paint], [spokes,rim,depth] = rims[value.wheels];
    ctx.save();ctx.transform(0,1,1,0,0,0); // Front points right in the overhead sprite.
    for (const z of [.99,-.94]) for (const x of [-1.04,1.04]) {
      rounded(ctx,x-depth,z-.39,depth*2,.78,.075);ctx.fillStyle='#111b27';ctx.fill();
      ctx.lineWidth=.046;ctx.strokeStyle='#527082';ctx.stroke();
      for (let i=1;i<=Math.min(spokes,8);i++) {
        const a=z-.40+.8*i/(Math.min(spokes,8)+1);
        ctx.beginPath();ctx.moveTo(x-depth+.047,a-.05);ctx.lineTo(x+depth-.047,a+.05);
        ctx.lineWidth=.026;ctx.strokeStyle=rim;ctx.stroke();
      }
    }
    path(ctx,outline(wings[value.wing]));ctx.fillStyle=shade;ctx.fill();ctx.strokeStyle=light;ctx.lineWidth=.055;ctx.stroke();
    if (value.wing===2) {
      ctx.strokeStyle=ink;ctx.beginPath();ctx.moveTo(-.81,-1.43);ctx.lineTo(.81,-1.43);ctx.stroke();
    }
    const silhouette=outline(bodies[value.body]);
    path(ctx,silhouette);
    const reflection=ctx.createLinearGradient(-1.0,-1.0,1.12,1.6);
    reflection.addColorStop(0,light);reflection.addColorStop(.28,primary);reflection.addColorStop(.75,primary);reflection.addColorStop(1,shade);
    ctx.fillStyle=reflection;ctx.fill();
    livery(ctx,value);
    path(ctx,silhouette);ctx.strokeStyle='#08111e';ctx.lineJoin='round';ctx.lineWidth=.096;ctx.stroke();
    ellipse(ctx,0,-.31,.39,.56,'#081324');
    ellipse(ctx,0,-.37,.255,.265,light);
    ellipse(ctx,0,-.24,.247,.126,'#16273d');
    rounded(ctx,-.23,-.03,.46,.17,.062);ctx.fillStyle=shade;ctx.fill();
    ctx.restore();
  }
  function drawPreview(canvas,value) {
    const ctx=canvas.getContext('2d');
    if (!ctx) return;
    const [primary,shade,light,ink]=paint[value.paint], [spokes,rim,depth]=rims[value.wheels];
    const size=canvas.width*.20;
    const toXY=(x,z,y)=>[canvas.width*.49+size*(z*.89+x*.54), canvas.height*.66+size*(x*.53-z*.16-y*.84)];
    const top=(points,y)=>points.map(([x,z])=>toXY(x,z,y));
    const poly=(points,c,edge)=>{
      path(ctx,points);ctx.fillStyle=c;ctx.fill();
      if(edge){ctx.lineWidth=2.6;ctx.lineJoin='round';ctx.strokeStyle=edge;ctx.stroke();}
    };
    const surface=(at,fn)=>{
      ctx.save();
      const [x,y]=toXY(0,0,at);ctx.setTransform(size*.54,size*.53,size*.89,-size*.16,x,y);
      fn();
      ctx.restore();
    };
    function hull(pts,y,bottom,colour) {
      const panels=pts.map((a,i)=>{
        const b=pts[(i+1)%pts.length];
        return {a,b,d:a[0]+b[0]-(a[1]+b[1])*.34};
      }).sort((a,b)=>a.d-b.d);
      for(const {a,b,d} of panels) {
        const A=top([a,b],y), B=top([b,a],bottom);
        poly([...A,...B],d>.46?colour:'#182234','#101c2c');
      }
    }
    function wheel(x,z) {
      const radius=z>.0?.32:.39, centre=.36, outer=x+Math.sign(x)*depth;
      const rimOuter=Array.from({length:32},(_,i)=>[z+Math.cos(i*Math.PI/16)*radius,centre+Math.sin(i*Math.PI/16)*radius]);
      const back=Array.from({length:32},(_,i)=>toXY(x,rimOuter[i][0],rimOuter[i][1]));
      poly(back,'#0a1523');
      for(let i=0;i<32;i++){
        const [a,b]=[rimOuter[i],rimOuter[(i+1)%32]];
        poly([toXY(x,a[0],a[1]),toXY(outer,a[0],a[1]),toXY(outer,b[0],b[1]),toXY(x,b[0],b[1])],
          i>2&&i<13?(i%3===0?'#506072':'#344556'):'#142233');
      }
      ctx.save();
      const [a,b]=toXY(outer,z,centre);
      ctx.setTransform(size*.89,-size*.16,0,-size*.84,a,b);
      ellipse(ctx,0,0,radius,radius,'#0a1422');ellipse(ctx,0,0,radius*.77,radius*.77,'#26364b');
      ellipse(ctx,0,0,radius*.69,radius*.69,'#102034');
      for(let i=0;i<spokes;i++){
        const r=i*Math.PI*2/spokes;
        ctx.beginPath();ctx.moveTo(.05*Math.cos(r),.05*Math.sin(r));
        ctx.lineTo(radius*.64*Math.cos(r+.13),radius*.64*Math.sin(r+.13));
        ctx.lineWidth=.038;ctx.strokeStyle=rim;ctx.stroke();
      }
      ellipse(ctx,0,0,radius*.23,radius*.23,rim);ellipse(ctx,0,0,radius*.115,radius*.115,'#0d1726');
      ctx.restore();
    }
    ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);
    const shadow=ctx.createRadialGradient(canvas.width*.49,canvas.height*.69,3,canvas.width*.49,canvas.height*.69,canvas.width*.44);
    shadow.addColorStop(0,'#000b');shadow.addColorStop(1,'#0000');
    ellipse(ctx,canvas.width*.49,canvas.height*.71,canvas.width*.46,canvas.height*.18,shadow);
    wheel(-.94,-.94);wheel(-.94,.98);
    const shell=outline(bodies[value.body]);
    hull(shell,.69,.39,shade);
    surface(.69,()=>{
      path(ctx,shell);
      const gloss=ctx.createLinearGradient(-1.1,.2,1.15,-.3);
      gloss.addColorStop(0,light);gloss.addColorStop(.24,primary);gloss.addColorStop(.82,primary);gloss.addColorStop(1,shade);
      ctx.fillStyle=gloss;ctx.fill();livery(ctx,value);
      path(ctx,shell);ctx.lineWidth=.025;ctx.strokeStyle='#ddefffaa';ctx.stroke();
    });
    // Rear wing posts and actual wing profile; small contrast lip tracks the livery.
    const wing=outline(wings[value.wing]), wy=value.wing===5?1.10:.94;
    for(const x of [-.47,.47]){
      poly([toXY(x-.05,-1.38,.59),toXY(x+.05,-1.38,.59),toXY(x+.05,-1.38,wy),toXY(x-.05,-1.38,wy)],'#0e1a2c','#32445a');
    }
    hull(wing,wy,wy-.105,shade);poly(top(wing,wy),primary,'#233348');
    poly(top(wings[value.wing].map(([x,z])=>[x,z]).slice(0,2).concat([wings[value.wing][1].map((v,i)=>i?v-.07:v),[0,wings[value.wing][0][1]-.07]]),wy),ink);
    if(value.wing===2) poly(top(wing.map(([x,z])=>[x*.82,z+.06]),wy+.18),light,'#263953');
    surface(.70,()=>ellipse(ctx,0,-.26,.33,.47,'#08182a'));
    const [hx,hy]=toXY(0,-.36,1.02),rs=size*.245;
    const helm=ctx.createLinearGradient(hx,hy-rs,hx,hy+rs);
    helm.addColorStop(0,light);helm.addColorStop(.48,primary);helm.addColorStop(1,shade);
    ellipse(ctx,hx,hy,rs*.93,rs,helm);
    ctx.save();
    ctx.translate(hx+rs*.19,hy+rs*.15);ctx.rotate(-.20);
    ellipse(ctx,0,0,rs*.69,rs*.28,'#101c30');ellipse(ctx,rs*.08,-rs*.065,rs*.52,rs*.053,'#b5e9ff');
    ctx.restore();
    wheel(.95,-.94);wheel(.95,.98);
    const sill=[[.89,-.64],[.88,.33],[.68,.58],[.77,-.58]];
    poly(top(sill,.56),shade,'#152334');poly(top([[.85,-.60],[.83,.32],[.79,.34],[.81,-.60]],.57),ink);
    for(const sign of [-1,1]){
      const [x,y]=toXY(sign*.475,1.56,.58);
      ellipse(ctx,x,y,size*.084,size*.037,'#091b2c');ellipse(ctx,x,y,size*.067,size*.022,light);
    }
  }
  function draw2D(ctx) {
    if (!chosen) return false;
    const key=activeKey();
    if (key!==spriteKey || !sprite) {
      sprite=root.document.createElement('canvas');sprite.width=270;sprite.height=180;
      const cache=sprite.getContext('2d');if(!cache)return false;
      cache.translate(133,90);cache.scale(55,55);art(cache,chosen);spriteKey=key;
    }
    ctx.drawImage(sprite,-21,-14,42,28);
    return true;
  }
  function mesh3D(THREE, parent) {
    if (!chosen) return null;
    const value=chosen, [primary,shade,light,ink]=paint[value.paint], [spokes,rim,depth]=rims[value.wheels];
    const group=new THREE.Group(), working=new Set(), final=new Set(), materials=new Set(), textures=new Set(), batches=new Map();
    parent.add(group);
    function material(color, metalness=.18, gloss=.48) {
      const mat=new THREE.MeshStandardMaterial({color,roughness:gloss,metalness});
      materials.add(mat);return mat;
    }
    function mesh(geo,mat,x,y,z) {
      working.add(geo);
      const item=new THREE.Mesh(geo,mat);item.position.set(x,y,z);
      if(!batches.has(mat))batches.set(mat,[]);
      batches.get(mat).push(item);return item;
    }
    const shell=material(primary,.20,.28), accent=material(light,.22,.30), wheelMat=material('#141923',.02,.71);
    const seat=material('#152133',.15,.45), rimMat=material(rim,.38,.29), dark=material(shade,.17,.41), trim=material(ink,.20,.30);
    const glass=material('#15253d',.19,.15), tail=material('#ff4966',.12,.35);
    accent.emissive.set(light);accent.emissiveIntensity=.04;
    tail.emissive.set('#dc1535');tail.emissiveIntensity=.26;
    function plate(points,height,mat,y,bevel=.05) {
      const shape=new THREE.Shape();
      for(const [i,[x,z]] of points.entries()) i?shape.lineTo(x,-z):shape.moveTo(x,-z);
      shape.closePath();
      const geometry=new THREE.ExtrudeGeometry(shape,{depth:height,bevelEnabled:bevel>0,bevelThickness:bevel,bevelSize:bevel,bevelSegments:2,steps:1,curveSegments:1});
      geometry.rotateX(-Math.PI/2);
      return mesh(geometry,mat,0,y,0);
    }
    const box=(w,h,l,mat,x,y,z)=>mesh(new THREE.BoxGeometry(w,h,l),mat,x,y,z);
    plate(outline(bodies[value.body]),.33,shell,.405,.065);
    const skirt=[[-.83,.44],[-.90,-.77],[-.69,-1.14],[.69,-1.14],[.90,-.77],[.83,.44]];
    plate(skirt,.10,dark,.37,.043);
    box(.69,.15,.83,seat,0,.805,-.33);
    mesh(new THREE.SphereGeometry(.286,16,10),shell,0,1.045,-.38);
    const visor=mesh(new THREE.SphereGeometry(1,14,8),glass,0,1.072,-.195);visor.scale.set(.258,.128,.133);
    const visorTrim=mesh(new THREE.SphereGeometry(1,12,7),accent,0,1.122,-.111);visorTrim.scale.set(.190,.025,.065);
    box(.35,.045,.16,seat,0,.908,.12);
    const spokesGeo=new THREE.BoxGeometry(.034,.040,.19);
    const hubGeo=new THREE.CylinderGeometry(.076,.076,.049,10).rotateZ(Math.PI/2);
    const dishGeo=new THREE.CylinderGeometry(.23,.23,.028,18).rotateZ(Math.PI/2);
    for(const z of [.99,-.94]) {
      const radius=z>0?.32:.39;
      const tire=new THREE.CylinderGeometry(radius,radius,depth*2,20).rotateZ(Math.PI/2);
      const outerSide=new THREE.CylinderGeometry(radius*.85,radius*.85,.015,20).rotateZ(Math.PI/2);
      for(const sign of [-1,1]){
        const face=(1.01+depth)*sign;
        mesh(tire,wheelMat,1.01*sign,radius+.025,z);
        mesh(outerSide,seat,face,radius+.025,z);
        mesh(dishGeo,glass,face+sign*.023,radius+.025,z);
        for(let j=0;j<spokes;j++){
          const a=j*Math.PI*2/spokes;
          mesh(spokesGeo,rimMat,face+sign*.045,radius+.025+Math.sin(a)*.12,z+Math.cos(a)*.12).rotation.x=-a+.12;
        }
        mesh(hubGeo,rimMat,face+sign*.062,radius+.025,z);
      }
    }
    const strut=new THREE.BoxGeometry(.093,.43,.14), wingY=1.00+(value.wing===5?.16:0);
    for(const x of [-.48,.48]) mesh(strut,seat,x,(wingY+.61)/2,-1.34).rotation.x=.12;
    const wing=outline(wings[value.wing]);
    plate(wing,.085,dark,wingY,.035);
    const wingStrip=wing.map(([x,z])=>[x*.92,-1.3+(z+1.3)*.37-.042]);
    plate(wingStrip,.015,trim,wingY+.116,.004);
    if(value.wing===2) plate(wing.map(([x,z])=>[x*.86,z+.025]),.064,accent,wingY+.257,.019);
    if(value.wing===4||value.wing===5) for(const x of [-.87,.87]) box(.075,.26,.35,trim,x,wingY+.09,-1.41);
    const pipe=new THREE.CylinderGeometry(.095,.11,.35,10).rotateX(Math.PI/2);
    const throat=new THREE.CylinderGeometry(.059,.059,.021,8).rotateX(Math.PI/2);
    for(const s of [-1,1]) {
      box(.22,.062,.055,accent,s*.405,.628,1.525).rotation.y=-s*.34;
      box(.23,.076,.047,tail,s*.57,.608,-1.39).rotation.y=s*.14;
      mesh(pipe,rimMat,s*.40,.455,-1.38);
      mesh(throat,seat,s*.40,.455,-1.563);
      box(.17,.035,.64,trim,s*.79,.485,-.24).rotation.y=s*.05;
    }

    // Plane and artwork old-browser fallbacks: body colour and trim still work
    // if a Canvas context is unavailable. No external imagery is loaded.
    const canvas=root.document.createElement('canvas');canvas.width=256;canvas.height=512;
    const ctx=canvas.getContext('2d');
    if(ctx) {
      const w=2.52,l=4.25,cz=.225;
      ctx.setTransform(canvas.width/w,0,0,canvas.height/l,canvas.width*.5,canvas.height*(.5-cz/l));
      livery(ctx,value);
      const map=new THREE.CanvasTexture(canvas);if(THREE.sRGBEncoding)map.encoding=THREE.sRGBEncoding;textures.add(map);
      const decal=new THREE.MeshStandardMaterial({map,transparent:true,roughness:.36,metalness:.07,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
      materials.add(decal);
      const artwork=mesh(new THREE.PlaneGeometry(w,l),decal,0,.803,cz);
      artwork.rotation.x=-Math.PI/2;
    }

    // Bake each material once: all light pipes/rims/vents with a common material
    // therefore cost one draw call regardless of how complex the skin is.
    for(const [mat,items] of batches){
      if(items.length===1){
        const item=items[0];final.add(item.geometry);working.delete(item.geometry);group.add(item);
        continue;
      }
      const verts=[], normals=[], v=new THREE.Vector3(), n=new THREE.Matrix3();
      for(const item of items){
        item.updateMatrix();n.getNormalMatrix(item.matrix);
        const geo=item.geometry.index?item.geometry.toNonIndexed():item.geometry;
        const p=geo.attributes.position,m=geo.attributes.normal;
        for(let i=0;i<p.count;i++){
          v.fromBufferAttribute(p,i).applyMatrix4(item.matrix);verts.push(v.x,v.y,v.z);
          v.fromBufferAttribute(m,i).applyMatrix3(n).normalize();normals.push(v.x,v.y,v.z);
        }
        if(geo!==item.geometry)geo.dispose();
      }
      const merged=new THREE.BufferGeometry();
      merged.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));
      merged.setAttribute('normal',new THREE.Float32BufferAttribute(normals,3));
      final.add(merged);group.add(new THREE.Mesh(merged,mat));
    }
    working.forEach(g=>g.dispose());
    return {group,dispose(){parent.remove(group);final.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());}};
  }

  const widgets=new Map(), expanded=new Map();
  function mount(parent, name) {
    if(!parent) return;
    const existing=widgets.get(name);
    if(existing) {
      if(existing.details.parentNode!==parent) parent.append(existing.details);
      existing.refresh();
      return;
    }
    const doc=parent.ownerDocument;
    const details=doc.createElement('details');details.className='qk-garage';details.open=expanded.get(name)||false;
    const summary=doc.createElement('summary');summary.textContent='🛠️ Kart-Garage';details.append(summary);
    // Game-level double-tap prevention does not recognise native summary controls.
    summary.addEventListener('touchend',event=>event.stopPropagation());
    const inner=doc.createElement('div');inner.className='qk-garage-inner';details.append(inner);
    const preview=doc.createElement('div');preview.className='qk-garage-preview';inner.append(preview);
    const canvas=doc.createElement('canvas');canvas.width=612;canvas.height=352;
    canvas.setAttribute('role','img');preview.append(canvas);
    const legend=doc.createElement('span');legend.className='qk-garage-caption';legend.textContent='DEIN KART';preview.append(legend);
    const palette=doc.createElement('div');palette.className='qk-garage-liveries';palette.setAttribute('role','group');
    palette.setAttribute('aria-label','Fertige Rennlackierungen');inner.append(palette);
    const paletteTitle=doc.createElement('span');paletteTitle.className='qk-garage-liveries-title';paletteTitle.textContent='Rennskins';palette.append(paletteTitle);
    const tiles=presets.map((preset,i)=>{
      const tile=doc.createElement('button');tile.type='button';tile.className='qk-garage-tile';tile.textContent=preset.name;
      const [base,shade,,ink]=paint[preset.paint];
      tile.style.setProperty('--qk-base',base);tile.style.setProperty('--qk-deep',shade);tile.style.setProperty('--qk-ink',ink);
      tile.dataset.livery=String(i);tile.setAttribute('aria-pressed','false');
      tile.addEventListener('click',()=>{setSelection(preset);refreshAll();});palette.append(tile);return tile;
    });
    const controls=doc.createElement('div');controls.className='qk-garage-controls';inner.append(controls);
    const selects={};
    for(const key of Object.keys(catalog)) {
      const row=doc.createElement('label');row.className='qk-garage-field';row.textContent=label[key];
      const select=doc.createElement('select');select.dataset.part=key;
      const options=key==='sticker'?['Ohne Sticker',...catalog[key]]:catalog[key];
      for(const [index,text] of options.entries()){
        const option=doc.createElement('option');option.textContent=text;option.value=String(index-(key==='sticker'?1:0));select.append(option);
      }
      select.addEventListener('change',()=>{setSelection({...chosen??DEFAULT,[key]:Number(select.value)});refreshAll();});
      row.append(select);controls.append(row);selects[key]=select;
    }
    const status=doc.createElement('p');status.className='qk-garage-status';status.setAttribute('role','status');inner.append(status);
    const buttons=doc.createElement('div');buttons.className='qk-garage-buttons';inner.append(buttons);
    function button(text,action) {const btn=doc.createElement('button');btn.type='button';btn.className='sec';btn.textContent=text;btn.addEventListener('click',action);buttons.append(btn);return btn;}
    button('Fertig',()=>{if(!chosen)setSelection(DEFAULT);refreshAll();details.open=false;expanded.set(name,false);summary.focus();});
    button('Standard-Kart',()=>{setSelection(null);refreshAll();});
    function refresh() {
      const value=chosen??DEFAULT;
      for(const key of Object.keys(catalog)) selects[key].value=String(value[key]);
      drawPreview(canvas,value);
      const presetId=chosen?presets.findIndex(preset=>signature(preset)===signature(chosen)):-1;
      tiles.forEach((tile,i)=>tile.setAttribute('aria-pressed',String(i===presetId)));
      legend.textContent=presetId>=0?presets[presetId].name:'DEIN KART';
      canvas.setAttribute('aria-label','Vorschau: '+Object.keys(catalog).map(k=>catalog[k][value[k]]??'Ohne Sticker').join(', '));
      status.textContent=chosen?(memoryOnly?'In diesem Fenster sichtbar.':'Gespeichert. Im Rennen siehst nur du dein Design.'):'Vorschau. Standard-Kart bleibt aktiv, bis du eine Auswahl triffst.';
    }
    details.addEventListener('toggle',()=>{expanded.set(name,details.open);if(details.open) refresh();});
    widgets.set(name,{details,refresh});parent.append(details);
    refresh();
  }
  function refreshAll() { for(const widget of widgets.values()) if(widget.details.open) widget.refresh(); }
  if(root.document) root.document.addEventListener('DOMContentLoaded',()=>mount(root.document.getElementById('qkGarageStart'),'entry'),{once:true});
  const api=Object.freeze({catalog,presets,sanitize,signature,load,store,selection,activeKey,mount,draw2D,mesh3D});
  if(typeof module==='object'&&module.exports) module.exports=api; else root.QuizKartGarage=api;
})(globalThis);
