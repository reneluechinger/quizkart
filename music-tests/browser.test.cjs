const fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const a=require('node:assert/strict'),{chromium}=require('playwright-core');
const root=path.resolve(__dirname,'..');
const server=http.createServer((req,res)=>{
 const u=new URL(req.url,'http://localhost').pathname,p=path.join(root,u==='/'?'index.html':u);
 const types={'.js':'text/javascript','.html':'text/html; charset=utf-8','.css':'text/css','.m4a':'audio/mp4','.svg':'image/svg+xml'};
 if(!p.startsWith(root+path.sep)||!types[path.extname(p)]||!fs.existsSync(p))return res.writeHead(404).end();
 res.setHeader('Content-Type',types[path.extname(p)]);fs.createReadStream(p).pipe(res);
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,args:['--no-sandbox','--autoplay-policy=no-user-gesture-required','--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:1000,height:720}});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(()=>{
   const Audio0=Audio;
   window.qkQaAudio=[];
   window.Audio=function(...args){const a=new Audio0(...args);window.qkQaAudio.push(a);return a;};
  });
  const three=fs.readFileSync(path.join(path.dirname(require.resolve('three')),'three.min.js'),'utf8');
  await p.route(/unpkg\.com|\/vendor\//,r=>r.fulfill({contentType:'text/javascript',body:/\/three[@-]/.test(r.request().url())?three:''}));
  await p.goto('http://127.0.0.1:'+server.address().port);
  a.equal(await p.evaluate(()=>qkQaAudio.length),0);
  await p.locator('#btnSolo').click();
  a.equal(await p.locator('.qkMusicCredit').textContent(),'Musik: «Rainbow Road (Mario Kart 64)» · Kenta Nagata · MIDI-Arrangement: Edgewurth');
  a.equal(await p.locator('.qkMusicCredit a').count(),0);
  await p.locator('#sTrack').selectOption('7');
  await p.locator('#sMusic').check();
  await p.locator('#qkMusicVolume').fill('29');
  await p.locator('#btnStart').click();
  await p.waitForFunction(()=>qkQaAudio.some(a=>a.currentSrc.includes('quizkart-rainbow-edgewurth.m4a')&&a.currentTime>.08));
  if(!await p.locator("#sMusic").isVisible())await p.keyboard.press("h");
  a.equal(await p.evaluate(()=>qkQaAudio[0].volume),.29);
  await p.locator('#qkMusicVolume').fill('47');
  a.equal(await p.evaluate(()=>qkQaAudio[0].volume),.47);
  await p.locator("#sMusic").uncheck();
  await p.waitForFunction(()=>qkQaAudio.some(a=>a.currentSrc.includes('quizkart-rainbow-edgewurth.m4a')&&a.paused));
  await p.locator('#sMusic').check();
  await p.waitForFunction(()=>qkQaAudio.some(a=>a.currentSrc.includes('quizkart-rainbow-edgewurth.m4a')&&!a.paused));
  a.deepEqual(errors,[]);
  console.log('Decoded the credited audio on another course, music toggles pause and resume it.');
 }finally{await b.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
