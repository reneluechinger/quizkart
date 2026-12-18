/* Quiz Kart tournament seeding; pure and shared by browser and Node. */
(function (root, factory) {
  'use strict';
  const bracket = Object.freeze(factory());
  if (typeof module === 'object' && module.exports) module.exports=bracket;
  else root.QuizKartTournamentBracket=bracket;
})(globalThis, function () {
  'use strict';
  function groupPlayers(ids) {
    if (!Array.isArray(ids) || ids.length < 4 || ids.length > 24 || new Set(ids).size !== ids.length)
      throw new RangeError('Tournament needs 4–24 unique players.');
    const groups=Math.ceil(ids.length/4);
    const smaller=Math.floor(ids.length/groups), extra=ids.length%groups;
    let start=0;
    return Array.from({length:groups},(_,i)=>{
      const end=start+smaller+(i<extra?1:0), group=ids.slice(start,end);
      start=end;
      return group;
    });
  }

  function firstDuels(groupRankings) {
    const count=groupRankings.length;
    if(!count || groupRankings.some(g=>!Array.isArray(g)||g.length<2))
      throw new RangeError('At least two ranked players per group are required.');
    const top=groupRankings.flatMap(g=>g.slice(0,2));
    if(new Set(top).size!==top.length) throw new RangeError('Qualified player listed twice.');
    if(count===1) return [top];
    const duels=[];
    const pairLimit=count%2===0?count:count-3;
    for(let i=0;i<pairLimit;i+=2) {
      duels.push([groupRankings[i][0],groupRankings[i+1][1]]);
      duels.push([groupRankings[i+1][0],groupRankings[i][1]]);
    }
    if(pairLimit<count)
      for(let i=0;i<3;i++) duels.push([
        groupRankings[pairLimit+i][0],groupRankings[pairLimit+(i+1)%3][1]
      ]);
    return duels;
  }

  const read=(collection,id,fallback)=>{
    const value=collection instanceof Map ? collection.get(id)
      : collection && Object.hasOwn(collection,id) ? collection[id] : undefined;
    return Number.isFinite(value)?value:fallback;
  };

  // <2 survivors means the next round does not exist; caller crowns the sole survivor.
  // seeds: lower = better (1 for group winner, 2 for runner-up; fractional order also works).
  // byeCounts: caller increments the count after awarding a solo entry. No mutation here.
  function nextDuels(survivorIds, seeds, byeCounts) {
    if(survivorIds.length<2) return [];
    const players=survivorIds.slice();
    let bye=[];
    if(players.length%2){
      let best=0;
      for(let i=1;i<players.length;i++){
        const a=players[i], b=players[best], ac=read(byeCounts,a,0), bc=read(byeCounts,b,0);
        if(ac<bc || (ac===bc && read(seeds,a,Infinity)<read(seeds,b,Infinity)))best=i;
      }
      bye=[players.splice(best,1)];
    }
    const duels=[];
    for(let i=0;i<players.length;i+=2)duels.push(players.slice(i,i+2));
    return duels.concat(bye);
  }

  return {groupPlayers,firstDuels,nextDuels};
});
