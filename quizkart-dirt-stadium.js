/* Dust Bowl Arena: original circuit and static venue props. No runtime/network hooks. */
(() => {
  'use strict';
  const palette = {
    bank:'#9a592f', railA:'#202433', railB:'#ffd064', sky:0xdf956c, ground:'#82604a',
    road:'#ae744a', curbA:'#63372b', curbB:'#ffcb73', line:'#f4d293', deco:'#855c43', decoEdge:'#563a2c'
  };

  // Coordinates before the stock 1.1 track scaling, in race direction.
  // Keep the existing course indices untouched: append this one last.
  function course() {
    return {
      id:'dirt-stadium', name:'Dust Bowl Arena', level:'mittel', text:'DUST BOWL', textPos:[1270,910],
      ctrl:[
        [515,1620],[475,1270],[475,730],[620,415],[925,330],[1530,330],
        [2210,330],[2900,330],[3340,370],[3530,610],[3420,865],[3070,950],
        [2450,965],[2060,1045],[1990,1250],[2180,1400],[2710,1400],[3190,1435],
        [3510,1590],[3450,1825],[3130,1930],[2480,1930],[1810,1900],
        [1430,1770],[1310,1475],[1100,1280],[875,1390],[825,1725],[690,1850]
      ],
      feats:[
        {t:'hill',a:.14,b:.172,h:42},{t:'hill',a:.172,b:.204,h:53},{t:'hill',a:.204,b:.236,h:44},
        {t:'hill',a:.715,b:.774,h:105}
      ],
      gates:[.076,.252,.405,.545,.690,.86,.946]
    };
  }

  function scenery(T, scene, scale) {
    // Baked details: one instanced draw call per material, regardless of seat count.
    const root = new T.Group();
    root.name = 'QK Dust Bowl venue';
    const pieces = new Map();
    const unit = scale*1.1;
    function box(color,x,y,z,w,h,d,angle=0) {
      if (!pieces.has(color)) pieces.set(color,[]);
      pieces.get(color).push([x*unit,y,z*unit,w,h,d,angle]);
    }
    const blue=0x233149, orange=0xd6772c, gold=0xffc360, cement=0x443631, steel=0x75808c;
    // Outside the bounds of the main circuit; no props obstruct racing lines.
    for(const [cx,cz,rot] of [[20,1180,Math.PI/2],[1200,80,0],[2540,80,0],
      [3790,1050,-Math.PI/2],[2520,2190,Math.PI],[1300,2190,Math.PI]]) {
      const add=(c,x,y,z,w,h,d)=>box(c,cx+(x*Math.cos(rot)+z*Math.sin(rot))/unit,
        y,cz+(-x*Math.sin(rot)+z*Math.cos(rot))/unit,w,h,d,rot);
      add(cement,0,.8,-1,55,1.6,9);
      for(let row=0;row<5;row++){
        const z=1.5-row*1.65,y=1.3+row*.85;
        add(cement,0,(y+.15)/2,z,54,y+.15,1.65);
        for(let seat=0;seat<15;seat++) add((Math.floor(seat/5)+row)%2?blue:orange,
          (seat-7)*3.44,y+.32,z-.30,2.9,.5,.85);
      }
      add(blue,0,6.3,-5,55,1.05,.65);
      add(gold,0,6.83,-5,55,.12,.65);
    }
    for(const [x,z,yaw] of [[170,165,.62],[3580,120,-.62],[3650,2110,3.6],[205,2080,-3.65]]) {
      box(steel,x,8,z,.48,16,.48,yaw);
      box(blue,x,16.3,z,4.2,1.1,.62,yaw);
      box(0xffead2,x+Math.sin(yaw)*8,16.3,z+Math.cos(yaw)*8,3.8,.67,.25,yaw);
    }
    // Geometric sponsor boards, no outside logos/assets or font fetches.
    for(const [x,z] of [[370,1120],[370,800],[3710,735],[3710,1240]]) {
      box(blue,x,1.8,z,6.7,2,.24,Math.PI/2);
      box(gold,x,2.83,z,7.1,.22,.25,Math.PI/2);
    }
    const dummy = new T.Object3D();
    for(const [color,data] of pieces) {
      const geo=new T.BoxGeometry(1,1,1);
      const mat=new T.MeshBasicMaterial({color});
      const batch=new T.InstancedMesh(geo,mat,data.length);
      batch.frustumCulled=false;
      for(let i=0;i<data.length;i++) {
        const [x,y,z,w,h,d,yaw]=data[i];
        dummy.position.set(x,y,z); dummy.rotation.y=yaw; dummy.scale.set(w,h,d);
        dummy.updateMatrix(); batch.setMatrixAt(i,dummy.matrix);
      }
      root.add(batch);
    }
    // Main infield scoreboard, facing the starting straight.
    const board=document.createElement('canvas'); board.width=512; board.height=128;
    const paint=board.getContext('2d');
    if(paint) {
      paint.fillStyle='#212738'; paint.fillRect(0,0,512,128);
      paint.fillStyle='#fbc86b'; paint.fillRect(0,0,512,7); paint.fillRect(0,118,512,10);
      paint.textAlign='center'; paint.textBaseline='middle';
      paint.fillStyle='#ffe3a9'; paint.font='900 54px sans-serif'; paint.fillText('DUST BOWL',256,52);
      paint.fillStyle='#f9a650'; paint.font='bold 18px sans-serif'; paint.fillText('DIRT STADIUM   /   NEON CUP',256,95);
      const map=new T.CanvasTexture(board); map.name='QK Dirt Scoreboard'; map.encoding=T.sRGBEncoding;
      const sign=new T.Mesh(new T.PlaneGeometry(17,4.25),new T.MeshBasicMaterial({map}));
      sign.position.set(780*unit,5,1070*unit);
      root.add(sign);
    }
    scene.add(root);
  }
  globalThis.QuizKartDirtStadium=Object.freeze({course,palette,scenery});
})();
