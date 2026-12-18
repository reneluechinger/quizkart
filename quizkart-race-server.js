(() => {
  'use strict';
  // The Node service marks its own copy of index.html. GitHub Pages keeps WebRTC.
  if (!document.querySelector('meta[name="quizkart-race-server"]')) return;
  const wsURL = new URL('/race/v1', location.href);
  wsURL.protocol = location.protocol === 'https:' ? 'wss:' : 'ws:';
  const socket = () => {
    const ws = new WebSocket(wsURL);
    ws.binaryType = 'arraybuffer';
    return ws;
  };
  const send = (ws,m) => {
    if(ws?.readyState!==WebSocket.OPEN||ws.bufferedAmount>128*1024) return false;
    ws.send(JSON.stringify(m));
    return true;
  };
  const read = (key) => {
    try{return JSON.parse(sessionStorage.getItem(key));}catch{return null;}
  };
  const write = (key,data) => {
    try{if(data)sessionStorage.setItem(key,JSON.stringify(data));else sessionStorage.removeItem(key);}catch{}
  };
  const identity = () => {
    let id=read('qk-race-server-identity');
    if(!id){
      id=Array.from(crypto.getRandomValues(new Uint8Array(24)),x=>x.toString(16).padStart(2,'0')).join('');
      write('qk-race-server-identity',id);
    }
    return id;
  };
  class Events {
    listeners=new Map();
    on(e,fn){if(!this.listeners.has(e))this.listeners.set(e,[]);this.listeners.get(e).push(fn);return this;}
    emit(e,...args){for(const fn of this.listeners.get(e)||[])fn(...args);}
  }
  const errors = {
    room:'Der Rennraum ist nicht erreichbar. Prüfe den Code und den Server-Link.',
    started:'Dieses Rennen läuft bereits. Beim nächsten Rennen kannst du einsteigen.',
    network:'Keine Verbindung zum Rennserver. Prüfe, ob der Link im Schul-WLAN erreichbar ist.'
  };
  let banner, bannerTimeout;
  function tournamentBanner(text){
    if(!banner){
      banner=document.createElement('div');
      banner.setAttribute('role','status');
      banner.style.cssText='position:fixed;z-index:50;left:50%;top:17%;transform:translateX(-50%);max-width:88vw;padding:.42rem .8rem;border-radius:999px;color:white;background:#112b47;pointer-events:none;text-align:center;font:600 1rem system-ui';
      document.body.append(banner);
    }
    clearTimeout(bannerTimeout);
    banner.textContent=text||'';banner.hidden=!text;
    if(text)bannerTimeout=setTimeout(()=>{banner.hidden=true;},6500);
  }
  class GuestPeer extends Events {
    constructor(){super();queueMicrotask(()=>{if(!this.destroyed)this.emit('open');});}
    connect(target,{metadata}){
      const link = new Events(), ws = socket();
      this.link=link;
      const fast = {
        readyState:'open',
        get bufferedAmount(){return ws.bufferedAmount;},
        send(raw){if(ws.readyState===WebSocket.OPEN&&ws.bufferedAmount<8192)ws.send(raw);},
        close(){fast.readyState='closed';}
      };
      link.peerConnection={createDataChannel(){
        queueMicrotask(()=>{if(fast.readyState==='open')fast.onopen?.();});
        return fast;
      }};
      Object.defineProperty(link,'open',{get:()=>ws.readyState===WebSocket.OPEN});
      link.send=data=>send(ws,data);
      link.close=()=>ws.close();
      ws.onopen=()=>{
        send(ws,{type:'join',code:target.slice(-4),name:metadata.name,token:identity()});
        link.emit('open');
      };
      ws.onmessage=({data})=>{
        if(data instanceof ArrayBuffer){fast.onmessage?.({data});return;}
        let m;
        try{m=JSON.parse(data);}catch{return;}
        if(m.t==='qkTournament'){tournamentBanner(m.label);return;}
        if(m.t==='reject'&&errors[m.reason]){
          this.emit('error',{type:'server-unavailable',message:errors[m.reason]});return;
        }
        link.emit('data',m);
      };
      ws.onerror=()=>this.emit('error',{type:'server-unavailable',message:errors.network});
      ws.onclose=()=>{fast.close();link.emit('close');};
      return link;
    }
    destroy(){this.destroyed=true;this.link?.close();}
  }

  function host(engine,opts) {
    const keyStore='qk-race-server-teacher';
    let auth=read(keyStore), ws, latest=engine.snapshot(), rafBase=performance.now();
    let attempts=0, paused=engine.paused, hasState=false, pending=false, quitting=false;
    let heartbeat=0,onChangeSignature='',onLogSignature='',tournament=null;
    const cmd=(cmd,params={})=>{
      const ok=send(ws,{type:'cmd',cmd,...params});
      if(!ok)opts.status('err','Verbindung zum Rennserver unterbrochen.');
      return ok;
    };
    engine.tick=()=>{};
    engine.broadcastSnap=()=>{};
    engine.staleConnections=()=>[];
    engine.snapshot=()=>latest;
    engine.startRace=(...args)=>{
      if(pending)return;
      if(JSON.stringify(args).length>120000){opts.notice('err','Zu viele Fragen für ein Rennen. Wähle ein kleineres Set.');return;}
      if(tournament)return;
      if(tournamentCheckbox.checked&&[...engine.players.values()].filter(p=>p.online).length<4){opts.notice('err','Fürs Turnier braucht es mindestens vier Mitfahrende.');return;}
      if(cmd(tournamentCheckbox.checked?'tournamentStart':'start',{args:[...args,engine.gfx]})){
        pending=true;
        setTimeout(()=>{pending=false;},2500);
      }
    };
    engine.toLobby=()=>cmd('lobby');
    engine.finish=()=>cmd('finish');
    engine.kick=id=>cmd('kick',{id});
    engine.gmGive=(id,value)=>cmd('give',{id,value});
    Object.defineProperty(engine,'paused',{
      get:()=>paused,
      set:value=>{if(hasState&&value!==paused)cmd('pause',{value});}
    });
    const drive=document.getElementById('sDrive');
    drive.checked=false;drive.disabled=true;
    const driveNote=document.getElementById('sDriveNote');
    driveNote.textContent='Für dieses Rennserver-Rennen kannst du auf einem zweiten Gerät als Gast mitfahren.';
    const bar=document.createElement('div');
    const key=document.createElement('input');
    key.type='password';key.autocomplete='off';key.placeholder='Lehrpersonen-Schlüssel';key.setAttribute('aria-label','Lehrpersonen-Schlüssel');
    const login=document.createElement('button');
    login.type='button';login.textContent='Rennraum öffnen';
    const close=document.createElement('button');
    close.type='button';close.textContent='Rennraum schliessen';close.hidden=true;
    close.onclick=()=>{
      if(cmd('close')){
        quitting=true;write(keyStore,null);
        location.href=location.pathname;
      }
    };
    const copy=document.createElement('button');
    copy.type='button';copy.textContent='Einladungslink';copy.hidden=true;
    const invite=document.createElement('input');
    invite.readOnly=true;invite.hidden=true;invite.setAttribute('aria-label','Einladungslink');
    copy.onclick=async()=>{
      const link=new URL(location.pathname,location.href);
      link.searchParams.set('room',auth.code);
      invite.value=link.href;invite.hidden=false;invite.focus();invite.select();
      try{await navigator.clipboard.writeText(link.href);copy.textContent='Link kopiert';}catch{}
    };
    bar.append(key,login,copy,close,invite);
    document.getElementById('pStatus').after(bar);
    const setup=document.createElement('label');
    const tournamentCheckbox=document.createElement('input');
    tournamentCheckbox.type='checkbox';
    setup.hidden=true;setup.style.cssText='display:block;margin:.65em .05em .2em';
    setup.append(tournamentCheckbox,document.createTextNode(' Turnier · Gruppen, 1 gegen 1 und Loser-Bracket'));
    setup.style.display='none';
    const panel=document.createElement('section');
    panel.hidden=true;panel.setAttribute('aria-label','Turnierübersicht');
    panel.style.cssText='margin:.7rem 0;padding:.65rem;border:1px solid #8faec4;border-radius:.6rem';
    const title=document.createElement('strong'),matches=document.createElement('div'),explain=document.createElement('div');
    const next=document.createElement('button'),history=document.createElement('details'),histTitle=document.createElement('summary'),histBody=document.createElement('div');
    next.type='button';next.textContent='Nächste Runde';next.style.marginBlock='.35rem';
    next.onclick=()=>cmd('tournamentAdvance');
    histTitle.textContent='Bisherige Resultate';history.append(histTitle,histBody);
    panel.append(title,matches,explain,next,history);
    bar.after(setup,panel);
    let bracketCache='';
    function showTournament(t){
      tournament=t;panel.hidden=!t;setup.hidden=!!t||!auth;setup.style.display=setup.hidden?'none':'block';
      if(!t){bracketCache='';return;}
      const cache=JSON.stringify(t);if(cache===bracketCache)return;bracketCache=cache;
      title.textContent=t.champion?'🏆 '+t.champion+' gewinnt das Turnier':t.stage;
      matches.replaceChildren();
      for(const m of t.matches){
        const row=document.createElement('div'),view=document.createElement('button'), names=document.createElement('span');
        view.type='button';view.textContent=(m.id===t.selected?'● ':'')+m.label+(m.done?' ✓':'');
        view.style.margin='.22rem .3rem .22rem 0';view.onclick=()=>cmd('tournamentWatch',{id:m.id});
        names.textContent=(m.ranking.length?m.ranking:m.players).join(' · ');
        row.append(view,names);matches.append(row);
      }
      explain.textContent=t.champion?'Das Final ist entschieden.':t.canAdvance?'Alle Wertungsläufe sind fertig.':'Wartet auf die laufenden Wertungsläufe.';
      next.textContent=t.finishing?'Turniersieger anzeigen':'Nächste Runde';
      next.hidden=!!t.champion;next.disabled=!t.canAdvance;
      history.hidden=!t.history.length;histBody.replaceChildren();
      for(const stage of t.history){
        const h=document.createElement('p');h.textContent=stage.label;histBody.append(h);
        for(const m of stage.matches){
          const line=document.createElement('div');line.textContent=m.label+': '+m.ranking.join(' → ');histBody.append(line);
        }
      }
    }
    const signIn=()=>{
      if(key.value.length<16){opts.status('err','Lehrpersonen-Schlüssel eingeben.');return;}
      const value=key.value;key.value='';connect({type:'create',key:value});
    };
    login.onclick=signIn;
    key.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();signIn();}};
    function connect(credentials){
      if(ws && ws.readyState<WebSocket.CLOSING)ws.close();
      ws=socket();const own=ws;let notice=false;
      login.disabled=true;
      opts.status('', 'Verbindung zum Rennserver …');
      const deadline=setTimeout(()=>own.close(),7000);
      own.onopen=()=>send(own,credentials);
      own.onmessage=({data})=>{
        if(own!==ws||typeof data!=='string')return;
        let m;
        try{m=JSON.parse(data);}catch{return;}
        if(m.type==='ready'){
          clearTimeout(deadline);attempts=0;login.disabled=false;
          auth={code:m.code,secret:m.secret};write(keyStore,auth);
          key.hidden=login.hidden=true;copy.hidden=close.hidden=false;
          opts.ready(m.code);
          clearInterval(heartbeat);
          heartbeat=setInterval(()=>send(own,{type:'ping'}),5000);
        }else if(m.type==='notice'){
          notice=true;opts.status('err',m.text);opts.notice('err',m.text);
          if(credentials.type==='resume'&&!hasState){auth=null;write(keyStore,null);}
        }else if(m.type==='state'){
          showTournament(m.tournament);
          engine.players=new Map(m.players.map(p=>[p.pid,p]));
          engine.karts=m.kartInfo;
          engine.events=m.events;engine.results=m.results;engine.qstats=new Map(m.qstats);
          const signature=JSON.stringify([engine.phase,paused,m.players.map(p=>[p.pid,p.name,p.online]),m.results?.length]);
          if(signature!==onChangeSignature){onChangeSignature=signature;engine.onChange();}
          const log=JSON.stringify(m.events[0]);
          if(log!==onLogSignature){onLogSignature=log;engine.onLog();}
          hasState=true;
        }else if(m.t==='s'){
          const change=engine.phase!==m.ph||paused!==!!m.pause;
          if(latest.tr!==m.tr||opts.track()!==m.tr)opts.setTrack(m.tr);
          // Interpolate renderer input between two server frames, without running local physics.
          const prior=latest;latest=m;rafBase=performance.now();
          if(prior.ph===m.ph&&prior.tr===m.tr&&prior.k.length===m.k.length&&m.ph==='race'){
            engine.snapshot=()=>{
              const f=Math.min(1,(performance.now()-rafBase)/80);
              if(f>=1||f<0)return m;
              return {...m,k:m.k.map((k,i)=>{
                const p=prior.k[i];
                if(p?.[0]!==k[0]||Math.hypot(k[1]-p[1],k[2]-p[2])>165)return k;
                const row=k.slice();
                row[1]=p[1]+(k[1]-p[1])*f;row[2]=p[2]+(k[2]-p[2])*f;
                const da=k[3]-p[3];
                row[3]=p[3]+Math.atan2(Math.sin(da),Math.cos(da))*f;return row;
              })};
            };
          }else engine.snapshot=()=>m;
          engine.phase=m.ph;engine.laps=m.laps;paused=!!m.pause;
          if(change){pending=false;engine.onChange();}
        }
      };
      own.onclose=()=>{
        clearTimeout(deadline);if(ws!==own||quitting)return;
        clearInterval(heartbeat);
        login.disabled=false;
        if(auth&&!notice&&attempts++<8){
          opts.status('err','Rennserver unterbrochen. Verbinde erneut …');
          setTimeout(()=>connect({type:'resume',...auth}),Math.min(5000,500+attempts*500));
        }else{
          if(!notice)opts.status('err','Rennserver nicht erreichbar. Öffne den Raum erneut.');
          key.hidden=login.hidden=false;copy.hidden=close.hidden=true;
        }
      };
    }
    if(auth)connect({type:'resume',...auth});
    else opts.status('','Lehrpersonen-Schlüssel eingeben, um einen Rennraum zu öffnen.');
  }
  const room = new URLSearchParams(location.search).get('room');
  if(room&&/^[A-Z0-9]{4}$/.test(room)){
    // Existing rejoin state is restored by Quiz Kart's own startup code.
    setTimeout(()=>{
      if(!read('qk-auto'))document.getElementById('inCode').value=room;
    },0);
  }
  globalThis.QuizKartRaceServer={host,GuestPeer,errors};
})();
