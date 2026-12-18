/* Rainbow Road (Mario Kart 64) — Kenta Nagata; MIDI arrangement by Edgewurth. */
(function(root){
  'use strict';
  function attach(synth, sound, doc=document, makeAudio=()=>new Audio()){
    let audio, wanted=false, pending=false, blocked=false, failed=false;
    const legacyStart=synth.start.bind(synth), legacyStop=synth.stop.bind(synth);
    const enabled=()=>synth.on&&sound.on&&!doc.hidden;
    function fallback(){
      failed=true;
      if(audio)audio.pause();
      if(wanted&&enabled())legacyStart();
    }
    function play(){
      if(!wanted||!enabled()||pending||blocked)return;
      if(failed){legacyStart();return;}
      try{
        if(!audio){
          audio=makeAudio();
          audio.preload='none';
          audio.loop=true;
          audio.src='./quizkart-rainbow-edgewurth.m4a?v=1';
          audio.addEventListener('error',fallback,{once:true});
        }
        if(!audio.paused)return;
        pending=true;
        Promise.resolve(audio.play()).then(()=>{
          if(!wanted||!enabled())audio.pause();
        }).catch(err=>{
          if(err?.name==='NotAllowedError')blocked=true;
          else if(err?.name!=='AbortError')fallback();
        }).finally(()=>{pending=false;});
      }catch(_){pending=false;fallback();}
    }
    synth.start=()=>{wanted=true;play();};
    synth.stop=()=>{wanted=false;if(audio)audio.pause();legacyStop();};
    function gesture(){
      if(!wanted||!enabled()||!blocked)return;
      blocked=false;play();
    }
    doc.addEventListener('pointerdown',gesture,{passive:true});
    doc.addEventListener('keydown',gesture);
  }
  if(typeof module==='object'&&module.exports)module.exports={attach};
  else root.QuizKartRaceMusic={attach};
})(globalThis);
