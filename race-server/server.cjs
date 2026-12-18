'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const {WebSocketServer, WebSocket} = require('ws');
const {createEngine, root} = require('./engine.cjs');
const {Tournament,active}=require('./tournament.cjs');

// One bounded process, in-memory sessions. Do not put behind a load balancer with >1 replica.
function createRaceServer({
  teacherKey = process.env.TEACHER_KEY,
  publicOrigin = process.env.PUBLIC_ORIGIN || process.env.RENDER_EXTERNAL_URL,
  maxRooms = 6,
} = {}) {
  if(typeof teacherKey !== 'string' || teacherKey.length < 16) throw Error('TEACHER_KEY: at least 16 characters required');
  if(publicOrigin && new URL(publicOrigin).origin !== publicOrigin) throw Error('PUBLIC_ORIGIN must be an origin with no trailing slash');
  const allowed = new Set(fs.readdirSync(root).filter(x=>/^(?:quiz[\w-]*\.(?:js|css|svg))$/.test(x)));
  const html = fs.readFileSync(path.join(root,'index.html'),'utf8')
    .replace('<head>', '<head><meta name="quizkart-race-server" content="1">')
    .replace(/<script src="https:\/\/unpkg\.com\/peerjs[^"]+"><\/script>/,'')
    .replace(/https:\/\/unpkg\.com\/three[^"]+/, './vendor/three.min.js')
    .replace('Dieses Gerät ist der Host und muss bis zum Schluss offen bleiben.','Der Rennserver hält den Raum auch ohne diesen Tab offen.');
  if(!html.includes('name="quizkart-race-server"')) throw Error('Missing server mode marker');
  const assets = new Map([...allowed].map(x=>['/'+x,fs.readFileSync(path.join(root,x))]));
  assets.set('/vendor/three.min.js',fs.readFileSync(require.resolve('three/build/three.min.js')));
  let ready = true;
  const rooms = new Map(), attempts = new Map();
  const server = http.createServer((req,res)=>{
    const p = (req.url||'').split('?')[0];
    res.setHeader('X-Content-Type-Options','nosniff');
    res.setHeader('Referrer-Policy','no-referrer');
    if(req.method!=='GET' && req.method!=='HEAD') {res.writeHead(405).end();return;}
    let data, type;
    if(p==='/healthz'){data=JSON.stringify({ready,protocol:1});type='application/json';if(!ready)res.statusCode=503;}
    else if(p==='/' || p==='/index.html'){data=html;type='text/html; charset=utf-8';}
    else if(assets.has(p)){data=assets.get(p);type=p.endsWith('.css')?'text/css':p.endsWith('.svg')?'image/svg+xml':'text/javascript';}
    else {res.writeHead(404).end('Nicht gefunden');return;}
    res.setHeader('Cache-Control','no-cache');
    res.setHeader('Content-Type',type);
    res.end(req.method==='HEAD'?undefined:data);
  });
  const wss = new WebSocketServer({noServer:true, maxPayload:256*1024, perMessageDeflate:false});
  const approved = (value,expected)=>typeof value==='string' && value.length<=256 &&
    crypto.timingSafeEqual(crypto.createHash('sha256').update(value).digest(),crypto.createHash('sha256').update(expected).digest());
  function expiredRoom(room){
    rooms.delete(room.code);
    room.teacher?.close(1001,'Rennraum geschlossen');
    for(const ws of room.guests.values()) ws.close(1001,'Rennraum geschlossen');
  }
  function send(ws, value, snapshot=false){
    if(ws?.readyState !== WebSocket.OPEN) return;
    if(snapshot && ws.bufferedAmount>16384) return;
    if(ws.bufferedAmount>256*1024){ws.terminate();return;}
    ws.send(typeof value==='object' && !ArrayBuffer.isView(value) ? JSON.stringify(value) : value);
  }
  function newRoom(){
    let code;
    const alphabet='23456789ABCDEFGHJKMNPQRSTUVWXYZ';
    do {code=Array.from({length:4},()=>alphabet[crypto.randomInt(alphabet.length)]).join('');} while(rooms.has(code));
    const runtime=createEngine();
    const room={...runtime,code,secret:crypto.randomBytes(32).toString('hex'),guests:new Map(),
      names:new Map(),created:Date.now(),teacherSeen:Date.now(),seq:0,lastSnap:0,lastMeta:0};
    const originalRoster=room.engine.sendRoster.bind(room.engine);
    room.engine.sendRoster=()=>{if(!room.tournament)originalRoster();};
    rooms.set(code,room);
    return room;
  }
  function teacherMeta(r){
    const e=r.tournament?.current()?.engine||r.engine;
    send(r.teacher,{tournament:r.tournament?.state()||null,type:'state',players:[...r.engine.players.values()].map(
      ({pid,name,color,online,rtt,fps})=>({pid,name,color,online,rtt,fps})),
      events:e.events.slice(0,40),results:e.results,
      qstats:e.phase==='results'?[...e.qstats].slice(0,250):[],
      kartInfo:e.karts.map(({id,name,color,pid,place,prog,item,state,offline,monsterT,bot})=>({id,name,color,pid,place,prog,item,state,offline,monsterT,bot}))});
  }
  const int=(x,min,max,fallback)=>Number.isInteger(x)?Math.min(max,Math.max(min,x)):fallback;
  function teacherCommand(room, ws, m){
    const e=room.engine;
    room.teacherSeen=Date.now();
    if(m.type==='ping'){send(ws,{type:'pong'});return;}
    if(m.type!=='cmd')return;
    const inRace=active(e);
    const t=room.tournament;
    if(t){
      if(m.cmd==='tournamentAdvance')t.advance();
      else if(m.cmd==='tournamentWatch'&&t.lanes.some(l=>l.id===m.id))t.selected=m.id;
      else if(m.cmd==='pause'){for(const l of t.lanes)if(active(l.engine))l.engine.paused=m.value===true;}
      else if(m.cmd==='give'&&typeof m.id==='string'&&room.allowed.includes(m.value))t.forPlayer(m.id)?.engine.gmGive(m.id,m.value);
      else if(m.cmd==='finish'){
        // The teacher can take a photo finish by ending the competitive heats together.
        for(const l of t.matches)if(!l.bye&&active(l.engine)){l.engine.paused=false;l.engine.finish();}
      }else if(m.cmd==='lobby'){
        room.tournament=null;
        for(const [id,p] of e.players) if(!p.online)e.players.delete(id);
        e.toLobby();
        for(const id of room.guests.keys())send(room.guests.get(id),{t:'qkTournament',label:''});
      }else if(m.cmd==='close'){expiredRoom(room);return;}
      teacherMeta(room);return;
    }
    if((m.cmd==='start'||m.cmd==='tournamentStart')&&!inRace){
      const a=m.args;
      if(!Array.isArray(a) || !Array.isArray(a[0]) || a[0].length>1500) {send(ws,{type:'notice',text:'Die Fragenliste ist zu gross oder ungültig.'});return;}
      const q=a[0].filter(x=>x&&typeof x.q==='string'&&Array.isArray(x.answers)&&x.answers.length>=2&&x.answers.length<=4&&x.answers.every(y=>typeof y==='string'))
        .map(x=>({q:x.q.slice(0,1000),answers:x.answers.map(y=>y.slice(0,500))}));
      const bots=int(a[2],0,23,0);
      if(m.cmd==='tournamentStart'){
        if([...e.players.values()].filter(p=>p.online).length<4){send(ws,{type:'notice',text:'Fürs Turnier braucht es mindestens vier Mitfahrende.'});return;}
        room.tournament=new Tournament(room,{questions:q,gfx:int(a[7],0,2,0),laps:int(a[1],1,40,4),
          track:int(a[3],0,room.tracks-1,0),items:Array.isArray(a[4])?a[4].filter(x=>room.allowed.includes(x)):room.allowed,
          cooldown:(!q.length&&a[5]===0)?0:int(a[5],5,15,10),time:int(a[6],0,1800,0)},
          (id,value)=>send(room.guests.get(id),value));
        teacherMeta(room);return;
      }
      if(!bots&&![...e.players.values()].some(p=>p.online)){send(ws,{type:'notice',text:'Noch keine Mitfahrenden im Raum.'});return;}
      e.gfx=int(a[7],0,2,0);
      e.startRace(q,int(a[1],1,40,4),bots,int(a[3],0,room.tracks-1,0),
        Array.isArray(a[4])?a[4].filter(x=>room.allowed.includes(x)):room.allowed,
        (!q.length && a[5]===0) ? 0 : int(a[5],5,15,10),int(a[6],0,1800,0));
    }else if(m.cmd==='pause'&&inRace) e.paused=m.value===true;
    else if(m.cmd==='lobby') e.toLobby();
    else if(m.cmd==='finish'&&inRace){e.paused=false;e.finish();}
    else if(m.cmd==='kick'&&typeof m.id==='string'){e.kick(m.id);room.guests.get(m.id)?.close(1008,'Entfernt');}
    else if(m.cmd==='give'&&typeof m.id==='string'&&room.allowed.includes(m.value)) e.gmGive(m.id,m.value);
    else if(m.cmd==='close') {expiredRoom(room); return;}
    else return;
    teacherMeta(room);
  }
  wss.on('connection',(ws)=>{
    let bound, role,pid,tag,budget=0,second=0;
    ws.alive=true;
    ws.on('pong',()=>{ws.alive=true;});
    const first=setTimeout(()=>{if(!bound)ws.close(1008,'Anmeldung fehlt');},5000);
    const rejected=reason=>{send(ws,{t:'reject',reason});ws.close(1008,'Beitritt abgelehnt');};
    ws.on('error',()=>{});
    ws.on('close',()=>{
      clearTimeout(first);
      if(role==='guest'&&bound.guests.get(pid)===ws){
        bound.guests.delete(pid);
        if(bound.tournament){
          const p=bound.engine.players.get(pid);
          if(p&&p.conn===tag){p.online=false;p.send=null;bound.tournament.disconnect(pid);}
        }else bound.engine.disconnect(pid,tag);
        teacherMeta(bound);
      }
      if(role==='teacher'&&bound.teacher===ws)bound.teacher=null;
    });
    ws.on('message',(bytes,binary)=>{
      const sec=Math.floor(Date.now()/1000);
      if(sec!==second){second=sec;budget=0;}
      if(binary || ++budget>85){ws.close(1008,'Zu viele Nachrichten');return;}
      let m;
      try {m=JSON.parse(bytes.toString());} catch {ws.close(1007);return;}
      if(!m || typeof m!=='object'||Array.isArray(m))return;
      try{
        if(!bound){
          if(m.type==='create'||m.type==='resume'){
            if(m.type==='create'&&!approved(m.key,teacherKey)){send(ws,{type:'notice',text:'Der Lehrpersonen-Schlüssel stimmt nicht.'});ws.close(1008);return;}
            if(m.type==='resume'){
              const r=rooms.get(m.code);
              if(!r||!approved(m.secret,r.secret)){send(ws,{type:'notice',text:'Der Rennraum ist nicht mehr verfügbar.'});ws.close(1008);return;}
              bound=r;
            }else{
              if(rooms.size>=maxRooms){send(ws,{type:'notice',text:'Der Server hat gerade keine freien Rennräume.'});ws.close(1013);return;}
              bound=newRoom();
            }
            clearTimeout(first);role='teacher';bound.teacher?.close(1000);bound.teacher=ws;bound.teacherSeen=Date.now();
            send(ws,{type:'ready',code:bound.code,secret:bound.secret});teacherMeta(bound);return;
          }
          if(m.type!=='join'||typeof m.code!=='string'||!/^([A-Z0-9]{4})$/.test(m.code)) {rejected('room');return;}
          const r=rooms.get(m.code);
          if(!r){rejected('room');return;}
          if(typeof m.name!=='string'||typeof m.token!=='string'||!/^[a-zA-Z0-9-]{12,100}$/.test(m.token)){rejected('name');return;}
          const name=String(m.name).replace(/[^\p{L}\p{N} ._\-]/gu,'').replace(/\s+/g,' ').trim().slice(0,14);
          if(!name){rejected('name');return;}
          const existing=r.engine.findByName(name.toLowerCase());
          if(existing&&existing.token!==m.token){rejected('taken');return;}
          if(!existing&&r.names.has(name.toLowerCase())&&r.names.get(name.toLowerCase())!==m.token){rejected('taken');return;}
          if(!existing&&r.names.size>=100){rejected('full');return;}
          const seat=r.engine.addPlayer(name,m.token,value=>send(ws,value));
          if(seat.error){rejected(seat.error);return;}
          r.names.set(name.toLowerCase(),m.token);
          bound=r;role='guest';pid=seat.pid;tag=seat.tag;
          clearTimeout(first);
          r.guests.get(pid)?.close(1000);
          r.guests.set(pid,ws);
          r.tournament?.resume(pid);
          teacherMeta(r);
          return;
        }
        if(bytes.length>(role==='teacher'?256*1024:2048)){ws.close(1009);return;}
        if(role==='teacher'){if(bound.teacher===ws)teacherCommand(bound,ws,m);return;}
        if(bound.guests.get(pid)!==ws)return;
        const mainPlayer=bound.engine.players.get(pid);
        const engine=bound.tournament?.forPlayer(pid)?.engine||bound.engine;
        const player=engine.players.get(pid);
        if(!player)return;
        if(m.t==='ping'){
          if(typeof m.ts!=='number'||!Number.isFinite(m.ts)) return;
          if(mainPlayer){mainPlayer.rtt=int(m.rtt,0,30000,0);mainPlayer.fps=int(m.fps,0,240,0);}
          send(ws,{t:'pong',ts:m.ts});return;
        }
        if(m.t==='in'&&Number.isInteger(m.k)){player.inputAt=Date.now();engine.onMsg(pid,{t:'in',k:m.k});}
        if(m.t==='a'&&Number.isInteger(m.i)&&m.i>=0&&m.i<=3)engine.onMsg(pid,{t:'a',i:m.i});
        if(m.t==='qreq'||m.t==='use')engine.onMsg(pid,{t:m.t});
        if(m.t==='pos'&&['x','y','a','v','e','s'].every(k=>typeof m[k]==='number'&&Number.isFinite(m[k])&&Math.abs(m[k])<1e8)){
          player.inputAt=Date.now();
          engine.onMsg(pid,{t:'pos',x:m.x,y:m.y,a:m.a,v:m.v,e:m.e,s:m.s});
        }
      }catch(e){
        // Intentionally do not log socket input, question text or names.
        console.error('Quiz Kart command failed:',e.name);
        send(ws,{type:'notice',text:'Der Server konnte den Befehl nicht ausführen.'});
      }
    });
  });
  server.on('upgrade',(req,socket,head)=>{
    const origin=publicOrigin||'http://'+req.headers.host;
    if(req.url!=='/race/v1'||!req.headers.host||req.headers.origin!==origin||!ready||wss.clients.size>=maxRooms*32){socket.destroy();return;}
    const ip=process.env.TRUST_PROXY==='1'
      ? String(req.headers['x-forwarded-for']||'').split(',').at(-1).trim()||socket.remoteAddress : socket.remoteAddress;
    const now=Date.now();
    const entry=attempts.get(ip);
    if(entry && now-entry.since<60000){if(++entry.count>160){socket.destroy();return;}}
    else attempts.set(ip,{since:now,count:1});
    if(attempts.size>5000)attempts.clear();
    wss.handleUpgrade(req,socket,head,ws=>wss.emit('connection',ws,req));
  });
  let last=performance.now();
  const loop=setInterval(()=>{
    const now=performance.now(), elapsed=Math.min(.12,Math.max(0,(now-last)/1000));last=now;
    const steps=Math.max(1,Math.ceil(elapsed*60));
    for(const r of rooms.values()){
      try{
        const e=r.engine;
        if(r.tournament)r.tournament.tick(elapsed,steps,now);
        else if(active(e))for(let i=0;i<steps;i++)e.tick(elapsed/steps);
        if(now-r.lastSnap>=80){
          r.lastSnap=now;
          ++r.seq;
          if(r.tournament){
            const t=r.tournament;
            for(const l of t.lanes){
              const s=l.engine.snapshot();s.n=l.engine.snapN=r.seq;
              const packed=r.pack(s);
              const payload=packed?Buffer.from(packed):JSON.stringify(s);
              for(const id of l.members)if(t.forPlayer(id)===l)send(r.guests.get(id),payload,true);
              if(t.current()===l)send(r.teacher,JSON.stringify(s),true);
            }
          }else{
            const s=e.snapshot();s.n=e.snapN=r.seq;
            const packed=r.pack(s);
            const payload=packed ? Buffer.from(packed) : JSON.stringify(s);
            for(const ws of r.guests.values())send(ws,payload,true);
            send(r.teacher,JSON.stringify(s),true);
          }
        }
        if(now-r.lastMeta>=450){
          r.lastMeta=now;
          const clock=Date.now();
          for(const engine of r.tournament?r.tournament.lanes.map(l=>l.engine):[e])
            for(const k of engine.karts){
              if(k.pid && clock-(engine.players.get(k.pid)?.inputAt||0)>2500)k.inp=0;
            }
          teacherMeta(r);
        }
      }catch(e){console.error('Quiz Kart room stopped:',e.name);expiredRoom(r);}
    }
  },16);
  const maintenance=setInterval(()=>{
    const now=Date.now();
    for(const r of rooms.values()){
      if(now-r.created>3*3600000||(!r.teacher&&!r.guests.size&&now-r.teacherSeen>15*60000))expiredRoom(r);
    }
    for(const [k,v] of attempts)if(now-v.since>60000)attempts.delete(k);
    for(const ws of wss.clients){
      if(!ws.alive){ws.terminate();continue;}
      ws.alive=false;ws.ping();
    }
  },15000);
  server.stopRaceServer=()=>{
    ready=false;clearInterval(loop);clearInterval(maintenance);
    for(const ws of wss.clients) ws.terminate();
    rooms.clear();wss.close();
    return new Promise(resolve=>server.close(resolve));
  };
  return server;
}
if(require.main===module){
  const teacherKey=process.env.TEACHER_KEY||crypto.randomBytes(12).toString('hex');
  if(!process.env.TEACHER_KEY) console.log('Lokaler Lehrpersonen-Schlüssel:',teacherKey);
  const server=createRaceServer({teacherKey});
  const port=Number(process.env.PORT)||8080;
  const bind=process.env.HOST||'127.0.0.1';
  server.listen(port,bind,()=>console.log('Quiz Kart Rennserver läuft auf Port '+port));
  for(const sig of ['SIGTERM','SIGINT']) process.once(sig,()=>server.stopRaceServer());
}
module.exports={createRaceServer};
