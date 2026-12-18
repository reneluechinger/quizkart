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
    ['#17c4e4','#05738c','#c7f8ff'], ['#f64165','#ac113c','#ffd3dd'],
    ['#ffc651','#b66b22','#fff0b9'], ['#51e6a9','#14846f','#e1fff1'],
    ['#a88bff','#5938b9','#efdeff'], ['#e5edf6','#8fa7c2','#ffffff']
  ];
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
  function art(ctx, value) {
    const [primary, shade, light] = paint[value.paint], [spokes,rim,depth] = rims[value.wheels];
    ctx.lineJoin='round'; ctx.lineWidth=.065;
    for (const z of [.98,-.93]) for (const y of [-1.02,1.02]) {
      rounded(ctx,z-.41,y-depth,.82,depth*2,.09); ctx.fillStyle='#121a28'; ctx.fill();
      ctx.strokeStyle='#314354';ctx.stroke();
      ctx.strokeStyle=rim; ctx.lineWidth=.022;
      for (let i=1;i<=Math.min(spokes,8);i++) {
        const x=z-.37+.74*i/(Math.min(spokes,8)+1);
        ctx.beginPath();ctx.moveTo(x-.05,y-depth+.04);ctx.lineTo(x+.05,y+depth-.04);ctx.stroke();
      }
    }
    const wingPts=outline(wings[value.wing]).map(([x,z])=>[z,x]);
    path(ctx,wingPts); ctx.fillStyle='#1a2c44';ctx.fill();ctx.strokeStyle=light;ctx.lineWidth=.055;ctx.stroke();
    if (value.wing===2) { ctx.strokeStyle=light;ctx.beginPath();ctx.moveTo(-1.44,-.80);ctx.lineTo(-1.44,.80);ctx.stroke(); }
    const shape=outline(bodies[value.body]).map(([x,z])=>[z,x]);
    path(ctx,shape); const gradient=ctx.createLinearGradient(-1.8,-1.05,1.85,1.05);
    gradient.addColorStop(0,shade); gradient.addColorStop(.54,primary); gradient.addColorStop(1,light);
    ctx.fillStyle=gradient;ctx.fill();ctx.strokeStyle='#102039';ctx.lineWidth=.096;ctx.stroke();
    ellipse(ctx,-.32,0,.55,.38,'#16243a');ellipse(ctx,-.37,0,.24,.24,light);ellipse(ctx,-.32,0,.18,.18,primary);
    for (const y of [-.47,.47]) { ctx.strokeStyle=light;ctx.lineWidth=.04;ctx.beginPath();ctx.moveTo(-.75,y);ctx.lineTo(1.08,y*.78);ctx.stroke(); }
    ctx.save();ctx.translate(.93,0);ctx.rotate(Math.PI/2);ctx.scale(.62,.62);sticker(ctx,value.sticker);ctx.restore();
  }
  function drawPreview(canvas,value) {
    const ctx=canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.save();ctx.translate(canvas.width*.49,canvas.height*.5);ctx.scale(canvas.width*.198,canvas.width*.198);
    art(ctx,value);ctx.restore();
  }
  function draw2D(ctx) {
    if (!chosen) return false;
    const key=activeKey();
    if (key!==spriteKey || !sprite) {
      sprite=root.document.createElement('canvas');sprite.width=270;sprite.height=180;
      drawPreview(sprite,chosen);spriteKey=key;
    }
    ctx.drawImage(sprite,-21,-14,42,28);
    return true;
  }
  function mesh3D(THREE, parent) {
    if (!chosen) return null;
    const value=chosen, [primary,shade,light]=paint[value.paint], [spokes,rim,depth]=rims[value.wheels];
    const group=new THREE.Group(), geometries=new Set(), materials=new Set(), textures=new Set();
    parent.add(group);
    function material(color, metalness=.18) {
      const mat=new THREE.MeshStandardMaterial({color,roughness:.48,metalness});
      materials.add(mat);return mat;
    }
    function mesh(geo,mat,x,y,z) {
      geometries.add(geo);
      const item=new THREE.Mesh(geo,mat);item.position.set(x,y,z);group.add(item);return item;
    }
    const shell=material(primary,.32), accent=material(light,.26), wheelMat=material('#131923'), seat=material('#202e45');
    const rimMat=material(rim,.50), wingMat=material(shade,.35);
    function plate(points,height,mat,y,bevel=.05) {
      const shape=new THREE.Shape();
      for(const [i,[x,z]] of points.entries()) i?shape.lineTo(x,-z):shape.moveTo(x,-z);
      shape.closePath();
      const geometry=new THREE.ExtrudeGeometry(shape,{depth:height,bevelEnabled:bevel>0,bevelThickness:bevel,bevelSize:bevel,bevelSegments:1,steps:1,curveSegments:1});
      geometry.rotateX(-Math.PI/2);
      return mesh(geometry,mat,0,y,0);
    }
    plate(outline(bodies[value.body]),.28,shell,.48);
    mesh(new THREE.BoxGeometry(.95,.14,2.52),seat,0,.40,-.02);
    mesh(new THREE.BoxGeometry(.69,.19,.87),seat,0,.83,-.37);
    mesh(new THREE.SphereGeometry(.29,12,8),accent,0,1.03,-.36);
    mesh(new THREE.BoxGeometry(.22,.06,.40),seat,0,1.16,-.22);
    const wheelGeo=new THREE.CylinderGeometry(.36,.36,depth*2,16).rotateZ(Math.PI/2);
    const rimGeo=new THREE.CylinderGeometry(.20,.20,.042,spokes).rotateZ(Math.PI/2);
    for(const z of [.98,-.93]) for(const sign of [-1,1]) {
      mesh(wheelGeo,wheelMat,1.02*sign,.38,z);
      mesh(rimGeo,rimMat,(1.02+depth+.01)*sign,.38,z);
    }
    const strut=new THREE.BoxGeometry(.11,.47,.14), wingY=1.03+(value.wing===5?.16:0);
    for(const x of [-.55,.55]) mesh(strut,seat,x,(wingY+.68)/2,-1.35);
    plate(outline(wings[value.wing]),.09,wingMat,wingY,.035);
    if(value.wing===2) plate(outline(wings[value.wing]).map(([x,z])=>[x*.87,z+.035]),.06,accent,wingY+.23,.02);
    if(value.wing===4||value.wing===5) for(const x of [-.86,.86]) mesh(new THREE.BoxGeometry(.065,.25,.35),accent,x,wingY+.13,-1.41);
    const lamps=new THREE.BoxGeometry(.28,.09,.07);
    for(const x of [-.41,.41]) mesh(lamps,accent,x,.72,1.61);
    if (value.sticker>=0) {
      const canvas=root.document.createElement('canvas');canvas.width=64;canvas.height=64;
      const ctx=canvas.getContext('2d');
      if(ctx) {
        ctx.translate(32,32);ctx.scale(54,54);sticker(ctx,value.sticker);
        const map=new THREE.CanvasTexture(canvas); if(THREE.sRGBEncoding) map.encoding=THREE.sRGBEncoding; textures.add(map);
        const mat=new THREE.MeshBasicMaterial({map,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
        materials.add(mat);
        mesh(new THREE.PlaneGeometry(.65,.65),mat,0,.818,.98).rotation.x=-Math.PI/2;
      }
    }
    return {group,dispose(){parent.remove(group);geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());}};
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
      canvas.setAttribute('aria-label','Vorschau: '+Object.keys(catalog).map(k=>catalog[k][value[k]]??'Ohne Sticker').join(', '));
      status.textContent=chosen?(memoryOnly?'In diesem Fenster sichtbar.':'Gespeichert. Im Rennen siehst nur du dein Design.'):'Vorschau. Standard-Kart bleibt aktiv, bis du eine Auswahl triffst.';
    }
    details.addEventListener('toggle',()=>{expanded.set(name,details.open);if(details.open) refresh();});
    widgets.set(name,{details,refresh});parent.append(details);
    refresh();
  }
  function refreshAll() { for(const widget of widgets.values()) if(widget.details.open) widget.refresh(); }
  if(root.document) root.document.addEventListener('DOMContentLoaded',()=>mount(root.document.getElementById('qkGarageStart'),'entry'),{once:true});
  const api=Object.freeze({catalog,sanitize,signature,load,store,selection,activeKey,mount,draw2D,mesh3D});
  if(typeof module==='object'&&module.exports) module.exports=api; else root.QuizKartGarage=api;
})(globalThis);
