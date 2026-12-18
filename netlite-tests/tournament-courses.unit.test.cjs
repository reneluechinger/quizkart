const {readFileSync}=require('node:fs');
const {join}=require('node:path');
const {runInNewContext}=require('node:vm');
const {test}=require('node:test');
const assert=require('node:assert/strict');

const context={};
const source=readFileSync(join(__dirname,'..','quizkart-tournament-peer.js'),'utf8');
const exportLine='  root.QuizKartPeerTournament=';
assert.ok(source.includes(exportLine));
runInNewContext(source.replace(exportLine,'  root.testCourseRotation=courseRotation;\n'+exportLine),context);
const options=(...values)=>values.map(value=>({value:String(value)}));

test('selected opener is excluded from the deck, which does not repeat before exhaustion',()=>{
  const random=()=>0;
  const next=context.testCourseRotation(options(0,1,2,3),1,random);
  assert.deepEqual(Array.from({length:3},next),[0,2,3]);
  assert.deepEqual(Array.from({length:3},next),[0,1,2]);
});
test('disabled or invalid courses are ignored and duplicates do not skew rotation',()=>{
  const next=context.testCourseRotation([...options(6,6,8,8,'non-map'),{value:'9',disabled:true}],6,()=>.4);
  assert.deepEqual(Array.from({length:5},next),[8,6,8,6,8]);
});
test('the only available course remains playable',()=>{
  const next=context.testCourseRotation(options(6),6,()=>.5);
  assert.equal(next(),6);
});
test('the random draw does not fix a map ordering',()=>{
  const next=context.testCourseRotation(options(6,7,8,9),6,()=>.99);
  assert.deepEqual(Array.from({length:3},next),[9,8,7]);
});
