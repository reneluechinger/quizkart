/* One local browser: public shared link -> actual race; host menu and local-copy flow. */
const requireAt=require;
const {chromium}=requireAt('playwright-core'),a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.join(__dirname,'..'),src=fs.readFileSync(path.join(root,'index.html'),'utf8');
const seam="let _0x348df1=null,_0x1dab76='',_0x333fbe=new Map();";
a.equal(src.split(seam).length,2);
const mock=`window.Peer=class {constructor(id){this.id=id;this.h={};setTimeout(()=>this.h.open?.(id),0)} on(name,cb){this.h[name]=cb;return this;} destroy(){}};`;
const server=http.createServer((req,res)=>{
 const p=new URL(req.url,'http://localhost').pathname;
 if(p==='/'){res.setHeader('Content-Type','text/html; charset=utf-8');return res.end(src.replace(seam,seam+'window.qbankTestQuestions=()=>_0x348df1?.questions;'))}
 if(!/^\/(quizkart-apex(?:-poster)?|quizkart-netlite|quiz-bank(?:-data)?|quizkart-render-sync|quizkart-dirt-stadium|quiz-top3)\.(css|svg|js)$/.test(p))return res.writeHead(404).end();
 const type=p.endsWith('.js')?'text/javascript':p.endsWith('.css')?'text/css':'image/svg+xml';res.setHeader('Content-Type',type);res.end(fs.readFileSync(path.join(root,p.slice(1))));
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const mini=!process.env.CHROME_PATH&&requireAt('@sparticuz/chromium');
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||await mini.executablePath(),args:[...(mini?mini.args:[]),'--no-sandbox']});
 const base='http://127.0.0.1:'+server.address().port;
 const errors=[];
 try{
 const c=await browser.newContext({viewport:{width:1024,height:760},hasTouch:true});
 await c.addInitScript(()=>localStorage.setItem('quizkart-3d','0'));
 await c.route('https://unpkg.com/**',r=>r.fulfill({contentType:'text/javascript',body:r.request().url().includes('peerjs')?mock:fs.readFileSync(requireAt.resolve('three'),'utf8')}));
 async function page(url){
   const p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));await p.goto(base+url);return p;
 }
 const p=await page('/?set=mechanik-hebel');
 a.equal(await p.locator('#qkBankSet').inputValue(),'quizbank:mechanik-hebel');
 a.equal(await p.locator('#qkBankSet option').count(),5);
 await p.locator('#qkBankPlay').click();
 await p.waitForFunction(()=>qbankTestQuestions()?.length===12);
 a.equal(await p.locator('#sSet').inputValue(),'quizbank:mechanik-hebel');
 const data=await p.evaluate(()=>qbankTestQuestions());
 a.equal(data[0].answers[0],'Drehpunkt');
 a.equal(await p.evaluate(()=>Array.from({length:localStorage.length},(_,i)=>localStorage.key(i)).some(k=>k.startsWith('quizbank:'))),false);
 await p.close();
 const general=await page('/?set=allgemeinwissen-3os');
 a.equal(await general.locator('#qkBankSet').inputValue(),'quizbank:allgemeinwissen-3os');
 await general.locator('#qkBankPlay').click();
 await general.waitForFunction(()=>qbankTestQuestions()?.length===100);
 const generalData=await general.evaluate(()=>qbankTestQuestions());
 a.equal(generalData[0].answers[0],'26');
 await general.close();
 const host=await page('/');
 await host.locator('#btnHost').click();
 await host.locator('#sSet').selectOption('quizbank:mechanik-reibung');
 await host.locator('#btnEdit').click();
 a.match(await host.locator('#eName').inputValue(),/^Kopie:/);
 a.match(await host.locator('#eText').inputValue(),/losrutscht\?; Haftreibung/);
 await host.locator('#eClose').click();
 await host.locator('#sBots').fill('1');
 await host.locator('#btnStart').click();
 await host.waitForFunction(()=>qbankTestQuestions()?.length===12);
 a.equal((await host.evaluate(()=>qbankTestQuestions()))[0].answers[0],'Haftreibung');
 a.deepEqual(errors,[]);
 console.log('5 sets; no-login share links start solo with 12 and 100 questions; host selector and local copy work.');
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
