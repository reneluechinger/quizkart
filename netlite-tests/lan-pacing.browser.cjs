/* 24-seat browser lobby with one real driver tab, a teacher tab and 23 transport-only seats. */
const a=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const {chromium}=require('playwright-core');
const root=path.join(__dirname,'..');
const mock=require('../garage-tests/peer-fixture.cjs')+
  ';netProbe.buffers=(id,n,kind="fast")=>{const link=connections.get(id);link[kind].bufferedAmount=n;};';
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.m4a':'audio/mp4'};
const httpd=http.createServer((req,res)=>{
 const url=new URL(req.url,'http://localhost').pathname, p=path.join(root,url==='/'?'index.html':url);
 if(!p.startsWith(root+path.sep)||!types[path.extname(p)]||!fs.existsSync(p))return res.writeHead(404).end();
 res.setHeader('Content-Type',types[path.extname(p)]);res.end(fs.readFileSync(p));
});
(async()=>{
 await new Promise(ok=>httpd.listen(0,'127.0.0.1',ok));
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH,args:['--no-sandbox','--disable-renderer-backgrounding','--disable-background-timer-throttling','--disable-backgrounding-occluded-windows','--disable-background-timer-throttling','--disable-renderer-backgrounding']});
 try{
  const c=await b.newContext({viewport:{width:1024,height:800}}),errors=[];
  await c.addInitScript(()=>localStorage.setItem('quizkart-3d','0'));
  await c.route(/unpkg\.com|\/vendor\//, r=>r.request().url().includes('peerjs')?r.fulfill({contentType:'text/javascript',body:mock}):r.abort());
  async function page(url){const p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));await p.goto('http://127.0.0.1:'+httpd.address().port+url);return p;}
  const h=await page('/?qkhost=light'),g=await page('/'),s=await page('/');
  a.equal(await h.evaluate(()=>Math.round(1000/QuizKartLanPacing.hostFrameInterval(false))),15);
  a.equal(await h.evaluate(()=>QuizKartLanPacing.hostFrameInterval(true)),0);
  await h.locator('#btnHost').click(); await h.waitForFunction(()=>/bereit/i.test(document.querySelector('#pStatus').textContent));
  await g.locator('#inName').fill('QA');await g.locator('#inCode').fill((await h.locator('#pCode').textContent()).trim());await g.locator('#btnJoin').click();
  await h.waitForFunction(()=>document.querySelector('#pPlayers').textContent.includes('QA'));
  await s.evaluate(target=>{const p=new Peer();const seats=Array.from({length:23},(_,i)=>p.connect(target,{metadata:{
    name:'Sitz '+(i+1),token:crypto.randomUUID(),qkSnap:1,qkSnapMax:24},reliable:true}));
    setInterval(()=>{for(const x of seats)if(x.open)x.send({t:'ping',ts:performance.now()});},500);
  },await h.evaluate(()=>netProbe.peerIds()[0]));
  await h.waitForFunction(()=>document.querySelector('#pCount').textContent.trim()==='24');
  await h.locator('#sBots').fill('0'); await h.locator('#sGfx').selectOption('0'); await h.locator('#btnStart').click();
  const id=await g.waitForFunction(()=>netProbe.receive.find(x=>x.d instanceof ArrayBuffer&&QuizKartNetLite.unpack(x.d)?.ph==='race'&&QuizKartNetLite.unpack(x.d).k.length===24)?.id).then(x=>x.jsonValue());
  const count=p=>p.evaluate(()=>netProbe.send.filter(x=>(typeof x.d==='string'?JSON.parse(x.d):QuizKartNetLite.readPosition?.(x.d))?.t==='pos').length);
  await g.bringToFront();
  const start=await count(g); await g.waitForTimeout(2050); const first=(await count(g))-start;
  a.ok(first>=17&&first<=28,`position hints per 2 s: ${first}`);
  await g.evaluate(id=>netProbe.buffers(id,1500),id);
  const old=await count(g);
  await g.waitForTimeout(400);a.equal(await count(g),old,'a busy position queue gets no stale reports');
  await g.evaluate(id=>netProbe.buffers(id,0),id);
  await g.waitForFunction(old=>netProbe.send.filter(x=>(typeof x.d==='string'?JSON.parse(x.d):QuizKartNetLite.readPosition?.(x.d))?.t==='pos').length>old,old);
  const down=()=>h.evaluate(id=>netProbe.send.filter(x=>x.id===id).length,id);
  await h.evaluate(id=>netProbe.buffers(id,5000),id);const before=await down();
  await h.waitForTimeout(550);a.equal(await down(),before);
  await h.evaluate(id=>netProbe.buffers(id,0),id);await h.waitForFunction(([id,n])=>netProbe.send.filter(x=>x.id===id).length>n,[id,before]);
  await h.locator('#btnFinish').click();
  await g.waitForFunction(()=>netProbe.ctl.some(x=>x.dir==='in'&&x.t==='s')&&/resultat|rangliste|rennen beendet/i.test(document.body.innerText));
  a.deepEqual(errors,[]);
  console.log(`24 connected seats; ${first} position hints per 2 seconds; fast queues pause and recover independently; race results received.`);
 }finally{await b.close();httpd.close();}
})().catch(e=>{console.error(e);httpd.close();process.exitCode=1});
