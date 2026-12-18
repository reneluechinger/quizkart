const {test}=require('node:test'),assert=require('node:assert/strict');
const {tracker,chooseVoice}=require('../quizkart-commentary.js');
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
  assert.equal(t(snap('race',8,[kart('b',1),kart('a',2)])),'lead');
  assert.equal(t(snap('race',9,[kart('b',1,3),kart('a',2)])),'finalLap');
  assert.equal(t(snap('race',15,[kart('b',1,3,5),kart('a',2)])),'finish');
  assert.equal(t(snap('race',16,[kart('b',1,3,5),kart('a',2,3,5)])),null);
  assert.equal(t(snap('results',17)),'done');
  assert.equal(t(snap('results',17)),null);
});
test('switching on in mid-race does not announce a false start; highlights respect pause',()=>{
  const t=tracker(),a=kart('a',1),boost=kart('a',1,1,0,1),air=kart('a',1,1,0,1,40);
  assert.equal(t(snap('race',6,[a])),null);
  assert.equal(t(snap('race',6,[boost],{pause:1})),null);
  assert.equal(t(snap('race',7,[boost])),'turbo');
  assert.equal(t(snap('race',8,[air])),'flight');
  assert.equal(t(snap('race',9,[air],{tl:15})),'lastSeconds');
  assert.equal(t(snap('race',10,[air],{tl:14})),null);
});
