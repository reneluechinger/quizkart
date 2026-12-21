/* Observe real Canvas2D road edges and Three.js meshes, then drive both sides. */
const fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const a=require('node:assert/strict'),{chromium}=require('playwright-core');
const root=path.resolve(__dirname,'..');
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml'};
let html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const seam='const _0x1c5d68=';
a.equal(html.split(seam).length,2);
html=html.replace(seam,`globalThis.edgeQa={
  setAtEdge(sign){
   const e=_0x348df1,k=e.karts[0],road=_0x1fe3a6,i=Math.round(road.N*.071),p=road.pts[i];
   Object.assign(k,{x:p.x+p.nx*75*sign,y:p.y+p.ny*75*sign,a:p.ang+sign*Math.PI/2,v:235,inp:0,lastIdx:i,prog:i/road.N});
   k.mvA=k.a;e.forced(k);
  },
  phase:()=>_0x348df1?.phase,state:()=>_0x348df1?.karts[0]?.state
};`+seam);
const server=http.createServer((req,res)=>{
 const url=new URL(req.url,'http://localhost').pathname,file=path.join(root,url==='/'?'index.html':url);
 if(!file.startsWith(root+path.sep)||!mime[path.extname(file)]||!fs.existsSync(file))return res.writeHead(404).end();
 res.setHeader('Content-Type',mime[path.extname(file)]);res.end(url==='/'?html:fs.readFileSync(file));
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const mini=process.env.CHROME_PATH?null:require('@sparticuz/chromium');
 const launch=mini&&(mini.default||mini);
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH||await launch.executablePath(),args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:1110,height:780},hasTouch:true});
  const errors=[];
  p.on('pageerror',err=>errors.push(err.message));
  await p.addInitScript(()=>{
   window.rimCanvas={guard:0,painted:0};
   const draw=CanvasRenderingContext2D.prototype.stroke;
   CanvasRenderingContext2D.prototype.stroke=function(...args){
    if(this.lineWidth===268)rimCanvas.guard++;
    if(this.lineWidth===210&&this.strokeStyle==='#f2b9ff')rimCanvas.painted++;
    return draw.apply(this,args);
   };
  });
  const three=path.join(path.dirname(require.resolve('three')),'three.min.js');
  const probe=`(()=>{const R=THREE.WebGLRenderer;THREE.WebGLRenderer=function(...args){
    const r=new R(...args),render=r.render.bind(r);
    r.render=(scene,camera)=>{render(scene,camera);let rails=0,edges=0;
     scene.traverse(o=>{if(o.geometry?.name==='QK road guardrails')rails++;
       if(o.geometry?.name==='QK Rainbow painted edge')edges++;});
     window.rimThree={sky:scene.background?.name||'',rails,edges};};
    return r;};})();`;
  await p.route(/unpkg\.com|\/vendor\//,r=>r.fulfill({contentType:'text/javascript',body:/\/three[@-]/.test(r.request().url())?fs.readFileSync(three,'utf8')+probe:''}));
  await p.goto('http://127.0.0.1:'+server.address().port);
  await p.locator('#btnSolo').click();
  await p.locator('#sGfx').selectOption('1');
  const mode=p.locator('#modeBtn');
  if(await p.locator('#cv3').evaluate(e=>e.classList.contains('hidden')))await mode.click();
  await p.locator('#sTrack').selectOption('6');
  await p.waitForFunction(()=>window.rimThree?.sky==='QK sky n64-luigi-raceway'&&rimThree.rails===1);
  await mode.click();
  await p.waitForFunction(()=>document.querySelector('#cv3.hidden')&&rimCanvas.guard>0);
  await p.evaluate(()=>{rimCanvas.guard=0;});
  await p.locator('#sTrack').selectOption('21');
  await p.waitForFunction(()=>rimCanvas.painted>0);
  a.equal(await p.evaluate(()=>rimCanvas.guard),0,'no 2D outboard rim');
  await p.locator('#sBots').fill('0');
  await p.locator('#btnStart').click();
  await p.waitForFunction(()=>edgeQa.phase()==='race');
  // In 2D, leave the left edge under stock controls and wait for recovery.
  await p.evaluate(()=>edgeQa.setAtEdge(-1));
  await p.keyboard.down('ArrowUp');
  await p.waitForFunction(()=>edgeQa.state()==='fall');
  await p.keyboard.up('ArrowUp');
  await p.waitForFunction(()=>edgeQa.state()==='race');
  // Repeat on the other edge with the 3D animation enabled.
  await mode.click();
  await p.waitForFunction(()=>window.rimThree?.sky==='QK sky n64-rainbow-road'&&rimThree.rails===0&&rimThree.edges===2);
  await p.evaluate(()=>edgeQa.setAtEdge(1));
  await p.keyboard.down('ArrowUp');
  await p.waitForFunction(()=>edgeQa.state()==='fall');
  await p.keyboard.up('ArrowUp');
  await p.waitForFunction(()=>edgeQa.state()==='race');
  a.deepEqual(errors,[]);
  console.log('Canvas2D and Three.js keep regular-track rails; both Rainbow edges are open, fall and recover.');
 }finally{await b.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
