const {test}=require('node:test'),assert=require('node:assert/strict');
const {tracker,chooseVoice,messageFor}=require('../quizkart-commentary.js');
const kart=(id,place,lap=1,state=0,flags=0,height=0)=>{
  const a=Array(21).fill(0);Object.assign(a,{0:id,4:state,5:flags,6:place,7:lap,20:height});return a;
};
const snap=(ph,rt, k=[],more={})=>({ph,rt,k,laps:3,...more});
test('local Schweizer Hochdeutsch is preferred; German fallback does not use a remote voice',()=>{
  const ch={lang:'de_CH',name:'localCH',localService:true};
  const de={lang:'de-DE',localService:true,name:'localDE'};
  const online={lang:'de-CH',localService:false,name:'onlineCH'};
  assert.equal(chooseVoice([online,de,ch]),ch);
  assert.equal(chooseVoice([online,de]),de);
  assert.equal(chooseVoice([online]),null);
});
test('ordinary race events, steady leader and one finish',()=>{
  const t=tracker();
  assert.equal(t(snap('countdown',0)),null);
  assert.equal(t(snap('race',.1,[kart('a',1),kart('b',2)])),'start');
  assert.equal(t(snap('race',7,[kart('b',1),kart('a',2)])),null);
  assert.deepEqual(t(snap('race',8,[kart('b',1),kart('a',2)])),{kind:'lead',id:'b',from:'a'});
  assert.deepEqual(t(snap('race',9,[kart('b',1,3),kart('a',2)])),{kind:'finalLap',id:'b'});
  assert.deepEqual(t(snap('race',15,[kart('b',1,3,5),kart('a',2)])),{kind:'finish',id:'b'});
  assert.equal(t(snap('race',16,[kart('b',1,3,5),kart('a',2,3,5)])),null);
  assert.equal(t(snap('results',17)),'done');
  assert.equal(t(snap('results',17)),null);
});
test('switching on in mid-race does not announce a false start; highlights respect pause',()=>{
  const t=tracker(),a=kart('a',1),boost=kart('a',1,1,0,1),air=kart('a',1,1,0,1,40);
  assert.equal(t(snap('race',6,[a])),null);
  assert.equal(t(snap('race',6,[boost],{pause:1})),null);
  assert.equal(t(snap('race',7,[boost])),'turbo');
  assert.deepEqual(t(snap('race',8,[air])),'flight');
  assert.equal(t(snap('race',9,[air],{tl:15})),'lastSeconds');
  assert.equal(t(snap('race',10,[air],{tl:14})),null);
});
test('temporary timing flickers and a leader dropping out are not narrated as passes',()=>{
  const t=tracker();
  assert.equal(t(snap('race',.1,[kart('a',1),kart('b',2)])),'start');
  assert.equal(t(snap('race',4,[kart('b',1),kart('a',2)])),null);
  assert.equal(t(snap('race',4.2,[kart('a',1),kart('b',2)])),null);
  assert.equal(t(snap('race',5,[kart('b',1),kart('a',2,1,0,8)])),null);
  assert.equal(t(snap('race',6,[kart('b',1),kart('a',2,1,0,8)])),null);
  assert.equal(t(snap('race',8,[kart('a',1),kart('b',2)])),null);
  assert.deepEqual(t(snap('race',8.8,[kart('a',1),kart('b',2)])),{kind:'lead',id:'a',from:'b'});
});
test('exact names from the on-screen roster, generic fallbacks, and a one-percent spoken roll',()=>{
  const names=new Map([['a',{name:'Zoë'}],['b',{name:'Luca⚡'}],['bad',{name:'LickMyBalls'}]]);
  const event={kind:'lead',id:'a',from:'b'}, first=messageFor(event,names,0,()=>.01);
  assert.equal(first,'Führungswechsel! Zoë überholt Luca und übernimmt Platz eins.');
  assert.equal(messageFor(event,names,0,()=>.009),first+' Adrian, tue bitte besser ufpasse!');
  assert.equal(messageFor(event,names,0,()=>0,false),first);
  assert.doesNotMatch(messageFor('test',names,0,()=>0),/Adrian/);
  assert.doesNotMatch(messageFor({kind:'lead',id:'bad',from:'a'},names,0,()=>.9),/LickMyBalls/);
  assert.equal(new Set(Array.from({length:5},(_,i)=>messageFor(event,names,i,()=>.1))).size,5);
  const hits=Array.from({length:1000},(_,i)=>messageFor('start',names,0,()=>i/1000)).filter(x=>x.includes('Adrian'));
  assert.equal(hits.length,10);
});

test('Leni mode matches her exact Swiss voice; Zurich speech comes from fixed lines only',()=>{
  const {leniVoice,dialectMessage}=require('../quizkart-commentary.js');
  const leni={lang:'de-CH',name:'Microsoft Leni Online (Natural) - German (Switzerland)',localService:false};
  const local={lang:'de-CH',name:'Schweizer Teststimme',localService:true};
  const wrong={lang:'de-DE',name:leni.name,localService:false};
  assert.equal(leniVoice([local,wrong,leni]),leni);
  assert.equal(leniVoice([local,wrong]),null);
  assert.match(dialectMessage('lead',0,.99),/Füehrigswechsel/);
  assert.doesNotMatch(dialectMessage('test',0,0),/Adrian/);
  assert.match(dialectMessage('lead',0,.009),/Adrian, tue bitte besser ufpasse!$/);
});
