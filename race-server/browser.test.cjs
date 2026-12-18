// Real WebSocket path (no PeerJS mocks). Set CHROME_PATH and make playwright-core available.
const assert=require('node:assert/strict');
const {once}=require('node:events');
const {chromium}=require('playwright-core');
const {createRaceServer}=require('./server.cjs');
const key='test-key-browser-racing-2026';
(async()=>{
  const server=createRaceServer({teacherKey:key});
  server.listen(0,'127.0.0.1');await once(server,'listening');
  const base='http://127.0.0.1:'+server.address().port;
  let browser;
  try{
    browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader']});
    const context=await browser.newContext({viewport:{width:1024,height:768},hasTouch:true});
    await context.addInitScript(mode=>{if(/^https?:/.test(location.protocol))localStorage.setItem('quizkart-3d',mode&&new URLSearchParams(location.search).has('room')?'1':'0');},process.env.QK_RACE_3D==='1');
    const exceptions=[];
    const install=page=>page.on('pageerror',e=>exceptions.push(e.message));
    if(process.env.QK_POWER_ONLY==='1'){
      const soloContext=await browser.newContext({viewport:{width:1024,height:768}});
      await soloContext.addInitScript(()=>localStorage.setItem('quizkart-3d','0'));
      const solo=await soloContext.newPage();install(solo);
      await solo.goto(base);await solo.locator('#btnSolo').click();
      await solo.locator('#sTrack').selectOption('5');await solo.locator('#sBots').fill('1');
      await solo.locator('#sFreq').selectOption('0');
      await solo.locator('#btnStart').click();
      await solo.keyboard.down('ArrowUp');
      try {
        await solo.waitForFunction(()=>document.querySelector('#qBox.hidden')&&!document.querySelector('#itemHint').textContent.includes('leer'),null,{timeout:14000});
      } finally { await solo.keyboard.up('ArrowUp'); }
      await soloContext.close();
      console.log('Power-ups-only: solo gate pickup, no question.');
    }
    const host=await context.newPage();install(host);
    await host.goto(base);await host.locator('#btnHost').click();
    await host.getByLabel('Lehrpersonen-Schlüssel').fill(key);
    await host.getByRole('button',{name:'Rennraum öffnen'}).click();
    await host.waitForFunction(()=>document.querySelector('#pStatus').textContent.includes('Rennserver bereit'));
    const code=(await host.locator('#pCode').textContent()).trim();
    const guest=await context.newPage();install(guest);
    let sockets=0;guest.on('websocket',w=>{if(w.url().endsWith('/race/v1'))sockets++;});
    const record=new Map();
    guest.on('websocket',w=>w.on('framereceived',({payload})=>{
      if(Buffer.isBuffer(payload)){
        const codec=require('../quizkart-netlite.js');
        const s=codec.unpack(Uint8Array.from(payload).buffer);if(s)record.set('s',s);
      }else{let m;try{m=JSON.parse(payload);}catch{return;}record.set(m.t,m);}
    }));
    await guest.goto(base+'/?room='+code);
    await guest.waitForFunction(code=>document.querySelector('#inCode').value===code,code);
    await guest.locator('#inName').fill('Testname');
    await guest.locator('#btnJoin').click();
    await host.waitForFunction(()=>document.querySelector('#pCount').textContent==='1');
    await host.locator('#sTrack').selectOption('5');
    await host.locator('#sBots').fill('4');
    await host.locator('#sSet').selectOption('quizbank:allgemeinwissen-3os');
    if(process.env.QK_POWER_ONLY==='1'){
      await host.getByLabel('Quiz und Power-ups').selectOption({label:'Nur Power-ups (ohne Fragen)'});
      assert.equal(await host.locator('#sSet').isDisabled(),true);
      await host.locator('#sFreq').selectOption('10');
      assert.equal(await host.locator('#sSet').inputValue(),'quizbank:allgemeinwissen-3os');
      await host.locator('#sFreq').selectOption('0');
    }
    await host.locator('#btnStart').click();
    try {await guest.waitForFunction(()=>!document.querySelector('#qkTop3').hidden,null,{timeout:25000});}
    catch(e){console.error('Race view',record.get('s')?.ph,record.get('s')?.rt,await guest.locator('#overlay').textContent(),exceptions);throw e;}
    const id=record.get('welcome').id;
    assert.equal(record.get('s').tr,5);
    assert.equal(record.get('s').k.length,5);
    if(process.env.QK_POWER_ONLY==='1'){
      await guest.evaluate(()=>document.activeElement?.blur());
      await guest.keyboard.down('ArrowUp');
      try {
        await guest.waitForFunction(()=>document.querySelector('#qBox.hidden')&&!document.querySelector('#itemHint').textContent.includes('leer'),null,{timeout:14000});
      } finally { await guest.keyboard.up('ArrowUp'); }
      assert.ok(!record.has('q'));
      console.log('Power-ups-only: actual gate pickup while driving; no question on real WebSocket.');
    }
    const late=await context.newPage();install(late);
    await late.goto(base+'/?room='+code);
    await late.locator('#inName').fill('Spätstart');
    await late.locator('#btnJoin').click();
    await host.waitForFunction(()=>document.querySelector('#pCount').textContent==='2');
    await late.waitForFunction(()=>!document.querySelector('#hud').classList.contains('hidden'));
    assert.doesNotMatch(await late.locator('body').innerText(),/Du schaust zu/);
    assert.equal(record.get('s').k.length,6);
    await late.close();
    const prev=record.get('s').rt;
    await host.locator('#btnPause').click();
    await host.waitForFunction(()=>document.querySelector('#btnPause').textContent.includes('Weiter'));
    assert.equal(record.get('s').pause,1);
    await host.locator('#btnPause').click();
    await host.waitForFunction(()=>document.querySelector('#btnPause').textContent.includes('Pause'));
    await guest.evaluate(()=>document.activeElement?.blur());
    await guest.keyboard.down('ArrowUp');
    // Navigate the teacher tab away. Its socket disappears, the server keeps advancing time.
    await host.goto('about:blank');
    await guest.waitForTimeout(900);
    await guest.keyboard.up('ArrowUp');
    assert.ok(record.get('s').rt>prev+.5);
    await host.goto(base);await host.locator('#btnHost').click();
    await host.waitForFunction(code=>document.querySelector('#pCode').textContent.trim()===code,code);
    assert.equal((await host.locator('#pCode').textContent()).trim(),code);
    // Force a guest transport loss only. Native reload/rejoin must keep kart identity.
    await guest.evaluate(()=>{
      // A browser reload closes the socket; preserve the game's normal auto-rejoin flag.
      sessionStorage.setItem('qk-auto','1'); window.location.reload();
    });
    const deadline=Date.now()+10000;
    while(sockets<2 && Date.now()<deadline)await new Promise(r=>setTimeout(r,50));
    await guest.waitForFunction(()=>!document.querySelector('#qkTop3').hidden,null,{timeout:10000});
    assert.equal(record.get('welcome').id,id);
    await host.locator('#btnFinish').click();
    await guest.waitForFunction(()=>document.querySelector('#overlay').textContent.includes('Testname'),null,{timeout:12000});
    assert.deepEqual(exceptions,[]);
    console.log('Real browser: teacher key, invite link, 5 karts, Top 3, pause, no teacher tab, teacher/guest rejoin, results.');
  }finally{await browser?.close();await server.stopRaceServer();}
})().catch(e=>{console.error(e);process.exitCode=1;});
