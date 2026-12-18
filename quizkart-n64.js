/* Original low-poly scenery for 16 N64-reference circuits.
 * Only the active track is built. Decorations never enter simulation or packets.
 */
(() => {
  'use strict';
  const specs=globalThis.QuizKartN64Data||[];
  const byId=new Map(specs.map(c=>[c.id,c]));
  const groups=['Mushroom Cup','Flower Cup','Star Cup','Special Cup'];
  const markers={
    stand:[0x334978,'□'],grandstand:[0xb45442,'□'],sign:[0x805f37,'▰'],tower:[0x6b6284,'▥'],
    barn:[0xc44c45,'⌂'],silo:[0xdcd5bc,'●'],cow:[0xded9cb,'•'],hay:[0xd8ae56,'▪'],
    tree:[0x429169,'▲'],windmill:[0xc58962,'✣'],lagoon:[0x55bad9,'≈'],palm:[0x479a55,'▲'],
    rock:[0x937f7e,'◈'],hut:[0xc88d4b,'⌂'],mesa:[0xc27659,'▰'],cactus:[0x568551,'✚'],
    train:[0x406783,'▬'],signal:[0xef8f5c,'•'],lamp:[0xffd58b,'•'],building:[0x3f7191,'■'],
    pine:[0x44768a,'▲'],snowman:[0xefefff,'●'],floodlight:[0xf1c67f,'•'],iceberg:[0x81d4e3,'▲'],
    penguin:[0x40548a,'•'],castle:[0xe0bbaa,'▥'],fountain:[0x69abc9,'≈'],hedge:[0x69a387,'■'],
    fortress:[0x5b5061,'▥'],lava:[0xf08a4d,'≈'],egg:[0xf5ecbb,'●'],lantern:[0xefb779,'•'],star:[0xffee98,'✦']
  };
  const lights={
    city:['#172845','#456784','#ffc081','#8294ad'],
    mountain:['#242b51','#7a626d','#f3b589','#886b5c'],
    dirt:['#2d2a50','#80566b','#ffad73','#a27253'],
    ice:['#13315a','#477d9d','#e8eaff','#8ea6bd'],
    snow:['#1b4073','#5d9ac3','#e5dcf6','#879fc0'],
    lava:['#200f36','#63376b','#ff884b','#776075'],
    haunted:['#0f1431','#353c6a','#bda6c9','#564d70'],
    rainbow:['#080c28','#282b64','#b77bee','#312d56'],
    garden:['#385287','#6097b3','#ffe1a6','#9cb39a'],
    valley:['#263c50','#709997','#ffd3a3','#90a18a'],
    jungle:['#14384b','#4b8584','#f3d18b','#577c60'],
    desert:['#3c3854','#b97561','#ffd396','#b07d64'],
    beach:['#21698e','#57aabf','#ffecbd','#7ab8a8'],
    farm:['#225787','#5f99b4','#fce6af','#9bb58e'],
    stadium:['#244471','#6097b4','#fdd4a0','#899f9d']
  };
  function courses(){
    return specs.map((c,i)=>({
      id:c.id,name:c.name,level:c.level,cup:groups[Math.floor(i/4)],
      ctrl:c.ctrl.map(p=>p.slice()),profile:c.profile,feats:c.feats.map(f=>({...f})),
      gates:[.084,.222,.362,.510,.644,.789,.926]
    }));
  }
  function visual(id){
    const c=byId.get(id);if(!c)return null;
    const [zenith,upper,band,horizon]=lights[c.theme]||lights.stadium;
    const p=c.colors;
    return {zenith,upper,band,horizon,ridge:[horizon,upper,zenith],bottom:p.ground,sun:p.line,
      night:['rainbow','haunted','city'].includes(c.theme),
      rainbow:c.theme==='rainbow', road:p.road,near:p.line,far:p.railB,grass:p.ground,curb:p.curbA};
  }
  function palette(id){
    const c=byId.get(id);
    return c?{...c.colors,deco:c.colors.railA,decoEdge:c.colors.railB}:null;
  }
  function groupOptions(select,courses){
    if(!specs.length||select.querySelector('optgroup[data-qk-n64]'))return;
    const options=[...select.options], original=document.createElement('optgroup');
    original.label='Quiz Kart · bisherige Strecken';original.dataset.qkN64='base';
    select.append(original);
    const named=new Map();
    options.forEach((op,i)=>{
      const cup=courses[i]?.cup;
      if(!cup){original.append(op);return;}
      if(!named.has(cup)){const container=document.createElement('optgroup');container.label='N64-inspiriert · '+cup;container.dataset.qkN64=cup;select.append(container);named.set(cup,container);}
      named.get(cup).append(op);
    });
  }
  function decorate2D(ctx,id){
    const c=byId.get(id);if(!c)return;
    ctx.save();ctx.scale(1.1,1.1);
    if(c.theme==='rainbow'){
      ctx.fillStyle='#b4aaf6';ctx.globalAlpha=.42;
      for(let i=0;i<110;i++)ctx.fillRect((i*1513+31)%4000,(i*917+123)%2250,i%3?3:7,i%3?3:7);
      ctx.globalAlpha=1;
    }
    for(const [kind,x,z] of c.props){
      const [color,glyph]=markers[kind]||markers.rock;
      ctx.fillStyle='#'+color.toString(16).padStart(6,'0');
      ctx.strokeStyle='#1a263c';ctx.lineWidth=4;
      const h=kind==='lagoon'||kind==='lava';
      ctx.beginPath();ctx.ellipse(x,z,h?72:24,h?40:19,0,0,2*Math.PI);ctx.fill();ctx.stroke();
      ctx.fillStyle='#fff1df';ctx.font='bold 27px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(glyph,x,z);
    }
    ctx.restore();
  }
  function scenery(T,scene,id,scale){
    const c=byId.get(id);if(!c)return;
    const root=new T.Group();root.name='QK N64 scenery';
    const pieces=new Map(),unit=scale*1.1,dummy=new T.Object3D();
    function put(shape,color,x,y,z,w,h,d,angle=0){
      if(!pieces.has(shape))pieces.set(shape,[]);
      pieces.get(shape).push([color,x,y,z,w,h,d,angle]);
    }
    const rgb=(str)=>Number.parseInt(str.slice(1),16);
    c.props.forEach(([kind,px,pz],i)=>{
      const x=px*unit,z=pz*unit,[color]=markers[kind]||markers.rock, yaw=((i*7)%12)*Math.PI/6;
      const p=(shape,col,xx,yy,zz,w,h,d,angle=0)=>put(shape,col,x+xx,yy,z+zz,w,h,d,angle);
      const accent=rgb(c.colors.line), shadow=rgb(c.colors.railB);
      if(['stand','grandstand'].includes(kind)){
        for(let row=0;row<4;row++){p('box',row%2?accent:color,0,.6+row*.9,-row*1.4,9,1.2+row*1.6,1.55,yaw);}
        p('box',shadow,0,4.1,-4.4,10,.5,2,yaw);
      }else if(['barn','hut','building','train','castle','fortress'].includes(kind)){
        const long=kind==='train'?9:6, h=kind==='building'?10:kind==='fortress'?6:3.7;
        p('box',color,0,h/2,0,long,h,4,yaw);
        p('box',shadow,0,h+.3,0,long+.25,.6,4.35,yaw);
        for(const dx of [-2,0,2])p('box',accent,dx,h*.66,2.04,.62,.8,.11);
        if(['castle','fortress'].includes(kind))for(const dx of [-3,3]){
          p('tube',color,dx,h*.54,0,1.6,h*1.08,1.6);
          p('cone',shadow,dx,h*1.36,0,1.9,h*.55,1.9);
        }
        if(kind==='barn'||kind==='hut')p('cone',shadow,0,h+1.2,0,long*.72,2.5,4.6,yaw+.75);
      }else if(['tree','pine','palm','cactus','hedge'].includes(kind)){
        p('tube',0x6f5145,0,1.4,0,.75,2.8,.75);
        if(kind==='palm'){for(let j=0;j<5;j++)p('gem',color,1.6*Math.sin(j*1.26),3.1,1.6*Math.cos(j*1.26),2.5,.32,.86,j*1.26);}
        else p(kind==='pine'?'cone':'gem',color,0,3.1,0,kind==='hedge'?5:3.8,kind==='hedge'?2:4,3.1,yaw);
      }else if(['lagoon','lava','fountain'].includes(kind)){
        p('tube',color,0,.18,0,kind==='fountain'?4:7,.25,kind==='fountain'?4:5,yaw);
        if(kind==='fountain')p('tube',accent,0,1.25,0,.4,2.5,.4);
      }else if(['lamp','floodlight','signal','lantern','windmill','silo','sign','tower'].includes(kind)){
        const h=kind==='floodlight'?11:kind==='windmill'?7:kind==='tower'?8:4.8;
        p(kind==='sign'?'box':'tube',shadow,0,h/2,0,kind==='silo'?2.3:.65,h,kind==='silo'?2.3:.7);
        p(kind==='silo'?'cone':'box',color,0,h,0,kind==='windmill'?2.4:2.25,.9,.85,yaw);
        if(kind==='windmill')for(let j=0;j<4;j++){
          const a=j*Math.PI/2+.45;
          const [cx,cy]=[1.05*Math.cos(a),1.05*Math.sin(a)];
          put('box',accent,x+cx,h+cy,z+.78,.8,.45,.26,j*Math.PI/2);
        }
      }else if(kind==='star'){
        const cols=[0xffa58f,0xf4e78c,0x69e7e0,0xb79bfa,0xffaedb];
        p('gem',cols[i%cols.length],0,4+1.7*(i%3),0,3.9,5.4,1.2,yaw);
        p('gem',accent,1.1,2.1,.8,.9,1.2,.6,yaw);
      }else if(['penguin','snowman','cow','egg'].includes(kind)){
        p('gem',color,0,1.5,0,kind==='egg'?3.8:2.4,kind==='egg'?4.0:2.75,2.1,yaw);
        if(kind!=='egg')p('gem',kind==='snowman'?accent:shadow,.3,3.15,.15,1.4,1.35,1.32,yaw);
      }else{
        const h=['mesa','iceberg'].includes(kind)?4.1:1.9;
        p(kind==='mesa'?'tube':'gem',color,0,h/2,0,kind==='mesa'?6.5:4.2,h,kind==='iceberg'?5:3.1,yaw);
        if(kind==='mesa')p('tube',accent,.6,h*.86,0,3.8,h*.40,2.8,yaw);
      }
    });
    const makers={
      box:()=>new T.BoxGeometry(1,1,1),tube:()=>new T.CylinderGeometry(.5,.5,1,8),
      cone:()=>new T.ConeGeometry(.5,1,7),gem:()=>new T.OctahedronGeometry(.63)
    };
    for(const [shape,list] of pieces){
      const instanced=new T.InstancedMesh(makers[shape](),new T.MeshBasicMaterial({color:0xffffff}),list.length);
      instanced.frustumCulled=false;
      list.forEach(([color,x,y,z,w,h,d,yaw],i)=>{
        dummy.position.set(x,y,z);dummy.rotation.set(0,yaw,0);dummy.scale.set(w,h,d);
        dummy.updateMatrix();instanced.setMatrixAt(i,dummy.matrix);instanced.setColorAt(i,new T.Color(color));
      });
      instanced.instanceMatrix.needsUpdate=true;if(instanced.instanceColor)instanced.instanceColor.needsUpdate=true;
      root.add(instanced);
    }
    scene.add(root);
  }
  globalThis.QuizKartN64=Object.freeze({courses,visual,palette,groupOptions,decorate2D,scenery});
})();
