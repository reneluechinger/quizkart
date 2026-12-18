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
