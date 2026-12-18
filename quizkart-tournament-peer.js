/* Browser-only tournament. All heats in a round share one track and PeerJS room. */
(function(root){
  'use strict';
  const active=e=>e.phase==='race'||e.phase==='countdown';
  const seconds=()=>performance.now()/1000;
  const field=id=>document.getElementById(id);
  const playerFields=new Set(['sendFast','busy','qkSnapV1','qkSnap24']);
  // Draw without repeats until the deck is exhausted; never repeat the previous round.
  function courseRotation(options, first, random){
    const pool=[...new Set([...options].filter(o=>!o.disabled&&/^\d+$/.test(o.value)).map(o=>Number(o.value)))];
    let last=first,remaining=pool.filter(id=>id!==first);
    return ()=>{
      if(!remaining.length)remaining=pool.filter(id=>id!==last);
      if(remaining.length)last=remaining.splice(Math.floor(random()*remaining.length),1)[0];
      return last;
    };
  }
  function attach(base,factory,{localId=()=>null,random=Math.random}={}){
    const bracket=root.QuizKartTournamentBracket;
    const mode=field('qkPeerTournamentMode'), panel=field('qkPeerTournamentPanel');
    if(!bracket||!mode||!panel||document.querySelector('meta[name="quizkart-race-server"]'))return base;
    field('qkPeerTournamentChoice').hidden=false;
    const text=field('qkPeerTournamentStatus'), matches=field('qkPeerTournamentMatches'), next=field('qkPeerTournamentNext');
    const track=field('sTrack'), end=field('qkPeerTournamentEnd');
    let t=null,seq=0,viewKey='';
    const send=(id,m)=>{const p=base.players.get(id);if(p?.online)p.send?.(m);};
    const lanes=()=>t?.loser?[...t.heats,t.loser]:(t?.heats||[]);
    const selected=()=>t&&(t.assigned.get(localId())||lanes().find(l=>l.id===t.selected)||t.heats[0]);
    const name=id=>base.players.get(id)?.name||t?.names.get(id)||'–';
    const suffix=l=>l.kind==='groups'?'Gruppenphase':l.kind==='losers'?'Gemeinsames Rennen':t.heats.length===1?'Finale':'K.-o.-Runde '+t.round;
    const notice=(l,id)=>send(id,{t:'qkPeerTournament',text:suffix(l)+' · '+l.label,n:seq});
    const ranking=l=>l.bye?[...l.members]:(l.e.results||[]).map(r=>r.id);
    const ready=()=>t&&!t.champion&&t.heats.every(l=>l.bye||l.e.phase==='results');
    function update(){
      const shown=selected(), rows=lanes().map(l=>({id:l.id,label:l.label,members:[...l.members].map(name),rank:ranking(l).map(name),done:l.bye||l.e.phase==='results'}));
      const courseName=t&&[...track.options].find(o=>Number(o.value)===t.course)?.textContent;
      const title=t?(t.champion?'🏆 '+name(t.champion)+' gewinnt das Turnier':suffix(t.heats[0])+(courseName?' · '+courseName:'')):'';
      const key=JSON.stringify([title,shown?.id,rows,ready(),localId()]);
      if(key===viewKey)return;
      viewKey=key;
      panel.hidden=!t; mode.disabled=!!t; track.disabled=!!t;
      if(!t){matches.replaceChildren();text.textContent='';next.disabled=true;return;}
      text.textContent=title;
      next.textContent=t.heats.length===1&&t.round>0?'Turniersieg anzeigen':'Nächste Runde';
      next.disabled=!ready();end.disabled=!!t.champion||!t.heats.some(l=>!l.bye&&active(l.e));
      matches.replaceChildren(...rows.map(r=>{
        const b=document.createElement('button');
        b.type='button';b.className='sec small';b.dataset.heat=r.id;b.setAttribute('aria-pressed',String(shown?.id===r.id));
        b.disabled=!!localId();b.textContent=r.label+(r.done?' ✓':'')+' · '+(r.rank.length?r.rank:r.members).join(', ');
        b.addEventListener('click',()=>{t.selected=r.id;update();base.onChange();});
        return b;
      }));
    }
    function put(l,id){
      if(l.e.players.has(id))return;
      const p=base.players.get(id)||t.profiles.get(id);
      if(!p)return;
      const data={pid:id,name:p.name,color:p.color,online:p.online,conn:p.conn,seen:p.seen,right:0,wrong:0,
        token:p.token,send:m=>send(id,m)};
      l.e.players.set(id,new Proxy(data,{get(target,k){
        return playerFields.has(k)?base.players.get(id)?.[k]:target[k];
      }}));
    }
    function lane(ids,label,kind,bye=false){
      const l={id:'heat'+(++t.serial),label,kind,e:factory(),members:new Set(ids),bye,endedAt:0};
      for(const id of ids){t.assigned.set(id,l);put(l,id);}
      return l;
    }
    function startLane(l){
      const {e}=l,o=t.options;
      for(const id of l.members){put(l,id);if(e.players.has(id))e.players.get(id).online=true;notice(l,id);}
      // A reused consolation lane can restart while still in countdown.
      // Force its first snapshot onto the reliable transition path even then.
      e.snapN=seq;e.qkSentPhase=null;e.gfx=o.gfx;l.epoch=++t.generation*256;
      e.startRace(o.questions,l.kind==='groups'?o.laps:2,0,t.course,o.items,o.cooldown,l.kind==='groups'?o.time:0);
      for(const id of l.members){
        const p=e.players.get(id),k=e.kart(id);
        if(k)k.epoch=l.epoch;
        if(p&&!base.players.get(id)?.online){p.online=false;if(k)k.offline=true;}
      }
      l.endedAt=0;
    }
    function stage(rows,kind){
      t.heats=rows.map((ids,i)=>{
        const bye=ids.length===1;
        if(bye)t.byes.set(ids[0],(t.byes.get(ids[0])||0)+1);
        return lane(ids,kind==='groups'?'Gruppe '+String.fromCharCode(65+i):bye?'Freilos':rows.length===1?'Finale':'Duell '+(i+1),kind,bye);
      });
      t.selected=t.heats.find(l=>!l.bye)?.id;
      for(const l of t.heats)startLane(l);
      // Track geometry is shared by all host lanes. Move the shared consolation race
      // to the same course now, rather than continuing an old-grid simulation on it.
      if(t.loser&&t.round>0)startLane(t.loser);
    }
    function eliminated(ids,defer=false){
      const fresh=ids.filter(id=>!t.eliminated.has(id));
      if(!fresh.length)return;
      for(const id of fresh)t.eliminated.add(id);
      if(!t.loser){t.loser=lane(fresh,'Loser-Bracket','losers');if(!defer)startLane(t.loser);return;}
      const l=t.loser;
      for(const id of fresh){
        l.members.add(id);t.assigned.set(id,l);put(l,id);
        if(defer)continue;
        notice(l,id);
        const p=l.e.players.get(id);
        if(p&&active(l.e)){l.e.lateJoinKart(p);const k=l.e.kart(id);if(k){k.epoch=l.epoch;k.offline=!p.online;}}
      }
      if(!defer){if(active(l.e))l.e.sendRoster();else startLane(l);}
    }
    function nextStage(rows){
      t.round++;t.course=t.nextCourse();stage(rows,'duels');
    }
    function advance(){
      if(!ready())return;
      const rows=t.heats.map(ranking);
      if(!t.round){
        for(const row of rows)row.slice(0,2).forEach((id,i)=>t.seeds.set(id,i+1));
        eliminated(rows.flatMap(row=>row.slice(2)),true);
        nextStage(bracket.firstDuels(rows));
      }else{
        const survivors=rows.map(r=>r[0]).filter(Boolean);
        eliminated(rows.flatMap(r=>r.slice(1)),survivors.length>1);
        if(survivors.length===1){
          t.champion=survivors[0];
          for(const id of base.players.keys())send(id,{t:'qkPeerTournament',text:'🏆 '+name(t.champion)+' gewinnt das Turnier'});
        }else nextStage(bracket.nextDuels(survivors,t.seeds,t.byes));
      }
      update();base.onChange();
    }
    next.addEventListener('click',advance);
    const roster=base.sendRoster.bind(base);
    base.sendRoster=()=>{if(!t)roster();};
    const hooks={
      startRace(questions,laps,bots,course,items,cooldown,time){
        if(t)return;
        if(!mode.checked)return base.startRace(questions,laps,bots,course,items,cooldown,time);
        const players=[...base.players.values()].filter(p=>p.online);
        if(players.length<4){field('pRaceMsg').textContent='Fürs Turnier braucht es 4 bis 24 menschliche Mitfahrende.';return;}
        seq=base.snapN||0;
        t={course,nextCourse:courseRotation(track.options,course,random),options:{questions,laps,items,cooldown,time,gfx:base.gfx},profiles:new Map(players.map(p=>[p.pid,{pid:p.pid,name:p.name,color:p.color,token:p.token,online:false}])),names:new Map(players.map(p=>[p.pid,p.name])),
          serial:0,generation:0,round:0,heats:[],loser:null,assigned:new Map(),byes:new Map(),seeds:new Map(),eliminated:new Set(),champion:null};
        stage(bracket.groupPlayers(players.map(p=>p.pid)),'groups');update();base.onChange();
      },
      addPlayer(n,token,deliver){
        if(t){
          const prior=base.findByName(String(n||'').trim());
          if(prior&&!prior.online&&prior.token!==token)return {error:'taken'};
          if(!prior&&t.names.size>=24)return {error:'full'};
        }
        if(!t)return base.addPlayer(n,token,deliver);
        // Keep welcome/replaced handling on the room engine, but don't let its
        // immediate lobby/previous-race state leak into a tournament admission.
        let admitting=true, result;
        const relay=m=>{
          if(!admitting||!['s','roster','q','qr','res'].includes(m?.t))deliver(m);
        };
        try{result=base.addPlayer(n,token,relay);}finally{admitting=false;}
        if(result.error)return result;
        const id=result.pid,p=base.players.get(id);
        t.names.set(id,p.name);t.profiles.set(id,{pid:id,name:p.name,color:p.color,token:p.token,online:false});
        if(!t.assigned.has(id)){eliminated([id]);update();}
        const l=t.assigned.get(id),lp=l.e.players.get(id),k=l.e.kart(id);
        if(lp){lp.online=true;lp.seen=Date.now();lp.conn=p.conn;}
        if(k){k.offline=false;k.inp=0;k.repT=null;k.repS=null;}
        notice(l,id);send(id,l.e.rosterMsg());
        const initial=l.e.snapshot();initial.n=l.e.snapN=++seq;send(id,initial);
        if(k?.state==='question'&&k.pending)send(id,{t:'q',text:k.pending.text,ans:k.pending.ans,n:seq+1});
        if(l.e.results)send(id,{t:'res',list:l.e.results});
        if(t.champion)send(id,{t:'qkPeerTournament',text:'🏆 '+name(t.champion)+' gewinnt das Turnier'});
        return result;
      },
      disconnect(id,tag){
        if(!t)return base.disconnect(id,tag);
        const p=base.players.get(id);if(!p||p.conn!==tag)return;
        p.online=false;p.send=null;p.sendFast=null;
        try{p.fastDc?.close();}catch{}p.fastDc=null;
        const l=t.assigned.get(id),lp=l?.e.players.get(id),k=l?.e.kart(id);
        if(lp)lp.online=false;
        if(k){k.offline=true;k.inp=0;}
        base.onChange();
      },
      kick(id){
        if(!t)return base.kick(id);
        const p=base.players.get(id);
        base.kick(id);
        if(p){p.online=false;p.send=null;p.sendFast=null;const l=t.assigned.get(id),k=l?.e.kart(id);
          if(l?.e.players.has(id))l.e.players.get(id).online=false;if(k){k.offline=true;k.inp=0;}}
      },
      onMsg(id,m){
        if(!t)return base.onMsg(id,m);
        const p=base.players.get(id),l=t.assigned.get(id);
        if(!p?.online||!l)return;
        p.seen=Date.now();l.e.onMsg(id,m);
      },
      tick(dt){
        if(!t)return base.tick(dt);
        let changed=false;
        for(const l of lanes()){
          const e=l.e;
          if(active(e))e.tick(dt);
          if(e.phase==='race'&&!e.paused&&e.raceT>=(l.kind==='groups'?Math.max(t.options.time,240):180))e.finish();
          if(e.phase==='results'&&!l.endedAt){l.endedAt=seconds();changed=true;}
          if(l===t.loser&&!t.champion&&l.endedAt&&seconds()-l.endedAt>8&&[...l.members].some(i=>base.players.get(i)?.online)){startLane(l);changed=true;}
        }
        if(changed){update();base.onChange();}
      },
      snapshot(){return (selected()?.e||base).snapshot();},
      broadcastSnap(s){
        if(!t)return base.broadcastSnap(s);
        ++seq;
        for(const l of lanes()){l.e.snapN=seq-1;l.e.broadcastSnap(l.e.snapshot());}
      },
      finish(){
        if(!t)return base.finish();
        for(const l of t.heats)if(!l.bye&&active(l.e)){l.e.rank();l.e.paused=false;l.e.finish();}
        update();base.onChange();
      },
      toLobby(){
        if(!t)return base.toLobby();
        for(const id of base.players.keys())send(id,{t:'qkPeerTournament',text:'',n:seq});
        t=null;base.snapN=seq;
        for(const [id,p] of base.players)if(!p.online)base.players.delete(id);
        base.toLobby();update();
      },
      gmGive(id,item){return (t?.assigned.get(id)?.e||base).gmGive(id,item);}
    };
    end.addEventListener('click',()=>hooks.finish());
    return new Proxy(base,{
      get(real,k){
        if(Object.hasOwn(hooks,k))return hooks[k];
        if(t&&['phase','paused','karts','laps','raceT','results','events'].includes(k))return selected()?.e[k]??real[k];
        const v=real[k];return typeof v==='function'&&k!=='broadcast'?v.bind(real):v;
      },
      set(real,k,v){
        if(t&&k==='paused'){for(const l of lanes())if(active(l.e))l.e.paused=v;}
        else real[k]=v;
        return true;
      }
    });
  }
  function receive(client,m){
    const banner=field('qkPeerTournamentBanner');
    if(banner){banner.textContent=m.text||'';banner.hidden=!m.text;}
    if(Number.isFinite(m.n)){
      client.lastN=Math.max(client.lastN??-1,m.n);
      if(client.cur?.n==null||client.cur.n<=m.n){
        client.cur=null;client.prev=null;client.hist=[];client.pred=null;
        client.qkDrawTime=null;client.results=null;client.overlayKey='';client.hideQ();
      } else client.hist=(client.hist||[]).filter(v=>v.m?.n>m.n);
    }
  }
  root.QuizKartPeerTournament=Object.freeze({attach,receive});
})(globalThis);
