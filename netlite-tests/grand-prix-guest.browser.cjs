/* Real teacher and touch learner through PeerJS-style reliable control, with fast transport exercised separately. */
const a=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const {chromium}=require('playwright-core');
const root=path.join(__dirname,'..');
const mock=require('../garage-tests/peer-fixture.cjs');
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.m4a':'audio/mp4'};
const httpd=http.createServer((req,res)=>{
 const url=new URL(req.url,'http://localhost').pathname, p=path.join(root,url==='/'?'index.html':url);
 if(!p.startsWith(root+path.sep)||!types[path.extname(p)]||!fs.existsSync(p))return res.writeHead(404).end();
 res.setHeader('Content-Type',types[path.extname(p)]);res.end(fs.readFileSync(p));
});
(async()=>{
 await new Promise(ok=>httpd.listen(0,'127.0.0.1',ok));
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH,args:['--no-sandbox','--disable-background-timer-throttling','--disable-renderer-backgrounding']});
 try{
  const opts={viewport:{width:820,height:660}}, c=await b.newContext(opts), errors=[];
  await c.addInitScript(()=>localStorage.setItem('quizkart-3d','0'));
  await c.route(/unpkg\.com|\/vendor\//, r=>r.request().url().includes('peerjs')?r.fulfill({contentType:'text/javascript',body:mock}):r.abort());
  async function page(url){const p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));await p.goto('http://127.0.0.1:'+httpd.address().port+url);return p;}
  const h=await page('/?qkhost=light'), g=await page('/');
  await g.setViewportSize({width:667,height:375});
  await h.locator('#btnHost').click();
  await h.waitForFunction(()=>/bereit/i.test(document.querySelector('#pStatus').textContent));
  await g.locator('#inName').fill('QA Gast');await g.locator('#inCode').fill((await h.locator('#pCode').textContent()).trim());await g.locator('#btnJoin').click();
  await h.waitForFunction(()=>document.querySelector('#pPlayers').textContent.includes('QA Gast'));
  await h.locator('#qkGrandPrixMode').check();
  await h.locator('#sGfx').selectOption('0');
  await h.locator('#btnStart').click();
  await g.waitForFunction(()=>netProbe.receive.some(x=>x.d instanceof ArrayBuffer&&QuizKartNetLite.unpack(x.d)?.ph==='race'));
  const box=g.locator('#qkGrandPrixGuest'), toggle=g.locator('#qkGrandPrixGuestToggle');
  a.equal(await box.isVisible(),false);a.equal(await toggle.isVisible(),false);
  await h.locator('#btnFinish').click();await box.waitFor({state:'visible'});
  a.deepEqual(await box.locator('th').allTextContents(),['Rang','Fahrende','R1','R2','R3','R4','Punkte']);
  a.deepEqual(await box.locator('tbody tr').first().locator('td').allTextContents(),['1','QA Gast','15','·','·','·','15']);
  a.equal(await g.locator('#qkGrandPrixNext').isVisible(),false);
  await box.getByRole('button',{name:'Einzelresultat anzeigen'}).click();
  await box.waitFor({state:'hidden'});
  await toggle.click();await box.waitFor({state:'visible'});
  await h.locator('#qkGrandPrixNext').click();await box.waitFor({state:'hidden'});
  await g.waitForFunction(()=>document.querySelector('#qkGrandPrixBanner').textContent.includes('Rennen 2/4'));
  await toggle.click();await box.waitFor({state:'visible'});
  a.match(await box.textContent(),/Punkte nach Rennen 1/);
  a.equal(await box.evaluate(n=>n.getBoundingClientRect().right<=innerWidth),true);
  await box.getByRole('button',{name:'Punktetabelle schliessen'}).click();await box.waitFor({state:'hidden'});
  const late=await page('/');
  await late.locator('#inName').fill('QA Spät');await late.locator('#inCode').fill((await h.locator('#pCode').textContent()).trim());await late.locator('#btnJoin').click();
  await late.locator('#qkGrandPrixGuestToggle').click();
  a.match(await late.locator('#qkGrandPrixGuest').textContent(),/QA Gast15/);
  a.equal(await late.locator('#qkGrandPrixNext').isVisible(),false);
  a.deepEqual(errors,[]);
  console.log('Gast: R1–R4/Punkte automatisch; Einzelresultat und Punkte umschaltbar; im nächsten Rennen abrufbar. Nur der Host kann starten.');
 }finally{await b.close();httpd.close();}
})().catch(e=>{console.error(e);httpd.close();process.exitCode=1});
