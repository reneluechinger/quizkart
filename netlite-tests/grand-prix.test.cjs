const {test}=require('node:test'),a=require('node:assert/strict');
const q=require('../quizkart-grand-prix.js');
const opts=values=>values.map(value=>({value:String(value)}));
test('exact 24-seat scoring curve',()=>{
 a.deepEqual(Array.from({length:24},(_,i)=>q.scoreFor(i+1)),[15,12,10,9,8,7,6,5,4,3,2,1,...Array(12).fill(0)]);
});
test('host course starts; next three random draws are distinct, track optgroup is respected',()=>{
 const options=[...opts([0,1,2,3,4,5,5]),{value:'6',disabled:true},{value:'7',parentElement:{disabled:true}},{value:'invalid'}];
 a.deepEqual(q.drawCourses(options,2,()=>.99),[2,5,4,3]);
 a.deepEqual(q.drawCourses(options,2,()=>0),[2,0,1,3]);
 a.equal(q.drawCourses(opts([0,1,2]),0),null);
});
test('auto standings score only finishers; manual scores active starters and offline finishers',()=>{
 const results=[1,2,3,4].map(id=>({id}));
 const karts=[{id:1,pid:1,finishT:2},{id:2,pid:2,offline:true,finishT:3},{id:3,pid:3,offline:true,finishT:null},{id:4,pid:4,finishT:null}];
 const people=new Map([[1,{online:true}],[2,{online:false}],[3,{online:false}],[4,{online:true}]]);
 a.deepEqual(q.scoredRace(results,karts,people,false).map(x=>x.id),[1,2]);
 a.deepEqual(q.scoredRace(results,karts,people,true).map(x=>x.id),[1,2,4]);
});
test('count-back and then latest race decide tied scores; exact ties share rank',()=>{
 const x=(name,points,places,order)=>({name,points,places,order});
 const result=q.standings([
  x('Wins',15,[1],1),x('Never',15,[2,10],0),
  x('Recent',27,[2,1],2),x('Early',27,[1,2],3),
  x('A',0,[],4),x('B',0,[],5)
 ]);
 a.deepEqual(result.map(x=>[x[0],x[1]]),[[1,'Recent'],[2,'Early'],[3,'Wins'],[4,'Never'],[5,'A'],[5,'B']]);
});
