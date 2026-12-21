/* Entry-point WebGL, track geometry and switching. Same local dependencies as visual-smoke. */
const fs=require('node:fs'), http=require('node:http'), path=require('node:path');
const assert=require('node:assert/strict');
const {chromium}=require('playwright-core'), root=path.resolve(__dirname,'..');
const tap='_0x1fe3a6=_0x565521(_0x2e5f59[_0x5d239d]);_0x317400()';
const types={'.js':'text/javascript','.html':'text/html','.css':'text/css','.svg':'image/svg+xml'};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,'http://localhost'), p=path.join(root,u.pathname==='/'?'index.html':u.pathname);
  if(!p.startsWith(root+path.sep)||!types[path.extname(p)]||!fs.existsSync(p))return res.writeHead(404).end();
  let text=fs.readFileSync(p,'utf8');
  if(p.endsWith('/index.html')){assert.equal(text.split(tap).length,2);text=text.replace(tap,tap.replace(';_0x317400()',';globalThis.stadiumTestTrack=_0x1fe3a6;_0x317400()'));}
  res.setHeader('Content-Type',types[path.extname(p)]);res.end(text);
});
(async()=>{
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  try {
    const p=await b.newPage({viewport:{width:1194,height:834},hasTouch:true,isMobile:true,deviceScaleFactor:2});
    const errors=[]; p.on('pageerror',e=>errors.push(e.message));
    const lib3=path.join(path.dirname(require.resolve('three')),'three.min.js');
    const peer=path.join(path.dirname(require.resolve('peerjs')),'peerjs.min.js');
    const measure=`(()=>{const R=THREE.WebGLRenderer;THREE.WebGLRenderer=function(...a){const r=new R(...a), draw=r.render.bind(r);
    r.render=(scene,camera)=>{if(window.stadiumCamera){const c=new THREE.PerspectiveCamera(58,camera.aspect,.1,650), fog=scene.fog;c.position.set(...stadiumCamera[0]);c.lookAt(...stadiumCamera[1]);scene.fog=null;try{draw(scene,c);}finally{scene.fog=fog;}}else draw(scene,camera);const g=scene.getObjectByName('QK Dust Bowl venue');window.stadiumRender={venue:!!g,batches:g?.children.length,
      road:scene.children.find(x=>x.material?.map?.name==='QK dirt')?.material.map.name, calls:r.info.render.calls};};return r;};})();`;
    await p.route(/unpkg\.com|\/vendor\//,r=>{const is3=/\/three[@-]/.test(r.request().url());return r.fulfill({contentType:'text/javascript',body:fs.readFileSync(is3?lib3:peer,'utf8')+(is3?measure:'')});});
    await p.goto('http://127.0.0.1:'+server.address().port);
    await p.locator('#btnSolo').click();
    const options=await p.locator('#sTrack option').allTextContents();
    assert.equal(options.length,22);
    assert.equal(options[5],'Dust Bowl Arena (mittel)');
    await p.locator('#sTrack').selectOption('5');
    const model=await p.evaluate(()=>{const {pts,N,len,kickers}=window.stadiumTestTrack;
      let separation=Infinity,maxSlope=0;
      for(let i=0;i<N;i++){
        const a=pts[i], next=pts[(i+1)%N];maxSlope=Math.max(maxSlope,Math.abs(a.h-next.h)/(len/N));
        for(let j=i+45;j<N-45+i&&j<N;j++)separation=Math.min(separation,Math.hypot(a.x-pts[j].x,a.y-pts[j].y));
      }
      return {N,len,separation,maxSlope,kickers:kickers.map(k=>k.i/N),hills:pts.filter(x=>x.h>0).length,samples:[.14,.188,.236,.744].map(f=>pts[Math.round(f*N)])};});
    console.log(model);
    assert.ok(model.separation>230,'independent lanes clear of each other');
    assert.ok(model.maxSlope<.65,'smooth climb and landing slopes');
    assert.ok(model.hills>100);
    assert.ok(model.kickers.length>0,'at least one native physical jump');
    await p.locator('#sGfx').selectOption('1');
    await p.locator('#sBots').fill('3');
    await p.evaluate(()=>document.getElementById('btnStart').click());
    await p.waitForFunction(()=>window.stadiumRender?.venue&&stadiumRender.road==='QK dirt');
    console.log(await p.evaluate(()=>stadiumRender));
    const gas=p.locator('#tGas'); await gas.waitFor({state:'visible'});
    await p.keyboard.down('ArrowUp'); await p.waitForTimeout(4800); await p.keyboard.up('ArrowUp');
    if(process.env.FILES){
      await p.keyboard.press('h');
      await p.screenshot({path:path.join(process.env.FILES,'dust-bowl-ipad.png')});
      await p.evaluate(()=>window.stadiumCamera=[[130,150,162],[103,0,58]]);
      await p.waitForTimeout(500);
      await p.screenshot({path:path.join(process.env.FILES,'dust-bowl-overview.png')});
      await p.evaluate(()=>window.stadiumCamera=null);
      await p.keyboard.press('h');
    }
    await p.locator('#modeBtn').click(); await p.waitForFunction(()=>document.querySelector('#cv3.hidden'));
    await p.locator('#modeBtn').click(); await p.waitForFunction(()=>!document.querySelector('#cv3.hidden'));
    await p.evaluate(()=>document.getElementById('btnStop').click());
    await p.locator('#sTrack').selectOption('0');
    await p.evaluate(()=>document.getElementById('btnStart').click());
    await p.waitForFunction(()=>window.stadiumRender&&!stadiumRender.venue&&!stadiumRender.road);
    assert.deepEqual(errors,[]);
  } finally {await b.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
