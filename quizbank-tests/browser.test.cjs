/* One local browser: public shared link -> actual race; host menu and local-copy flow. */
const requireAt=require;
const {chromium}=requireAt('playwright-core'),a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.join(__dirname,'..'),src=fs.readFileSync(path.join(root,'index.html'),'utf8');
const seam="let _0x348df1=null;let _0x1dab76='';let _0x333fbe=new Map;";
a.equal(src.split(seam).length,2);
const mock=`window.Peer=class {constructor(id){this.id=id;this.h={};setTimeout(()=>this.h.open?.(id),0)} on(name,cb){this.h[name]=cb;return this;} destroy(){}};`;
const server=http.createServer((req,res)=>{
 const p=new URL(req.url,'http://localhost').pathname;
 if(p==='/'){res.setHeader('Content-Type','text/html; charset=utf-8');return res.end(src.replace(seam,seam+'window.qbankTestQuestions=()=>_0x348df1?.questions;'))}
 if(!/^\/[\w-]+\.(css|svg|js)$/.test(p)||!fs.existsSync(path.join(root,p.slice(1))))return res.writeHead(404).end();
 const type=p.endsWith('.js')?'text/javascript':p.endsWith('.css')?'text/css':'image/svg+xml';res.setHeader('Content-Type',type);res.end(fs.readFileSync(path.join(root,p.slice(1))));
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const mini=!process.env.CHROME_PATH&&requireAt('@sparticuz/chromium');
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||await mini.executablePath(),args:[...(mini?mini.args:[]),'--no-sandbox']});
 const base='http://127.0.0.1:'+server.address().port;
 const errors=[];
 require('../quiz-bank-data.js');
 const sets=require('../quiz-bank.js').build(globalThis.QuizKartBankRows);
 const active=sets.values().next().value;
 try{
 const c=await browser.newContext({viewport:{width:1024,height:760},hasTouch:true});
 await c.addInitScript(()=>localStorage.setItem('quizkart-3d','0'));
 await c.route(/unpkg\.com|\/vendor\//,r=>r.fulfill({contentType:'text/javascript',body:r.request().url().includes('peerjs')?mock:fs.readFileSync(path.join(path.dirname(requireAt.resolve('three')),'three.min.js'),'utf8')}));
 async function page(url){
   const p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));await p.goto(base+url);return p;
 }
 const p=await page('/?set='+active.id);
 a.equal(await p.locator('#qkBankSet').inputValue(),'quizbank:'+active.id);
 a.deepEqual(await p.locator('#qkBankSet option').evaluateAll(o=>o.map(x=>x.value).sort()),[...sets.keys()].map(id=>'quizbank:'+id).sort());
 await p.locator('#qkBankPlay').click();
 await p.waitForFunction(n=>qbankTestQuestions()?.length===n,active.questions.length);
 a.equal(await p.locator('#sSet').inputValue(),'quizbank:'+active.id);
 a.equal((await p.evaluate(()=>qbankTestQuestions()))[0].answers[0],active.questions[0][1]);
 a.equal(await p.evaluate(()=>Array.from({length:localStorage.length},(_,i)=>localStorage.key(i)).some(k=>k.startsWith('quizbank:'))),false);
 await p.close();
 const host=await page('/');
 await host.locator('#btnHost').click();
 a.deepEqual(await host.locator('#sSet option').evaluateAll(o=>o.map(x=>x.value).filter(x=>x.startsWith('quizbank:')).sort()),[...sets.keys()].map(id=>'quizbank:'+id).sort());
 await host.locator('#sSet').selectOption('quizbank:'+active.id);
 await host.locator('#btnEdit').click();
 a.match(await host.locator('#eName').inputValue(),/^Kopie:/);
 a.equal((await host.locator('#eText').inputValue()).split('\n')[0],active.questions[0].join('; '));
 await host.locator('#eClose').click();
 await host.locator('#sBots').fill('1');
 await host.locator('#btnStart').click();
 await host.waitForFunction(n=>qbankTestQuestions()?.length===n,active.questions.length);
 a.equal((await host.evaluate(()=>qbankTestQuestions()))[0].answers[0],active.questions[0][1]);
 a.deepEqual(errors,[]);
 console.log('Exact released set list in practice and host mode; launch and local copy verified.');
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
