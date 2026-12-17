/* Rank display only: uses the existing authoritative snapshot and roster. */
(function(root) {
  'use strict';
  function leaders(snapshot, roster, myId) {
    if(snapshot?.ph!=='race'||!Array.isArray(snapshot.k)||!(roster?.karts instanceof Map))return [];
    const byPlace=[null,null,null];
    for(const k of snapshot.k){
      if(!Array.isArray(k)||!Number.isInteger(k[6])||k[6]<1||k[6]>3||byPlace[k[6]-1])continue;
      const own=k[0]===myId;
      const name=own?'Du':roster.karts.get(k[0])?.name;
      if(typeof name==='string'&&name.trim())byPlace[k[6]-1]={rank:k[6],name,own};
    }
    return byPlace.filter(Boolean);
  }
  let node, last='';
  function update(snapshot, roster, myId) {
    if(!node)node=document.getElementById('qkTop3');
    if(!node)return;
    const rows=leaders(snapshot,roster,myId), signature=JSON.stringify(rows);
    if(signature===last)return;
    last=signature;
    node.hidden=!rows.length;
    for(const item of node.querySelectorAll('[data-qk-rank]')){
      const row=rows.find(x=>x.rank===Number(item.dataset.qkRank));
      item.hidden=!row;
      item.classList.toggle('qk-top-own',!!row?.own);
      item.querySelector('span:nth-child(2)').textContent=row?.name||'';
    }
  }
  const api=Object.freeze({leaders,update});
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.QuizKartTop3=api;
})(globalThis);
