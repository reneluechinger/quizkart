/* Rainbow Road (Mario Kart 64) — Kenta Nagata; MIDI arrangement by Edgewurth. */
(function(root){
  'use strict';
  function attach(synth, sound, doc=document, makeAudio=()=>new Audio()){
    let audio, mediaGain, mediaContext, volume=1, wanted=false, pending=false, blocked=false, failed=false;
    const legacyStart=synth.start.bind(synth), legacyStop=synth.stop.bind(synth);
    const enabled=()=>synth.on&&sound.on&&!doc.hidden;
    function applyVolume(){
      if(!audio)return;
      audio.muted=volume===0;
      if(mediaGain){mediaGain.gain.value=volume;return;}
      try{audio.volume=volume;if(Math.abs(audio.volume-volume)<.002)return;}catch{}
      // Some mobile browsers reserve the element's volume for system buttons.
      try{
        mediaContext=synth.ctx?.();
        if(!mediaContext?.createMediaElementSource)return;
        const gain=mediaContext.createGain();
        const source=mediaContext.createMediaElementSource(audio);
        gain.gain.value=volume;source.connect(gain);gain.connect(mediaContext.destination);
        mediaGain=gain;
        if(mediaContext.state==='suspended')mediaContext.resume()?.catch(()=>{});
      }catch{}
    }
    synth.setVolume=value=>{
      if(typeof value!=='number'||!Number.isFinite(value))return;
      volume=Math.max(0,Math.min(1,value));synth.qkMusicVolume=volume;
      applyVolume();
      if(failed&&synth.playing&&synth.master)synth.master.gain.value=.028*volume;
    };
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
          applyVolume();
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
      if(!wanted||!enabled())return;
      if(mediaContext?.state==='suspended')try{mediaContext.resume()?.catch(()=>{});}catch{}
      if(blocked){blocked=false;play();}
    }
    doc.addEventListener('pointerdown',gesture,{passive:true});
    doc.addEventListener('keydown',gesture);
  }
  if(typeof module==='object'&&module.exports)module.exports={attach};
  else root.QuizKartRaceMusic={attach};
})(globalThis);
