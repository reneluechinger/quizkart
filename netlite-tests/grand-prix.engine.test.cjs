const a=require('node:assert/strict'),gp=require('../quizkart-grand-prix.js');
const {createEngine}=require('../race-server/engine.cjs');
const {test}=require('node:test');

test('stock engine runs and scores four Grand Prix races with DNF, reconnect and late entry',()=>{
 const {engine:raw,allowed}=createEngine();
 class Element{
  constructor(){this.handlers={};this.value='';this.child=[];this.hidden=false;this.classList={contains:()=>true};}
  addEventListener(t,h){this.handlers[t]=h;} click(){this.handlers.click?.();}
  replaceChildren(...v){this.child=v;} append(v){this.child.push(v);}
  insertRow(){const e=new Element();this.child.push(e);return e;}
  insertCell(){return this.insertRow();} createTHead(){return this.insertRow();} createTBody(){return this.insertRow();}
  dispatchEvent(e){this.handlers[e.type]?.();}
 }
 const fields=new Map();const get=id=>{if(!fields.has(id))fields.set(id,new Element());return fields.get(id);};
 global.document={getElementById:get,createElement:()=>new Element(),querySelector:()=>null};
 global.MutationObserver=class{observe(){}};
 get('sTrack').options=Array.from({length:22},(_,i)=>({value:String(i),textContent:'Course '+i}));
 get('qkGrandPrixMode').checked=true;
 const e=gp.attach(raw,{random:()=>.34});
 const events=new Map();
 function join(name,token){const test=[];const r=e.addPlayer(name,token,m=>{if(m.t==='qkGrandPrix')test.push(m);});events.set(name,test);return r;}
 const roster=Array.from({length:23},(_,i)=>['Stu '+i,'tok-'+i]);
 for(const [name,token] of roster)join(name,token);
 e.startRace([],2,0,9,allowed,0,0);
 const tracks=[];
 function stage(i,weights,manual=true){
  tracks.push(e.snapshot().tr);e.phase='race';
  for(const k of e.karts){const position=weights.indexOf(k.name);k.prog=position<0?0:1.6-position*.06;if(!manual&&position>=0){k.state='done';k.finishT=2+position;}}
  if(manual)e.finish();else{e.endT=0;e.tick(1/60);}
  const board=events.get('Stu 0').at(-1);
  a.equal(board.mode,'scored');a.equal(board.round,i);return board;
 }
 a.equal(stage(1,['Stu 1','Stu 0']).rows[0][1],'Stu 1');
 const hold=e.findByName('Stu 1');e.disconnect(hold.pid,hold.conn);
 get('qkGrandPrixNext').click();a.equal(e.karts.length,22);
 a.equal(join('Stu 1','fake').error,'taken');
 const restored=join('Stu 1','tok-1');a.notEqual(restored.pid,hold.pid);
 join('Late','tok-late');a.equal(e.karts.length,24);
 const board=stage(2,['Stu 0','Stu 1'],false);a.deepEqual(board.rows.slice(0,2).map(x=>[x[1],x[2]]),[['Stu 0',27],['Stu 1',27]]);a.equal(board.rows.find(x=>x[1]==='Late')[2],0);
 for(let i=3;i<=4;i++){get('qkGrandPrixNext').click();stage(i,['Stu 0','Stu 1','Late']);}
 const final=events.get('Stu 0').at(-1);a.equal(final.rows.length,24);a.deepEqual(['Stu 0','Stu 1','Late'].map(n=>final.rows.find(r=>r[1]===n)).map(x=>[x[1],x[2]]),[['Stu 0',57],['Stu 1',51],['Late',20]]);
 a.equal(new Set(tracks).size,4);a.equal(tracks[0],9);
});
