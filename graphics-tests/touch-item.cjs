/* Exercise the race HUD at tablet/phone sizes in Chromium, without a GPU. */
const { chromium }=require('playwright-core');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(__dirname,'..');
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml'};
const server=http.createServer((req,res)=>{
 const pathname=new URL(req.url,'http://localhost').pathname,target=path.join(root,pathname==='/'?'index.html':pathname);
 if(!target.startsWith(root+path.sep)||!mime[path.extname(target)]||!fs.existsSync(target)){res.writeHead(404).end();return;}
 res.setHeader('Content-Type',mime[path.extname(target)]);res.end(fs.readFileSync(target));
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,args:['--no-sandbox']});
 const base='http://127.0.0.1:'+server.address().port;
 try{
  for(const [width,height,touch,classic] of [[1180,820,true,false],[820,1180,true,false],[844,390,true,false],[390,844,true,false],[1180,820,true,true],[1440,900,false,false]]){
   const context=await browser.newContext({viewport:{width,height},isMobile:touch,hasTouch:touch,reducedMotion:'reduce'});
   await context.addInitScript(()=>localStorage.setItem('quizkart-3d','0'));
   await context.route(/unpkg\.com|\/vendor\//,r=>r.fulfill({contentType:'text/javascript',body:''}));
   const p=await context.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.goto(base+(classic?'/?qklook=classic':'/'));
   await p.locator('#btnSolo').click();await p.locator('#sBots').fill('0');await p.locator('#btnStart').click();
   await p.locator('#itemSlot').waitFor({state:'visible'});
   if(touch)await p.locator("#tLeft").waitFor({state:"visible",timeout:10000});
   const item=await p.locator('#itemSlot').boundingBox();
   const stage=await p.locator('#stage').boundingBox();
   if(touch){
     const left=await p.locator('#tLeft').boundingBox();
     assert.ok(left?.height>=73,'steering button visible '+JSON.stringify(left));
     assert.ok(Math.abs(item.x+item.width/2-(left.x+left.width/2))<1.1,'aligned over Links');
     assert.ok(Math.abs(left.y-(item.y+item.height)-10)<1.1,'ten-pixel vertical gap');
     assert.ok(item.x>=stage.x,'inside stage');
     assert.equal(await p.locator('#itemSlot').evaluate(el=>{const {x,y,width,height}=el.getBoundingClientRect();return el.contains(document.elementFromPoint(x+width/2,y+height/2));}),true,'touch target is reachable');
   }else assert.ok(Math.abs(item.x+item.width/2-(stage.x+stage.width/2))<1.1,'desktop stays centred');
   assert.deepEqual(errors,[]);
   console.log({width,height,touch,classic,left:item.x,top:item.y});
   await context.close();
  }
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
