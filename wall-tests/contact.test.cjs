const {test}=require('node:test');
const assert=require('node:assert/strict');
const {resolve,contact,support}=require('../quizkart-wall-contact.js');
const straight=Array.from({length:101},(_,i)=>({x:8*(i-50),y:0,tx:1,ty:0,nx:0,ny:1}));
const car=(x,y,a=0,v=250)=>({x,y,a,v,onRail:false});
const near=(a,b)=>assert.ok(Math.abs(a-b)<.025,`expected ${a} ~ ${b}`);
test('a parallel kart uses the shoulder to the visible wall and grazes without braking',()=>{
  const kart=car(2,111), inside=car(2,107);
  assert.equal(resolve(inside,false,straight,50,210),false);
  assert.equal(resolve(kart,false,straight,50,210),true);
  near(kart.y,125-support(0)-.12);
  near(kart.x,2); near(kart.v,250);
});
test('direct impact costs more speed than a glancing hit, on both sides',()=>{
  for(const side of [-1,1]){
    const hard=car(3,side*120,side*Math.PI/2), soft=car(3,side*117,side*.12);
    assert.equal(resolve(hard,false,straight,50,210),true);
    assert.equal(resolve(soft,false,straight,50,210),true);
    assert.ok(hard.v < 175 && soft.v > 240);
    near(hard.x,3);near(soft.x,3);
  }
});
test('reverse keeps its sign, and a kart already steering away is not braked',()=>{
  const reverse=car(0,115,-.5,-160), away=car(0,115,-.5,160);
  resolve(reverse,false,straight,50,210); resolve(away,false,straight,50,210);
  assert.ok(reverse.v<0 && reverse.v>-160); near(away.v,160); near(away.a,-.5);
});
test('monster footprint contacts earlier, and centre is unchanged',()=>{
  const normal=car(0,105), truck=car(0,105), centre=car(0,0);
  assert.equal(resolve(normal,false,straight,50,210),false);
  assert.equal(resolve(truck,true,straight,50,210),true);
  assert.equal(resolve(centre,true,straight,50,210),false);
  near(centre.y,0);
});
test('curve contacts follow real chord, remain finite and continuous at lap seam',()=>{
  const r=360,n=280,turn=i=>i/n*Math.PI*2;
  const curve=Array.from({length:n},(_,i)=>{const t=turn(i);return{x:r*Math.cos(t),y:r*Math.sin(t),tx:-Math.sin(t),ty:Math.cos(t),nx:-Math.cos(t),ny:-Math.sin(t)};});
  for(const side of [-1,1]){
    let prior;
    for(let i=-5;i<=5;i++){
      const t=turn(i+.4), rho=r-side*120, k=car(rho*Math.cos(t),rho*Math.sin(t),t+Math.PI/2);
      const idx=(i+n)%n;
      assert.equal(resolve(k,false,curve,idx,210),true);
      assert.ok(contact(k.x,k.y,k.a,false,curve,idx,210).depth<.2);
      if(prior) assert.ok(Math.abs(Math.hypot(k.x,k.y)-prior)<.1);
      prior=Math.hypot(k.x,k.y);
    }
  }
});
