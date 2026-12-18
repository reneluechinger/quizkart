/* Host-side, opt-in race commentary. Only existing snapshots are read. */
((root,factory)=>{
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.QuizKartCommentary=api;
})(globalThis,()=>{
  'use strict';
  const ADRIAN='Adrian, tue bitte besser ufpasse!';
  const zueri=Object.freeze({
    test:['Grüezi mitenand! Jetzt gaht s Ränne gli los.'],
    start:['Los gaht’s! Alli Karts sind underwägs.','Grüens Liecht. S Fäld fahrt i d erschti Churve.','S Ränne lauft. Luegemer, wär vorne usechunnt.'],
    lead:['Füehrigswechsel! Da zieht es Kart verbi und übernimmt Platz eis.','Jetzt hämmer e nöii Füehrig. Was für es Überholmanöver!','Vorne wechslet d Füehrig. Das Ränne bliibt offe.','Platz eis wechslet. Jetzt mues mer d Linie halte.','Da isch es Kart verbi. Mir händ e nöii Spitze!'],
    finalLap:['Letschti Rundi! Jetzt zellt jedi Churve.','D Schlussrundi lauft. Das isch no lang nöd entschide.','E Rundi bliibt. Wär hät no öppis im Tank?'],
    lastSeconds:['No füfzäh Sekunde. Jetzt zellt jede Meter!','D letschte Sekunde laufe. No einisch alles gäh!'],
    finish:['S erschte Kart isch im Ziel!','Vorne isch s Ränne entschide. Di andere chömed no.'],
    done:['S Ränne isch verbi. D Ranglischte staht.','Das wär’s. Jetzt luegemer uf d Ranglischte.'],
    turbo:['Da zündet öpper de Turbo!','Jetzt chunnt Tempo is Fäld.'],
    flight:['Da hebt es Kart ab! Wo landet’s?','Jetzt nimmt es de Luftwäg. Das git villicht e Abchürzig.']
  });
  function leniVoice(voices){
    return Array.from(voices||[]).find(v=>/^de[-_]ch$/i.test(v.lang||'')&&/^Microsoft Leni(?: Online \(Natural\))?(?:\s*-\s*.+)?$/i.test(v.name||''))||null;
  }
  // The online voice only receives fixed phrases, never the race roster.
  function dialectMessage(kind,index,dice){
    const choices=zueri[kind];
    if(!choices)return '';
    return choices[index%choices.length]+(kind!=='test'&&dice<.01?' '+ADRIAN:'');
  }
  const lines={
    start:['Los geht’s! Die Karts sind unterwegs.', 'Grün! Das Feld stürmt in die erste Kurve.',
      'Alles frei. Wer holt sich die Führung?', 'Der Start ist frei. Jetzt zählt die erste Kurve!',
      'Und los! Wir schauen, wer vorne rauskommt.', 'Das Rennen läuft. Jetzt einen guten Rhythmus finden.'],
    lead:['Führungswechsel! Vorne wird neu sortiert.', 'Platz eins wechselt. Das Rennen bleibt offen.',
      'Da ist eine neue Spitze. Jetzt gilt es, den Platz zu halten.'],
    finalLap:['Letzte Runde! Jetzt zählt jede Kurve.', 'Die Schlussrunde läuft. Das Rennen ist noch nicht gegessen.',
      'Eine Runde bleibt. Wer hat noch etwas im Tank?', 'Schlussrunde. Keine Fehler mehr auf der letzten Runde!'],
    lastSeconds:['Noch fünfzehn Sekunden! Jede Kurve zählt.', 'Die letzten Sekunden laufen. Jetzt zählt jeder Meter.',
      'Schlussspurt. Die Uhr läuft runter!'],
    finish:['Das erste Kart ist im Ziel!', 'Die Ziellinie ist erreicht. Der Rest des Feldes folgt.',
      'Vorne ist das Rennen entschieden. Die anderen sind noch unterwegs.'],
    done:['Das Rennen ist vorbei. Die Rangliste steht.', 'Das war’s. Hier ist das Resultat.',
      'Abpfiff! Jetzt schauen wir auf die Rangliste.', 'Rennen beendet. Die Platzierungen stehen fest.'],
    turbo:['Da zündet ein Turbo!', 'Ein Turbo. Jetzt geht’s vorwärts!', 'Ein Kart legt mit Turbo nach.',
      'Ein kurzer Temposchub im Feld.'],
    flight:['Da hebt ein Kart mit dem Flug-Boost ab!', 'Ein Kart nimmt den Luftweg. Wo landet es?',
      'Da geht’s in die Luft. Die Landung entscheidet!', 'Abgehoben! Das ist die Chance auf eine Abkürzung.'],
    test:['Grüezi! Der Rennkommentar ist bereit.']
  };
  const priority={start:5,lead:5,finalLap:4,lastSeconds:4,finish:6,done:7,turbo:1,flight:2,test:6};
  function nameFor(names,id){
    const raw=names?.get(id)?.name;
    if(typeof raw!=='string')return '';
    const name=raw.normalize('NFKC').replace(/[^\p{L}\p{M}0-9 ._'’ -]+/gu,' ').replace(/\s+/g,' ').trim().slice(0,28);
    const flat=name.toLowerCase().replace(/[^a-z]/g,'');
    if(!/\p{L}/u.test(name)||/(fuck|bitch|nigg|hurensohn|arschloch|hitler|nazi|lickmyballs)/.test(flat))return '';
    return name;
  }
  function messageFor(event,names,index=0,random=Math.random,voiced=true){
    const {kind,id,from}=typeof event==='string'?{kind:event}:event;
    const next=nameFor(names,id),prev=nameFor(names,from);
    let messages=lines[kind]||[];
    if(kind==='lead'&&next&&prev&&next!==prev){
      messages=[
        `Führungswechsel! ${next} überholt ${prev} und übernimmt Platz eins.`,
        `${next} zieht an ${prev} vorbei. Neue Führung!`,
        `Da ist das Überholmanöver! ${next} vor ${prev} auf Platz eins.`,
        `${prev} muss die Führung abgeben. ${next} liegt jetzt vorne!`,
        `${next} macht den Wechsel perfekt und übernimmt die Führung von ${prev}.`
      ];
    }else if(kind==='lead'&&next){
      messages=[`Führungswechsel! ${next} liegt jetzt vorne.`,`${next} übernimmt Platz eins!`];
    }else if(kind==='finish'&&next){
      messages=[`${next} ist als Erstes im Ziel!`,`${next} fährt über die Ziellinie. Das erste Kart ist durch.`];
    }else if(kind==='finalLap'&&next){
      messages=[`${next} fährt in die letzte Runde. Jetzt zählt jede Kurve!`,`Schlussrunde für ${next}. Das Rennen ist noch offen!`];
    }
    const message=messages[index%messages.length]||'';
    // One draw per spoken highlight, never per simulation tick, never on the test button.
    return message&&voiced&&kind!=='test'&&random()<.01?message+' '+ADRIAN:message;
  }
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
      const finishing=entries.filter(k=>k[4]===5).sort((a,b)=>a[6]-b[6])[0];
      if(finishing&&!winner){
        if(!restarted||now<1.5)event={kind:'finish',id:finishing[0]};winner=true;
      }
      const lead=entries.find(k=>k[6]===1&&k[4]!==5);
      if(lead&&!winner){
        if(lead[0]!==candidate){candidate=lead[0];candidateAt=now;}
        if(stable===null)stable=candidate;
        else if(candidate!==stable&&now-candidateAt>=.60){
          const from=stable;
          stable=candidate;
          const passed=entries.find(k=>k[0]===from&&k[6]>1&&k[4]!==5);
          if(passed&&now-lastLead>=4.2){event=event||{kind:'lead',id:candidate,from};lastLead=now;}
        }
        if(s.tl==null&&s.laps>1&&lead[7]>=s.laps&&!lap){
          lap=true;if(!restarted&&!event)event={kind:'finalLap',id:lead[0]};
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
  let ui=null,profile='local',enabled=false,observeRace=tracker(),sample=-Infinity,next=-Infinity,pending=null,cursor={},audible=false,voiceVolume=.88,owned=null,speechUntil=0,observedPhase=null,observedPause=false,hideTimer;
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
      caption=document.getElementById('qkRaceCommentaryCaption'), picker=document.getElementById('qkCommentaryVoice'),
      preview=document.getElementById('qkCommentaryVoicePreview'), privacy=document.getElementById('qkLeniPrivacy');
    ui={check,row,status,caption,picker,preview,privacy};row.hidden=false;
    try{if(globalThis.localStorage?.getItem('qk-commentary-voice-v1')==='leni')profile='leni';}catch{}
    if(picker){
      picker.value=profile;
      picker.addEventListener('change',()=>{
        profile=picker.value==='leni'?'leni':'local';
        try{globalThis.localStorage?.setItem('qk-commentary-voice-v1',profile);}catch{}
        stop();next=-Infinity;refreshVoice();
      });
    }
    preview?.addEventListener('click',()=>{
      audible=document.getElementById('sSound')?.checked!==false;
      stop();refreshVoice();announce('test',performance.now());
    });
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
    if(ui.privacy)ui.privacy.hidden=profile!=='leni';
    if(profile==='leni'){
      ui.status.textContent=voice?'Microsoft Leni ist verfügbar. Vergleiche die Hörprobe mit OneNote.':'Leni wird in diesem Browser nicht angeboten. Versuche es am Host in Microsoft Edge. Bis dahin bleibt der Kommentar als Text.';
      return;
    }
    const swiss=voice&&/^de[-_]ch$/i.test(voice.lang);
    ui.status.textContent=voice?(swiss?'Lokale Schweizer Stimme: ':'Lokale deutsche Ersatzstimme: ')+voice.name:
      'Keine lokale deutsche Stimme gefunden. Der Kommentar erscheint als Text.';
  }
  function currentVoice(){
    try{
      const voices=globalThis.speechSynthesis?.getVoices();
      return profile==='leni'?leniVoice(voices):chooseVoice(voices);
    }catch{return null;}
  }
  function silenceSpeech(){
    if(owned){owned=null;try{globalThis.speechSynthesis?.cancel();}catch{}}
  }
  function stop(){
    pending=null;
    silenceSpeech();
    if(ui){clearTimeout(hideTimer);ui.caption.hidden=true;}
  }
  function announce(event,now,names){
    const kind=typeof event==='string'?event:event.kind;
    const i=cursor[kind]||0;cursor[kind]=i+1;
    const Speech=globalThis.SpeechSynthesisUtterance, voice=audible&&voiceVolume>0?currentVoice():null;
    const canSpeak=Boolean(voice)&&typeof Speech==='function';
    const dice=canSpeak&&kind!=='test'?Math.random():1;
    const message=messageFor(event,names,i,()=>dice,canSpeak);
    const spoken=profile==='leni'?dialectMessage(kind,i,dice):message;
    ui.caption.textContent=message;ui.caption.hidden=false;
    clearTimeout(hideTimer);
    hideTimer=setTimeout(()=>{ui.caption.hidden=true;},4100);
    next=now+(kind==='test'?1800:kind==='lead'?4500:5800);
    if(!canSpeak)return;
    const u=new Speech(spoken);
    u.voice=voice;u.lang=voice.lang;u.rate=1.02;u.pitch=1;u.volume=voiceVolume;
    u.onend=()=>{if(owned===u)owned=null;};
    u.onerror=()=>{if(owned!==u)return;owned=null;if(profile==='leni')ui.status.textContent='Leni konnte nicht sprechen. Prüfe die Internetverbindung im Host-Browser.';};
    try{owned=u;speechUntil=now+5900;globalThis.speechSynthesis.speak(u);}catch{owned=null;}
  }
  function observe(snapshot,soundOn=true,names){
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
    if(pending&&(pending.expires<now||(pending.kind==='lead'&&!snapshot.k?.some(k=>k[0]===pending.event.id&&k[6]===1&&!(k[5]&8)))))pending=null;
    const kind=typeof event==='string'?event:event?.kind;
    if(kind&&(!pending||priority[kind]>=priority[pending.kind]))pending={kind,event,expires:now+(kind==='lead'?5100:priority[kind]>=5?8200:3800)};
    if(pending&&!owned&&(now>=next||pending.kind==='lead'||pending.kind==='finish')){
      const call=pending.event;pending=null;announce(call,now,names);
    }
  }
  return Object.freeze({bind,observe,chooseVoice,leniVoice,dialectMessage,tracker,messageFor});
});
