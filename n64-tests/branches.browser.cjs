/* Real Canvas2D/Three.js course scenes. Test-only renderer probes; no web UI instrumentation on live. */
const fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const a=require('node:assert/strict'),{chromium}=require('playwright-core');
const root=path.resolve(__dirname,'..');
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml'};
const server=http.createServer((req,res)=>{
  const url=new URL(req.url,'http://localhost').pathname;
  const f=path.join(root,url==='/'?'index.html':url);
  if(!f.startsWith(root+path.sep)||!mime[path.extname(f)]||!fs.existsSync(f))return res.writeHead(404).end();
  res.setHeader('Content-Type',mime[path.extname(f)]);res.end(fs.readFileSync(f));
});
(async()=>{
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  const b=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  try{
    const p=await b.newPage({viewport:{width:1160,height:800},hasTouch:true,isMobile:true});
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    p.on('console',m=>{if(/WebGLRenderer: Error|visual layer unavailable|shader error/i.test(m.text()))errors.push(m.text());});
    await p.addInitScript(()=>{
      window.qaRoadStrokes={};const stroke=CanvasRenderingContext2D.prototype.stroke;
      CanvasRenderingContext2D.prototype.stroke=function(...args){
        if([124,126,132,140].includes(this.lineWidth))window.qaRoadStrokes[this.lineWidth]=(window.qaRoadStrokes[this.lineWidth]||0)+1;
        return stroke.apply(this,args);
      };
    });
    const three=path.join(path.dirname(require.resolve('three')),'three.min.js');
    const probe=`(()=>{const R=THREE.WebGLRenderer;THREE.WebGLRenderer=function(...args){
      const r=new R(...args),render=r.render.bind(r);
      r.render=(scene,camera)=>{render(scene,camera);const names=[];
        scene.traverse(o=>{if(o.geometry?.name?.startsWith('QK branch '))names.push(o.geometry.name.slice(10));});
        window.qaBranchFrame={names,sky:scene.background?.name||'', cave:!!scene.getObjectByName('QK Koopa cave gates'), rail:!!scene.getObjectByName('QK Kalimari railway')};};
      return r;
    };})();`;
    await p.route(/unpkg\.com|\/vendor\//,r=>r.fulfill({contentType:'text/javascript',body:/\/three[@-]/.test(r.request().url())?fs.readFileSync(three,'utf8')+probe:''}));
    await p.goto('http://127.0.0.1:'+server.address().port);
    await p.locator('#btnSolo').click();
    await p.locator('#sGfx').selectOption('1');
    const mode=p.locator('#modeBtn');
    if(await p.locator('#cv3').evaluate(e=>e.classList.contains('hidden')))await mode.click();
    for(const [id,sky,expected,widths] of [
      [19,'yoshi-valley',['Schlucht links','Südlicher Bogen','Hoher Umweg'],[124,126]],
      [8,'koopa-troopa-beach',['Höhlenrampe','Flache Strandroute'],[132,140]]
    ]){
      await p.evaluate(()=>{window.qaRoadStrokes={};});
      await p.locator('#sTrack').selectOption(String(id));
      await p.waitForFunction(([sky,n])=>window.qaBranchFrame?.sky==='QK sky n64-'+sky&&window.qaBranchFrame.names.length===n,[sky,expected.length]);
      a.deepEqual(await p.evaluate(()=>window.qaBranchFrame.names),expected);
      await mode.click();
      await p.waitForFunction(widths=>document.querySelector('#cv3.hidden')&&widths.every(w=>window.qaRoadStrokes[w]>0),widths);
      await mode.click();
    }
    await p.waitForFunction(()=>window.qaBranchFrame?.cave);
    await p.locator('#sTrack').selectOption('9');
    await p.waitForFunction(()=>window.qaBranchFrame?.rail);
    a.deepEqual(errors,[]);
    console.log('Five real 3D branch road meshes and their 2D road strokes render on both courses.');
  }finally{await b.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
