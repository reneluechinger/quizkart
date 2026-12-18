const test=require('node:test'),a=require('node:assert/strict'),{build}=require('../quiz-bank.js');
require('../quiz-bank-data.js');
const sample=['mechanik-test','N&T','Test','Eine Frage?','Richtig','Falsch','Anders','Noch anders'];
test('published catalogue maintains 5 sets and answer 1',()=>{
 const b=build(globalThis.QuizKartBankRows);
 a.equal(b.size,5);a.equal([...b.values()].reduce((s,x)=>s+x.questions.length,0),236);
 a.equal(b.get('allgemeinwissen-3os').questions.length,100);
 a.equal(b.get('weihnachten').questions.length,100);
 a.equal(b.get('mechanik-reibung').questions[0][1],'Haftreibung');
 for (const set of b.values()) for(const [i,l] of set.text.split('\n').entries()) {
  a.deepEqual(l.split('; '),set.questions[i]);a.equal(l.split('; ').length,5);
 }
});
test('reject malformed separators, duplicates, conflicting metadata and unsafe keys',()=>{
 const bad1=sample.slice();bad1[3]='x;y';const bad2=sample.slice();bad2[7]='Falsch';
 const bad3=sample.slice();bad3[0]='__proto__';const other=sample.slice();other[2]='Different';other[3]='Another?';
 const set=build([bad1,bad2,bad3,sample,sample,other]).get(sample[0]);
 a.equal(set.questions.length,1);a.equal(build([bad1,bad2,bad3]).size,0);
});
