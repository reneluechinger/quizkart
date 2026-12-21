/* Replays timestamped snapshots through actual shipped onSnap() and snap().
 * Test seam only exposes the existing client class and controls the local clock.
 * No real service or signalling connection. Run with CHROME_PATH=<chromium>.
 */
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {execFileSync}=require('node:child_process');
const root=path.join(__dirname,'..');
const legacyPath=process.env.QK_BASE_HTML;
const legacy=legacyPath?fs.readFileSync(legacyPath,'utf8'):execFileSync('git',
 ['show','96da0b5:index.html'],{cwd:root,maxBuffer:2e6,encoding:'utf8'});
const modern=fs.readFileSync(path.join(root,'index.html'),'utf8');
const expose=(s)=>{
 const seam='function _0x5a20f0(_0x3455df,_0x425c75){';
 assert.equal(s.split(seam).length,2);
 return s.replace(seam,'globalThis.qkReplayNew=()=>new _0x2377be(()=>{},{solo:false});'+seam);
};
const server=http.createServer((req,res)=>{
 const pname=new URL(req.url,'http://localhost').pathname;
 if(pname==='/'||pname==='/baseline'){
   res.setHeader('Content-Type','text/html; charset=utf-8');res.end(expose(pname==='/'?modern:legacy));return;
 }
 if(!/^\/(quizkart-[\w-]+|quiz-bank(?:-data)?|quiz-top3)\.(js|css|svg)$/.test(pname)){res.writeHead(404);res.end();return;}
 const f=path.join(root,pname.slice(1)),types={'.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml'};
 if(!fs.existsSync(f)){res.writeHead(404);res.end();return;}
 res.setHeader('Content-Type',types[path.extname(f)]);res.end(fs.readFileSync(f));
});
async function run(){
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const mini=!process.env.CHROME_PATH&&require('@sparticuz/chromium');
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||await mini.executablePath(),
  args:[...(mini?mini.args:[]),'--no-sandbox']});
 try{
  const ctx=await browser.newContext();
  await ctx.route(/unpkg\.com|\/vendor\//,r=>r.fulfill({body:'',contentType:'text/javascript'}));
  const page=await ctx.newPage();
  page.on('pageerror',e=>{throw e});
  const base='http://127.0.0.1:'+server.address().port;
  async function replay(url){
   await page.goto(base+url);
   return page.evaluate(()=>{
     let now=0; Object.defineProperty(performance,'now',{configurable:true,value:()=>now});
     const controller=()=>{const c=qkReplayNew();c.updateHud=()=>{};c.updateOverlay=()=>{};return c;};
     const ingest=(c,t,n,x,epoch=0,tr=undefined)=>{
      now=t;
      const kart=Array(21).fill(0);kart[0]='B';kart[1]=x;kart[6]=1;kart[7]=1;kart[12]=epoch;
      c.onSnap({t:'s',ph:'race',n,tr,k:[kart],laps:3});
     };
     const draw=(c,t)=>{now=t;return c.snap().k[0][1];};
     const c=controller();
     ingest(c,50,1,10);ingest(c,100,2,20);ingest(c,150,3,30);
     const before=draw(c,239);
     ingest(c,240,4,40);
     const after=draw(c,240),resumes=draw(c,255);
     const stale=controller();
     ingest(stale,50,100,50);
     ingest(stale,60,99,888,0,1);
     const staleChangedTrack=stale.cur===null;
     // Far-old packet used to be mistaken for a reset in the same room.
     ingest(stale,70,39,999);
     const acceptedOldN=stale.lastN;
     const burst=controller();
     ingest(burst,50,1,10);ingest(burst,55,2,15);
     // Bypass the startup interval estimate to directly exercise a short pair.
     burst.ivl=50;
     const burstEnd=draw(burst,144.5);
     const backwards=controller();
     ingest(backwards,50,1,30);ingest(backwards,100,2,20);
     const reverse=draw(backwards,165);
     const warp=controller();
     ingest(warp,50,1,110,0);ingest(warp,100,2,80,1);
     const epoch=draw(warp,165);
     return {before,after,resumes,staleChangedTrack,acceptedOldN,burstEnd,reverse,epoch};
   });
  }
  const old=await replay('/baseline'),current=await replay('/');
  console.log(JSON.stringify({baseline:old,patched:current},null,2));
  assert.ok(old.after<old.before,'reproduced rewind in original game');
  assert.equal(current.after,current.before);
  assert.ok(current.resumes>current.after);
  assert.equal(old.staleChangedTrack,true);
  assert.equal(current.staleChangedTrack,false);
  assert.equal(old.acceptedOldN,39);
  assert.equal(current.acceptedOldN,100);
  assert.equal(current.burstEnd,14.5);
  assert.equal(current.reverse,25);
  assert.equal(current.epoch,80);
 } finally{await browser.close();server.close();}
}
run().catch(e=>{console.error(e);server.close();process.exitCode=1;});
