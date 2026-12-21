/**
 * Quiz Kart Neon Cup visuals only.
 * Called at scene/material construction, never from the animation/simulation loop.
 * One generated panorama per active circuit; one small mipmapped road texture.
 * No sockets, users, state, timers, external assets, or rendering-resolution changes.
 */
(() => {
  'use strict';
  if (new URLSearchParams(location.search).get('qklook') === 'classic') return;
  const themes = {
    wiese: { zenith:'#1b4c8d', upper:'#448bce', band:'#eeaf8a', horizon:'#f8d6a4',
      ridge:['#66899d','#4c7589','#365f6c'], bottom:'#789985', sun:'#ffe1a2',
      road:'#374858', near:'#d6f3ff', far:'#3fbdcf', grass:'#5eab64', curb:'#f26845' },
    candy: { zenith:'#664795', upper:'#b278be', band:'#f0a2bc', horizon:'#fddbc0',
      ridge:['#a585ab','#9c6896','#7b5b89'], bottom:'#b58aa9', sun:'#fff0ba',
      road:'#553741', near:'#fff0ef', far:'#ffa7c2', grass:'#eb9fbf', curb:'#f16495' },
    xmas: { zenith:'#163e72', upper:'#5d96b7', band:'#9accc3', horizon:'#c1dde8',
      ridge:['#91b9cb','#6b98b8','#527d9b'], bottom:'#abc6dc', sun:'#d7f7ff', night:true,
      road:'#425672', near:'#edf8ff', far:'#88d4eb', grass:'#d5e7f6', curb:'#d84454' },
    grusel: { zenith:'#0d0c2c', upper:'#2f2955', band:'#645377', horizon:'#8d83a3',
      ridge:['#59516b','#49425f','#35334d'], bottom:'#575572', sun:'#c4cfff', night:true,
      road:'#42475d', near:'#d7d8fb', far:'#a384f0', grass:'#354e46', curb:'#836bb4' },
    "dirt-stadium": { zenith:'#202847', upper:'#674561', band:'#d1775e', horizon:'#e8a87d',
      ridge:['#a96c66','#855353','#70434a'], bottom:'#916559', sun:'#ffdc9d',
      road:'#bd7c4e', near:'#ffdda0', far:'#363e59', grass:'#8e624b', curb:'#e09341' },
    vulkan: { zenith:'#271731', upper:'#6f2e47', band:'#df6c63', horizon:'#ffb680',
      ridge:['#a45963','#814052','#61384c'], bottom:'#9c625b', sun:'#ffd19d',
      road:'#403945', near:'#fff0c4', far:'#ff935e', grass:'#947158', curb:'#e9794e' },
  };
  const choose = id => themes[id] || globalThis.QuizKartN64?.visual(id) || themes.wiese;
  // Static track-appropriate ground shading. It reuses the existing texture and bank mesh.
  const retroGround = {
    'n64-luigi-raceway':['grass','#47753c',9],
    'n64-moo-moo-farm':['grass','#688348',13],
    'n64-koopa-troopa-beach':['sand','#ceac70',9],
    'n64-kalimari-desert':['sand','#ab6845',16],
    'n64-toads-turnpike':['city','#35384b',12],
    'n64-frappe-snowland':['snow','#c2dbf1',8],
    'n64-choco-mountain':['dirt','#70503c',14],
    'n64-mario-raceway':['grass','#5e8138',12],
    'n64-wario-stadium':['dirt','#945c47',12],
    'n64-sherbet-land':['ice','#a8d5e3',9],
    'n64-royal-raceway':['grass','#427f55',11],
    'n64-bowsers-castle':['stone','#523b46',10],
    'n64-dk-jungle-parkway':['grass','#355d47',12],
    'n64-yoshi-valley':['dirt','#817451',12],
    'n64-banshee-boardwalk':['water','#41415a',8],
    'n64-rainbow-road':['space','#181d38',8],
  };
  let active = null;
  function safe(fn, fallback) {
    try { return fn(); } catch (err) {
      // A visual capability failure must not put the game on an error path.
      console.warn('Quiz Kart: visual layer unavailable; using classic scene.', err);
      return fallback;
    }
  }
  function palette(base,id) {
    const t=choose(id);
    return {...base,fog:t.horizon,ground:t.grass,road:t.road,line:t.near,
      railA:t.curb,railB:t.far,curbA:t.curb,curbB:t.near,
      ...(retroGround[id]?{bank:retroGround[id][1]}:{})};
  }
  function canvas(w,h){
    const c=document.createElement('canvas'); c.width=w; c.height=h;
    const ctx=c.getContext('2d'); if(!ctx) throw Error('Canvas 2D unavailable');
    return [c,ctx];
  }
  function sky(three,scene,id){
    return safe(() => {
      if(active?.id!==id || active.three!==three){
        const W=1024,H=512,t=choose(id),[source,g]=canvas(W,H);
        const grad=g.createLinearGradient(0,100,0,353);
        [[0,t.zenith],[.36,t.upper],[.57,t.band],[.68,t.horizon],[.8,t.bottom],[1,t.bottom]]
          .forEach(([k,v])=>grad.addColorStop(k,v));
        g.fillStyle=grad;g.fillRect(0,0,W,H);
        const sunX=138,sunY=t.night?177:221,R=t.night?17:23;
        const halo=g.createRadialGradient(sunX,sunY,4,sunX,sunY,84);
        halo.addColorStop(0,t.sun+'91');halo.addColorStop(1,t.sun+'00');
        g.fillStyle=halo;g.fillRect(sunX-84,sunY-84,168,168);
        g.beginPath();g.arc(sunX,sunY,R,0,Math.PI*2);g.fillStyle=t.sun;g.fill();
        let seed=0x326ac;
        const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
        if(t.night){
          g.fillStyle='#f2f9ff';
          for(let i=0;i<135;i++){
            g.globalAlpha=.15+random()*.38;
            g.fillRect(random()*W,105+random()*99,1+random(),1+random());
          }
        }else{
          for(let i=0;i<27;i++){
            const x=random()*W,y=147+random()*82,l=32+random()*97,h=1+random()*3;
            const haze=g.createLinearGradient(x,y,x+l,y);
            haze.addColorStop(0,'#fff0df00');haze.addColorStop(.55,'#fff0df42');haze.addColorStop(1,'#fff0df00');
            g.fillStyle=haze;g.fillRect(x,y,l,h);
          }
        }
        g.globalAlpha=1;
        if(t.rainbow){
          // The course floats: fill the lower hemisphere with the same star field,
          // not a flat terrain plane or a mountain backdrop.
          const cloud=g.createRadialGradient(676,288,24,676,288,192);
          cloud.addColorStop(0,'#8e61d32c');cloud.addColorStop(1,'#25165300');
          g.fillStyle=cloud;g.fillRect(472,84,408,408);
          for(let i=0;i<260;i++){
            g.globalAlpha=.16+random()*.42;
            g.fillStyle=i%9===0?'#ffc6e9':i%6===0?'#adf5ff':'#edf4ff';
            const radius=.86+random()*.92;
            g.fillRect(random()*W,225+random()*270,radius,radius);
          }
          g.globalAlpha=1;
        }
        const tau=2*Math.PI;
        if(!t.rainbow)t.ridge.forEach((color,j)=>{
          g.beginPath();g.moveTo(0,H);
          for(let x=0;x<=W;x+=4){
            const a=tau*x/W;
            const ridged=Math.abs(Math.sin((j+3)*a+.6*j))*.66+
              Math.sin((j+8)*a+.42)*.14+Math.sin(21*a+j)*.12+Math.sin(34*a+1.5)*.08;
            g.lineTo(x,245+j*5-ridged*(22-j*2));
          }
          g.lineTo(W,H);g.closePath();
          const mist=g.createLinearGradient(0,221,0,283);
          mist.addColorStop(0,color);mist.addColorStop(1,t.bottom);
          g.fillStyle=mist;g.fill();
        });
        const tex=new three.CanvasTexture(source);
        tex.name='QK sky '+id;
        tex.mapping=three.EquirectangularReflectionMapping;
        tex.generateMipmaps=false;
        tex.minFilter=three.LinearFilter;
        if(active)active.tex.dispose();
        active={id,tex,three};
      }
      scene.background=active.tex;
    });
  }
  function road(three,mesh,id) {
    return safe(() => {
      const pos=mesh.geometry.attributes.position;
      if(!pos || pos.count%6) return mesh;
      const size=128,[surface,ctx]=canvas(size,size),data=ctx.createImageData(size,size);
      let seed=7521;
      const fast=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>24);
      const rainbow=choose(id).rainbow;
      const rain=[[252,165,163],[253,208,145],[249,228,160],[174,219,185],[151,214,232],[181,177,236],[220,172,228]];
      const arr=data.data, grain=(x,y)=>{
        const roadEdge=Math.pow(Math.abs((x+.5)/size*2-1),3);
        const patch=Math.sin(y*Math.PI/32)*Math.sin(x*Math.PI/37)*5;
        // Gentle static roughness, not full-resolution post-processing.
        return Math.max(0,Math.min(255,id==='dirt-stadium'
          ? 235-45*roadEdge+patch+(fast()%53-26)-22*(Math.abs(x/size-.31)<.055||Math.abs(x/size-.69)<.055)
          : 238-51*roadEdge+patch+(fast()%31-15)));
      };
      for(let y=0;y<size;y++)for(let x=0;x<size;x++){
        const off=(y*size+x)*4,v=grain(x,y);
        if(rainbow){const col=rain[Math.min(6,Math.floor(x/size*7))];for(let j=0;j<3;j++)arr[off+j]=Math.round(col[j]*v/255);}
        else arr[off]=arr[off+1]=arr[off+2]=v;
        arr[off+3]=255;
      }
      ctx.putImageData(data,0,0);
      const tex=new three.CanvasTexture(surface);
      tex.name=id==='dirt-stadium'?'QK dirt':'QK asphalt';
      tex.wrapT=three.RepeatWrapping;
      tex.minFilter=three.LinearMipmapLinearFilter;
      tex.magFilter=three.LinearFilter;
      const uv=new Float32Array(pos.count*2);
      let v=0;
      for(let i=0;i<pos.count;i+=6){
        const step=Math.hypot(pos.getX(i+1)-pos.getX(i),pos.getZ(i+1)-pos.getZ(i))/3.3, next=v+step;
        uv.set([0,v,0,next,1,v,1,v,0,next,1,next],i*2);
        v=next;
      }
      mesh.geometry.setAttribute('uv',new three.BufferAttribute(uv,2));
      mesh.material.map=tex;
      if(rainbow)mesh.material.color.set('#ffffff');
      mesh.material.needsUpdate=true;
      return mesh;
    },mesh);
  }
  function ground(three,mesh,id) {
    if(id==='n64-rainbow-road'){mesh.visible=false;return mesh;}
    return safe(() => {
      const size=64,[c,g]=canvas(size,size),d=g.createImageData(size,size),tau=Math.PI*2;
      const [kind,,repeat]=retroGround[id]||['',null,9];
      const check=(x,y)=>((Math.imul(x+1,0x45d9f3b)^Math.imul(y+1,0xb5297a4d))>>>21)%13-6;
      // Tile a broad, smoothly shaded ground rather than adding vegetation meshes.
      for(let y=0;y<size;y++)for(let x=0;x<size;x++){
        const u=x*tau/size,v=y*tau/size,k=(y*size+x)*4;
        const variation=11*Math.sin(u+v)+7*Math.cos(2*u-v)+4*Math.sin(2*v);
        const grain=check(x,y);
        let b=232+variation;
        if(kind==='sand') b=231+7*Math.cos(3*u+v+0.48*Math.sin(v*2))+5*Math.sin(v-u)+grain*.65;
        if(kind==='dirt') b=232+8*Math.cos(5*v-2*u)+6*Math.sin(u+v)+grain*1.4;
        if(kind==='grass') b=232+variation*.68+grain*1.35;
        if(kind==='snow') b=240+variation*.47+grain*.62;
        if(kind==='ice') b=236+variation*.51+8*Math.cos(2*u-v)+grain*.5;
        if(kind==='city'||kind==='stone') b=235-14*(x%16===0||(y+8*(Math.floor(x/16)%2))%16===0)+variation*.42+grain*.45;
        if(kind==='water') b=228+9*Math.cos(2*v+Math.sin(u))+4*Math.sin(3*u-v);
        if(kind==='space') b=232+variation*.5+(grain===6?16:0);
        b=Math.max(0,Math.min(255,b));
        d.data[k]=b;d.data[k+1]=b;d.data[k+2]=b;d.data[k+3]=255;
      }
      g.putImageData(d,0,0);
      const tex=new three.CanvasTexture(c);
      tex.name='QK terrain';
      tex.wrapS=tex.wrapT=three.RepeatWrapping;
      tex.repeat.set(repeat,repeat);
      tex.minFilter=three.LinearMipmapLinearFilter;
      mesh.material.map=tex;mesh.material.needsUpdate=true;
      return mesh;
    },mesh);
  }
  function paint(three,color,classic) {
    return safe(() => new three.MeshPhongMaterial({
      color,shininess:32,specular:0x546784,emissive:color,emissiveIntensity:.14,
    }), classic);
  }
  function plate(three,text,bg) {
    return safe(() => {
      const label=String(text).trim(), start=label==='START  /  ZIEL', warning=bg==='#FAC775';
      const font='800 '+(start?36:30)+'px system-ui, sans-serif';
      const [c,g]=canvas(1,64);
      g.font=font;
      c.width=start?412:Math.max(100,Math.ceil(g.measureText(label).width+42));
      const w=c.width,h=c.height;
      // The original sign has no alpha blending; paint the entire texture.
      g.fillStyle=start?'#081a2e':'#12263b';
      g.fillRect(0,0,w,h);
      const edge=warning?'#ffb669':'#83edfa';
      g.strokeStyle=edge;g.lineWidth=start?2.5:2;
      g.strokeRect(2,2,w-4,h-4);
      g.fillStyle=edge;
      g.fillRect(0,0,start?6:4,h);
      if(start) {
        for(let x of [14,w-38]) for(let i=0;i<4;i++)for(let j=0;j<3;j++){
          if((i+j)%2===0)g.fillRect(x+i*5,24+j*5,5,5);
        }
      }
      g.font=font;g.textBaseline='middle';g.textAlign='center';g.fillStyle=warning?'#ffd3a1':'#f2fbff';
      g.fillText(label,w/2,h/2+1,w-50);
      const tex=new three.CanvasTexture(c);tex.generateMipmaps=false;tex.minFilter=three.LinearFilter;
      return {tex,aspect:w/h};
    },null);
  }
  function box(three,color) {
    return safe(() => {
      // Light surface: every box gets its own colour from the instance tint.
      const [c,g]=canvas(128,128), dim=color==='#b4b2a9';
      const shade=g.createLinearGradient(0,0,128,128);
      shade.addColorStop(0,dim?'#76808c':'#ffffff');shade.addColorStop(1,dim?'#5a636e':'#d9d9e4');
      g.fillStyle=shade;g.fillRect(0,0,128,128);
      g.lineWidth=9;g.strokeStyle=dim?'#8d97a3':'#ffffff';g.strokeRect(9,9,110,110);
      g.font='900 88px system-ui,sans-serif';g.textBaseline='middle';g.textAlign='center';g.lineJoin='round';
      g.lineWidth=15;g.strokeStyle=dim?'#39424e':'#14213d';g.strokeText('?',64,69);
      g.fillStyle=dim?'#a9b3bf':'#ffffff';g.fillText('?',64,69);
      const tex=new three.CanvasTexture(c);tex.name='QK box';tex.minFilter=three.LinearMipmapLinearFilter;return tex;
    },null);
  }
  function kart(three,trim,dark){
    return safe(() => {
      const box=(w,h,d,x,y,z)=>({g:new three.BoxGeometry(w,h,d),p:[x,y,z]});
      // Fold trim into the existing batches: no additional draw calls per kart.
      trim.push(box(.075,.035,1.31,-.61,.696,-.12),box(.075,.035,1.31,.61,.696,-.12),
        box(.23,.09,.06,-.63,1.30,-1.65),box(.23,.09,.06,.63,1.30,-1.65));
      dark.push(box(1.12,.17,.22,0,.39,-1.39),box(.24,.22,.39,-.40,.56,-1.22),
        box(.24,.22,.39,.40,.56,-1.22));
    });
  }
  globalThis.QuizKartApex=Object.freeze({palette,sky,road,ground,paint,plate,box,kart});
  document.documentElement.classList.add('qk-apex');
})();
