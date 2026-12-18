const assert=require('node:assert/strict');
const {test}=require('node:test');
const {setTimeout:sleep}=require('node:timers/promises');
const {once}=require('node:events');
const WebSocket=require('ws');
const {createRaceServer}=require('./server.cjs');
const {createEngine}=require('./engine.cjs');
const codec=require('../quizkart-netlite.js');
const key='test-teacher-authorization-24';
const hold=Number(process.env.QK_HOLD_SECONDS)||0;

async function fixture(t){
  const server=createRaceServer({teacherKey:key});
  server.listen(0,'127.0.0.1');await once(server,'listening'); t.after(()=>server.stopRaceServer());
  const origin='http://127.0.0.1:'+server.address().port;
  return {origin,async client(hello,from=origin){
    const ws=new WebSocket(origin.replace(/^http/,'ws')+'/race/v1',{origin:from});
    let messages=[];
    ws.on('message',(d,bin)=>{
      if(bin) {
        const snap=codec.unpack(Uint8Array.from(d).buffer);
        if(snap)messages=messages.filter(x=>x.t!=='s').concat(snap);
      }else{
        const m=JSON.parse(d.toString());
        if(m.t==='s'||m.type==='state')messages=messages.filter(x=>m.t==='s'?x.t!=='s':x.type!=='state');
        messages.push(m);
      }
    });
    const tell=m=>ws.send(JSON.stringify(m));
    const awaitMsg=async(fn,timeout=5000)=>{
      for(const end=Date.now()+timeout;Date.now()<end;){const m=messages.find(fn);if(m)return m;await sleep(20);}
      throw Error('Message not received. Seen: '+JSON.stringify(messages.map(m=>m.t||m.type)));
    };
    await once(ws,'open');if(hello)tell(hello);
    return {ws,tell,awaitMsg};
  }};
}

test('shared engine isolates tracks and supports all items',()=>{
  const a=createEngine(),b=createEngine();
  a.engine.startRace([],4,4,5,a.allowed,10,0);
  for(let i=0;i<420;i++)a.engine.tick(1/60);
  assert.equal(a.engine.phase,'race');
  assert.equal(a.engine.snapshot().tr,5);
  assert.equal(b.engine.snapshot().tr,0);
  assert.equal(a.engine.karts.length,4);
  for(const item of a.allowed){
    assert.ok(a.engine.gmGive('b0',item),item);
    a.engine.useItem(a.engine.karts[0]);a.engine.tick(1/60);
  }
  a.engine.finish();
  assert.equal(a.engine.results.length,4);
});

test('late entrants get a clean kart during countdown and race; bots yield up to 24',()=>{
  const {engine:e,allowed}=createEngine();
  const a=e.addPlayer('Gast 0','player0',()=>{});
  e.startRace([],4,23,3,allowed,10,0);
  const early=e.addPlayer('Gast 1','player1',()=>{});
  assert.ok(e.kart(early.pid));
  assert.equal(e.karts.length,24);
  for(let i=0;i<250;i++)e.tick(1/60);
  const previous=e.kart(a.pid);previous.prog=.4;
  const late=e.addPlayer('Gast 2','player2',()=>{});
  const kart=e.kart(late.pid);
  assert.ok(kart.prog<=0&&kart.item===null&&kart.finishT===null);
  assert.equal(previous.prog,.4);
  e.disconnect(late.pid,late.tag);kart.prog=.2;
  assert.equal(e.addPlayer('Gast 2','player2',()=>{}).pid,late.pid);
  assert.equal(e.kart(late.pid).prog,.2);
  for(let i=3;i<24;i++)e.addPlayer('Gast '+i,'player'+i,()=>{});
  assert.equal(e.karts.every(k=>k.pid),true);
  assert.equal(e.addPlayer('Gast 24','player24',()=>{}).error,'full');
  assert.equal(e.karts.length,24);
});

