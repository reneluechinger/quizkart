
/* Adaptive browser LAN pacing. No new wire fields or gameplay changes. */
((root,factory)=>{
  const api=factory(root.location?.search||'');
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.QuizKartLanPacing=api;
})(globalThis, search=>{
  'use strict';
  const params=new URLSearchParams(search);
  const enabled=params.get('qklan')!=='legacy';
  const hostLight=params.get('v')==='sparmodus'||params.get('qkhost')==='light';
  const limits=Object.freeze({snapshotFast:4096,snapshotReliable:8192,positionFast:144,positionReliable:2048});
  // Each peer has an independent queue. Never retain stale packets for retry.
  const queues=new WeakMap();
  function congested(channel,kind){
    if(!enabled||!channel)return false;
    const bytes=Number(channel.bufferedAmount)||0;
    const high=limits[kind];
    if(!high)return false;
    if(bytes===0&&!queues.has(channel))return false;
    let state=queues.get(channel);
    if(!state){state={blocked:false,pressure:0};queues.set(channel,state);}
    // After repeated queueing, keep at most one or two recent frames in flight.
    const fast=kind==='snapshotFast'||kind==='positionFast';
    const threshold=fast&&state.pressure>=3?high/2:high;
    if(bytes>=threshold){
      state.blocked=true;state.pressure=6;
    }else if(bytes<=threshold/4){
      state.blocked=false;
      state.pressure=Math.max(0,state.pressure-1);
    }else if(fast)state.pressure=Math.min(6,state.pressure+1);
    return state.blocked;
  }
  function snapshotPeriod(peers,engine,normal){
    if(!enabled||!peers||engine.qkSentPhase!==engine.phase||
       engine.qkSentPause!==!!engine.paused)return normal;
    return engine.paused||engine.phase==='lobby'||engine.phase==='results' ? .25 : normal;
  }
  function reportPeriod(snapshot){
    // Observer rows and CPU karts do not drive upload contention.
    if(!enabled||snapshot?.ph!=='race'||!Array.isArray(snapshot.k))return .05;
    let online=0;
    for(const row of snapshot.k){
      if((row[5]&24)===0&&++online>=15)return 1/12;
    }
    return .05;
  }
  function hostFrameInterval(solo){
    // Only the teacher's local preview. Timer/physics/snapshot cadence are separate.
    return !solo&&hostLight ? 1000/15 : 0;
  }
  return Object.freeze({enabled,limits,snapshotPeriod,congested,reportPeriod,hostFrameInterval});
});

