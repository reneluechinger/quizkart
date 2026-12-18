const test=require('node:test'),a=require('node:assert/strict');
const p=require('../quizkart-lan-pacing.js');
const rows=n=>Array.from({length:n},()=>[0,0,0,0,0,0]);
test('full classrooms pace only position hints, not lobbies or bot races',()=>{
  a.equal(p.reportPeriod({ph:'race',k:rows(14)}),.05);
  a.equal(p.reportPeriod({ph:'race',k:rows(15)}),1/12);
  a.equal(p.reportPeriod({ph:'race',k:rows(24)}),1/12);
  const k=rows(24);k.slice(5,14).forEach(r=>r[5]=16);k[14][5]=8;
  a.equal(p.reportPeriod({ph:'race',k}),.05);
  a.equal(p.reportPeriod({ph:'lobby',k:rows(24)}),.05);
});
test('catch queued position hints early without blocking an unsupported channel',()=>{
  for(const [kind,limit] of Object.entries(p.limits)){
    a.equal(p.congested(undefined,kind),false);
    a.equal(p.congested({bufferedAmount:limit-1},kind),false);
    a.equal(p.congested({bufferedAmount:limit},kind),true);
  }
});
