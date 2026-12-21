/* Real host UI with a fake OS speech voice, no external speech service. */
const fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const a=require('node:assert/strict'),{chromium}=require('playwright-core');
function assertOnlinePrivacy(message,names){for(const name of names)a.ok(!message.text.includes(name));}
const root=path.join(__dirname,'..'),mock=require('../garage-tests/peer-fixture.cjs');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.m4a':'audio/mp4'};
const server=http.createServer((req,res)=>{
 const u=new URL(req.url,'http://localhost').pathname,p=path.join(root,u==='/'?'index.html':u);
 if(!p.startsWith(root+path.sep)||!mime[path.extname(p)]||!fs.existsSync(p))return res.writeHead(404).end();
 res.setHeader('Content-Type',mime[path.extname(p)]);res.end(fs.readFileSync(p));
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH,args:['--no-sandbox','--disable-background-timer-throttling']});
 try{
  const c=await b.newContext({hasTouch:true,viewport:{width:1100,height:800}});
  await c.route(/unpkg\.com|\/vendor\//,r=>r.request().url().includes('peerjs')?r.fulfill({contentType:'text/javascript',body:mock}):r.abort());
  await c.addInitScript(()=>{
   localStorage.setItem('quizkart-3d','0');
   const voices=[{lang:'de-DE',name:'Deutsch',localService:true},{lang:'de-CH',name:'Schweizer Teststimme',localService:true},{lang:'de-CH',name:'Microsoft Leni Online (Natural) - German (Switzerland)',localService:false}];
   window.qaSpeechVoices=voices;
   const speech={msgs:[],cancelled:0,getVoices:()=>voices,addEventListener(){},cancel(){this.cancelled++;},
    speak(u){this.msgs.push({text:u.text,lang:u.lang,voice:u.voice.name,volume:u.volume});setTimeout(()=>u.onend?.(),20);}};
   Object.defineProperty(window,'speechSynthesis',{value:speech});
   Object.defineProperty(window,'SpeechSynthesisUtterance',{value:class{constructor(t){this.text=t;}}});
   let commentary;
   Object.defineProperty(window,'QuizKartCommentary',{configurable:true,get:()=>commentary,set:api=>{
    commentary={...api,observe(s,soundOn,names){
      window.qaRankFrame={s,names};
      if(window.qaRankOverride&&s.ph==='race'){
        s={...s,k:s.k.map(k=>{
          const col=window.qaRankOverride.indexOf(k[0]);
          if(col<0)return k;
          const row=k.slice();row[4]=0;row[5]&=~8;row[6]=col+1;return row;
        })};
      }
      api.observe(s,soundOn,names);
    }};
   }});
  });
  const err=[];
  async function newPage(){const p=await c.newPage();p.on('pageerror',e=>err.push(e.message));await p.goto('http://127.0.0.1:'+server.address().port);return p;}
  const host=await newPage(),guest=await newPage();
  await host.locator('#btnHost').tap();await host.waitForFunction(()=>/bereit/i.test(document.querySelector('#pStatus').textContent));
  await guest.locator('#inName').fill('Testkart');await guest.locator('#inCode').fill((await host.locator('#pCode').textContent()).trim());await guest.locator('#btnJoin').tap();
  await host.waitForFunction(()=>document.querySelector('#pPlayers').textContent.includes('Testkart'));
  await host.locator('#qkCommentaryVolume').fill('64');
  await host.locator('#qkMusicVolume').fill('32');
  a.equal(await host.locator('#qkCommentaryVolumeValue').textContent(),'64 %');
  a.equal(await host.locator('#qkMusicVolumeValue').textContent(),'32 %');
  a.equal(await host.evaluate(()=>localStorage.getItem('qk-host-music-volume-v1')),'32');
  await host.locator('#qkCommentaryVoice').selectOption('leni');
  await host.locator('#qkCommentaryVoicePreview').tap();
  await host.waitForFunction(()=>speechSynthesis.msgs.some(x=>/Microsoft Leni/.test(x.voice)&&x.text.includes('mitenand')));
  await host.evaluate(()=>{qaSpeechVoices.pop()});
  const before=await host.evaluate(()=>speechSynthesis.msgs.length);
  await host.locator('#qkCommentaryVoicePreview').tap();
  a.match(await host.locator('#qkRaceCommentaryStatus').textContent(),/nicht angeboten/);
  a.equal(await host.evaluate(()=>speechSynthesis.msgs.length),before,'no substitute if Leni is unavailable');
  await host.evaluate(()=>{qaSpeechVoices.push({lang:'de-CH',name:'Microsoft Leni Online (Natural) - German (Switzerland)',localService:false})});
  await host.locator('#qkCommentaryVoice').selectOption('local');
  await host.locator('#qkRaceCommentary').check();
  await host.waitForFunction(()=>speechSynthesis.msgs.some(x=>x.text.startsWith('Grüezi')&&x.lang==='de-CH'&&x.volume===.64));
  a.equal(await host.locator('#qkRaceCommentaryCaption').isVisible(),true);
  await host.locator('#sBots').fill('1');await host.locator('#sGfx').selectOption('1');
  await host.locator('#btnStart').tap();
  await host.waitForFunction(()=>speechSynthesis.msgs.some(x=>/Los geht/.test(x.text)),null,{timeout:12500});
  a.equal(await guest.evaluate(()=>speechSynthesis.msgs.length),0,'no forced guest audio');
  a.equal(await guest.locator('#qkRaceCommentaryRow').isVisible(),false);
  const duel=await host.evaluate(()=>{
    const {s,names}=qaRankFrame,k=s.k.slice().sort((a,b)=>a[6]-b[6]);
    const ids=k.map(x=>x[0]);window.qaRankOverride=ids;
    return {ids,names:ids.map(id=>names.get(id).name)};
  });
  a.equal(duel.ids.length,2);
  await host.waitForTimeout(900);
  await host.evaluate(ids=>{window.qaRankOverride=[ids[1],ids[0]]},duel.ids);
  const expected=await host.waitForFunction(ns=>speechSynthesis.msgs.find(x=>x.text.includes(ns[0])&&x.text.includes(ns[1])&&/überholt/.test(x.text))?.text,duel.names).then(h=>h.jsonValue());
  a.match(expected,/Führungswechsel!/);
  a.equal(await host.locator('#qkRaceCommentaryCaption').textContent(),expected);
  await host.locator('#qkCommentaryVoice').selectOption('leni');
  await host.evaluate(ids=>{window.qaRankOverride=[ids[0],ids[1]]},duel.ids);
  await host.waitForFunction(()=>{
   return qaRankFrame.s.rt>8.5;
  });
  await host.evaluate(ids=>{window.qaRankOverride=[ids[1],ids[0]]},duel.ids);
  const leni=await host.waitForFunction(()=>speechSynthesis.msgs.find(x=>/Microsoft Leni/.test(x.voice)&&/Füehrig|Platz eis/.test(x.text))).then(h=>h.jsonValue());
  assertOnlinePrivacy(leni,duel.names);
  await host.locator('#qkCommentaryVoice').selectOption('local');
  await host.evaluate(()=>{window.qaRankOverride=null;});
  await host.locator('#btnFinish').tap();
  await host.waitForFunction(()=>speechSynthesis.msgs.some(x=>/Rangliste/.test(x.text)),null,{timeout:13500});
  await host.locator('#qkRaceCommentary').uncheck();
  a.equal(await host.locator('#qkRaceCommentaryCaption').isVisible(),false);
  a.deepEqual(err,[]);
  console.log('Host touch: Swiss voice choice, audible test/start/named pass/results, guest stays quiet, disable hides captions.');
 }finally{await b.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
