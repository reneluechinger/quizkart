/* Four-race Grand Prix. PeerJS reliable control only; no race packet additions. */
((root,factory)=>{
  const api=factory(root);
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.QuizKartGrandPrix=api;
})(globalThis,root=>{
  'use strict';
  const POINTS=Object.freeze([15,12,10,9,8,7,6,5,4,3,2,1]), RACES=4, CAP=24;
  const el=id=>document.getElementById(id);
  const enabled=o=>!o.disabled&&!o.parentElement?.disabled&&/^\d+$/.test(o.value);
  const codeName=name=>String(name||'').replace(/[<>"'`\\]/g,'').replace(/\s+/g,' ').trim().slice(0,14).toLowerCase();
  const displayName=(name,len=110)=>String(name||'').slice(0,len);
  const active=e=>e.phase==='race'||e.phase==='countdown';
  const scoreFor=p=>POINTS[p-1]??0;
  function drawCourses(options,first,random=Math.random){
    const rest=[...new Set([...options].filter(enabled).map(x=>Number(x.value)))].filter(p=>p!==first);
    if(rest.length<RACES-1)return null;
    const choices=[first];
    while(choices.length<RACES)choices.push(rest.splice(Math.floor(random()*rest.length),1)[0]);
    return choices;
  }
  function standings(entries){
    function compare(a,b){
      if(a.points!==b.points)return b.points-a.points;
      for(let p=1;p<=CAP;p++){
        const d=b.places.filter(x=>x===p).length-a.places.filter(x=>x===p).length;
        if(d)return d;
      }
      for(let i=RACES-1;i>=0;i--){
        const d=(a.places[i]||99)-(b.places[i]||99);
        if(d)return d;
      }
      return 0;
    }
    const rows=[...entries].sort((a,b)=>compare(a,b)||a.order-b.order);
    let rank=0;
    return rows.map((r,i)=>{
      if(!i||compare(rows[i-1],r))rank=i+1;
      return [rank,r.name,r.points,r.places.map(p=>p?scoreFor(p):null)];
    });
  }
  function scoredRace(results,karts,players,manual){
    const byId=new Map(karts.map(k=>[k.id,k]));
    return results.filter(row=>{
      const k=byId.get(row.id);if(!k)return false;
      const finished=Number.isFinite(k.finishT);
      return finished||manual&&(k.pid?players.get(k.pid)?.online&&!k.offline:!!k.bot);
    });
  }
  function table(rows,round){
    const t=document.createElement('table'), head=t.createTHead().insertRow();
    const headings=['Rang','Fahrende',...Array.from({length:RACES},(_,i)=>'R'+(i+1)),'Punkte'];
    for(const h of headings){const c=document.createElement('th');c.scope='col';c.textContent=h;head.append(c);}
    const body=t.createTBody();
    for(const [rank,name,total,rounds] of rows||[]){
      const tr=body.insertRow(),cells=[rank,displayName(name,17),...Array.from({length:RACES},(_,i)=>i>=round?'·':rounds[i]??'–'),total];
      for(const [i,v] of cells.entries()){
        const c=tr.insertCell();c.textContent=v;c.title=i>1&&i<RACES+2?'Punkte Rennen '+(i-1):'';
      }
    }
    return t;
  }
  function title(m){
    if(m.round===RACES&&m.mode==='scored')return '🏆 Grand Prix · Gesamtwertung';
    return '🏁 Grand Prix · Rennen '+m.round+'/'+RACES;
  }
  function text(m){
    if(m.mode!=='scored')return m.course+' · '+m.laps+' Runden';
    if(m.manual)return 'Manuell gewertet: Stand beim Abpfiff. Ohne Verbindung und ohne Zieleinlauf gibt es keine Punkte.';
    return m.round===RACES?'Endstand nach vier Rennen.':'Zwischenstand nach Rennen '+m.round+'.';
  }
  function receive(client,m){
    if(!['racing','scored','clear'].includes(m.mode))return;
    const banner=el('qkGrandPrixBanner'),box=el('qkGrandPrixGuest'),toggle=el('qkGrandPrixGuestToggle');
    if(!banner||!box||!toggle)return;
    const present=m.mode!=='clear'&&!client.solo;
    const scored=m.mode==='scored', completed=scored?m.round:m.round-1;
    const canOpen=present&&completed>0&&Array.isArray(m.rows)&&m.rows.length>0;
    banner.hidden=!present||scored;
    toggle.hidden=!canOpen;
    toggle.onclick=null;
    toggle.setAttribute('aria-expanded','false');
    box.hidden=true;box.replaceChildren();
    if(!present)return;
    if(!scored)banner.textContent=title(m)+' · '+m.course;
    if(!canOpen)return;
    box.classList.toggle('qk-gp-live',!scored);
    const h=document.createElement('h2'),p=document.createElement('p'),close=document.createElement('button');
    h.textContent=scored?title(m):'🏁 Grand Prix · Punkte nach Rennen '+completed;
    p.textContent=scored?text(m):'Das aktuelle Rennen ist noch nicht gewertet.';
    close.type='button';close.className='sec';close.textContent=scored?'Einzelresultat anzeigen':'Punktetabelle schliessen';
    function show(open,focus=false){
      box.hidden=!open;toggle.hidden=open&&scored;toggle.setAttribute('aria-expanded',String(open));
      toggle.textContent=open?'Punkte schliessen':'🏁 Grand-Prix-Punkte';
      if(focus)(open?close:toggle).focus({preventScroll:true});
    }
    close.onclick=()=>show(false,true);
    toggle.onclick=()=>show(box.hidden,true);
    box.onkeydown=e=>{if(e.key==='Escape'){e.stopPropagation();show(false,true);}};
    const scroll=document.createElement('div');scroll.className='qk-gp-scroll';scroll.append(table(m.rows,completed));
    box.replaceChildren(h,p,scroll,close);show(scored);
  }
  function attach(base,{solo=false,random=Math.random}={}){
    const gp=el('qkGrandPrixMode'), panel=el('qkGrandPrixHost');
    if(!gp||!panel||document.querySelector('meta[name="quizkart-race-server"]'))return base;
    el('qkRaceFormat').hidden=false;
    const single=el('qkSingleMode'), knockout=el('qkPeerTournamentMode');
    const track=el('sTrack'),laps=el('sLaps'),bots=el('sBots'),raceMode=el('sMode');
    const start=el('btnStart'),finish=el('btnFinish'),next=el('qkGrandPrixNext');
    const titleNode=el('qkGrandPrixTitle'),info=el('qkGrandPrixInfo'),tableNode=el('qkGrandPrixHostTable');
    let series=null, saved=null;
    const warn=t=>{el('pRaceMsg').textContent=t;};
    const courseName=id=>[...track.options].find(o=>Number(o.value)===id)?.textContent||'Strecke';
    function toggle(){
      if(gp.checked&&!saved){
        saved={laps:laps.value,bots:bots.value,mode:raceMode.value};
        laps.value='2';if(!solo)bots.value='0';else if(!Number(bots.value))bots.value='4';
        raceMode.value='laps';raceMode.dispatchEvent(new Event('change'));
      }else if(!gp.checked&&saved){
        laps.value=saved.laps;bots.value=saved.bots;
        raceMode.value=saved.mode;raceMode.dispatchEvent(new Event('change'));saved=null;
      }
      raceMode.disabled=gp.checked;bots.disabled=gp.checked&&!solo;track.disabled=!!series;
      if(!series)laps.disabled=gp.checked?false:raceMode.value==='time';
      for(const r of [single,gp,knockout])r.disabled=!!series;
      start.hidden=!!series;panel.hidden=!series;
      finish.textContent=gp.checked?'🏁 Rennen beenden und aktuellen Stand werten':'🏁 Rennen beenden → Rangliste';
    }
    for(const radio of [single,gp,knockout])radio.addEventListener('change',toggle);
    const otherPanel=el('qkPeerTournamentPanel');
    if(otherPanel)new MutationObserver(()=>{
      if(!series)single.disabled=gp.disabled=!otherPanel.hidden;
    }).observe(otherPanel,{attributes:true,attributeFilter:['hidden']});
    function participant(p){
      if(!p||!series)return null;
      const name=codeName(p.name);if(!name)return null;
      let found=series.members.get(name);
      if(found&&found.token!==p.token)return null;
      if(!found){
        found={name:p.name,token:p.token,points:0,places:[],order:series.members.size};
        series.members.set(name,found);
      }
      series.seats.set(p.pid,found);
      return found;
    }
    function registerActive(){for(const p of base.players.values())if(p.online)participant(p);}
    function transport(m){for(const p of base.players.values())if(p.online)p.send?.(m);}
    function snapshot(){
      const g=series;
      return {t:'qkGrandPrix',mode:g.scored?'scored':'racing',round:g.index+1,laps:g.laps,course:courseName(g.courses[g.index]),
        manual:g.manual,rows:g.scored||g.index>0?standings([...g.members.values(),...g.bots.values()]):[]};
    }
    function paint(){
      toggle();if(!series)return;
      const m=snapshot();
      titleNode.textContent=title(m);info.textContent=text(m);
      tableNode.replaceChildren(...(m.mode==='scored'?[table(m.rows,m.round)]:[]));
      next.hidden=m.mode!=='scored';next.textContent=m.round===RACES?'Neue Punkteserie vorbereiten':'Rennen '+(m.round+1)+' starten';
    }
    function launch(){
      const g=series;registerActive();
      g.scored=false;g.manual=false;
      track.value=String(g.courses[g.index]);
      transport(snapshot());
      base.startRace(g.questions,g.laps,g.botCount,g.courses[g.index],g.items,g.cooldown,0);
      if(solo){
        for(const k of base.karts)if(k.bot){
          if(!g.bots.has(k.id))g.bots.set(k.id,{name:'Bot '+(Number(k.id.slice(1))+1),order:CAP+g.bots.size,points:0,places:[]});
          k.name=g.bots.get(k.id).name;
        }
        base.sendRoster();
      }
      paint();
    }
    function score(manual){
      const g=series;if(!g||g.scored||base.phase!=='results')return;
      registerActive();g.scored=true;g.manual=manual;
      const ranking=scoredRace(base.results||[],base.karts,base.players,manual);
      ranking.forEach((r,i)=>{
        const p=(r.bot?g.bots:g.seats).get(r.id);
        if(p){p.places[g.index]=i+1;p.points+=scoreFor(i+1);}
      });
      transport(snapshot());paint();
      const show=el('showPanelBtn');
      if(solo&&show&&!show.classList.contains('hidden'))show.click();
    }
    function stop(){
      const first=series?.courses[0];
      if(series)transport({t:'qkGrandPrix',mode:'clear'});
      series=null;if(first!=null)track.value=String(first);
      base.toLobby();if(first!=null)track.dispatchEvent(new Event('change'));toggle();
    }
    function advance(){
      if(!series?.scored)return;
      if(series.index===RACES-1){stop();return;}
      if(!solo&&![...base.players.values()].some(p=>p.online)){warn('Noch niemand verbunden. Warte auf den Wiedereinstieg.');return;}
      series.index++;launch();
    }
    next.addEventListener('click',advance);
    const hooks={
      startRace(questions,lapCount,botCount,course,items,cooldown,time){
        if(series){if(!active(base))advance();return;}
        if(!gp.checked)return base.startRace(questions,lapCount,botCount,course,items,cooldown,time);
        const courses=drawCourses(track.options,course,random);
        if(!courses){warn('Grand Prix braucht vier verschiedene Strecken.');return;}
        const humanCount=[...base.players.values()].filter(p=>p.online).length;
        if(!humanCount&&!solo){warn('Grand Prix braucht mindestens eine verbundene Person.');return;}
        series={questions,laps:Math.max(1,Math.min(40,Number(lapCount)||2)),botCount:solo?botCount:0,courses,items,cooldown,
          index:0,members:new Map(),seats:new Map(),bots:new Map(),scored:false,manual:false};
        launch();
      },
      addPlayer(name,token,send){
        const key=codeName(name),known=series?.members.get(key);
        if(known&&known.token!==token)return {error:'taken'};
        if(series&&key&&!known&&series.members.size>=CAP)return {error:'full'};
        const result=base.addPlayer(name,token,send);
        if(series&&!result.error){
          participant(base.players.get(result.pid));send(snapshot());paint();
        }
        return result;
      },
      tick(dt){base.tick(dt);if(series&&!series.scored&&base.phase==='results')score(false);},
      finish(){base.finish();if(series)score(true);},
      toLobby:stop
    };
    return new Proxy(base,{
      get(real,k){
        if(Object.hasOwn(hooks,k))return hooks[k];
        const v=real[k];return typeof v==='function'&&k!=='broadcast'?v.bind(real):v;
      },
      set(real,k,v){real[k]=v;return true;}
    });
  }
  return Object.freeze({attach,receive,scoreFor,standings,drawCourses,scoredRace});
});
