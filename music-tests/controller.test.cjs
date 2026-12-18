const {test}=require('node:test'),a=require('node:assert/strict');
const {attach}=require('../quizkart-race-music');
const flush=()=>new Promise(setImmediate);
function rig(){
 let n=0,p=0,s=0,fail,phase={};
 const synth={on:false,start(){s++},stop(){}},sound={on:true};
 const doc={hidden:false,addEventListener:(k,fn)=>phase[k]=fn};
 const audio={paused:true,play(){p++; if(fail){const name=fail;fail=null;return Promise.reject({name})}this.paused=false;return Promise.resolve()},pause(){this.paused=true},addEventListener:(k,fn)=>phase[k]=fn};
 attach(synth,sound,doc,()=>{n++;return audio});
 return {synth,sound,doc,audio,phase,state:()=>[n,p,s],block:()=>{fail='NotAllowedError'}};
}
test('no audio until wanted and enabled; plays the same loop; stops on command',async()=>{
 const {synth,audio,state}=rig();
 synth.start();a.deepEqual(state(),[0,0,0]);synth.on=true;synth.start();await flush();
 a.deepEqual(state(),[1,1,0]);a.equal(audio.loop,true);a.match(audio.src,/quizkart-rainbow-edgewurth\.m4a/);
 synth.start();a.deepEqual(state(),[1,1,0]);synth.stop();a.equal(audio.paused,true);
});
test('autoplay restriction is retried by a gesture, not by snapshots',async()=>{
 const {synth,state,phase,block}=rig();
 synth.on=true;block();synth.start();await flush();synth.start();a.deepEqual(state(),[1,1,0]);
 phase.pointerdown();await flush();a.deepEqual(state(),[1,2,0]);
});
test('media failure falls back only when enabled and wanted',async()=>{
 const {synth,sound,state,phase}=rig();
 synth.on=true;synth.start();await flush();sound.on=false;phase.error();
 a.deepEqual(state(),[1,1,0]);sound.on=true;synth.start();a.deepEqual(state(),[1,1,1]);
});

test('music volume is independently adjustable before and during playback',async()=>{
  const attach=require('../quizkart-race-music.js').attach;
  const audio={paused:true,volume:1,muted:false,addEventListener(){},play(){this.paused=false;return Promise.resolve()},pause(){this.paused=true}};
  const synth={on:true,start(){},stop(){}};
  attach(synth,{on:true},{hidden:false,addEventListener(){}},()=>audio);
  synth.setVolume(.35);synth.start();
  a.equal(audio.volume,.35);a.equal(audio.muted,false);
  await Promise.resolve();
  synth.setVolume(.72);a.equal(audio.volume,.72);a.equal(audio.paused,false);
  synth.setVolume(0);a.equal(audio.muted,true);
  synth.setVolume(.4);a.equal(audio.volume,.4);a.equal(audio.muted,false);
});

test('device-fixed media volume falls back to a dedicated Web Audio gain',()=>{
  const attach=require('../quizkart-race-music.js').attach;
  const audio={paused:true,muted:false,get volume(){return 1},set volume(_){},addEventListener(){},play(){this.paused=false},pause(){this.paused=true}};
  const gain={gain:{value:1},connect(){}};
  let connected=false;
  const synth={on:true,start(){},stop(){},ctx:()=>({state:'running',destination:{},createGain:()=>gain,createMediaElementSource:()=>({connect(v){connected=v===gain}})})};
  attach(synth,{on:true},{hidden:false,addEventListener(){}},()=>audio);
  synth.setVolume(.4);synth.start();
  a.equal(connected,true);a.equal(gain.gain.value,.4);
  synth.setVolume(.6);a.equal(gain.gain.value,.6);
});
