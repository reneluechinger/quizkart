// Browser check: hosted-mode user controls plus real same-origin WebSockets.
const assert=require('node:assert/strict'), {once}=require('node:events');
const {chromium}=require('playwright-core');
const WebSocket=require('ws');
const {createRaceServer}=require('./server.cjs');
const key='test-browser-tournament-teacher-key';
(async()=>{
 const server=createRaceServer({teacherKey:key}); server.listen(0,'127.0.0.1');await once(server,'listening');
 const base='http://127.0.0.1:'+server.address().port;
 let browser;
 try{
  browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,args:['--no-sandbox']});
  const cx=await browser.newContext({viewport:{width:1024,height:768},hasTouch:true});
  await cx.addInitScript(()=>localStorage.setItem('quizkart-3d','0'));
  const h=await cx.newPage(),g=await cx.newPage(),errs=[];
  for(const p of [h,g])p.on('pageerror',e=>errs.push(e.message));
  await h.goto(base);await h.locator('#btnHost').click();
  await h.getByLabel('Lehrpersonen-Schlüssel').fill(key);
  await h.getByRole('button',{name:'Rennraum öffnen'}).click();
  await h.waitForFunction(()=>document.querySelector('#pStatus').textContent.includes('Rennserver bereit'));
  const code=(await h.locator('#pCode').textContent()).trim();
  await g.goto(base+'/?room='+code);await g.locator('#inName').fill('Browsergast');await g.locator('#btnJoin').click();
  const wss=[];
  for(let i=1;i<=7;i++){
   const ws=new WebSocket(base.replace(/^http/,'ws')+'/race/v1',{origin:base});wss.push(ws);
   await once(ws,'open');ws.send(JSON.stringify({type:'join',code,name:'Gast '+i,token:'tournament-browser-seat-'+i}));
  }
  await h.waitForFunction(()=>document.querySelector('#pCount').textContent.trim()==='8');
  await h.getByLabel(/Turnier · Gruppen/).check();
  await h.locator('#btnStart').click();
  const panel=h.getByRole('region',{name:'Turnierübersicht'});
  await panel.getByText('Gruppenphase',{exact:true}).waitFor();
  await g.waitForFunction(()=>!document.querySelector('#hud').classList.contains('hidden'));
  assert.doesNotMatch(await g.locator('body').innerText(),/Du schaust zu/);
  await h.locator('#btnFinish').click();
  await panel.getByRole('button',{name:'Nächste Runde'}).click();
  await panel.getByText('K.-o.-Runde 1',{exact:true}).waitFor();
  await panel.getByRole('button',{name:/Loser-Bracket/}).click();
  // Watch did not move the guest to another lane; only host camera moved.
  assert.ok(await panel.getByRole('button',{name:/Duell 1/}).isVisible());
  await panel.getByRole('button',{name:/Duell 1/}).click();
  await h.locator('#btnFinish').click();
  await panel.getByRole('button',{name:'Nächste Runde'}).click();
  await panel.getByRole('button',{name:/Finale/}).waitFor();
  await h.locator('#btnFinish').click();
  await panel.getByRole('button',{name:'Turniersieger anzeigen'}).click();
  await panel.getByText(/gewinnt das Turnier/).waitFor();
  await h.locator('#btnStop').click();
  await panel.waitFor({state:'hidden'});
  assert.deepEqual(errs,[]);
  for(const ws of wss)ws.close();
  console.log('Tournament UI: group start, eight participants, guest can race, next round, loser camera, final/champion, back to lobby.');
 }finally{await browser?.close();await server.stopRaceServer();}
})().catch(e=>{console.error(e);process.exitCode=1});
