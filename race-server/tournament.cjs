'use strict';

const {groupPlayers,firstDuels,nextDuels}=require('../quizkart-tournament-bracket.js');
const {createEngine}=require('./engine.cjs');
const active=e=>e.phase==='race'||e.phase==='countdown';

class Tournament {
  constructor(room,options,deliver){
    this.room=room;
    this.options=options;
    this.deliver=deliver;
    this.round=0;
    this.history=[];
    this.seeds=new Map();
    this.byes=new Map();
    this.assigned=new Map();
    this.eliminated=new Set();
    this.selected=null;
    this.champion=null;
    this.serial=0;
    this.matches=[];
    this.loser=null;
    const ids=[...room.engine.players.values()].filter(p=>p.online).map(p=>p.pid);
    this.startStage(groupPlayers(ids),'groups');
  }
  label(){return this.round===0?'Gruppenphase':this.matches.length===1&&!this.matches[0].bye?'Finale':'K.-o.-Runde '+this.round;}
  createLane(ids,label,kind,stage,hold=false){
    const lane={id:'m'+ ++this.serial,label,kind,members:new Set(ids),stage,engine:createEngine().engine,started:false,bye:hold,endedAt:0};
    for(const p of ids){this.assigned.set(p,lane);this.putPlayer(lane,p);}
    return lane;
  }
  putPlayer(lane,pid){
    const base=this.room.engine.players.get(pid);
    if(!base||lane.engine.players.has(pid))return;
    lane.engine.players.set(pid,{pid,name:base.name,color:base.color,online:base.online,conn:1,seen:Date.now(),right:0,wrong:0,token:base.token,
      send:m=>this.deliver(pid,m)});
  }
  notice(lane,pid){
    this.deliver(pid,{t:'qkTournament',label:lane.label,kind:lane.kind,stage:lane.stage});
  }
  startLane(lane){
    const e=lane.engine;
    for(const id of lane.members){
      this.putPlayer(lane,id);
      // Keep a reserved kart even if its player is temporarily disconnected.
      const p=e.players.get(id);
      if(p) p.online=true;
    }
    e.snapN=this.room.seq;
    const o=this.options;
    e.gfx=o.gfx;
    for(const id of lane.members)this.notice(lane,id);
    e.startRace(o.questions,lane.kind==='groups'?o.laps:2,0,o.track,o.items,o.cooldown,lane.kind==='groups'?o.time:0);
    for(const id of lane.members){
      if(this.room.engine.players.get(id)?.online)continue;
      const p=e.players.get(id),k=e.kart(id);
      if(p)p.online=false;
      if(k){k.offline=true;k.inp=0;}
    }
    lane.started=true;lane.endedAt=0;
  }
  startStage(groups,kind){
    this.matches=groups.map((ids,i)=>{
      const bye=ids.length===1;
      const label=kind==='groups'?'Gruppe '+String.fromCharCode(65+i):bye?'Freilos: nächste Runde':groups.length===1?'Finale':'Duell '+(i+1);
      const lane=this.createLane(ids,label,kind,kind==='groups'?'Gruppenphase':'K.-o.-Runde '+this.round,bye);
      if(bye){
        const id=ids[0];
        this.byes.set(id,(this.byes.get(id)||0)+1);
        this.notice(lane,id);
        // Empty phase until all real duels end; the participant is still in the winner tree.
        // Give them an untimed two-lap practice in their own lane, never used for promotion.
        this.startLane(lane);
      }else this.startLane(lane);
      return lane;
    });
    this.selected=this.matches.find(l=>!l.bye)?.id??null;
  }
  get lanes(){return this.loser?[...this.matches,this.loser]:this.matches;}
  current(){return this.lanes.find(l=>l.id===this.selected)||this.matches[0];}
  forPlayer(pid){return this.assigned.get(pid);}
  titles(){return this.champion?'Turnier beendet':this.label();}
  rankings(lane){return lane.bye?[...lane.members]:(lane.engine.results||[]).map(r=>r.id);}
  ready(){
    return !this.champion&&this.matches.every(l=>l.bye||l.engine.phase==='results');
  }
  joinLoser(ids){
    const fresh=ids.filter(id=>!this.eliminated.has(id));
    if(!fresh.length)return;
    for(const id of fresh)this.eliminated.add(id);
    if(!this.loser){
      this.loser=this.createLane(fresh,'Loser-Bracket','losers','Paralleles Rennen');
      this.startLane(this.loser);return;
    }
    const lane=this.loser,e=lane.engine;
    for(const id of fresh){
      lane.members.add(id);this.assigned.set(id,lane);
      this.putPlayer(lane,id);
      this.notice(lane,id);
      if(active(e)){
        const p=e.players.get(id);if(p){e.lateJoinKart(p);if(!p.online&&e.kart(id))e.kart(id).offline=true;}
      }
    }
    if(active(e))e.sendRoster();
    else this.startLane(lane);
  }
  advance(){
    if(!this.ready())return false;
    const old=this.matches;
    const rankings=old.map(l=>this.rankings(l));
    this.history.push({label:this.label(),matches:old.map((l,i)=>({label:l.label,ranking:rankings[i].map(id=>this.name(id))}))});
    if(this.round===0){
      for(const row of rankings){row.slice(0,2).forEach((id,i)=>this.seeds.set(id,i+1));}
      this.joinLoser(rankings.flatMap(row=>row.slice(2)));
      this.round++;
      this.startStage(firstDuels(rankings),'duels');
    }else{
      const survivors=rankings.map(row=>row[0]).filter(Boolean);
      this.joinLoser(rankings.flatMap(row=>row.slice(1)));
      if(survivors.length===1){
        this.champion=survivors[0];
        for(const id of this.room.guests.keys())this.deliver(id,{t:'qkTournament',label:'🏆 '+this.name(this.champion)+' gewinnt das Turnier',kind:'champion',stage:'Finale'});
      }else{
        this.round++;
        this.startStage(nextDuels(survivors,this.seeds,this.byes),'duels');
      }
    }
    return true;
  }
  resume(id){
    const lane=this.forPlayer(id);
    if(!lane){this.joinLoser([id]);return;}
    const p=lane.engine.players.get(id), k=lane.engine.kart(id);
    if(p){p.online=true;p.seen=Date.now();}
    if(k){
      k.offline=false;k.inp=0;k.repT=null;k.repS=null;k.posSeq=0;
      if(k.state==='question'&&k.pending)this.deliver(id,{t:'q',text:k.pending.text,ans:k.pending.ans,n:this.room.seq+1});
    }
    this.notice(lane,id);
    this.deliver(id,lane.engine.rosterMsg());
    if(lane.engine.results)this.deliver(id,{t:'res',list:lane.engine.results});
  }
  disconnect(id){
    const lane=this.forPlayer(id), p=lane?.engine.players.get(id), k=lane?.engine.kart(id);
    if(p)p.online=false;
    if(k){k.offline=true;k.inp=0;}
  }
  name(id){return this.room.engine.players.get(id)?.name||'–';}
  tick(elapsed,steps,now){
    for(const l of this.lanes){
      const e=l.engine;
      if(active(e))for(let i=0;i<steps;i++)e.tick(elapsed/steps);
      if(e.phase==='race'&&e.raceT>=(l.kind==='groups'?Math.max(this.options.time,240):180))e.finish();
      if(e.phase==='results'&&!l.endedAt)l.endedAt=now;
      if(l.kind==='losers'&&!this.champion&&l.endedAt&&now-l.endedAt>8000&&[...l.members].some(id=>this.room.engine.players.get(id)?.online))this.startLane(l);
    }
  }
  state(){
    return {stage:this.titles(),canAdvance:this.ready(),finishing:this.round>0&&this.matches.length===1,
      champion:this.champion?this.name(this.champion):null,
      selected:this.current()?.id,
      matches:this.lanes.map(l=>({id:l.id,label:l.label,players:[...l.members].map(id=>this.name(id)),
        done:l.bye||l.engine.phase==='results',ranking:this.rankings(l).map(id=>this.name(id))})),
      history:this.history};
  }
}
module.exports={Tournament,active};
