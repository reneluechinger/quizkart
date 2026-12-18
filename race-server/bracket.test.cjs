const test=require('node:test'), assert=require('node:assert/strict');
const {groupPlayers,firstDuels,nextDuels}=require('../quizkart-tournament-bracket.js');
const ids=n=>Array.from({length:n},(_,i)=>i+1);
test('balanced deterministic assignment for each supported player count',()=>{
  for(let n=4;n<=24;n++){
    const players=ids(n), groups=groupPlayers(players), sizes=groups.map(g=>g.length);
    assert.deepEqual(groups.flat(),players);
    assert.equal(groups.length,Math.ceil(n/4));
    assert.ok(Math.max(...sizes)<=4);
    assert.ok(Math.max(...sizes)-Math.min(...sizes)<=1);
    assert.ok(Math.min(...sizes)>=(n===5?2:3));
  }
  assert.deepEqual([5,6,7].map(n=>groupPlayers(ids(n)).map(g=>g.length)),[[3,2],[3,3],[4,3]]);
  assert.throws(()=>groupPlayers(ids(3))); assert.throws(()=>groupPlayers(ids(25)));
  assert.throws(()=>groupPlayers([1,1,2,3]));
});
test('group winners face external runners-up except when there is just one group',()=>{
  const ranking=Array.from('ABCDEF',g=>[g+'1',g+'2',g+'3']);
  assert.deepEqual(firstDuels(ranking.slice(0,1)),[['A1','A2']]);
  assert.deepEqual(firstDuels(ranking.slice(0,2)),[['A1','B2'],['B1','A2']]);
  assert.deepEqual(firstDuels(ranking.slice(0,3)),[['A1','B2'],['B1','C2'],['C1','A2']]);
  assert.deepEqual(firstDuels(ranking.slice(0,5)),[['A1','B2'],['B1','A2'],['C1','D2'],['D1','E2'],['E1','C2']]);
  assert.equal(firstDuels(ranking).flat().length,12);
});
test('one bye balances prior byes, then prioritizes seed, then bracket order',()=>{
  const seeds=new Map([['b',2],['c',1],['a',1]]);
  assert.deepEqual(nextDuels(['b','c','a'],seeds,new Map()),[['b','a'],['c']]);
  assert.deepEqual(nextDuels(['b','c','a'],seeds,{a:1,c:1}),[['c','a'],['b']]);
  assert.deepEqual(nextDuels(['b','c','a'],seeds,{c:1}),[['b','c'],['a']]);
  assert.deepEqual(nextDuels(['b','c'],seeds,{}),[['b','c']]);
  assert.deepEqual(nextDuels(['c'],seeds,{}),[]);
});
test('all supported tournaments terminate with exactly one winner',()=>{
  for(let n=4;n<=24;n++){
    const rankings=groupPlayers(ids(n)), seeds=new Map(), byes=new Map();
    rankings.forEach(g=>{seeds.set(g[0],1);seeds.set(g[1],2);});
    let duels=firstDuels(rankings), winner=null, rounds=0;
    while(duels.length){
      const survivors=duels.map(d=>{if(d.length===1)byes.set(d[0],(byes.get(d[0])||0)+1);return d[0];});
      if(survivors.length===1)winner=survivors[0];
      duels=nextDuels(survivors,seeds,byes);
      assert.ok(++rounds<=4);
    }
    assert.ok(winner>=1 && winner<=n);
  }
});
