'use strict';
const assert=require('node:assert/strict');
const {test}=require('node:test');
const {once}=require('node:events');
const {setTimeout:sleep}=require('node:timers/promises');
const WebSocket=require('ws');
const {createRaceServer}=require('./server.cjs');
const codec=require('../quizkart-netlite.js');

test('24-seat server tournament: 6 isolated groups, crossed duels, growing losers and one champion',{timeout:35000},async t=>{
 const key='test-tournament-teacher-key';const server=createRaceServer({teacherKey:key});
 server.listen(0,'127.0.0.1');await once(server,'listening');t.after(()=>server.stopRaceServer());
 const origin='http://127.0.0.1:'+server.address().port;
 async function enter(m){
   const ws=new WebSocket(origin.replace(/^http/,'ws')+'/race/v1',{origin});
   const store={};
   ws.on('message',(bytes,bin)=>{
     const payload=bin?codec.unpack(Uint8Array.from(bytes).buffer):JSON.parse(bytes.toString());
     if(payload)store[payload.t||payload.type]=payload;
   });
   await once(ws,'open');
   const tell=event=>ws.send(JSON.stringify(event));
   const until=async(fn,ms=6000)=>{
     for(const end=Date.now()+ms;Date.now()<end;){if(fn(store))return store;await sleep(15);}
     throw Error('Tournament event not received: '+JSON.stringify(Object.keys(store)));
   };
   tell(m);return {ws,tell,until,store};
 }
 const teacher=await enter({type:'create',key});
 const {ready:{code,secret}}=await teacher.until(s=>s.ready);
 const hello=i=>({type:'join',code,name:'Test '+(i+1),token:'tournament-test-player-'+i});
 const guests=await Promise.all(Array.from({length:24},(_,i)=>enter(hello(i))));
 const seats=await Promise.all(guests.map(g=>g.until(s=>s.welcome)));
 assert.equal(new Set(seats.map(s=>s.welcome.id)).size,24);
 teacher.tell({type:'cmd',cmd:'tournamentStart',args:[[],4,0,5,['turbo'],0,0,1]});
 let meta=(await teacher.until(s=>s.state?.tournament?.matches.length===6)).state.tournament;
 assert.equal(meta.stage,'Gruppenphase');
 assert.deepEqual(meta.matches.map(m=>m.players.length),[4,4,4,4,4,4]);
 await Promise.all(guests.map(g=>g.until(s=>s.s?.ph==='countdown'&&s.s.k.length===4&&s.qkTournament?.label.startsWith('Gruppe'))));
 assert.equal(guests[0].store.s.tr,5);
 assert.notDeepEqual(guests[0].store.s.k.map(k=>k[0]),guests[4].store.s.k.map(k=>k[0]));
 // A guest can't force results; pause and clear the teacher socket without losing the room.
 guests[0].tell({type:'cmd',cmd:'finish'});
 const closed=once(teacher.ws,'close');teacher.ws.close();await closed;
 await guests[0].until(s=>s.s?.ph==='race');
 const host=await enter({type:'resume',code,secret});
 await host.until(s=>s.state?.tournament?.stage==='Gruppenphase');
 host.tell({type:'cmd',cmd:'pause',value:true});
 await guests[0].until(s=>s.s?.pause===1);
 host.tell({type:'cmd',cmd:'finish'});
 meta=(await host.until(s=>s.state?.tournament?.canAdvance)).state.tournament;
 const firstA=meta.matches[0].ranking[0], secondB=meta.matches[1].ranking[1];
 const losers=meta.matches.flatMap(m=>m.ranking.slice(2));
 host.tell({type:'cmd',cmd:'tournamentAdvance'});
 meta=(await host.until(s=>s.state?.tournament?.stage==='K.-o.-Runde 1')).state.tournament;
 assert.deepEqual(meta.matches[0].players,[firstA,secondB]);
 assert.deepEqual(meta.matches.at(-1).players.sort(),losers.sort());
 const disqualified=guests.find((g,i)=>g.store.qkTournament?.kind==='losers'||losers.includes('Test '+(i+1)));
 await disqualified.until(s=>s.qkTournament?.kind==='losers'&&s.s?.k.length===12);
 // Rejoin the same race and kart.
 const idx=guests.indexOf(disqualified),previous=disqualified.store.welcome.id;
 const dc=once(disqualified.ws,'close');disqualified.ws.close();await dc;
 const rejoined=await enter(hello(idx));
 const actual=await rejoined.until(s=>s.welcome&&s.s?.k.length===12&&s.qkTournament?.kind==='losers');
 assert.equal(actual.welcome.id,previous);
 // 12 -> 6 -> 3 -> 2 -> 1. Three drivers produce one bye.
 for(let round=1;round<=4;round++){
   host.tell({type:'cmd',cmd:'finish'});
   const done=(await host.until(s=>s.state?.tournament?.canAdvance)).state.tournament;
   if(round===3)assert.ok(done.matches.some(m=>m.label.startsWith('Freilos')));
   if(round===4)assert.equal(done.stage,'Finale');
   host.tell({type:'cmd',cmd:'tournamentAdvance'});
   await host.until(s=>s.state?.tournament?.stage!==done.stage&&!s.state.tournament.canAdvance);
 }
 const finish=(await host.until(s=>s.state?.tournament?.champion)).state.tournament;
 assert.match(finish.champion,/^Test \d+$/);
 assert.equal(finish.matches.at(-1).players.length,23);
 host.tell({type:'cmd',cmd:'lobby'});
 await host.until(s=>s.state?.tournament===null);
 await rejoined.until(s=>s.s?.ph==='lobby');
});
