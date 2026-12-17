const test=require('node:test'),assert=require('node:assert/strict');
const {isFresh,playhead,fraction,switchedEpoch}=require('../quizkart-render-sync.js');

test('adaptive delay temporarily holds but cannot replay rendered time',()=>{
  const client={};
  assert.equal(playhead(client,149,50,150),149);
  assert.equal(playhead(client,144,50,240),149);
  assert.equal(playhead(client,159,50,240),159);
});
test('when empty between packets, latest authoritative snapshot is the upper bound',()=>{
  const client={};
  assert.equal(playhead(client,220,50,150),150);
  assert.equal(playhead(client,260,50,150),150);
  assert.equal(playhead(client,142,50,240),150);
  assert.equal(playhead(client,155,50,240),155);
});
test('track lifecycle can initialise an independent clock and prune old history',()=>{
  const client={};
  playhead(client,190,80,230);
  assert.equal(playhead(client,193,210,270),210);
  client.qkDrawTime=null;
  assert.equal(playhead(client,12,8,30),12);
});
test('numbered packets are strictly ordered; local unnumbered packets and new sessions work',()=>{
  assert.equal(isFresh(900,200),false);
  assert.equal(isFresh(900,900),false);
  assert.equal(isFresh(900,901),true);
  assert.equal(isFresh(900,undefined),true);
  assert.equal(isFresh(undefined,1),true);
  assert.equal(isFresh(undefined,NaN),false);
});
test('burst pairs converge continuously; monotonic playhead does not forbid real reverse driving',()=>{
  const client={};
  assert.equal(fraction(playhead(client,104.5,100,105),100,105),0.9);
  const aX=60,bX=40;
  assert.equal(aX+(bX-aX)*fraction(104.5,100,105),42);
  assert.equal(aX+(bX-aX)*fraction(105,100,105),40);
  assert.equal(fraction(105,105,105),1);
});
test('host epoch still denotes deliberate teleport, respawn or hit',()=>{
  const before=[]; before[12]=0;
  const after=[]; after[12]=1;
  assert.equal(switchedEpoch(before,after),true);
  assert.equal(switchedEpoch(before,[]),false);
});
