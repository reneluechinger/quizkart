/* CHROME_PATH=/path/to/chromium node garage-tests/browser.test.cjs
 * Dependencies: playwright-core, three 0.128; PeerJS is mocked with BroadcastChannel. */
const {chromium}=require('playwright-core'), assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(__dirname,'..'), mock=require('./peer-fixture.cjs');
const three=fs.readFileSync(process.env.QK_THREE_JS||path.join(path.dirname(require.resolve('three')),'three.min.js'),'utf8');
const serve=http.createServer((req,res)=>{
  const p=new URL(req.url,'http://localhost').pathname;
  if(p!=='/' && !/^\/quiz[\w-]*\.(?:js|css|svg|m4a)$/.test(p))return res.writeHead(404).end();
  const target=path.join(root,p==='/'?'index.html':p);
  if(!fs.existsSync(target))return res.writeHead(404).end();
  res.setHeader('content-type',({'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.m4a':'audio/mp4'})[path.extname(target)]);
  fs.createReadStream(target).pipe(res);
});
(async()=>{
  await new Promise(r=>serve.listen(0,'127.0.0.1',r));
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  try {
    const context=await browser.newContext({viewport:{width:820,height:1180},isMobile:true,hasTouch:true});
    const errors=[];
    context.setDefaultTimeout(15000);
    await context.route(/unpkg\.com|\/vendor\//,r=>r.fulfill({contentType:'text/javascript',body:r.request().url().includes('peerjs')?mock:three}));
    await context.route('https://fonts.googleapis.com/**',r=>r.abort());
    await context.addInitScript(()=>{
      localStorage.setItem('quizkart-3d','0');
      window.qkRenderProbe={flat:0,models:[]};
      let ext;
      Object.defineProperty(window,'QuizKartGarage',{configurable:true,get:()=>ext,set:g=>{
        ext={...g,draw2D(...args){const result=g.draw2D(...args);if(result)qkRenderProbe.flat++;return result;},mesh3D(...args){
          const result=g.mesh3D(...args);
          if(result)qkRenderProbe.models.push({parts:result.group.children.length,sticker:result.group.children.some(c=>c.material?.map?.isCanvasTexture)});
          return result;
        }};
      }});
    });
    async function page(view){
      const p=await context.newPage(); p.on('pageerror',e=>errors.push(e.message));
      if(view)await p.setViewportSize(view);
      await p.goto('http://127.0.0.1:'+serve.address().port);return p;
    }
    async function guest(host,name,view){
      const p=await page(view);await p.locator('#inCode').fill(await host.locator('#pCode').textContent());
      await p.locator('#inName').fill(name);await p.locator('#btnJoin').tap();
      await p.locator('#overlay .qk-garage summary').waitFor();
      return p;
    }
    console.log('browser ready');
    const host=await page();await host.locator('#btnHost').tap();
    await host.waitForFunction(()=>/bereit/i.test(document.querySelector('#pStatus').textContent));
    const p=await guest(host,'Testfahrerin');
    console.log('joined portrait');
    const garage=p.locator('#overlay .qk-garage'), preview=garage.locator('canvas');
    await garage.locator('summary').tap();
    const tiles=garage.locator('[data-livery]');
    assert.equal(await tiles.count(),6);
    const skinPreviews=[];
    for(const tile of await tiles.all()){
      await tile.tap();
      assert.equal(await tile.getAttribute('aria-pressed'),'true');
      assert.ok((await tile.boundingBox()).height>=44);
      skinPreviews.push(await preview.evaluate(c=>c.toDataURL()));
    }
    assert.equal(new Set(skinPreviews).size,6,'six distinct rendered showroom skins');
    if(process.env.QK_GARAGE_SCREENSHOT)await garage.screenshot({path:process.env.QK_GARAGE_SCREENSHOT});
    await garage.getByRole('button',{name:'Standard-Kart'}).tap();
    const parts=garage.locator('select');
    assert.equal(await parts.count(),5);
    for(const part of await parts.all()) {
      const id=await part.getAttribute('data-part');
      assert.equal(await part.locator('option').count(),id==='sticker'?7:6);
      const dims=await part.boundingBox();assert.ok(dims.height>=44,'touch target');
      const before=await preview.evaluate(c=>c.toDataURL());
      const marks=await p.evaluate(()=>netProbe.ctl.filter(x=>x.dir==='out'&&!['ping','pong','in','nf','net'].includes(x.t)).length);
      await part.selectOption('5');
      assert.notEqual(await preview.evaluate(c=>c.toDataURL()),before,id+' changes the rendered preview');
      assert.equal(await p.evaluate(()=>netProbe.ctl.filter(x=>x.dir==='out'&&!['ping','pong','in','nf','net'].includes(x.t)).length),marks,'garage sends no control packet');
    }
    const second=await guest(host,'Zweiter',{width:840,height:390});
    console.log('joined landscape');
    await p.waitForFunction(()=>document.querySelector('#overlay').textContent.includes('Zweiter'));
    assert.equal(await garage.evaluate(el=>el.open),true,'roster redraw preserves expanded garage');
    assert.equal(await garage.locator('[data-part="sticker"]').inputValue(),'5');
    const landscape=second.locator('#overlay .qk-garage');
    await landscape.locator('summary').tap();await landscape.locator('[data-part="sticker"]').selectOption('3');
    await landscape.getByRole('button',{name:'Fertig'}).tap();assert.equal(await landscape.evaluate(el=>el.open),false);
    // Restore test selection before the race; the two tabs model two devices insofar as each keeps its current in-memory selection.
    await garage.locator('[data-part="sticker"]').selectOption('4');
    await garage.locator('[data-part="sticker"]').selectOption('5');
    await garage.getByRole('button',{name:'Fertig'}).tap();
    await host.locator('#sBots').fill('0');await host.locator('#btnStart').tap();
    await p.locator('#itemSlot').waitFor({state:'visible'});
    console.log('race started');
    assert.equal(await p.locator('#overlay .qk-garage').count(),0,'garage closes when the race starts');
    await p.waitForFunction(()=>qkRenderProbe.flat>0);
    await p.locator('#modeBtn').tap();
    console.log('3d switched');
    await p.waitForFunction(()=>qkRenderProbe.models.some(m=>m.parts>=8&&m.parts<=10&&m.sticker));
    assert.equal(await host.evaluate(()=>qkRenderProbe.flat+qkRenderProbe.models.length),0,'host cannot see client-only cosmetics');
    const reload=await page();
    console.log('reload verified');
    const entry=reload.locator('#qkGarageStart .qk-garage');
    await entry.locator('summary').tap();
    for(const select of await entry.locator('select').all()) assert.equal(await select.inputValue(),'5');
    await entry.getByRole('button',{name:'Standard-Kart'}).tap();
    assert.equal(await reload.evaluate(()=>localStorage.getItem('quizkart.garage.v1')),null);
    assert.deepEqual(errors,[]);
    console.log('PASS: guest lobby, roster redraw, portrait/landscape touch, 2D and 3D real race, reload and reset; no garage network traffic.');
  } finally {await browser.close();serve.close();}
})().catch(e=>{console.error(e);serve.close();process.exitCode=1;});
