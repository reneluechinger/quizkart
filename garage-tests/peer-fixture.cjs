const mock = String.raw`
window.netProbe={send:[],receive:[],ctl:[]};
let i=0;
const channels=new BroadcastChannel('qk-test');
const connections=new Map();
const peers=new Map();
netProbe.peerIds=()=>[...peers.keys()];
const peerId=()=>crypto.randomUUID();
function wire(event){channels.postMessage(event);}
class Emitter {
  listeners=new Map();
  on(e,fn){if(!this.listeners.has(e))this.listeners.set(e,[]);this.listeners.get(e).push(fn);return this;}
  emit(e,...args){for(const f of this.listeners.get(e)||[])f(...args);}
}
class Link extends Emitter{
  open=false;
  dataChannel={bufferedAmount:0};
  constructor(id,metadata){
    super();this.id=id;this.metadata=metadata;connections.set(id,this);
    this.peerConnection={createDataChannel:(name,options)=>{
      if(new URLSearchParams(location.search).has('nofast')) throw Error('fast channel disabled in fixture');
      const fast={
        readyState:'connecting',bufferedAmount:0,
        send:d=>{if(fast.readyState!=='open')throw Error('channel not open');netProbe.send.push({id,d});wire({e:'fast',id,d});},
        close(){fast.readyState='closed';fast.onclose?.();}
      };
      this.fast=fast;
      setTimeout(()=>{
        if(fast.readyState==='connecting'){fast.readyState='open';fast.onopen?.();}
      },60);
      return fast;
    }};
  }
  send(d){if(!this.open)throw Error('link not open'); netProbe.ctl.push({dir:'out',id:this.id,t:d?.t});wire({e:'data',id:this.id,d});}
  close(){this.open=false;this.fast?.close();wire({e:'close',id:this.id});this.emit('close');}
}
window.Peer=class Peer extends Emitter {
  constructor(id){super();this.id=typeof id==='string'?id:peerId();peers.set(this.id,this);setTimeout(()=>this.emit('open',this.id),0);}
  connect(to,opts){
    const id=peerId(), c=new Link(id,opts.metadata);
    wire({e:'new',to,id,metadata:opts.metadata});return c;
  }
  destroy(){peers.delete(this.id);this.destroyed=true;}
  reconnect(){}
};
channels.onmessage=({data:m})=>{
  const c=connections.get(m.id);
  if(m.e==='new'&&peers.has(m.to)){
    const l=new Link(m.id,m.metadata);
    peers.get(m.to).emit('connection',l);
    l.open=true;wire({e:'open',id:m.id});l.emit('open');
  }else if(c){
    if(m.e==='open'){c.open=true;c.emit('open');}
    if(m.e==='data'){netProbe.ctl.push({dir:'in',id:m.id,t:m.d?.t});c.emit('data',m.d);}
    if(m.e==='fast'){netProbe.receive.push({id:m.id,d:m.d});c.fast?.onmessage?.({data:m.d});}
    if(m.e==='close'){c.open=false;c.fast?.close();c.emit('close');}
  }
};
`;
module.exports=mock;
