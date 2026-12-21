/* Real Chromium/WebGL smoke test at index.html, locally served pinned CDN assets.
 * npm i three@0.128.0 peerjs@1.5.4 playwright-core; set CHROME_PATH.
 * FILES=... optional screenshot directory.
 */
const { chromium }=require('playwright-core');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(__dirname,'..');
const files=process.env.FILES;
if(files) fs.mkdirSync(files,{recursive:true});
const MIME={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml'};
const server=http.createServer((req,res)=>{
 const pathname=new URL(req.url,'http://localhost').pathname, target=path.join(root,pathname==='/'?'index.html':pathname);
 if(!target.startsWith(root+path.sep)||!MIME[path.extname(target)]||!fs.existsSync(target)){res.writeHead(404).end();return;}
 res.setHeader('Content-Type',MIME[path.extname(target)]);res.end(fs.readFileSync(target));
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const mini=!process.env.CHROME_PATH && require('@sparticuz/chromium');
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||await mini.executablePath(),
   args:[...(mini?mini.args.filter(x=>x!=='--single-process'):[]),'--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 const base='http://127.0.0.1:'+server.address().port;
 const errors=[];
 async function setup(options={}){
   const ctx=await browser.newContext(options);
   const threePath=path.join(path.dirname(require.resolve('three')),'three.min.js');
   const peerPath=path.join(path.dirname(require.resolve('peerjs')),'peerjs.min.js');
   // Only test-side frame sampling. Rendering behavior remains native Three.js.
   const measure=`;(function(){const R=THREE.WebGLRenderer, dispose=THREE.Texture.prototype.dispose;window.disposedLooks=[];THREE.Texture.prototype.dispose=function(){if(this.name?.startsWith('QK '))disposedLooks.push(this.uuid);return dispose.call(this);};THREE.WebGLRenderer=function(...args){
     const renderer=new R(...args), render=renderer.render.bind(renderer);
     renderer.render=function(scene,camera){render(scene,camera);
       window.visualStats={frames:(window.visualStats?.frames||0)+1,background:scene.background?.isTexture===true,
       calls:renderer.info.render.calls,triangles:renderer.info.render.triangles,px:renderer.getPixelRatio(),
       stage:renderer.domElement.id,sky:scene.background?.uuid,road:scene.children.find(x=>x.material?.map?.name==='QK asphalt')?.material.map.uuid};};return renderer;
   };})();`;
   await ctx.route(/unpkg\.com|\/vendor\//,r=>{
     const is3=/\/three[@-]/.test(r.request().url());
     return r.fulfill({contentType:'text/javascript',body:fs.readFileSync(is3?threePath:peerPath,'utf8')+(is3?measure:'')});
   });
   const page=await ctx.newPage();
   page.on('pageerror',e=>errors.push(e.message));
   page.on('console',m=>{
     if((m.type()==='error'||m.type()==='warning')&&/shader error|WebGLRenderer: Error|visual layer unavailable/i.test(m.text())) errors.push(m.text());
   });
   return {ctx,page};
 }
 async function shot(p,name){if(files)await p.screenshot({path:path.join(files,name+'.png')});}
 async function solo(p,quality){
   await p.locator('#btnSolo').click();
   await p.locator('#sGfx').selectOption(String(quality));
   await p.locator('#sBots').fill('3');
   await p.evaluate(()=>document.getElementById('btnStart').click());
   await p.waitForFunction(()=>document.querySelector('#hud:not(.hidden)'));
   await p.waitForFunction(()=>window.visualStats?.frames>=12);
 }
 try{
   const desk=await setup({viewport:{width:1440,height:900}});
   await desk.page.goto(base+'/');
   assert.equal(await desk.page.locator('html').evaluate(e=>e.classList.contains('qk-apex')),true);
   await shot(desk.page,'neon-cup-lobby');
   await solo(desk.page,3);
   await desk.page.waitForTimeout(4200);
   await desk.page.keyboard.press('h');
   await desk.page.keyboard.down('ArrowUp');
   await desk.page.waitForTimeout(950);
   await desk.page.keyboard.up('ArrowUp');
   const newStats=await desk.page.evaluate(()=>visualStats);
   assert.equal(newStats.background,true);
   await shot(desk.page,'neon-cup-racing');
   await desk.page.locator('#modeBtn').click();
   await desk.page.waitForFunction(()=>document.querySelector('#cv3.hidden'));
   await shot(desk.page,'neon-cup-2d');
   await desk.ctx.close();

   const old=await setup({viewport:{width:1440,height:900}});
   await old.page.goto(base+'/?qklook=classic');
   assert.equal(await old.page.locator('html').evaluate(e=>e.classList.contains('qk-apex')),false);
   await solo(old.page,3);
   await old.page.waitForTimeout(4200);
   await old.page.keyboard.press('h');
   const oldStats=await old.page.evaluate(()=>visualStats);
   assert.equal(oldStats.background,false);
   assert.equal(newStats.px,oldStats.px);
   await shot(old.page,'classic-racing');
   await old.ctx.close();

   const tablet=await setup({viewport:{width:1194,height:834},deviceScaleFactor:2,hasTouch:true,isMobile:true,reducedMotion:'reduce'});
   const p=tablet.page;
   await p.goto(base+'/');
   await shot(p,'ipad-lobby');
   await solo(p,1);
   await p.locator('#tGas').waitFor({state:'visible',timeout:9000});
   const t=await p.evaluate(()=>visualStats);
   assert.equal(t.background,true);
   const gas=await p.locator('#tGas').boundingBox(),left=await p.locator('#tLeft').boundingBox();
   assert.ok(gas?.width>=95&&left?.width>=95);
   assert.ok(gas.x>left.x+left.width);
   const cdp=await tablet.ctx.newCDPSession(p);
   const center=(b,id)=>({id,x:b.x+b.width/2,y:b.y+b.height/2});
   await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[center(left,0),center(gas,1)]});
   await p.waitForFunction(()=>document.querySelector('#tGas.on')&&document.querySelector('#tLeft.on'),{},{timeout:5000});
   await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   await p.waitForFunction(()=>!document.querySelector('#tGas.on,#tLeft.on'),{},{timeout:5000});
   const motion=await p.locator('#wrongWay').evaluate(e=>getComputedStyle(e).animationName);
   assert.equal(motion,'none');
   await shot(p,'ipad-racing-low');
   // A→B→A exercises the original scene rebuild and asset disposal.
   let previous=await p.evaluate(()=>visualStats);
   for(const [index,file] of [[1,'ipad-next-track'],[0,'ipad-return-track']]){
     await p.evaluate(()=>document.getElementById('btnStop').click());
     await p.locator('#sTrack').selectOption({index});
     await p.evaluate(()=>document.getElementById('btnStart').click());
     await p.waitForFunction(prev=>visualStats?.sky!==prev.sky&&visualStats?.road!==prev.road,previous,{timeout:10000});
     assert.ok(await p.evaluate(prev=>disposedLooks.includes(prev.sky)&&disposedLooks.includes(prev.road),previous));
     previous=await p.evaluate(()=>visualStats);
     await shot(p,file);
   }
   await tablet.ctx.close();

   const phone=await setup({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true});
   await phone.page.goto(base+'/');
   await solo(phone.page,1);
   const rects=[];
   for (const id of ['tLeft','tRight','tBrake','tGas']) rects.push(await phone.page.locator('#'+id).boundingBox());
   assert.ok(rects.every(r=>r&&r.width>=50&&r.height>=54));
   assert.ok(rects.every((r,i)=>i===0||rects[i-1].x+rects[i-1].width<=r.x+1));
   await shot(phone.page,'phone-portrait-controls');
   await phone.ctx.close();
   console.log({desktopNeonCup:newStats,desktopClassic:oldStats,iPadLikeLow:t,touch:'simultaneous steer and gas, then release',reducedMotion:motion});
   assert.deepEqual(errors,[]);
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
