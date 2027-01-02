/* Lichtstimmungen aller 22 Strecken: Aufbau, Streckenwechsel, Stufen, Rückfall bei Shaderfehler.
   CHROME_PATH=… node n64-tests/sunset.browser.cjs  (playwright-core nötig) */
const fs=require('node:fs'),http=require('node:http'),path=require('node:path'),a=require('node:assert/strict');
const {chromium}=require('playwright-core'),root=path.resolve(__dirname,'..');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml'};
const server=http.createServer((q,r)=>{const u=new URL(q.url,'http://x').pathname,p=path.join(root,u==='/'?'index.html':u);
  if(!p.startsWith(root+path.sep)||!types[path.extname(p)]||!fs.existsSync(p))return r.writeHead(404).end();
  r.setHeader('Content-Type',types[path.extname(p)]);r.end(fs.readFileSync(p));});
const probe=`(()=>{const R=THREE.WebGLRenderer;THREE.WebGLRenderer=function(...x){const r=new R(...x),render=r.render.bind(r);
  r.render=(scene,camera)=>{render(scene,camera);if(!scene.getObjectByName('QK N64 scenery')&&!scene.fog)return;window.f={scene,renderer:r,n:(window.f?.n||0)+1,sky:scene.background?.name,
    evening:!!scene.getObjectByName('QK Abendlicht'),shadows:r.shadowMap.enabled,map:!!scene.children.find(l=>l.isDirectionalLight)?.shadow.map,calls:r.info.render.calls,tris:r.info.render.triangles,geo:r.info.memory.geometries,tex:r.info.memory.textures};};return r;};})();`;
