/* Browser QA: actual local race entry/scenes with a recorder for dynamic rendering. */
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict'), fs=require('node:fs'), path=require('node:path'), http=require('node:http');
const repo=path.join(__dirname,'..'), source=fs.readFileSync(path.join(repo,'index.html'),'utf8');
const seam='let qkTrainFrame=0;let qkTrainClock={};';
assert.equal(source.split(seam).length,2);
const html=source.replace(seam,seam+`
const qkRealInteractions=globalThis.QuizKartTrackInteractions;
window.trackDraw={two:[],three:[]};
globalThis.QuizKartTrackInteractions={...qkRealInteractions,draw2D(ctx,g,t){
  trackDraw.two.push([g.id,t]);if(trackDraw.two.length>200)trackDraw.two.shift();
  return qkRealInteractions.draw2D(ctx,g,t);
},draw3D(T,scene,scale,g){
  qkRealInteractions.draw3D(T,scene,scale,g);
  const group=scene.getObjectByName('Quiz Kart Streckenhindernisse');
  const advance=scene.userData.qkTrackInteractions;
  scene.userData.qkTrackInteractions=t=>{
    advance(t);const child=group.children[0];
    trackDraw.three.push([g.id,t,child.position.x,child.position.y,child.position.z]);if(trackDraw.three.length>180)trackDraw.three.shift();
  };
}};
window.trackQA={
  moveToMole(){
    const g=_0x1fe3a6.qkInteractions,p=qkRealInteractions.at(g,2)[0],k=_0x348df1.karts.find(k=>k.name==='Du');
    _0x348df1.raceT=2;Object.assign(k,{x:p.x-160*Math.cos(p.dir),y:p.y-160*Math.sin(p.dir),a:p.dir,mvA:p.dir,lastIdx:p.ix,v:0,inp:0,air:null,hopT:0});
    _0x348df1.forced(k);
  }
};
`);
const server=http.createServer((req,res)=>{
 const name=new URL(req.url,'http://localhost').pathname.slice(1);
 if(/^[a-z0-9-]+\.(js|css|svg)$/.test(name)&&fs.existsSync(path.join(repo,name))){
   res.setHeader('Content-Type',name.endsWith('.css')?'text/css':name.endsWith('.svg')?'image/svg+xml':'text/javascript');
   return res.end(fs.readFileSync(path.join(repo,name)));
 }
 res.setHeader('Content-Type','text/html; charset=utf-8');res.end(html);
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH,args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 try{
  const page=await browser.newPage({viewport:{width:1152,height:820},hasTouch:true});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>{localStorage.setItem('quizkart-3d','0');localStorage.setItem('quizkart-light','1');});
  const three=fs.readFileSync(path.join(path.dirname(require.resolve('three')),'three.min.js'),'utf8');
  await page.route(/unpkg\.com|\/vendor\//,r=>r.fulfill({contentType:'text/javascript',body:r.request().url().includes('peerjs')?'':three}));
  await page.goto('http://127.0.0.1:'+server.address().port+'/');
  await page.locator('#btnSolo').click();
  const drive=async(i)=>{
    await page.evaluate(v=>{
      document.querySelector('#btnStop').click();
      const s=document.querySelector('#sTrack');s.value=v;s.dispatchEvent(new Event('change'));
      document.querySelector('#btnStart').click();
    },String(i));
  };
  for(const [i,id] of [[6,'luigi-raceway'],[7,'moo-moo-farm'],[8,'koopa-troopa-beach'],[10,'toads-turnpike'],[11,'frappe-snowland'],
    [12,'choco-mountain'],[13,'mario-raceway'],[15,'sherbet-land'],[16,'royal-raceway'],[17,'bowsers-castle'],
    [18,'dk-jungle-parkway'],[19,'yoshi-valley'],[20,'banshee-boardwalk'],[21,'rainbow-road']]){
    await drive(i);
    await page.waitForFunction(id=>trackDraw.two.some(x=>x[0]==='n64-'+id),id);
  }
  await drive(7);
  await page.waitForFunction(()=>trackDraw.two.some(x=>x[0]==='n64-moo-moo-farm'&&x[1]>.1));
  await page.evaluate(()=>trackQA.moveToMole());
  await page.waitForFunction(()=>document.querySelector('#qkTrainWarning').textContent.includes('Maulwürfe')&&!document.querySelector('#qkTrainWarning').classList.contains('hidden'));
  await page.evaluate(()=>document.querySelector('#modeBtn').click());
  await page.waitForFunction(()=>trackDraw.three.some(x=>x[0]==='n64-moo-moo-farm'));
  await drive(10);
  await page.waitForFunction(()=>trackDraw.three.some(x=>x[0]==='n64-toads-turnpike'&&x[1]>.1));
  const initial=await page.evaluate(()=>trackDraw.three.find(x=>x[0]==='n64-toads-turnpike'&&x[1]>.1));
  await page.waitForFunction(a=>trackDraw.three.some(x=>x[0]===a[0]&&x[1]>a[1]&&Math.hypot(x[2]-a[2],x[4]-a[4])>.1),initial);
  assert.deepEqual(errors,[]);
  console.log('14 actual 2D track sessions and active 3D Toad traffic, mole warning and switch verified.');
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
