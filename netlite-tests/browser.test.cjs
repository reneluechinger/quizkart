/*
  Run against a local checkout. Set CHROME_PATH to a Chromium executable, or
  install @sparticuz/chromium and omit it. PeerJS transport is mocked in-page;
  buttons, simulation, renderer, fast-path dispatch and client decoding are real.
*/
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const repo = path.join(__dirname, '..');
const legacy = process.env.QK_LEGACY_HTML ? fs.readFileSync(process.env.QK_LEGACY_HTML) :
  execFileSync('git', ['show', '0d873adfb636e0b74a696aeb119b9d50ae9cf8c6:index.html'], {cwd:repo,maxBuffer:2e6});
const CLASSROOM = process.env.QK_CLASSROOM === '1';
const KARTS = CLASSROOM ? 24 : 20;
const patched = fs.readFileSync(path.join(repo,'index.html'));
const codec = fs.readFileSync(path.join(repo,'quizkart-netlite.js'));
const mock = String.raw`
window.netProbe={send:[],receive:[],ctl:[]};
let i=0;
const channels=new BroadcastChannel('qk-test');
const connections=new Map();
const peers=new Map();
netProbe.peerIds=()=>[...peers.keys()];
const peerId=()=>crypto.randomUUID();
function wire(event){channels.postMessage(event);}
class Emitter {
  listeners=new Map();
  on(e,fn){if(!this.listeners.has(e))this.listeners.set(e,[]);this.listeners.get(e).push(fn);return this;}
  emit(e,...args){for(const f of this.listeners.get(e)||[])f(...args);}
}
class Link extends Emitter{
  open=false;
  dataChannel={bufferedAmount:0};
  constructor(id,metadata){
    super();this.id=id;this.metadata=metadata;connections.set(id,this);
    this.peerConnection={createDataChannel:(name,options)=>{
      if(new URLSearchParams(location.search).has('nofast')) throw Error('fast channel disabled in fixture');
      const fast={
        readyState:'connecting',bufferedAmount:0,
        send:d=>{if(fast.readyState!=='open')throw Error('channel not open');netProbe.send.push({id,d});wire({e:'fast',id,d});},
        close(){fast.readyState='closed';fast.onclose?.();}
      };
      this.fast=fast;
      setTimeout(()=>{
        if(fast.readyState==='connecting'){fast.readyState='open';fast.onopen?.();}
      },60);
      return fast;
    }};
  }
  send(d){if(!this.open)throw Error('link not open'); netProbe.ctl.push({dir:'out',id:this.id,t:d?.t});wire({e:'data',id:this.id,d});}
  close(){this.open=false;this.fast?.close();wire({e:'close',id:this.id});this.emit('close');}
}
window.Peer=class Peer extends Emitter {
  constructor(id){super();this.id=typeof id==='string'?id:peerId();peers.set(this.id,this);setTimeout(()=>this.emit('open',this.id),0);}
  connect(to,opts){
    const id=peerId(), c=new Link(id,opts.metadata);
    wire({e:'new',to,id,metadata:opts.metadata});return c;
  }
  destroy(){peers.delete(this.id);this.destroyed=true;}
  reconnect(){}
};
channels.onmessage=({data:m})=>{
  const c=connections.get(m.id);
  if(m.e==='new'&&peers.has(m.to)){
    const l=new Link(m.id,m.metadata);
    peers.get(m.to).emit('connection',l);
    l.open=true;wire({e:'open',id:m.id});l.emit('open');
  }else if(c){
    if(m.e==='open'){c.open=true;c.emit('open');}
    if(m.e==='data'){netProbe.ctl.push({dir:'in',id:m.id,t:m.d?.t});c.emit('data',m.d);}
    if(m.e==='fast'){netProbe.receive.push({id:m.id,d:m.d});c.fast?.onmessage?.({data:m.d});}
    if(m.e==='close'){c.open=false;c.fast?.close();c.emit('close');}
  }
};
`;
const serve=http.createServer((req,res)=>{
  const pathname=new URL(req.url,'http://localhost').pathname;
  const visualFiles={'/quizkart-n64-data.js':'text/javascript','/quizkart-n64.js':'text/javascript','/quizkart-tournament-peer.js':'text/javascript','/quizkart-tournament-bracket.js':'text/javascript','/quizkart-tournament-peer.css':'text/css','/quizkart-wall-contact.js':'text/javascript','/quizkart-race-server.js':'text/javascript','/quizkart-dirt-stadium.js':'text/javascript','/quizkart-render-sync.js':'text/javascript','/quiz-top3.js':'text/javascript','/quiz-top3.css':'text/css','/quizkart-apex.js':'text/javascript','/quizkart-apex.css':'text/css','/quizkart-apex-poster.svg':'image/svg+xml','/quiz-bank.js':'text/javascript','/quiz-bank-data.js':'text/javascript','/quiz-bank.css':'text/css'};
  if(Object.hasOwn(visualFiles,pathname)){
    res.setHeader('Content-Type',visualFiles[pathname]);res.end(fs.readFileSync(path.join(repo,pathname.slice(1))));return;
  }
  if(pathname==='/quizkart-netlite.js'){
    res.setHeader('Content-Type','text/javascript');res.end(codec);return;
  }
  res.setHeader('Content-Type','text/html; charset=utf-8');
  if(pathname==='/fixture'){
    const seam="let _0x348df1=null,_0x1dab76='',_0x333fbe=new Map();";
    const fixture=patched.toString();
    assert.equal(fixture.split(seam).length,2);
    // Test-only seam triggers the actual pickup/answer code, independent of bot physics.
    res.end(fixture.replace(seam,seam+"window.testPickup=()=>{const h=_0x348df1,c=h.karts.find(x=>x.name==='Neu');h.questions=[{q:'Was ist 2+2?',answers:['4','3','6']}];h.decks.delete(c.pid);h.pickup(c);};"));
  }else res.end(pathname==='/old'?legacy:patched);
});
async function run(){
  await new Promise(r=>serve.listen(0,'127.0.0.1',r));
  const base='http://127.0.0.1:'+serve.address().port;
  const mini = !process.env.CHROME_PATH && require('@sparticuz/chromium');
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH || await mini.executablePath(),
    args:[...(mini?mini.args:[]),'--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  try{
    const context=await browser.newContext({viewport:{width:1024,height:800},hasTouch:true});
    await context.addInitScript(()=>localStorage.setItem('quizkart-3d','0'));
    const errors=[];
    await context.route('https://unpkg.com/**', r=>r.fulfill({contentType:'text/javascript',
      body:r.request().url().includes('peerjs')?mock:fs.readFileSync(require.resolve('three'),'utf8')}));
    async function page(url){
      const p=await context.newPage();p.on('pageerror',e=>errors.push(e.message));await p.goto(base+url);return p;
    }
    async function host(url){
      const h=await page(url);
      await h.locator('#btnHost').click();
      await h.waitForFunction(()=>document.querySelector('#pStatus').textContent.includes('bereit')||document.querySelector('#pStatus').textContent.includes('Bereit'));
      return h;
    }
    async function guest(h,url,name) {
      const p=await page(url);
      await p.locator('#inCode').fill((await h.locator('#pCode').textContent()).trim());
      await p.locator('#inName').fill(name);
      await p.locator('#btnJoin').click();
      await h.waitForFunction(name=>document.querySelector('#pPlayers').textContent.includes(name),name);
      return p;
    }
    async function starts(h,bots,track){
      // Lower presentation cost in CI without changing network behavior.
      if(track) await h.locator('#sTrack').selectOption(track);
      await h.locator('#sGfx').selectOption('1');
      await h.locator('#sBots').fill(String(bots));
      await h.locator('#btnStart').click();
    }
    if(process.env.QK_TOURNAMENT==='1'){
      const h=await host('/new');
      const calls=[];
      await h.locator('#qkPeerTournamentMode').check();
      await h.locator('#btnStart').click();
      assert.match(await h.locator('#pRaceMsg').textContent(),/4 bis 24/);
      const players=[];
      for(let i=0;i<9;i++)players.push(await guest(h,'/new','T'+i));
      const lap=async(page,label)=>{
        await page.waitForFunction(label=>!document.querySelector('#qkPeerTournamentBanner').hidden&&
          document.querySelector('#qkPeerTournamentBanner').textContent.includes(label),label);
        return page.evaluate(()=>netProbe.receive.map(({d})=>QuizKartNetLite.readFast(d)).filter(s=>s?.ph==='countdown'||s?.ph==='race').at(-1));
      };
      const latest=async(page,count)=>page.waitForFunction(count=>{
        const s=netProbe.receive.map(({d})=>QuizKartNetLite.readFast(d)).filter(s=>s?.ph==='countdown'||s?.ph==='race').at(-1);
        return s?.k.length===count;
      },count);
      await starts(h,12,'5');
      for(let i=0;i<players.length;i++){
        await lap(players[i],'Gruppe '+String.fromCharCode(65+Math.floor(i/3)));
        await latest(players[i],3);
      }
      const ins=await Promise.all([players[0],players[3],players[6]].map(p=>lap(p,'Gruppe')));
      assert.ok(ins.every(s=>s.tr===5));
      assert.equal(new Set(ins.flatMap(s=>s.k.map(k=>k[0]))).size,9);
      assert.equal(await h.locator('#sTrack').isDisabled(),true);
      const late=await guest(h,'/new','Nachzügler');
      await lap(late,'Loser-Bracket');await latest(late,1);
      for(let n=0;n<4;n++){
        await h.locator('#qkPeerTournamentEnd').click();
        const next=h.locator('#qkPeerTournamentNext');
        await next.waitFor({state:'visible'});
        assert.ok(await next.isEnabled());
        await next.click();
        calls.push(await h.locator('#qkPeerTournamentMatches button').allTextContents());
        if(n===0){assert.equal(calls[n].filter(x=>x.startsWith('Duell')).length,3);await latest(late,4);}
        if(n===1)assert.equal(calls[n].filter(x=>x.startsWith('Freilos')).length,1);
        if(n===2)assert.ok(calls[n].some(x=>x.startsWith('Finale')));
      }
      assert.match(await h.locator('#qkPeerTournamentStatus').textContent(),/gewinnt das Turnier/);
      await late.waitForFunction(()=>document.querySelector('#qkPeerTournamentBanner').textContent.includes('gewinnt das Turnier'));
      await h.locator('#btnStop').click();
      await late.waitForFunction(()=>document.querySelector('#qkPeerTournamentBanner').hidden);
      assert.deepEqual(errors,[]);
      console.log('Peer host: 9 racers in 3 isolated groups, late entrant, 3 cross-duels, loser field, bye, final, champion, lobby reset.');
      return;
    }
    const h=await host('/fixture');
    const p=await guest(h,'/new','Neu');
    const old=await guest(h,'/old','Alt');
    const off=await guest(h,'/new?nofast','Fallback');
    let priorV1Link;
    if (CLASSROOM) {
      const destination=await h.evaluate(()=>netProbe.peerIds()[0]);
      // Use the same peer-open/admission path as the three UI-driven players.
      // Synthetic passengers don't render or drive; one advertises original v1 only.
      priorV1Link=await p.evaluate(destination=>{
        const peer=new Peer(); const links=[];
        for (let i=1;i<=21;i++) {
          const metadata={name:'Klasse '+String(i).padStart(2,'0'),token:crypto.randomUUID(),qkSnap:1};
          if(i!==1) metadata.qkSnapMax=24;
          links.push(peer.connect(destination,{metadata,reliable:true}));
        }
        return links[0].id;
      },destination);
      await h.waitForFunction(()=>document.querySelector('#pCount').textContent.trim()==='24');
      const refusedLink=await p.evaluate(destination=>{
        window.extraJoinReason=null;
        const link=new Peer().connect(destination,{metadata:{name:'Überzählige Person',token:crypto.randomUUID(),qkSnap:1,qkSnapMax:24},reliable:true});
        link.on('data',m=>{if(m?.reason) window.extraJoinReason=m.reason;});return link.id;
      },destination);
      assert.ok(refusedLink);
      await p.waitForFunction(()=>window.extraJoinReason==='full');
      assert.equal((await h.locator('#pCount').textContent()).trim(),'24');
      assert.ok(!(await h.locator('#pPlayers').textContent()).includes('Überzählige Person'));
      await h.locator('#sDrive').click();
      assert.equal(await h.locator('#sDrive').isChecked(),false);
    }
    await starts(h,CLASSROOM?0:17,process.env.QK_TRACK);
    try {await p.waitForFunction(karts=>netProbe.receive.some(({d})=> d instanceof ArrayBuffer &&
      QuizKartNetLite.unpack(d)?.ph==='race' && QuizKartNetLite.unpack(d)?.k.length===karts),KARTS,{timeout:12000});}
    catch(e){
      const diag=pg=>pg.evaluate(()=>({err:document.querySelector('#pRaceMsg').textContent,
        ctl:[...new Set(netProbe.ctl.map(x=>x.dir+':'+x.t))],
        rx:netProbe.receive.slice(-3).map(({d})=>{const x=QuizKartNetLite.readFast(d);return [typeof d,x?.ph,x?.k?.length]}),
        tx:netProbe.send.slice(-5).map(({d})=>{const x=QuizKartNetLite.readFast(d);return [typeof d,x?.ph,x?.k?.length]})}));
      console.log('mixed diagnostics',await diag(h),await diag(p),errors);throw e;
    }
    await old.waitForFunction(karts=>netProbe.receive.some(({d})=> typeof d==='string' &&
      JSON.parse(d).ph==='race' && JSON.parse(d).k.length===karts),KARTS);
    if (CLASSROOM) {
      await p.waitForFunction(id=>netProbe.receive.some(m=>m.id===id&&typeof m.d==='string'&&JSON.parse(m.d).k?.length===24),priorV1Link);
      assert.ok(await p.evaluate(id=>!netProbe.receive.some(m=>m.id===id&&m.d instanceof ArrayBuffer&&QuizKartNetLite.unpack(m.d)?.k.length>20),priorV1Link));
    }
    await p.waitForFunction(()=>!document.querySelector('#qkTop3').hidden &&
      document.querySelectorAll('#qkTop3 li:not([hidden])').length===3);
    assert.deepEqual(await p.locator('#qkTop3 li:not([hidden]) span:first-child').allTextContents(),['1','2','3']);

    try {await off.waitForFunction(()=>netProbe.ctl.some(x=>x.dir==='in'&&x.t==='s'),{},{timeout:3000});}
    catch(e){
      const diag=pg=>pg.evaluate(()=>({ctl:[...new Set(netProbe.ctl.map(x=>x.id.slice(0,4)+':'+x.dir+':'+x.t))],sent:netProbe.send.length,received:netProbe.receive.length,search:location.search}));
      console.log('fallback diagnostics',await diag(h),await diag(off),errors);throw e;
    }
    assert.equal(await off.evaluate(()=>netProbe.receive.length),0);
    const before=await p.evaluate(()=>netProbe.send.length);
    await p.evaluate(()=>document.activeElement?.blur());
    await p.keyboard.down('ArrowUp');
    await p.waitForFunction(n=>netProbe.send.slice(n).some(({d})=>typeof d==='string' && JSON.parse(d).t==='pos' && JSON.parse(d).v>10),before);
    await p.keyboard.up('ArrowUp');

    await h.waitForFunction(()=>netProbe.send.filter(({d})=>d instanceof ArrayBuffer &&
      QuizKartNetLite.unpack(d)?.ph==='race').length>=24);
    // Same sequence number => compare bytes for an identical game simulation state.
    const result=await h.evaluate(karts=>{
      const text=new Map(), binary=new Map();
      for(const {d} of netProbe.send){
        if(typeof d==='string'){
          const s=JSON.parse(d);
          if(s.ph==='race'&&s.k?.length===karts)text.set(s.n,d);
        }else{
          const s=QuizKartNetLite.unpack(d);
          if(s?.ph==='race'&&s.k.length===karts)binary.set(s.n,[s,d.byteLength]);
        }
      }
      return [...binary].flatMap(([n,[s,b]])=> {
        const raw=text.get(n);
        if(!raw)return [];
        const orig=JSON.parse(raw), {k,o,...hdr}=orig;
        return [{exact:JSON.stringify({...hdr,k,o})===JSON.stringify(s),raw:new TextEncoder().encode(raw).length,b}];
      });
    },KARTS);
    assert.ok(result.length>=10);
    assert.ok(result.every(x=>x.exact));
    const totals=result.reduce((acc,x)=>[acc[0]+x.raw,acc[1]+x.b],[0,0]);
    assert.ok(totals[1]<totals[0]*.75);
    console.log(KARTS+' karts, paired race snapshots:',result.length,'JSON bytes:',totals[0], 'binary bytes:',totals[1],
      'reduction:',(100*(1-totals[1]/totals[0])).toFixed(1)+'%');

    await h.locator('#btnPause').click();
    await p.waitForFunction(()=>netProbe.receive.some(({d})=> d instanceof ArrayBuffer && QuizKartNetLite.unpack(d)?.pause===1));
    await h.locator('#btnPause').click();
    await p.waitForFunction(()=>{
      const rx=netProbe.receive.filter(({d})=>d instanceof ArrayBuffer);
      const idx=rx.findIndex(({d})=>QuizKartNetLite.unpack(d)?.pause===1);
      return idx>=0&&rx.slice(idx+1).some(({d})=>QuizKartNetLite.unpack(d)?.pause===0);
    });
    await h.evaluate(()=>testPickup());
    await p.waitForFunction(()=>document.querySelector('#qText').textContent==='Was ist 2+2?' &&
      !document.querySelector('#qBox').classList.contains('hidden'));
    const buttons=await p.locator('#qAnswers button').all();
    for(const b of buttons)if((await b.textContent()).slice(1)==='4'){await b.click();break;}
    await p.waitForFunction(()=>netProbe.ctl.some(x=>x.dir==='in'&&x.t==='qr'));
    assert.ok(await p.evaluate(()=>netProbe.ctl.some(x=>x.dir==='out'&&x.t==='a')));
    await h.locator('#btnFinish').click();
    await p.waitForFunction(()=>netProbe.ctl.some(x=>x.dir==='in'&& /^(res|end|results|finish)$/.test(x.t)));
    await Promise.all([p,old,off,h].map(x=>x.close()));

    // A patched guest does not depend on a patched host.
    const hOld=await host('/old');
    const pNew=await guest(hOld,'/new','NeuAmAltenHost');
    await starts(hOld,1);
    await pNew.waitForFunction(()=>netProbe.receive.some(({d})=>typeof d==='string'&&JSON.parse(d).k?.length===2));
    await pNew.waitForFunction(()=>!document.querySelector('#hud').classList.contains('hidden'));
    await Promise.all([pNew,hOld].map(x=>x.close()));

    const hOff=await host('/new?qknet=legacy');
    const pOff=await guest(hOff,'/new','Rollback');
    await starts(hOff,1);
    await pOff.waitForFunction(()=>netProbe.receive.some(({d})=>typeof d==='string'&&JSON.parse(d).k?.length===2));
    assert.ok(await pOff.evaluate(()=>netProbe.receive.every(({d})=>typeof d==='string')));
    await Promise.all([pOff,hOff].map(x=>x.close()));
    const midHost=await host('/new');
    const early=await guest(midHost,'/new','Frühstart');
    await starts(midHost,23);
    await early.waitForFunction(()=>netProbe.receive.some(({d})=>d instanceof ArrayBuffer&&QuizKartNetLite.unpack(d)?.ph==='race'));
    const late=await guest(midHost,'/new','Spätstart');
    await late.waitForFunction(()=>!document.querySelector('#hud').classList.contains('hidden'));
    assert.doesNotMatch(await late.locator('body').innerText(),/Du schaust zu/);
    await late.waitForFunction(()=>netProbe.receive.some(({d})=>d instanceof ArrayBuffer&&QuizKartNetLite.unpack(d)?.k.length===24));
    const at=await late.evaluate(()=>netProbe.send.length);
    await late.keyboard.down('ArrowUp');
    await late.waitForFunction(n=>netProbe.send.slice(n).some(({d})=>typeof d==='string'&&JSON.parse(d).t==='pos'&&JSON.parse(d).v>10),at);
    await late.keyboard.up('ArrowUp');
    console.log('Late guest drove immediately in a 24-kart race, replacing a bot.');
    assert.deepEqual(errors,[]);
    console.log('Mixed versions in both directions, legacy switch, reliable fallback, acceleration, pause/resume, quiz answer and results passed.');
  }finally{await browser.close();serve.close();}
}
run().catch(e=>{console.error(e);serve.close();process.exitCode=1;});