(async()=>{
  await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port+'/';
  const b=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  async function open(query='',patch=x=>x,allow=/$^/){
    const ctx=await b.newContext({viewport:{width:1080,height:810},hasTouch:true}),p=await ctx.newPage(),errors=[];
    p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{const t=m.text();if(/shader|WebGLProgram|Lichtstimmung|Kartlack|INVALID_|visual layer/i.test(t)&&!allow.test(t))errors.push(t);});
    await p.route(/vendor\/three/,r=>r.fulfill({contentType:'text/javascript',body:fs.readFileSync(path.join(root,'vendor/three-0.128.0.min.js'),'utf8')+probe}));
    await p.route(/quizkart-sunset\.js/,r=>r.fulfill({contentType:'text/javascript',body:patch(fs.readFileSync(path.join(root,'quizkart-sunset.js'),'utf8'))}));
    await p.goto(base+query);await p.locator('#btnSolo').click();return {p,errors,ctx};}
  const pick=async(p,i,sky)=>{await p.evaluate(()=>{if(window.f)f.n=0;});await p.locator('#sTrack').selectOption(String(i));await p.waitForFunction(s=>window.f?.sky===s&&f.n>4,'QK sky '+sky,{timeout:30000});return p.evaluate(()=>({evening:f.evening,shadows:f.shadows,map:f.map,calls:f.calls,tris:f.tris,geo:f.geo,tex:f.tex}));};
  try{
    const {p,errors,ctx}=await open();await p.locator('#sGfx').selectOption('3');
    const ids=await p.evaluate(()=>QuizKartSunset.ids);a.equal(ids.length,22);
    const show=async i=>{await p.evaluate(()=>{if(window.f)f.n=0;});await p.locator('#sTrack').selectOption(String(i));
      await p.waitForFunction(()=>window.f?.n>5&&f.evening,null,{timeout:30000});return p.evaluate(()=>({sky:f.sky,map:f.map,calls:f.calls,tris:f.tris,geo:f.geo,tex:f.tex,prog:f.renderer.info.programs.length}));};
    await show(1);const first=[],skies=new Set();
    for(let i=0;i<22;i++){const v=await show(i);first.push(v);skies.add(v.sky);a.equal(v.map,true,'Schattenbild '+i);a.ok(v.tris<300000,i+' Dreiecke '+v.tris);}
    a.equal(skies.size,22);
    for(let i=0;i<22;i+=3){const v=await show(i);a.ok(v.geo<=first[i].geo+4&&v.tex<=first[i].tex+4,'Speicher wächst bei Strecke '+i+': '+JSON.stringify([first[i],v]));}
    for(const g of ['1','2','3']){await p.locator('#sGfx').selectOption(g);for(const i of [2,8,10,15,17,20])await show(i);}
    // Was sich bewegt, darf nicht ins feste Schattenbild
    for(const i of [6,9,10,11,15,17]){await show(i);
      const moved=await p.evaluate(async()=>{const scene=f.scene,at=new Map();scene.traverse(o=>{if(o.castShadow&&o.isMesh)at.set(o,o.getWorldPosition(new THREE.Vector3()));});
        await new Promise(r=>setTimeout(r,1500));const n=[];for(const [o,v] of at)if(o.getWorldPosition(new THREE.Vector3()).distanceTo(v)>.05)n.push(o.name||o.parent?.name||'?');return n;});
      a.deepEqual(moved,[],'bewegte Schattenwerfer auf Strecke '+i);}
    await show(16);
    await p.locator('#sBots').fill('5');await p.evaluate(()=>document.getElementById('btnStart').click());
    await p.waitForTimeout(4500);await p.keyboard.down('ArrowUp');await p.waitForTimeout(2500);await p.keyboard.up('ArrowUp');
    const race=await p.evaluate(()=>{const s=[];let ground=false;f.scene.traverse(o=>{if(o.name==='QK Kartschatten')s.push(o.visible);if(o.geometry?.name==='QK road guardrails')ground=o.receiveShadow&&o.castShadow;});return {s,ground};});
    a.equal(race.s.length,6);a.ok(race.s.every(Boolean));a.equal(race.ground,true);a.deepEqual(errors,[]);await ctx.close();
    const beach=first[8];
    for(const q of ['?qkabend=0','?qklook=classic']){const o=await open(q);await o.p.locator('#sTrack').selectOption('8');await o.p.waitForFunction(()=>window.f?.n>5);a.equal(await o.p.evaluate(()=>f.evening),false);a.deepEqual(o.errors,[]);await o.ctx.close();}
    // Kaputter Shader: das Spiel fällt auf die bisherige Ansicht zurück
    const bad=await open('',s=>s.replace('float deep=','float deep=kaputt+'),/./);await bad.p.locator('#sTrack').selectOption('8');
    await bad.p.waitForFunction(()=>window.f?.sky==='QK sky n64-koopa-troopa-beach'&&f.n>12&&!f.evening,null,{timeout:30000});await bad.ctx.close();
    // Grafikkontext geht verloren und kommt zurück: das Bild muss danach gleich hell sein
    const lost=await open();await pick(lost.p,8,'n64-koopa-troopa-beach');
    const bright=()=>lost.p.evaluate(()=>new Promise(done=>{const r=f.renderer,old=r.render;r.render=(s,c)=>{old(s,c);r.render=old;const g=r.getContext(),w=g.drawingBufferWidth,h=g.drawingBufferHeight,d=new Uint8Array(w*h*4);g.readPixels(0,0,w,h,g.RGBA,g.UNSIGNED_BYTE,d);let n=0;for(let i=0;i<d.length;i+=4)n+=d[i];done(n/(d.length/4));};}));
    const before=await bright();
    await lost.p.evaluate(()=>{const x=f.renderer.getContext().getExtension('WEBGL_lose_context');x.loseContext();setTimeout(()=>x.restoreContext(),300);});
    await lost.p.waitForTimeout(4000);const after=await bright();a.ok(Math.abs(after-before)<4,'Helligkeit '+before+' / '+after);await lost.ctx.close();
    console.log('Lichtstimmungen: 22 Strecken, Wechsel ohne Speicherwachstum, Kartschatten, Vergleichsansicht, Rückfall und Kontextverlust geprüft.',JSON.stringify(beach));
  }finally{await b.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
