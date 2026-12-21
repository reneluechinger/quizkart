/* Actual browser race: exercise the DK jump from the Solo UI and time it. */
const {chromium}=require('playwright-core');
const a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const repo=path.join(__dirname,'..'),raw=fs.readFileSync(path.join(repo,'index.html'),'utf8');
const seam='let qkTrainFrame=0;let qkTrainClock={};';
a.equal(raw.split(seam).length,2);
const html=raw.replace(seam,seam+`
globalThis.dkJumpQA={
  prepare(){
    const e=_0x348df1,g=_0x1fe3a6,k=e.karts.find(k=>k.name==='Du'),i=g.mainGap.lip-3,p=g.pts[i];
    Object.assign(k,{x:p.x+p.nx*44,y:p.y+p.ny*44,a:p.ang,mvA:p.ang,lastIdx:i,prog:i/g.N,
      v:265,inp:1,state:'race',padT:0,hopT:0,flyH:0,air:0,onSc:false,fell:0});
    this.first=null;this.end=null;this.apex=0;this.preH=p.h;
  },
  record(){
    const e=_0x348df1,g=_0x1fe3a6,k=e.karts.find(k=>k.name==='Du'),p=g.pts[k.lastIdx];
    if(p.z&128){this.first??=e.raceT;this.apex=Math.max(this.apex,p.h);}
    else if(this.first!==null&&k.lastIdx>=g.mainGap.land)this.end??=e.raceT;
    return this.end===null?null:{seconds:this.end-this.first,apex:this.apex-this.preH,state:k.state};
  }
};
`);
const serve=http.createServer((req,res)=>{
  const file=new URL(req.url,'http://localhost').pathname.slice(1);
  if(/^[\w-]+\.(js|css|svg)$/.test(file)&&fs.existsSync(path.join(repo,file))){
    res.setHeader('Content-Type',file.endsWith('.css')?'text/css':file.endsWith('.svg')?'image/svg+xml':'text/javascript');
    return res.end(fs.readFileSync(path.join(repo,file)));
  }
  res.setHeader('Content-Type','text/html; charset=utf-8');res.end(html);
});
(async()=>{
 await new Promise(r=>serve.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH,args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 try{
  const page=await browser.newPage({viewport:{width:1152,height:820},hasTouch:true});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>{localStorage.setItem('quizkart-3d','0');localStorage.setItem('quizkart-light','1');});
  const three=fs.readFileSync(path.join(path.dirname(require.resolve('three')),'three.min.js'),'utf8');
  await page.route(/unpkg\.com|\/vendor\//,r=>r.fulfill({contentType:'text/javascript',body:r.request().url().includes('peerjs')?'':three}));
  await page.goto('http://127.0.0.1:'+serve.address().port+'/');
  await page.locator('#btnSolo').click();
  await page.evaluate(()=>{
    const select=document.querySelector('#sTrack');select.value='18';select.dispatchEvent(new Event('change'));
    document.querySelector('#btnStart').click();
  });
  // Give the normal countdown time to end, then place the player at the approach.
  await page.waitForTimeout(3800);
  await page.evaluate(()=>globalThis.dkJumpQA.prepare());
  await page.keyboard.down('ArrowUp');
  const done=await page.waitForFunction(()=>globalThis.dkJumpQA.record(),null,{timeout:17000});
  const result=await done.jsonValue();
  a.ok(result.seconds>3.75&&result.seconds<4.2,JSON.stringify(result));
  a.ok(result.apex>95&&result.state==='race',JSON.stringify(result));
  a.deepEqual(errors,[]);
  console.log('DK browser engine airtime: '+result.seconds.toFixed(2)+' s, clean landing');
 }finally{await browser.close();serve.close();}
})().catch(e=>{console.error(e);serve.close();process.exitCode=1;});
