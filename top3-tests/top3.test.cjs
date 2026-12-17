const { leaders }=require('../quiz-top3.js'),test=require('node:test'),a=require('node:assert/strict');
const kart=(id,pos)=>[id,10,10,0,0,0,pos];
const r={karts:new Map([['p1',{name:'Zoe'}],['p2',{name:'Ada'}],['p3',{name:'Sven'}],['p4',{name:'Bot'}]])};
test('uses existing host place, not packet order or local position',()=>{
const k=[kart('p3',3),kart('p1',2),kart('p4',4),kart('p2',1)];
a.deepEqual(leaders({ph:'race',k},r,'p1'),[
{rank:1,name:'Ada',own:false},{rank:2,name:'Du',own:true},{rank:3,name:'Sven',own:false}]);
});
test('hides lobby, never fabricates missing names or positions',()=>{
 a.deepEqual(leaders({ph:'countdown',k:[kart('p1',1)]},r,'p1'),[]);
 a.deepEqual(leaders({ph:'race',k:[kart('x',1),kart('p2',2),kart('p4',5)]},r,'p1'),[{rank:2,name:'Ada',own:false}]);
});
