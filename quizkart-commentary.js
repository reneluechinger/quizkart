/* Host-side, opt-in race commentary. Only existing snapshots are read. */
((root,factory)=>{
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.QuizKartCommentary=api;
})(globalThis,()=>{
  'use strict';
  const lines={
    start:['Los geht’s! Das Rennen ist freigegeben.','Und los! Das Feld ist unterwegs.'],
    lead:['Führungswechsel! Jetzt liegt ein anderes Kart vorne.','Vorne gibt es einen Wechsel. Das Rennen bleibt offen!'],
    finalLap:['Letzte Runde für das führende Kart!','An der Spitze läuft die letzte Runde.'],
    lastSeconds:['Noch fünfzehn Sekunden! Jede Kurve zählt.','Die letzten Sekunden laufen. Jetzt zählt jeder Meter.'],
    finish:['Das erste Kart ist im Ziel!','Die Ziellinie ist erreicht. Der Rest des Feldes folgt.'],
    done:['Das Rennen ist vorbei. Die Rangliste steht.','Das war’s. Hier ist das Resultat.'],
    turbo:['Ein Turbo sorgt für Tempo!','Jetzt kommt richtig Schwung ins Feld.'],
    flight:['Da hebt ein Kart mit dem Flug-Boost ab!','Ein Kart versucht es auf dem Luftweg.'],
    test:['Grüezi! Der Rennkommentar ist bereit.']
  };
  const priority={start:5,lead:3,finalLap:4,lastSeconds:4,finish:6,done:7,turbo:1,flight:2,test:6};
  function chooseVoice(voices){
    const german=Array.from(voices||[]).filter(v=>v.localService===true&&/^de(?:[-_]|$)/i.test(v.lang||''));
    return german.find(v=>/^de[-_]ch$/i.test(v.lang))||german.find(v=>/^de[-_]de$/i.test(v.lang))||german[0]||null;
  }
  function tracker(){
    let phase=null, previous=new Map(), stable=null,candidate=null,candidateAt=0,lastLead=-Infinity;
    let time=-1,lap=false,seconds=false,winner=false;
    function clear(){previous=new Map();stable=candidate=null;candidateAt=0;lastLead=-Infinity;lap=seconds=winner=false;}
    return function track(s){
      if(!s?.ph||!Array.isArray(s.k))return null;
      const oldPhase=phase, now=Number(s.rt)||0;
      phase=s.ph;
      if(phase!=='race'){
        clear();time=-1;
        return phase==='results'&&oldPhase==='race'?'done':null;
      }
      if(s.pause)return null;
      const restarted=oldPhase!=='race'||now+.9<time;
      if(restarted)clear();
      time=now;
      const entries=s.k.filter(k=>Array.isArray(k)&&!(k[5]&8));
      let event=null;
      if(restarted&&now<1.5)event='start';
      if(entries.some(k=>k[4]===5)&&!winner){
        if(!restarted||now<1.5)event='finish';winner=true;
      }
      const lead=entries.find(k=>k[6]===1&&k[4]!==5);
      if(lead&&!winner){
        if(lead[0]!==candidate){candidate=lead[0];candidateAt=now;}
        if(stable===null)stable=candidate;
        else if(candidate!==stable&&now-candidateAt>=.65){
          stable=candidate;
          if(now>5&&now-lastLead>=9){event=event||'lead';lastLead=now;}
        }
        if(s.tl==null&&s.laps>1&&lead[7]>=s.laps&&!lap){
          lap=true;if(!restarted)event='finalLap';
        }
      }
      if(Number.isFinite(s.tl)&&s.tl>0&&s.tl<=15&&!seconds){
        seconds=true;if(!restarted)event=event||'lastSeconds';
      }
      if(!restarted&&!event&&!winner&&now>5){
        if(entries.some(k=>k[20]>20&&previous.has(k[0])&&(previous.get(k[0])[20]||0)<=20))event='flight';
        else if(entries.some(k=>(k[5]&1)&&previous.has(k[0])&&!(previous.get(k[0])[5]&1)))event='turbo';
      }
      previous=new Map(entries.map(k=>[k[0],k]));
      return event;
    };
  }
  let ui=null,enabled=false,observeRace=tracker(),sample=-Infinity,next=-Infinity,pending=null,cursor={},audible=false,voiceVolume=.88,owned=null,speechUntil=0,observedPhase=null,observedPause=false,hideTimer;
  function bindLevel(id,outId,storageKey,fallback,apply){
    const input=document.getElementById(id),out=document.getElementById(outId);
    if(!input||!out)return;
    try{
      const saved=globalThis.localStorage?.getItem(storageKey);
      if(saved!==null&&saved!==undefined&&saved!==''&&Number.isFinite(Number(saved)))input.value=String(Math.max(0,Math.min(100,Number(saved))));
      else input.value=String(fallback);
    }catch{input.value=String(fallback);}
    function update(persist){
      const value=Number(input.value);
      out.value=value+' %';apply(value/100);
      if(persist)try{globalThis.localStorage?.setItem(storageKey,input.value);}catch{}
    }
    input.addEventListener('input',()=>update(true));update(false);
  }
  function bind(setMusic){
    if(ui||typeof document==='undefined')return;
    const check=document.getElementById('qkRaceCommentary');
    if(!check)return;
    const row=document.getElementById('qkRaceCommentaryRow'), status=document.getElementById('qkRaceCommentaryStatus'),
      caption=document.getElementById('qkRaceCommentaryCaption');
    ui={check,row,status,caption};row.hidden=false;
    check.addEventListener('change',()=>{
      enabled=check.checked;
      stop();observeRace=tracker();sample=next=-Infinity;observedPhase=null;observedPause=false;
      if(enabled){
        audible=document.getElementById('sSound')?.checked!==false;
        announce('test',performance.now());
      }
      refreshVoice();
    });
    globalThis.speechSynthesis?.addEventListener?.('voiceschanged',refreshVoice);
    // Safari sometimes loads its voice list only after the first call.
    refreshVoice();
    bindLevel('qkCommentaryVolume','qkCommentaryVolumeValue','qk-commentary-volume-v1',88,v=>{voiceVolume=v;if(v===0)silenceSpeech();});
    bindLevel('qkMusicVolume','qkMusicVolumeValue','qk-host-music-volume-v1',100,v=>setMusic?.(v));
  }
  function refreshVoice(){
    if(!ui)return;
    const voice=currentVoice();
    const swiss=voice&&/^de[-_]ch$/i.test(voice.lang);
    ui.status.textContent=voice?(swiss?'Lokale Schweizer Stimme: ':'Lokale deutsche Ersatzstimme: ')+voice.name:
      'Keine lokale deutsche Stimme gefunden. Der Kommentar erscheint als Text.';
  }
  function currentVoice(){
    try{return chooseVoice(globalThis.speechSynthesis?.getVoices());}catch{return null;}
  }
  function silenceSpeech(){
    if(owned){owned=null;try{globalThis.speechSynthesis?.cancel();}catch{}}
  }
  function stop(){
    pending=null;
    silenceSpeech();
    if(ui){clearTimeout(hideTimer);ui.caption.hidden=true;}
  }
  function announce(event,now){
    const i=cursor[event]||0;cursor[event]=i+1;
    const message=lines[event][i%lines[event].length];
    ui.caption.textContent=message;ui.caption.hidden=false;
    clearTimeout(hideTimer);
    hideTimer=setTimeout(()=>{ui.caption.hidden=true;},4100);
    next=now+(event==='test'?1800:6700);
    if(!audible||voiceVolume===0)return;
    const voice=currentVoice(), Speech=globalThis.SpeechSynthesisUtterance;
    if(!voice||typeof Speech!=='function')return;
    const u=new Speech(message);
    u.voice=voice;u.lang=voice.lang;u.rate=1.02;u.pitch=1;u.volume=voiceVolume;
    u.onend=u.onerror=()=>{if(owned===u)owned=null;};
    try{owned=u;speechUntil=now+5900;globalThis.speechSynthesis.speak(u);}catch{owned=null;}
  }
  function observe(snapshot,soundOn=true){
    if(!enabled)return;
    const now=performance.now();
    audible=Boolean(soundOn);
    if(!audible||owned&&now>speechUntil)silenceSpeech();
    if(now-sample<240)return;
    sample=now;
    const event=observeRace(snapshot);
    const entered=snapshot.ph!==observedPhase && observedPhase!==null;
    const paused=Boolean(snapshot.pause)&&!observedPause;
    observedPhase=snapshot.ph;observedPause=Boolean(snapshot.pause);
    if(snapshot.ph==='lobby'||snapshot.ph==='countdown'||snapshot.pause){
      if(entered||paused)stop();
      next=-Infinity;
      return;
    }
    if(pending&&pending.expires<now)pending=null;
    if(event&&(!pending||priority[event]>=priority[pending.event]))pending={event,expires:now+(priority[event]>=5?8200:3900)};
    if(pending&&now>=next&&!owned){const call=pending.event;pending=null;announce(call,now);}
  }
  return Object.freeze({bind,observe,chooseVoice,tracker});
});
