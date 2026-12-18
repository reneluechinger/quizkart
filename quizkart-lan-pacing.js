/* Adaptive browser LAN pacing. No new wire fields or gameplay changes. */
((root,factory)=>{
  const api=factory(root.location?.search||'');
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.QuizKartLanPacing=api;
})(globalThis, search=>{
  'use strict';
  const enabled=new URLSearchParams(search).get('qklan')!=='legacy';
  const hostLight=new URLSearchParams(search).get('qkhost')==='light';
  const limits=Object.freeze({snapshotFast:4096,snapshotReliable:8192,positionFast:512,positionReliable:2048});
  function congested(channel,kind){
    return enabled && Number(channel?.bufferedAmount)>=limits[kind];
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
  return Object.freeze({enabled,limits,congested,reportPeriod,hostFrameInterval});
});