test('same-origin server: 24 real sockets, guest/teacher reconnect, permissions, quiz engine and results',{timeout:26000+hold*1000},async t=>{
  const {origin,client}=await fixture(t);
  const health=await fetch(origin+'/healthz');assert.deepEqual(await health.json(),{ready:true,protocol:1});
  const page=await (await fetch(origin)).text();
  assert.match(page,/meta name="quizkart-race-server"/);assert.doesNotMatch(page,/unpkg\.com/);
  assert.equal((await fetch(origin+'/race-server/server.cjs')).status,404);
  await assert.rejects(client(null,'https://unapproved.example'));
  const denied=await client({type:'create',key:'not-allowed-a-long-key'});
  await denied.awaitMsg(m=>m.type==='notice');
  const teacher=await client({type:'create',key});
  const {code,secret}=await teacher.awaitMsg(m=>m.type==='ready');
  const enter=i=>({type:'join',code,name:'Gast '+i,token:'guest-key-placeholder-'+i});
  let guests=await Promise.all(Array.from({length:24},(_,i)=>client(enter(i))));
  const welcome=await Promise.all(guests.map(g=>g.awaitMsg(m=>m.t==='welcome')));
  assert.equal(new Set(welcome.map(x=>x.id)).size,24);
  await teacher.awaitMsg(m=>m.type==='state'&&m.players.length===24);
  const extra=await client(enter(24));
  assert.equal((await extra.awaitMsg(m=>m.t==='reject')).reason,'full');
  const duplicate=await client({...enter(0),token:'different-placeholder-token'});
  assert.equal((await duplicate.awaitMsg(m=>m.t==='reject')).reason,'taken');
  const badResume=await client({type:'resume',code,secret:'bad-secret'});
  await badResume.awaitMsg(m=>m.type==='notice');
  teacher.tell({type:'cmd',cmd:'start',args:[[{q:'2+2?',answers:['4','3','5','6']}],4,0,5,['turbo'],5,0,0]});
  const race=await guests[0].awaitMsg(m=>m.t==='s'&&m.ph==='race'&&m.k.length===24,9000);
  assert.equal(race.tr,5);
  const first=welcome[0].id;
  const initial=race.k.find(k=>k[0]===first);
  const closed=once(teacher.ws,'close');teacher.ws.close();await closed;
  const gas=setInterval(()=>guests[0].tell({t:'in',k:1}),100);
  t.after(()=>clearInterval(gas));
  const moved=await guests[0].awaitMsg(m=>m.t==='s'&&m.rt>race.rt+.5&&m.k.some(k=>k[0]===first&&Math.hypot(k[1]-initial[1],k[2]-initial[2])>40),6500);
  assert.ok(moved.rt>0);
  guests[1].tell({type:'cmd',cmd:'finish'});
  await guests[0].awaitMsg(m=>m.t==='s'&&m.ph==='race'&&m.rt>moved.rt+.3);
  const reconnect=once(guests[2].ws,'close');guests[2].ws.terminate();await reconnect;
  guests[2]=await client(enter(2));
  assert.equal((await guests[2].awaitMsg(m=>m.t==='welcome')).id,welcome[2].id);
  const resum=await client({type:'resume',code,secret});
  await resum.awaitMsg(m=>m.type==='ready');
  resum.tell({type:'cmd',cmd:'pause',value:true});
  await guests[0].awaitMsg(m=>m.t==='s'&&m.pause===1);
  resum.tell({type:'cmd',cmd:'pause',value:false});
  await guests[0].awaitMsg(m=>m.t==='s'&&m.pause===0);
  clearInterval(gas);
  if(hold){
    const failures=[];
    for(const [i,g] of guests.entries())g.ws.once('close',()=>failures.push(i));
    const pulse=setInterval(()=>guests.forEach((g,i)=>g.tell({t:'ping',ts:i})),1500);
    try{
      await sleep(hold*1000);
      assert.equal(failures.length,0);
      await Promise.all(guests.map(g=>g.awaitMsg(m=>m.t==='s'&&m.ph==='race'&&m.rt>=hold&&m.k.length===24,7000)));
      console.log('24 real WebSockets, '+hold+' seconds, no unexpected drops.');
    }finally{clearInterval(pulse);}
  }
  resum.tell({type:'cmd',cmd:'finish'});
  await guests[1].awaitMsg(m=>m.t==='res'&&m.list.length===24);
  await resum.awaitMsg(m=>m.type==='state'&&m.results?.length===24);
});

test('item pickup in Power-ups-only gives an allowed item at driving speed; default quiz still stops and asks',()=>{
  const card={q:'2 + 2?',answers:['4','3','5','6']};
  for(const only of [true,false]){
    const {engine:e}=createEngine(), messages=[];
    e.addPlayer('Test','wall-fixture',m=>messages.push(m));
    e.startRace(only?[]:[card],4,0,5,['turbo'],only?0:10,0);
    const k=e.karts[0]; k.v=230;
    e.pickup(k);
    assert.equal(k.state,only?'race':'question');
    assert.equal(k.v,only?230:0);
    assert.equal(k.item,only?'turbo':null);
    assert.equal(messages.some(m=>m.t==='q'),!only);
    assert.equal(e.qCooldown,only?0:10);
  }
});
