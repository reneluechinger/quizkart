/* Stock index, real Three.js, switched scenes. No original Nintendo assets. */
const fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const a=require('node:assert/strict'),{chromium}=require('playwright-core');
const root=path.resolve(__dirname,'..');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml'};
const server=http.createServer((req,res)=>{
 const route=new URL(req.url,'http://localhost').pathname,p=path.join(root,route==='/'?'index.html':route);
 if(!p.startsWith(root+path.sep)||!types[path.extname(p)]||!fs.existsSync(p))return res.writeHead(404).end();
 res.setHeader('Content-Type',types[path.extname(p)]);res.end(fs.readFileSync(p));
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:1180,height:820},hasTouch:true,isMobile:true});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(/WebGLRenderer: Error|visual layer unavailable|shader error/i.test(m.text()))errors.push(m.text());});
  const three=path.join(path.dirname(require.resolve('three')),'three.min.js');
  const probe=`(()=>{const R=THREE.WebGLRenderer;THREE.WebGLRenderer=function(...x){const r=new R(...x),render=r.render.bind(r);
    r.render=(scene,camera)=>{render(scene,camera);const d=scene.getObjectByName('QK N64 scenery');window.retroFrame={sky:scene.background?.name||'',scenery:d?.children.length||0,calls:r.info.render.calls,gapVertices:scene.getObjectByName('QK race ramp and gap')?.geometry.attributes.position.count||0};};return r;};})();`;
  await p.route(/unpkg\.com|\/vendor\//,route=>route.fulfill({contentType:'text/javascript',
    body:/\/three[@-]/.test(route.request().url())?fs.readFileSync(three,'utf8')+probe:''}));
  await p.goto('http://127.0.0.1:'+server.address().port);
  await p.locator('#btnSolo').click();
  const groups=await p.locator('#sTrack optgroup').evaluateAll(gs=>gs.map(g=>[g.label,g.children.length]));
  a.deepEqual(groups.map(g=>g[1]),[6,4,4,4,4]);
  await p.locator('#sGfx').selectOption('1');
  const ids=await p.evaluate(()=>QuizKartN64.courses().map(x=>x.id));
  const openGaps=new Set(['n64-dk-jungle-parkway','n64-royal-raceway','n64-wario-stadium']);
  for(let i=0;i<ids.length;i++){
    await p.locator('#sTrack').selectOption(String(i+6));
    await p.waitForFunction(id=>window.retroFrame?.sky==='QK sky '+id && window.retroFrame.scenery>0,ids[i],{timeout:12000});
    const frame=await p.evaluate(()=>retroFrame);a.ok(frame.scenery<=7);
    a.equal(frame.gapVertices>30,openGaps.has(ids[i]),ids[i]+' gap geometry');
  }
  await p.locator('#sTrack').selectOption('18');
  await p.waitForFunction(()=>retroFrame?.sky==='QK sky n64-dk-jungle-parkway'&&retroFrame.gapVertices>30);
  await p.locator('#sBots').fill('3');
  await p.locator('#btnStart').click();
  await p.locator('#itemSlot').waitFor({state:'visible'});
  await p.keyboard.down('ArrowUp'); await p.waitForFunction(()=>!document.querySelector('#overlay').textContent.includes('3'));
  await p.keyboard.up('ArrowUp');
  await p.locator('#modeBtn').click();
  await p.waitForFunction(()=>document.querySelector('#cv3.hidden'));
  if(process.env.FILES)await p.screenshot({path:path.join(process.env.FILES,'quizkart-dk-river-2d.png')});
  a.deepEqual(errors,[]);
  console.log('All 16 new Three.js skies and batched scenes active; DK solo starts and 2D draws; only the three authored open gaps have elevated ramp meshes.');
 }finally{await b.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
