const test=require('node:test'), assert=require('node:assert/strict');
const garage=require('../quizkart-garage.js');
test('six options per category, with an optional choice to omit the sticker',()=>{
  assert.equal(Object.keys(garage.catalog).length,5);
  for(const options of Object.values(garage.catalog)) assert.equal(new Set(options).size,6);
  assert.deepEqual(garage.sanitize({body:99,paint:'2',wheels:2,wing:4,sticker:-1}),{body:0,paint:0,wheels:2,wing:4,sticker:-1});
});
test('storage validates, survives a reload, and can fail safely',()=>{
  let data;
  const store={getItem:()=>data,setItem:(_,v)=>{data=v}};
  assert.equal(garage.load(store),null);
  const selection={body:4,paint:2,wheels:3,wing:1,sticker:5};
  assert.equal(garage.store(selection,store),true);
  assert.deepEqual(garage.load(store),selection);
  data='{ invalid';assert.equal(garage.load(store),null);
  const blocked={setItem(){throw Error('blocked')},getItem(){throw Error('blocked')}};
  assert.equal(garage.store(selection,blocked),false);
  assert.equal(garage.load(blocked),null);
});

test('six curated skins include valid, distinct combinations and keep the existing saved format',()=>{
  assert.equal(garage.presets.length,6);
  assert.equal(new Set(garage.presets.map(garage.signature)).size,6);
  for(const {name,...parts} of garage.presets) {
    assert.ok(name.length>2);
    assert.deepEqual(garage.sanitize(parts),parts);
  }
});
