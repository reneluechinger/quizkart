const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),a=require('node:assert/strict');
const {chromium}=require('playwright-core');
// Chromium + normal app UI; inject a brief pause in both directions of the existing mock transport.
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const fixture=fs.readFileSync(path.join(root,'netlite-tests/browser.test.cjs'),'utf8');
const orig=fixture.split('const mock = String.raw`')[1].split('`\n')[0].replace(/;$/, '').replace(/\n`[\s\S]*/,'');
if(!orig.includes('function wire(event){channels.postMessage(event);}'))throw Error('missing mock');
const mock=orig.replace('function wire(event){channels.postMessage(event);}',"function wire(event){if(window.netProbe.drop&&['fast','data'].includes(event.e))return;channels.postMessage(event);}");
const server=http.createServer((req,res)=>{const file=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html';if(!/^[\w.-]+$/.test(file)||!fs.existsSync(path.join(root,file)))return res.writeHead(404).end();res.setHeader('content-type',file.endsWith('html')?'text/html;charset=utf-8':file.endsWith('css')?'text/css':file.endsWith('svg')?'image/svg+xml':'application/javascript');res.end(fs.readFileSync(path.join(root,file)));});
(async()=>{
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/chromium',args:['--no-sandbox','--disable-dev-shm-usage']});
  try{
   const c=await b.newContext({viewport:{width:800,height:570}});
   await c.addInitScript(()=>localStorage.setItem('quizkart-3d','0'));
   await c.route(/unpkg\.com|\/vendor\//,r=>r.fulfill({contentType:'text/javascript',body:r.request().url().includes('peerjs')?mock:fs.readFileSync(require.resolve('three'),'utf8')}));
   const p=await c.newPage(),h=await c.newPage(), errors=[];
   for(const pg of [p,h]){pg.on('pageerror',e=>errors.push(e.message));await pg.goto('http://127.0.0.1:'+server.address().port);}
   await h.locator('#btnHost').click();
   await h.waitForFunction(()=>document.querySelector('#pStatus').textContent.toLowerCase().includes('bereit'));
   await p.locator('#inCode').fill((await h.locator('#pCode').textContent()).trim());
   await p.locator('#inName').fill('WLANProbe');await p.locator('#btnJoin').click();
   await h.waitForFunction(()=>document.querySelector('#pPlayers').textContent.includes('WLANProbe'));
   await h.locator('#sGfx').selectOption('1');
   await h.locator('#sBots').fill(process.env.QK_RECOVERY_BOTS||'19');
   await h.locator('#btnStart').click();
   await p.waitForFunction(()=>netProbe.receive.some(({d})=> d instanceof ArrayBuffer&&QuizKartNetLite.unpack(d)?.ph==='race'));
   let reloads=0;p.on('framenavigated',f=>{if(f===p.mainFrame())reloads++;});
   const drop=pg=>pg.evaluate(()=>{netProbe.drop=true;netProbe.wasHere=true;});
   await Promise.all([drop(h),drop(p)]);
   await new Promise(r=>setTimeout(r,6250));
   const marks=await Promise.all([h,p].map(x=>x.evaluate(()=>!!netProbe.wasHere)));
   if(process.env.QK_EXPECT_BASELINE_FAILURE==='1'){a.ok(reloads>0||!marks[1],'baseline should reload on 6.25 s loss');console.log('Baseline: 6.25 s loss reproduced a client reload.');return;}
   a.deepEqual(marks,[true,true]);a.equal(reloads,0);
   const count=await p.evaluate(()=>netProbe.ctl.length+netProbe.receive.length);
   for(const pg of [h,p])await pg.evaluate(()=>{netProbe.drop=false;});
   await p.waitForFunction(n=>netProbe.ctl.length+netProbe.receive.length>n,count);
   a.equal(reloads,0);a.deepEqual(errors,[]);console.log('Patched: 6.25 s bidirectional loss recovered during race, without a reload.');
  }finally{await b.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});

