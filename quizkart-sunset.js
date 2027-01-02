/**
 * Quiz Kart · Lichtstimmungen. Jede Strecke hat in MOODS ihre eigene Tageszeit.
 * Reine Optik: Strecke, Physik, Quiz und Netzcode bleiben unberührt. Keine externen Dateien.
 *
 * Aufbau (einmal je Streckenwechsel): gemalter Himmel, Spiegelungskarte aus diesem Himmel, Hauptlicht,
 * ein einziges fest berechnetes Schattenbild für die ganze Strecke, spiegelndes Wasser oder Lava.
 * Je Bild: Uhr für Wellen und Teilchen, Position der Sonne und der Kartschatten.
 *
 * Vergleich mit der bisherigen Ansicht: ?qkabend=0
 */
(() => {
  'use strict';
  const query=new URLSearchParams(location.search);
  if(query.get('qkabend')==='0'||query.get('qklook')==='classic')return;
  const TAU=Math.PI*2,MAP_W=220,MAP_H=123.75;

  /* ---------- Stimmungen ----------
     az, el      Richtung und Höhe des Lichts (Bogenmass, az von +x nach +z)   disc  Höhe der sichtbaren Scheibe
     sky         Farbverlauf vom Zenit zum Horizont      away  Farbe gegenüber der Sonne      halo  Leuchten um die Sonne
     cloud       [Rücken, Mitte, Unterseite] fern und nah   ridge  Silhouetten von hinten nach vorn, style bestimmt die Form
     haze        Dunst am Horizont gegenüber und bei der Sonne (0..1)
     sun, hemi, fill, bright   Lichtfarbe, [Himmel, Boden], Anteil Himmelslicht, Helligkeit einer ebenen Fläche in der Sonne
     ground      Bodenart für Zusatzeffekte (sand, snow, water)   gloss  Nässe der Fahrbahn 0..1   glow  Leuchtkraft satter Farben
     sea         Form des Meers (strand, insel) oder Lava   air  Teilchen in der Luft [Art, Farbe]   birds  Farbe der Vögel */
  const SKYDAY=['#2f6fc4','#4f8fd8','#79b2e8','#a5d0f0','#c9e5f3','#e2f0ee','#f3f3e2'];
  const MOODS={
    'n64-koopa-troopa-beach':{az:.5,el:.47,disc:.17,
      sky:['#2c3f86','#4a57a3','#8a69b0','#d0789f','#f59a81','#fcb277','#ffc88a'],away:'120,98,186',halo:['255,96,40','255,130,70','255,170,110'],
      cloud:[['#a98ac6','#c98bb4','#f3ac97'],['#f7b9a6','#f59a8c','#ffe0a0']],style:'islands',ridge:['#a5719f','#9a6a9e','#bb7b8f'],low:['#f3b68c','#d79a8d','#96728a'],
      haze:[[.77,.58,.63],[1,.80,.53]],sun:0xffc07a,hemi:[0xb6a4e2,0xe89c78],fill:.66,bright:1.267,ground:'sand',tint:0xf3cf98,gloss:.42,sea:'strand',body:[[.25,.614,.627],[.13,.251,.447]],birds:[[1,.93,.88],[.46,.37,.52]]},
    'n64-luigi-raceway':{az:2.5,el:.72,disc:.42,
      sky:['#2a66b8','#4787d2','#74aee6','#a3cff0','#cbe6ef','#f1ecd0','#ffe3b0'],away:'70,120,190',halo:['255,214,130','255,226,160','255,240,200'],
      cloud:[['#b9d2ea','#dbe8f3','#f6f2e6'],['#ffffff','#fdf6e6','#ffe9c4']],style:'hills',ridge:['#8db9c9','#6aa08f','#4a8463'],low:['#cfe0c4','#a9c79a','#5f8f5c'],
      haze:[[.74,.86,.88],[.97,.91,.74]],sun:0xffedc4,hemi:[0xa9c8f0,0x9fbf84],fill:0.76,bright:1.42,gloss:.30,birds:[[1,1,1],[.35,.4,.5]],halos:0.45},
    'n64-moo-moo-farm':{az:-.55,el:.55,disc:.26,
      sky:['#3a74b4','#5f97cb','#8fbadb','#bdd3d6','#ecd9ae','#fccf86','#ffc16c'],away:'96,130,180',halo:['255,186,84','255,202,110','255,226,160'],
      cloud:[['#c3c9dc','#ead2c0','#ffe2b0'],['#fff2dc','#ffe0b0','#ffd088']],style:'hills',ridge:['#a9b894','#86a26a','#5f8a4a'],low:['#f0d79c','#cdbd78','#7f9a50'],
      haze:[[.80,.82,.72],[1,.86,.60]],sun:0xffd896,hemi:[0xb4c4ea,0xc4b070],fill:0.7,bright:1.36,gloss:.25,air:['staub',[1,.9,.6]],birds:[[.25,.2,.25],[.1,.1,.14]],halos:0.7},
    'n64-kalimari-desert':{az:3.5,el:.42,disc:.14,
      sky:['#4a2d62','#7d3d68','#b94f5c','#e56a48','#f98a44','#ffab52','#ffc672'],away:'112,58,110',halo:['255,110,40','255,140,60','255,190,100'],
      cloud:[['#8a4a72','#b85a62','#ef8a58'],['#c8606a','#f08a58','#ffc878']],style:'mesa',ridge:['#c56a58','#a54e4c','#7c3a48'],low:['#f0a466','#cf7d52','#8a4a40'],
      haze:[[.78,.45,.42],[1,.68,.38]],sun:0xffab62,hemi:[0xb79ad8,0xe08a5c],fill:.62,bright:1.2,ground:'sand',gloss:.34,air:['staub',[1,.7,.4]],birds:[[.2,.12,.18],[.1,.06,.1]]},
    'n64-toads-turnpike':{az:-2.2,el:.95,disc:.5,moon:true,stars:150,
      sky:['#070b24','#0c1438','#16204f','#27306a','#45407c','#70507f','#9a6478'],away:'30,40,96',halo:['110,130,220','140,160,235','200,214,255'],
      cloud:[['#1a2148','#272c5a','#4a3f6c'],['#2b315f','#3c3c70','#6a5580']],style:'city',ridge:['#2c315e','#1d2349','#12173a'],low:['#4a3f66','#2a2a50','#14183a'],
      haze:[[.20,.20,.38],[.42,.32,.46]],sun:0xa8bcff,hemi:[0x7f8fe0,0x6a5a90],fill:0.86,bright:1.34,gloss:1,glow:1,night:true},
    'n64-frappe-snowland':{az:.9,el:.44,disc:.15,
      sky:['#3f6fb4','#6490cc','#94b2de','#c3c8e6','#ecd0dc','#fbd8c8','#ffe3c2'],away:'110,130,200',halo:['255,190,170','255,206,180','255,232,210'],
      cloud:[['#b6bfe2','#d6cbe2','#f8d8d4'],['#f2eaf6','#f8dcdc','#ffe8cc']],style:'peaks',ridge:['#c0c6e4','#97a8d2','#7488bc'],low:['#f0dce4','#ccd2ea','#98a8d0'],
      haze:[[.78,.82,.94],[1,.89,.84]],sun:0xffdcb8,hemi:[0x9fb6f4,0xd8dcf2],fill:0.72,bright:1.14,ground:'snow',gloss:.55,air:['schnee',[1,1,1]],halos:0.5},
    'n64-choco-mountain':{az:-1.0,el:.5,disc:.2,
      sky:['#3a3f74','#5f5a8c','#90759a','#c08e92','#e6a67e','#f8bd80','#ffd29a'],away:'92,82,140',halo:['255,160,90','255,182,110','255,214,150'],
      cloud:[['#8d7a9c','#b88e94','#efb48c'],['#d8a8a0','#f2b48c','#ffdca0']],style:'peaks',ridge:['#a88a98','#84697c','#5c4858'],snow:false,low:['#e6b48c','#b58468','#6a4a3c'],
      haze:[[.66,.55,.60],[.98,.78,.56]],sun:0xffc88c,hemi:[0xaaa4e0,0xc08a64],fill:.62,bright:1.24,ground:'sand',gloss:.3,air:['staub',[1,.8,.6]]},
    'n64-mario-raceway':{az:-.7,el:.85,disc:.5,
      sky:SKYDAY,away:'60,120,200',halo:['255,236,170','255,242,196','255,250,226'],
      cloud:[['#c4dcf0','#e2eef6','#f8fafc'],['#ffffff','#ffffff','#e8f0f6']],style:'hills',ridge:['#9cc6dc','#74ac9c','#549464'],low:['#d6ecdc','#a6cf9c','#5c9850'],
      haze:[[.76,.89,.94],[.94,.96,.90]],sun:0xfff4dc,hemi:[0xa8ccf8,0xa8c890],fill:0.76,bright:1.4,gloss:.28,birds:[[1,1,1],[.4,.45,.55]],halos:0.45},
    'n64-wario-stadium':{az:2.0,el:.62,disc:.1,
      sky:['#171a44','#2c2358','#54306c','#8c4070','#c95c60','#f0854e','#ffae58'],away:'52,38,100',halo:['255,110,50','255,140,70','255,190,110'],
      cloud:[['#3c2c60','#6a3a68','#c86860'],['#7a4470','#c46060','#ffa860']],style:'mesa',ridge:['#8a4a64','#64365a','#40244a'],low:['#c87456','#8a4c48','#4a2a34'],
      haze:[[.44,.27,.42],[.96,.56,.38]],sun:0xffc48a,hemi:[0x9a86e0,0xb06a50],fill:.66,bright:1.22,ground:'sand',gloss:.35,glow:.9,air:['staub',[1,.75,.5]]},
    'n64-sherbet-land':{az:1.6,el:.5,disc:.16,aurora:true,stars:60,
      sky:['#0f2a5c','#1c4a86','#2f74a8','#56a0c0','#8ec8d2','#c4e2de','#f2eadc'],away:'30,80,150',halo:['190,240,240','214,246,240','240,252,246'],
      cloud:[['#6aa0c4','#94c2d6','#d4ece8'],['#b4dcea','#d8eef0','#f8f4e4']],style:'peaks',ridge:['#8cbcd4','#5f98bc','#3f78a4'],low:['#cfe8ec','#94c0d8','#5488b4'],
      haze:[[.58,.78,.88],[.90,.95,.92]],sun:0xfff0d8,hemi:[0x8cc0f8,0xb4dcec],fill:.76,bright:1.2,ground:'snow',gloss:.9,air:['schnee',[.9,1,1]],halos:0.5},
    'n64-royal-raceway':{az:2.3,el:.66,disc:.34,
      sky:['#4a78c8','#729cdc','#a2bdea','#ccd2ee','#eed4e2','#fcd8cc','#ffe4c0'],away:'110,130,210',halo:['255,200,170','255,216,180','255,238,212'],
      cloud:[['#c8d0ec','#e8d6e6','#fbe0dc'],['#ffffff','#fdeaec','#ffe2cc']],style:'hills',ridge:['#aebfd8','#8ab09c','#64985c'],low:['#e6e0d0','#b6cf9c','#6ca04c'],
      haze:[[.82,.85,.93],[1,.91,.84]],sun:0xffe8cc,hemi:[0xb4c4f8,0xb4c890],fill:0.72,bright:1.34,gloss:.34,body:[[.34,.68,.78],[.16,.40,.62]],birds:[[1,1,1],[.55,.5,.62]],halos:0.5},
    'n64-bowsers-castle':{az:.2,el:.55,disc:.12,stars:40,
      sky:['#12081e','#26102c','#461838','#7a2238','#b43a30','#e8642a','#ff9838'],away:'40,16,48',halo:['255,70,20','255,100,30','255,160,60'],
      cloud:[['#2a1430','#50203c','#a03a34'],['#4c2038','#983434','#ff7a34']],style:'peaks',ridge:['#5c2438','#3c182e','#220e20'],snow:false,low:['#c84a24','#6c2428','#2a1220'],
      haze:[[.36,.14,.18],[.92,.38,.16]],sun:0xff9c5c,hemi:[0x8a70d0,0xff6a2c],fill:.80,bright:1.3,gloss:.5,glow:1.1,sea:'lava',air:['glut',[1,.5,.15]],night:true},
    'n64-dk-jungle-parkway':{az:-2.5,el:.6,disc:.28,
      sky:['#1f5a70','#35808a','#62a694','#9cc898','#d2dc9a','#f2e4a0','#fff0b4'],away:'40,100,110',halo:['255,230,130','255,238,160','255,248,204'],
      cloud:[['#8cbcb0','#b8d4ac','#ecebb8'],['#e0f0d4','#f0efc0','#fff2b8']],style:'jungle',ridge:['#8ab894','#5c9670','#34704e'],low:['#c8dc9c','#7cac6c','#2e6040'],
      haze:[[.58,.76,.64],[.95,.92,.66]],sun:0xfff0a8,hemi:[0x9cd4d8,0x6c9c58],fill:0.76,bright:1.44,gloss:.4,body:[[.20,.58,.56],[.07,.30,.36]],air:['gluehwurm',[1,.95,.5]],birds:[[.9,.25,.2],[.2,.35,.7]],halos:0.55},
    'n64-yoshi-valley':{az:-.3,el:.52,disc:.22,
      sky:['#33588c','#587ea8','#88a4b4','#b8beae','#e2cc9a','#f8cf88','#ffd088'],away:'84,110,150',halo:['255,190,100','255,206,124','255,230,170'],
      cloud:[['#a8b4c4','#d0c4b4','#f6d8a4'],['#f0e4d4','#f8dcb0','#ffd494']],style:'mesa',ridge:['#b4a890','#a08060','#80603c'],low:['#ecd09c','#b8a468','#6c7c40'],
      haze:[[.72,.72,.66],[1,.85,.62]],sun:0xffd494,hemi:[0xb0bcec,0xb49c64],fill:0.7,bright:1.38,gloss:.3,air:['staub',[1,.9,.6]],birds:[[.95,.92,.85],[.35,.3,.3]],halos:0.75},
    'n64-banshee-boardwalk':{az:2.7,el:.7,disc:.36,moon:true,stars:220,
      sky:['#040818','#081028','#101c40','#1c2c58','#30406c','#4c5880','#6c7094'],away:'14,24,56',halo:['120,150,220','160,184,240','214,226,255'],
      cloud:[['#141c3c','#202a50','#3c4870'],['#2a345c','#404c78','#7884ac']],style:'islands',ridge:['#202a4c','#18203e','#283256'],low:['#3c4870','#1c2848','#0c1428'],
      haze:[[.15,.19,.34],[.38,.42,.58]],sun:0xaec4ff,hemi:[0x7c8ce0,0x5a5090],fill:.82,bright:1.34,ground:'water',gloss:.8,glow:1,body:[[.10,.20,.30],[.03,.07,.15]],air:['gluehwurm',[.6,1,.8]],night:true},
    'n64-rainbow-road':{az:-1.1,el:.9,disc:.5,moon:true,space:true,stars:900,
      sky:['#05061c','#0a0a2c','#140f44','#25165e','#3c1f78','#52288c','#52288c'],away:'20,30,110',halo:['190,110,255','214,150,255','255,224,255'],
      cloud:[['#4a2a9a','#8a3ab0','#ff8ad0'],['#2a5ab8','#4a8ad8','#9af0ff']],low:['#52288c','#1c1250','#05061c'],
      haze:[[.20,.10,.42],[.44,.22,.62]],sun:0xf0e0ff,hemi:[0xb4b4ff,0xc890ff],fill:.72,bright:1.14,gloss:.5,glow:.9,air:['stern',[1,.95,1]],night:true},
    wiese:{az:-2.2,el:.78,disc:.44,
      sky:SKYDAY,away:'60,120,200',halo:['255,236,170','255,242,196','255,250,226'],
      cloud:[['#c4dcf0','#e2eef6','#f8fafc'],['#ffffff','#ffffff','#e8f0f6']],style:'hills',ridge:['#9cc6dc','#7cb0b8','#68a094'],low:['#d6ecdc','#a6cf9c','#5c9850'],
      haze:[[.76,.89,.94],[.94,.96,.90]],sun:0xfff2d4,hemi:[0xa8ccf8,0xa8c890],fill:0.76,bright:1.4,gloss:.3,body:[[.34,.72,.88],[.16,.46,.74]],birds:[[1,1,1],[.4,.45,.55]],halos:0.45},
    candy:{az:.9,el:.62,disc:.3,
      sky:['#7a5cc8','#9c74d8','#c48ce0','#e8a4dc','#fabcd4','#ffd2cc','#ffe6c4'],away:'130,100,220',halo:['255,180,200','255,206,200','255,240,216'],
      cloud:[['#d4a4e8','#f0b8e0','#ffd8dc'],['#ffeaf8','#ffd4e8','#ffe8c8']],style:'hills',ridge:['#d8a0dc','#c084cc','#a86cbc'],low:['#ffd0dc','#f0a8cc','#c880b8'],
      haze:[[.88,.70,.92],[1,.86,.84]],sun:0xfff0d4,hemi:[0xd0b4ff,0xffb4d4],fill:.60,bright:1.08,gloss:.75,air:['schnee',[1,.85,.95]],halos:0.6},
    vulkan:{az:.35,el:.45,disc:.16,
      sky:['#2a1c50','#562a66','#943c64','#d2564e','#f47c40','#ffa448','#ffc468'],away:'70,36,96',halo:['255,90,30','255,126,50','255,180,90'],
      cloud:[['#6a3a70','#a44a64','#f07c50'],['#a8506c','#e87050','#ffc070']],style:'islands',ridge:['#7c3c64','#68305c','#94485c'],low:['#f09858','#b8605c','#5c3060'],
      haze:[[.58,.32,.44],[1,.64,.36]],sun:0xffb06c,hemi:[0xa890e0,0xf08050],fill:.64,bright:1.26,gloss:.45,glow:.8,sea:'insel',body:[[.22,.56,.62],[.12,.20,.44]],air:['glut',[1,.5,.2]],birds:[[.2,.12,.2],[.1,.06,.1]]},
    grusel:{az:-.9,el:.6,disc:.32,moon:true,stars:180,
      sky:['#060616','#0c0c28','#171540','#2a2258','#44326c','#5e487c','#7a628c'],away:'18,16,48',halo:['150,140,230','184,172,245','226,220,255'],
      cloud:[['#1c1838','#2c2450','#524474'],['#34285c','#504080','#9484b4']],style:'peaks',ridge:['#40346a','#2c2450','#1c1838'],snow:false,low:['#4c4270','#242044','#10101e'],
      haze:[[.20,.17,.34],[.44,.38,.58]],sun:0xb8b8ff,hemi:[0x8878d8,0x4c6450],fill:.70,bright:1.2,gloss:.8,glow:1,air:['gluehwurm',[.6,1,.5]],night:true},
    xmas:{az:-2.6,el:.5,disc:.3,moon:true,stars:160,
      sky:['#0c1a48','#16286a','#284290','#4a64b0','#8084c4','#c09cc8','#f0b8bc'],away:'30,50,130',halo:['170,190,255','200,214,255','238,242,255'],
      cloud:[['#4a5ca0','#7c80b8','#d0a0c0'],['#8c9cd4','#b4a8d4','#f4c0c8']],style:'peaks',ridge:['#8c94cc','#6878b4','#485c9c'],low:['#d4b4d0','#8894c8','#4c609c'],
      haze:[[.44,.50,.78],[.86,.70,.80]],sun:0xdce4ff,hemi:[0x8ca0f4,0xc0b4e4],fill:.70,bright:1.02,ground:'snow',gloss:.7,glow:.9},
    'dirt-stadium':{az:2.9,el:.48,disc:.13,
      sky:['#2c2a60','#4c3a72','#80507c','#b86474','#e88060','#fba058','#ffc070'],away:'76,60,120',halo:['255,120,60','255,150,80','255,200,120'],
      cloud:[['#70507c','#a86478','#f09068'],['#b06c80','#ec8468','#ffc484']],style:'mesa',ridge:['#a86470','#844c60','#5c344c'],low:['#e09468','#a86854','#64403c'],
      haze:[[.60,.42,.50],[1,.70,.48]],sun:0xffbc80,hemi:[0xa494e0,0xc88058],fill:.62,bright:1.24,ground:'sand',gloss:.3,glow:.5,air:['staub',[1,.8,.55]]},
  };
  const only=query.get('qknur');                          // Prüfhilfe: nur diese Strecken, mit Komma getrennt
  const moodFor=id=>!broken&&(!only||only.split(',').includes(id))?MOODS[id]||null:null;
  let broken=false,shared=null,sun=null,rebuild=null;
  const unit=(az,el)=>[Math.cos(el)*Math.cos(az),Math.sin(el),Math.cos(el)*Math.sin(az)];
  const glsl=v=>'vec3('+v.map(x=>x.toFixed(4)).join(',')+')';
  const watched=new WeakSet();
  function giveUp(why){broken=true;console.warn('Quiz Kart: Lichtstimmung auf diesem Gerät nicht möglich, bisherige Ansicht aktiv.',why||'');const again=rebuild;setTimeout(()=>again?.(),0);}

  /* ---------- Bilder ---------- */
  function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');if(!g)throw Error('Canvas 2D fehlt');return [c,g];}
  function random(seed){return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);}
  function paintSky(T,M,id){
    const W=2048,H=1024,[c,g]=canvas(W,H),mid=H/2;let seed=0x5eaf00d;if(id!=='n64-koopa-troopa-beach')for(const ch of id)seed=(Math.imul(seed,31)+ch.charCodeAt(0))>>>0;
    const rnd=random(seed),AZ=Math.atan2(Math.sin(M.az),Math.cos(M.az)),sunX=(AZ/TAU+.5)*W,sunY=(.5-M.disc/Math.PI)*H;
    const wash=g.createLinearGradient(0,0,0,mid+6);
    [0,.34,.55,.71,.84,.94,1].forEach((k,n)=>wash.addColorStop(k,M.sky[n]));
    g.fillStyle=wash;g.fillRect(0,0,W,mid+6);
    const low=g.createLinearGradient(0,mid,0,H);low.addColorStop(0,M.low[0]);low.addColorStop(.12,M.low[1]);low.addColorStop(1,M.low[2]);
    if(M.space){g.fillStyle=low;g.fillRect(0,mid,W,H/2);}
    const away=(sunX+W/2)%W,depth=M.space?H:mid+6;
    for(const x of [away-W,away,away+W]){const s=g.createRadialGradient(x,mid-20,10,x,mid-20,620);s.addColorStop(0,`rgba(${M.away},.50)`);s.addColorStop(1,`rgba(${M.away},0)`);g.fillStyle=s;g.fillRect(x-620,0,1240,depth);}
    // Sterne, gegen den Horizont schwächer
    for(let k=0;k<(M.stars||0);k++){const x=rnd()*W,y=M.space?rnd()*H:rnd()*rnd()*(mid-40),q=rnd(),r=.5+q*q*1.5;g.globalAlpha=(.3+rnd()*.7)*(M.space?1:1-y/mid);g.fillStyle=['#ffffff','#dfe8ff','#ffe9d0','#d8f4ff'][k%4];g.beginPath();g.arc(x,y,r,0,TAU);g.fill();}
    g.globalAlpha=1;g.globalCompositeOperation='lighter';
    // Nebelschwaden im All
    if(M.space)for(let k=0;k<26;k++){const x=rnd()*W,y=130+rnd()*760,r=90+rnd()*260,col=['92,40,190','210,60,170','40,90,210','30,170,200','255,120,170'][k%5];for(const o of [-W,0,W]){const s=g.createRadialGradient(x+o,y,0,x+o,y,r);s.addColorStop(0,`rgba(${col},${.16+rnd()*.12})`);s.addColorStop(1,`rgba(${col},0)`);g.fillStyle=s;g.fillRect(x+o-r,y-r,2*r,2*r);}}
    // Polarlicht
    if(M.aurora)for(let b=0;b<3;b++){const a=1+b,ph=rnd()*6,base=mid-92-b*44;for(let x=0;x<W;x+=3){const u=x/W*TAU,y=base+34*Math.sin(a*u+ph)+16*Math.sin((a+3)*u+ph*2),h=70+44*Math.sin((a+5)*u+ph)+14*Math.sin(23*u+b),al=.10+.07*Math.sin(5*u+ph)+.05*Math.sin(31*u);if(al<=0)continue;
      const s=g.createLinearGradient(0,y-h,0,y+8);s.addColorStop(0,'rgba(120,90,255,0)');s.addColorStop(.45,`rgba(70,190,230,${al})`);s.addColorStop(.9,`rgba(90,255,190,${al*2})`);s.addColorStop(1,'rgba(90,255,190,0)');g.fillStyle=s;g.fillRect(x,y-h,3,h+8);}}
    // Leuchten rund um die Sonne
    [[520,.17],[230,.16],[90,.20]].forEach(([r,al],n)=>{const col=M.halo[n];for(const x of [sunX-W,sunX,sunX+W]){
      const s=g.createRadialGradient(x,sunY,0,x,sunY,r);s.addColorStop(0,`rgba(${col},${al*(M.halos??1)})`);s.addColorStop(1,`rgba(${col},0)`);g.fillStyle=s;const t=Math.max(0,sunY-r);g.fillRect(x-r,t,2*r,Math.min(depth,sunY+r)-t);}});
    g.globalCompositeOperation='source-over';
    // Gemalte Wolkenbänke, von der Sonne her angestrahlt
    const puff=(x,y,w,h,near)=>{
      const [d,q]=canvas(Math.ceil(w*1.3),Math.ceil(h*2.2)),n=7+Math.floor(rnd()*6),C=M.cloud[near?1:0];
      for(let j=0;j<n;j++){const u=(j+.5)/n,r=h*(.34+.62*Math.sin(Math.PI*u))*(.72+rnd()*.5);q.beginPath();q.ellipse(w*.15+u*w,h*1.45-r*.55,r*1.7,r,0,0,TAU);q.fillStyle='#fff';q.fill();}
      q.clearRect(0,h*1.5,d.width,h);
      q.globalCompositeOperation='source-in';
      const s=q.createLinearGradient(0,h*.3,0,h*1.5);s.addColorStop(0,C[0]);s.addColorStop(.45,C[1]);s.addColorStop(1,C[2]);
      q.fillStyle=s;q.fillRect(0,0,d.width,d.height);
      g.globalAlpha=near?.86:.66;for(const o of [-W,0,W])g.drawImage(d,x+o-w*.65,y-h*1.5);g.globalAlpha=1;};
    if(!M.space){
      for(let k=0;k<30;k++){const x=rnd()*W,y=mid-58-rnd()*190,dx=Math.abs(((x-sunX+W*1.5)%W)-W/2);const s=.45+(mid-y)/260;
        if(dx<110&&y>sunY-70&&y<sunY+90)continue;puff(x,y,(90+rnd()*170)*s,(13+rnd()*17)*s,dx<430);}
      const streak=M.night?'190,200,255':'255,236,190',sa=M.night?.12:M.style==='hills'?.26:.42;
      for(let k=0;k<26;k++){const x=rnd()*W,y=mid-26-rnd()*70,w=130+rnd()*300;const s=g.createLinearGradient(x,0,x+w,0);s.addColorStop(0,`rgba(${streak},0)`);s.addColorStop(.5,`rgba(${streak},${sa})`);s.addColorStop(1,`rgba(${streak},0)`);g.fillStyle=s;const t=1.5+rnd()*3;for(const o of [-W,0]){g.save();g.translate(o,0);g.fillRect(x,y,w,t);g.restore();}}
      silhouette(g,M,W,mid,rnd);
      g.fillStyle=low;g.fillRect(0,mid+2,W,H/2);
    }
    const t=new T.CanvasTexture(c);t.name='QK sky '+id;t.mapping=T.EquirectangularReflectionMapping;t.wrapS=T.RepeatWrapping;t.generateMipmaps=false;t.minFilter=T.LinearFilter;return t;
  }
  function silhouette(g,M,W,mid,rnd){
    const R=M.ridge;
    if(M.style==='islands'){
      [[.05,210,25,0],[.16,120,13,2],[.33,250,30,1],[.43,110,12,2],[.70,170,17,2],[.80,260,33,1],[.93,140,15,0]].forEach(([x0,w,h,n])=>{
        const x=((x0+(M.az-.5)/TAU)%1+1)%1*W;for(const o of [-W,0,W]){g.beginPath();g.moveTo(x+o-w/2,mid+2);for(let j=0;j<=40;j++){const u=j/40,e=Math.sin(Math.PI*u);g.lineTo(x+o-w/2+u*w,mid+2-h*Math.pow(e,.7)*(.74+.2*Math.sin(u*9+x0*W)+.1*Math.sin(u*23)));}g.closePath();g.fillStyle=R[n];g.fill();}});
      return;
    }
    if(M.style==='city'){
      R.forEach((col,n)=>{let x=0;while(x<W){const w=16+rnd()*26+n*5,h=(26+rnd()*rnd()*92)*(1-n*.16),top=mid+2-h;g.fillStyle=col;g.fillRect(x,top,w,h+2);if(rnd()<.2)g.fillRect(x+w/2-1,top-12,2,12);
        for(let a=x+3;a<x+w-3;a+=4.5)for(let b=top+4;b<mid-4;b+=6)if(rnd()<.34){g.globalAlpha=.45+rnd()*.5;g.fillStyle=['#ffd98a','#ffc46a','#9fe0ff','#ff9ad0','#fff0c8'][Math.floor(rnd()*rnd()*5)];g.fillRect(a,b,2.4,3);}
        g.globalAlpha=1;x+=w+rnd()*4;}});
      return;
    }
    R.forEach((col,n)=>{
      const ph=rnd()*9,k=3+n,line=x=>{const a=TAU*x/W;
        if(M.style==='peaks'){let v=0;for(const [f,am] of [[k+4,.55],[k*3+5,.28],[k*6+7,.13],[61+n,.05]]){const t=(a*f/TAU+ph*f*.13)%1;v+=am*(1-Math.abs(((t+1)%1)*2-1));}return (v-.12)*[84,64,42][n];}
        if(M.style==='mesa'){const v=Math.sin(k*a+ph)*.5+Math.sin((k*2+3)*a+ph*2)*.35+Math.sin((k*4+1)*a)*.2,t=v>.18?1:v>.02?.55:v>-.25?.22:.1;return t*[46,36,24][n]+2*Math.sin(37*a+ph)*.5;}
        if(M.style==='jungle')return [44,32,22][n]*(.72+.28*Math.sin(k*a+ph))+5*Math.abs(Math.sin((41+n*6)*a))+3*Math.abs(Math.sin((97+n)*a+1));
        return [46,32,20][n]*(.62+.3*Math.sin(k*a+ph)+.16*Math.sin((k*2+5)*a+ph*3));};
      const cut=[];g.beginPath();g.moveTo(0,mid+2);for(let x=0;x<=W;x+=2){const y=mid+2-Math.max(0,line(x%W));cut.push([x,y]);g.lineTo(x,y);}g.lineTo(W,mid+2);g.closePath();
      const s=g.createLinearGradient(0,mid-70,0,mid+2);s.addColorStop(0,col);s.addColorStop(.45,col);s.addColorStop(1,M.low[0]);g.fillStyle=s;g.fill();
      if(M.style==='peaks'&&M.snow!==false&&n<2){g.save();g.clip();g.fillStyle='rgba(255,250,250,.62)';g.beginPath();g.moveTo(0,0);for(const [x] of cut)g.lineTo(x,mid-[34,24][n]+5*Math.sin(x*.21)+3*Math.sin(x*.47));g.lineTo(W,0);g.closePath();g.fill();g.restore();}
    });
  }
  function disc(T,stops,size=128){const [c,g]=canvas(size,size),s=g.createRadialGradient(size/2,size/2,0,size/2,size/2,size/2);stops.forEach(([k,v])=>s.addColorStop(k,v));g.fillStyle=s;g.fillRect(0,0,size,size);const t=new T.CanvasTexture(c);t.minFilter=T.LinearFilter;t.generateMipmaps=false;return t;}

  function resources(T,renderer,M,id){
    if(shared?.renderer===renderer&&shared.id===id)return shared;
    const sky=paintSky(T,M,id),pm=new T.PMREMGenerator(renderer),target=pm.fromEquirectangular(sky),env=target.texture;pm.dispose();
    if(shared?.renderer===renderer){                              // neue Strecke: nur Himmel und Spiegelungskarte tauschen
      shared.sky.dispose();shared.target.dispose();Object.assign(shared,{id,sky,env,target});return shared;}
    shared={renderer,id,sky,env,target,time:{value:0},quality:{value:2},eye:{value:new T.Vector3()},height:{value:600},
      mood:{qkSky:{value:null},qkA:{value:new T.Vector3()},qkB:{value:new T.Vector3()},qkDisc:{value:new T.Vector3()},qkDir:{value:new T.Vector2()},qkB1:{value:new T.Vector3()},qkB2:{value:new T.Vector3()},qkGloss:{value:0},qkGlow:{value:0}},
      blob:new T.MeshBasicMaterial({color:0x24122e,transparent:true,depthWrite:false,map:null,alphaMap:disc(T,[[0,'#fff'],[.45,'#9a9a9a'],[1,'#000']]),opacity:.62}),
      cast:new T.MeshBasicMaterial({color:0x2a1540,transparent:true,opacity:.44,depthWrite:false,side:T.DoubleSide,
        stencilWrite:true,stencilRef:1,stencilFunc:T.NotEqualStencilFunc,stencilZPass:T.ReplaceStencilOp,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),
      discTex:disc(T,[[0,'#ffffff'],[.33,'#f4f4f4'],[.365,'rgba(255,255,255,.42)'],[.55,'rgba(255,255,255,.12)'],[1,'rgba(255,255,255,0)']],256),
      glowTex:disc(T,[[0,'rgba(255,255,255,.55)'],[.2,'rgba(255,255,255,.26)'],[.5,'rgba(255,255,255,.08)'],[1,'rgba(255,255,255,0)']],256)};
    return shared;
  }

  /* ---------- Licht auf Flächen ---------- */
  const SKYFN=`
    uniform sampler2D qkSky;
    vec3 qkSkyAt(vec3 d){return texture2D(qkSky,vec2(atan(d.z,d.x)*0.15915494+0.5,asin(clamp(d.y,-1.,1.))*0.31830989+0.5)).rgb;}`;
  // Stimmung der Strecke als Uniforms, damit die Shader beim Streckenwechsel nicht neu übersetzt werden
  const HAZE=`
    uniform vec3 qkA,qkB,qkDisc;uniform vec2 qkDir;uniform float qkGloss,qkGlow;
    vec3 qkHaze(vec3 d){float s=dot(normalize(d.xz+vec2(1e-5)),qkDir)*.5+.5;return mix(qkA,qkB,s*s);}`;
  const moodUniforms=(M,res)=>{const U=res.mood,V=(k,v)=>U[k].value.set(...v);
    V('qkA',M.haze[0]);V('qkB',M.haze[1]);V('qkDisc',unit(M.az,M.disc));V('qkDir',[Math.cos(M.az),Math.sin(M.az)]);V('qkB1',(M.body||[[.25,.60,.66]])[0]);V('qkB2',(M.body||[0,[.12,.30,.48]])[1]);
    U.qkGloss.value=M.gloss||0;U.qkGlow.value=M.glow||0;U.qkSky.value=res.sky;};
  // Weiche Kante aus vier Abtastungen, weil das Schattenbild nur einmal berechnet wird
  const SOFT=`if(qkQ<.5)shadow=texture2DCompare(shadowMap,shadowCoord.xy,shadowCoord.z);else{vec2 qs=shadowMapSize,qt=shadowCoord.xy*qs-.5,qf=fract(qt);qt=(floor(qt)+.5)/qs;vec2 qe=1./qs;
      qf=qf*qf*(3.-2.*qf);
      shadow=mix(mix(texture2DCompare(shadowMap,qt,shadowCoord.z),texture2DCompare(shadowMap,qt+vec2(qe.x,0.),shadowCoord.z),qf.x),
                 mix(texture2DCompare(shadowMap,qt+vec2(0.,qe.y),shadowCoord.z),texture2DCompare(shadowMap,qt+qe,shadowCoord.z),qf.x),qf.y);}`;
  const SHORE=`
    float qkShore(vec2 p){                                   // >0 im Meer, <0 auf dem Strand
      vec2 c=vec2(${(MAP_W/2).toFixed(1)},${(MAP_H/2).toFixed(2)}),q=abs(p-c)-c+vec2(26.);
      float d=length(max(q,0.))+min(max(q.x,q.y),0.)-48.5;
      return d-1.5*sin(p.x*.083+1.3)*cos(p.y*.071)-.9*sin(p.x*.21+p.y*.17);
    }`;
  const ISLE=`
    float qkShore(vec2 p){                                   // runde Insel
      vec2 q=(p-vec2(${(MAP_W/2).toFixed(1)},${(MAP_H/2).toFixed(2)}))/vec2(153.9,102.3);float l=length(q);
      return (l-1.)*mix(153.9,102.3,abs(q.y)/max(.001,l))-1.2*sin(p.x*.093+1.3)*cos(p.y*.081)+.6;
    }`;
  function light(T,mat,kind,res){                            // macht ein Lambert- oder Toon-Material stimmungsfähig
    const prior=mat.onBeforeCompile,hadMotion=kind==='motion';
    mat.onBeforeCompile=sh=>{
      if(hadMotion)prior.call(mat,sh);
      sh.uniforms.qkT=res.time;sh.uniforms.qkQ=res.quality;sh.uniforms.qkEye=res.eye;Object.assign(sh.uniforms,res.mood);   // Lambert bekommt in r128 keine cameraPosition
      sh.vertexShader='varying vec3 vQk;\n'+sh.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
        {vec4 qw=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          qw=instanceMatrix*qw;
        #endif
        vQk=(modelMatrix*qw).xyz;}`);
      let f=sh.fragmentShader;
      f=f.replace('#include <shadowmap_pars_fragment>',T.ShaderChunk.shadowmap_pars_fragment.replace('shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );',SOFT));
      // Ferne Flächen gehen in den Dunst am Horizont über
      f=f.replace('#include <fog_fragment>',`
        #ifdef USE_FOG
          vec3 qkV=vQk-qkEye;
          float fogFactor=smoothstep(fogNear,fogFar,fogDepth);
          if(fogFactor>0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,qkHaze(qkV),fogFactor);
        #endif`);
      let extra=`
        // Satte, helle Farben leuchten nachts von selbst: Fenster, Lava, Laternen
        if(qkGlow>0.){vec3 dc=diffuseColor.rgb;float mx=max(dc.r,max(dc.g,dc.b)),mn=min(dc.r,min(dc.g,dc.b));
          outgoingLight=max(outgoingLight,dc*qkGlow*smoothstep(.70,.92,mx)*smoothstep(.05,.16,(mx-mn)/max(.01,mx)));}`;
      if(kind==='flat'||kind==='toon')extra='';
      if(kind==='snow')extra=`
        if(qkQ>.5){vec3 sv=vQk-qkEye;float sd=length(sv);vec2 sc=floor(vQk.xz*7.);float sh=fract(sin(dot(sc,vec2(12.9898,78.233)))*43758.5453);
          float tw=fract(sh*17.+dot(sv/sd,vec3(3.1,2.3,4.7))*1.5);outgoingLight+=vec3(.9,.95,1.)*step(.975,sh)*smoothstep(.86,1.,tw)*(1.-smoothstep(10.,38.,sd))*getShadowMask();}`;
      if(kind==='watr')extra=`
        {vec3 wv=vQk-qkEye;float wd=length(wv);wv/=wd;float wc=1./(1.+wd*.03);vec2 wp=vQk.xz;
          vec2 wn=(vec2(.8,.6)*cos(dot(vec2(.8,.6),wp)*1.3+qkT*1.1)*.040+vec2(-.5,.86)*cos(dot(vec2(-.5,.86),wp)*2.3+qkT*1.6)*.034)*wc;
          if(qkQ>.5)wn+=(vec2(.3,.95)*cos(dot(vec2(.3,.95),wp)*5.1+qkT*2.4)*.022+vec2(-.9,.4)*cos(dot(vec2(-.9,.4),wp)*7.3+qkT*3.)*.016)*wc;
          vec3 wN=normalize(vec3(-wn.x,1.,-wn.y)),wr=reflect(wv,wN);wr.y=abs(wr.y)+.01;wr=normalize(wr);
          float wf=.16+.84*pow(1.-clamp(dot(-wv,wN),0.,1.),2.6),wg=max(0.,dot(wr,qkDisc));
          outgoingLight=mix(outgoingLight*.55,qkSkyAt(wr),wf*.9)+(qkB+.2)*(pow(wg,300.)*1.6+pow(wg,40.)*.34);}`;
      // Wasserflächen in gemischten Netzen an ihrer Farbe erkennen
      if(kind==='gap')extra=`if(diffuseColor.b>diffuseColor.r*1.5&&diffuseColor.b>.3){vec3 wv=normalize(vQk-qkEye);vec2 wn=vec2(sin(vQk.x*2.1+qkT*1.7),sin(vQk.z*2.6+qkT*2.1))*.035;
          vec3 wr=reflect(wv,normalize(vec3(wn.x,1.,wn.y)));wr.y=abs(wr.y)+.01;outgoingLight=mix(outgoingLight,qkSkyAt(normalize(wr)),.25+.6*pow(1.-clamp(-wv.y,0.,1.),2.5));}`;
      if(kind==='sand'||kind==='shore')extra=`float wet=0.;
        ${kind==='shore'?`vec2 qo=abs(vQk.xz-vec2(${MAP_W/2}.,${(MAP_H/2).toFixed(2)}))-vec2(${MAP_W/2}.,${(MAP_H/2).toFixed(2)});
        if(max(qo.x,qo.y)>0.)wet=smoothstep(-5.2,-.9,qkShore(vQk.xz));`:''}
        if(qkQ>.5)outgoingLight*=1.+.045*sin(vQk.x*2.1+sin(vQk.z*.9)*1.3)*sin(vQk.z*1.7+vQk.x*.35)*(1.-wet);
        if(wet>0.)outgoingLight=mix(outgoingLight,outgoingLight*.66+qkHaze(vQk-qkEye)*.30,wet);`;
      if(kind==='road')extra=`if(qkQ>.5){
        vec3 qv=normalize(vQk-qkEye),qh=normalize(qkDisc-qv);
        float nv=clamp(-qv.y,0.,1.),gl=pow(clamp(qh.y,0.,1.),240.)*smoothstep(.70,1.,diffuseColor.g/max(.01,diffuse.g));
        outgoingLight+=(qkB*vec3(1.,.9,.8))*gl*.42*smoothstep(4.,26.,length(vQk-qkEye))*(.3+.7*getShadowMask());
        if(qkGloss>.45){
          // Nasse oder eisige Fahrbahn: unregelmässige Pfützen spiegeln den Himmel samt Silhouette
          float pu=sin(vQk.x*.31+sin(vQk.z*.23)*2.1)*sin(vQk.z*.37+sin(vQk.x*.19)*1.7)*.5+.5;pu=mix(.45,1.,smoothstep(.35,.7,pu));
          vec3 rn=normalize(vec3(sin(vQk.x*5.3+vQk.z*2.1)*.012,1.,sin(vQk.z*6.1-vQk.x*1.7)*.012)),rr=reflect(qv,rn);rr.y=max(rr.y,.01);
          outgoingLight=mix(outgoingLight,qkSkyAt(normalize(rr))*(1.1+qkGlow*.9),qkGloss*pu*(.10+.78*pow(1.-nv,3.2)));
        }else outgoingLight=mix(outgoingLight,qkHaze(qv),qkGloss*pow(1.-nv,11.));}`;
      // Senkrechte Flächen in der Sonne nicht ausbleichen lassen
      extra=`outgoingLight=min(outgoingLight,diffuseColor.rgb*${kind==='toon'?'1.14':'1.38'});`+extra;
      f=f.replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );',extra+'\n gl_FragColor = vec4( outgoingLight, diffuseColor.a );');
      sh.fragmentShader='varying vec3 vQk;\nuniform float qkT,qkQ;\nuniform vec3 qkEye;\n'+HAZE+(/^(road|watr|gap)$/.test(kind)?SKYFN:'')+(kind==='shore'?SHORE:'')+'\n'+f;
    };
    mat.customProgramCacheKey=()=>'qk-abend-'+kind;
    return mat;
  }
  function slopeShare(T,g){                                   // Anteil steiler Flächen: entscheidet, ob etwas Schatten wirft
    const n=g.attributes.normal;let s=0,step=Math.max(1,Math.floor(n.count/900)),k=0;for(let i=0;i<n.count;i+=step){s+=Math.abs(n.getY(i));k++;}return 1-s/Math.max(1,k);}

  /* ---------- Meer ---------- */
  // form: strand, insel (runde Küste), lava (glühende Fläche) oder pool (Teich, Fluss)
  function water(T,res,form){
    const pool=form==='pool',lava=form==='lava';
    return new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{...res.mood,qkT:res.time,qkQ:res.quality,fogNear:{value:70},fogFar:{value:190}},
      vertexShader:`varying vec3 vQk;varying vec2 vP;void main(){vec4 w=vec4(position,1.);
        #ifdef USE_INSTANCING
          w=instanceMatrix*w;
        #endif
        w=modelMatrix*w;vQk=w.xyz;vP=position.xz*${pool?'step(length(position.xz),.51)':'1.'};gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader:`precision highp float;varying vec3 vQk;varying vec2 vP;uniform float qkT,qkQ,fogNear,fogFar;${SKYFN}${HAZE}uniform vec3 qkB1,qkB2;${form==='insel'?ISLE:SHORE}
        vec2 wave(vec2 p,vec2 d,float l,float a,float s){float k=6.2832/l;return d*a*k*cos(dot(d,p)*k+qkT*s);}
        void main(){
          ${pool?'float d=3.5*(1.-length(vP)*2.);':'float d=qkShore(vQk.xz);if(d<-.6)discard;'}
          ${lava?`vec3 lv=vQk-cameraPosition;vec2 lp=vQk.xz*.16;
          vec2 lw=vec2(sin(lp.y*1.7+qkT*.13),cos(lp.x*1.4-qkT*.11));lp+=lw*.8;
          float ln=sin(lp.x*2.1+sin(lp.y*1.9+qkT*.2)*1.6)*sin(lp.y*2.4+sin(lp.x*1.3-qkT*.16)*1.8),lc=1.-smoothstep(.02,.34,abs(ln));
          float lf=sin(lp.x*6.+lw.y*3.)*sin(lp.y*7.-lw.x*3.);
          vec3 lo=mix(vec3(.34,.05,.03),vec3(1.,.36,.05),smoothstep(-.5,.9,ln+.25*lf));lo=mix(lo,vec3(1.,.86,.34),lc*lc);
          lo+=vec3(1.,.55,.15)*(1.-smoothstep(0.,1.6,d))*.7;
          lo=mix(lo,qkHaze(lv),smoothstep(fogNear,fogFar,length(lv))*.94);
          gl_FragColor=vec4(lo,smoothstep(-.3,.2,d));return;`:''}
          vec3 v=vQk-cameraPosition;float dist=length(v);v/=dist;vec2 p=vQk.xz;
          float calm=1./(1.+dist*.012);
          vec2 n=wave(p,vec2(.8,.6),${pool?'2.6':'9.'},${pool?'.014':'.085'},1.1)+wave(p,vec2(-.45,.89),${pool?'1.7':'5.3'},${pool?'.010':'.045'},1.5)+wave(p,vec2(.97,-.24),${pool?'1.1':'3.1'},${pool?'.006':'.026'},2.1);
          if(qkQ>.5)n+=(wave(p+n*2.,vec2(.3,.95),1.33,.010,2.9)+wave(p-n*2.,vec2(-.86,.5),.83,.0055,3.7))*calm*${pool?'.6':'1.'};
          n*=calm;
          vec3 N=normalize(vec3(-n.x,1.,-n.y)),R=reflect(v,N);R.y=abs(R.y)+.012;R=normalize(R);
          float F=${pool?'.34+.66*pow(1.-clamp(dot(-v,N),0.,1.),2.2)':'.07+.93*pow(1.-clamp(dot(-v,N),0.,1.),3.6)'};
          float deep=1.-exp(-max(0.,d)*.16);
          vec3 body=mix(qkB1,qkB2,deep);
          vec3 col=mix(body,qkSkyAt(R),clamp(F*.92,0.,1.));
          // Glitzernder Sonnenweg
          float g=max(0.,dot(R,qkDisc));
          col+=qkB*vec3(1.,.9,.72)*(pow(g,420.)*2.2+pow(g,60.)*.42+pow(g,11.)*.13);
          float a=1.;
          ${pool?'a=smoothstep(0.,.5,d)*.96;':`
          // Auslaufende Wellen am Strand
          float run=sin(qkT*.55+p.x*.05+p.y*.04)*.55,e=d+run;
          float lace=.5+.5*sin(p.x*1.9+sin(p.y*1.3+qkT*.3)*1.6)*sin(p.y*2.3-p.x*.4);
          float foam=smoothstep(.05,.3,e)*(1.-smoothstep(.45,1.1+lace*.8,e));
          float second=smoothstep(.0,.25,e-3.1-run)*(1.-smoothstep(.25,.95,e-3.1-run))*lace*.55;
          col=mix(col,vec3(1.,.93,.86),clamp(foam+second,0.,.94));
          a=smoothstep(0.,.28,e)*mix(.72,1.,smoothstep(0.,4.5,d));`}
          col=mix(col,qkHaze(v),smoothstep(fogNear,fogFar,dist)*.94);
          gl_FragColor=vec4(col,a);
        }`});
  }

  /* ---------- Luft ---------- */
  // Ein Würfel voller Teilchen, der mit der Kamera wandert. Alles rechnet die Grafikkarte.
  function particles(T,res,[art,color]){
    const A={staub:[90,26,9,'vec3(.9,.06,.4)',.10,.34],schnee:[170,30,13,'vec3(.5,-1.5,.3)',.13,.85],glut:[130,30,14,'vec3(.3,1.5,.2)',.12,.95],gluehwurm:[70,34,5,'vec3(.12,.05,.1)',.20,.9],stern:[130,50,26,'vec3(.1,.16,.1)',.20,.85]}[art];
    const [n,wide,high,vel,size,alpha]=A,rnd=random(77),P=new Float32Array(n*3);for(let i=0;i<P.length;i++)P[i]=rnd();
    const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));
    const m=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:art==='schnee'||art==='staub'?T.NormalBlending:T.AdditiveBlending,uniforms:{qkT:res.time,qkEye:res.eye,qkH:res.height},
      vertexShader:`uniform float qkT,qkH;uniform vec3 qkEye;varying float vA;void main(){
        vec3 box=vec3(${wide.toFixed(1)},${high.toFixed(1)},${wide.toFixed(1)})*vec3(2.,1.,2.),b=position*box+${vel}*mod(qkT,600.);
        b.x+=sin(qkT*.7+position.y*40.)*.5;b.z+=cos(qkT*.6+position.x*40.)*.5;
        vec3 w=vec3(mod(b.x-qkEye.x,box.x)-box.x*.5+qkEye.x,mod(b.y,box.y)+${art==='stern'?'qkEye.y-box.y*.5':'max(0.,qkEye.y-4.)'},mod(b.z-qkEye.z,box.z)-box.z*.5+qkEye.z);
        vec4 v=viewMatrix*vec4(w,1.);float d=-v.z;
        float pulse=${art==='gluehwurm'||art==='stern'?'.35+.65*pow(.5+.5*sin(qkT*1.9+position.z*50.),2.)':art==='glut'?'.6+.4*sin(qkT*7.+position.x*60.)':'1.'};
        vA=${alpha.toFixed(2)}*pulse*smoothstep(1.2,4.,d)*(1.-smoothstep(box.x*.34,box.x*.5,d));
        gl_Position=projectionMatrix*v;gl_PointSize=clamp(${size.toFixed(2)}*(.6+position.y*.9)*qkH/max(.5,d),1.,22.);}`,
      fragmentShader:`precision mediump float;varying float vA;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(${glsl(color)},vA*(1.-smoothstep(${art==='schnee'?'.55':'.1'},1.,r)));}`}));
    m.frustumCulled=false;m.name='QK Luft';return m;
  }

  /* ---------- Aufbau ---------- */
  function dress(T,scene,id,o){
    rebuild=moodFor(id)?o.rebuild:null;
    if(!watched.has(o.renderer)){
      watched.add(o.renderer);
      // Nach einem Verlust des Grafikkontexts (App-Wechsel, Speicherdruck) Schattenbild und Spiegelung neu berechnen
      o.renderer.domElement.addEventListener('webglcontextrestored',()=>{shared=null;if(sun)sun.shadow.map=null;const again=rebuild;setTimeout(()=>again?.(),0);});
    }
    try{return build(T,scene,id,o);}catch(err){if(moodFor(id))giveUp(err);return false;}
  }
  function build(T,scene,id,o){
    const renderer=o.renderer;
    const M=moodFor(id);
    if(!M){
      renderer.shadowMap.enabled=false;sun?.shadow.map?.dispose();if(sun)sun.shadow.map=null;return false;}
    const res=resources(T,renderer,M,id);moodUniforms(M,res);
    const SUN=unit(M.az,M.el),DISC=unit(M.az,M.disc);
    scene.background=res.sky;
    scene.fog.color.setRGB(...M.haze[0].map((v,i)=>(v+M.haze[1][i])/2));      // nur für Flächen, die nicht umgestellt werden
    // Warmes Hauptlicht, kühles Himmelslicht
    for(const l of scene.children.slice()){
      if(l.isHemisphereLight){l.color.setHex(M.hemi[0]);l.groundColor.setHex(M.hemi[1]);l.intensity=M.fill;}
      if(l.isDirectionalLight)scene.remove(l);
    }
    if(!sun){sun=new T.DirectionalLight();sun.castShadow=true;sun.shadow.mapSize.set(3072,1536);}
    // bright = Helligkeit einer ebenen Fläche in der Sonne; flaches Licht braucht dafür mehr Kraft
    sun.color.setHex(M.sun);sun.intensity=Math.min(1.45,(M.bright-M.fill)/SUN[1]);
    const keep=new Set(o.keep||[]),skip=new Set(o.skip||[]),basics=new Map(),meshes=[];
    scene.traverse(m=>{if((m.isMesh||m.isInstancedMesh)&&!skip.has(m))meshes.push(m);});
    const sand=meshes.find(m=>m.material.map?.name==='QK terrain'),cup=!!scene.getObjectByName('QK N64 scenery')||id==='dirt-stadium';
    const isle=M.sea==='insel',rivers=[],bridges=[],plain=m=>m.geometry.parameters||{};
    const lamb=(a,kind)=>{const b=new T.MeshLambertMaterial({color:a.color.clone(),map:a.map||null,vertexColors:a.vertexColors,side:a.side,transparent:a.transparent,opacity:a.opacity,depthWrite:a.depthWrite});
      b.shadowSide=T.DoubleSide;if(kind==='motion')b.onBeforeCompile=a.onBeforeCompile;return light(T,b,kind,res);};
    // Fahrendes wirft keinen Schatten ins feste Schattenbild, sonst bliebe er an der Startposition liegen
    const moves=m=>{for(let o=m;o;o=o.parent)if(/Streckenhindernisse|Kalimari (locomotive|wagon)/.test(o.name||''))return true;return false;};
    for(const m of meshes){
      const a=m.material;
      if(M.moon&&a.fog===false&&m.geometry.parameters?.radius===14){m.visible=false;continue;}   // der Mond steht im neuen Himmel
      if(Array.isArray(a)||keep.has(a)||a.transparent||a.fog===false||m.name==='QK trackside wasser')continue;
      const g=m.geometry,par=plain(m);
      if(a.isMeshToonMaterial){                                // gezeichnete Kulissen behalten ihre Comic-Stufen
        if(!basics.has(a)){a.shadowSide=T.DoubleSide;light(T,a,'toon',res);a.needsUpdate=true;basics.set(a,a);}
        m.castShadow=true;m.receiveShadow=false;continue;          // runde Kulissen: Comic-Schattierung statt Schattenbild
      }
      if(!(a.isMeshBasicMaterial||a.isMeshLambertMaterial))continue;
      if(isle&&par.width===900){m.visible=false;continue;}
      const road=a.map?.name==='QK asphalt'||a.map?.name==='QK dirt',motion=!!g.attributes.qkMove,base=m===sand||isle&&g.type==='CircleGeometry'&&m.scale.x>20;
      if(a.isMeshBasicMaterial&&!road&&!base){
        if(a.map&&(M.night||!cup))continue;                     // Schilder bleiben lesbar
        if(!cup&&!a.vertexColors){                              // Flüsse spiegeln, Lampen und Glühendes bleiben hell
          if((g.type==='PlaneGeometry'||g.type==='CircleGeometry')&&a.color.b>a.color.r*1.3&&a.color.b>.5&&m.position.y<.1)rivers.push(m);
          if(a.color.getHex()!==0x222222)continue;
        }
      }
      if(!g.attributes.normal){
        g.computeVertexNormals();
        const n=g.attributes.normal;
        // Fahrbahn und Böschung: einheitlich beleuchten, sonst gibt jede kleine Neigung einen Querstreifen
        if(!motion&&slopeShare(T,g)<.3)for(let i=0;i<n.count;i++){n.setXYZ(i,0,n.getY(i)<0?-1:1,0);}
      }
      const kind=base?M.sea==='strand'?'shore':M.ground==='water'?'watr':M.ground||'ding':motion?'motion':road?'road':m.name==='QK race ramp and gap'?'gap':'ding';
      let b=basics.get(a);
      if(!b){basics.set(a,b=lamb(a,kind));if(a.color.getHex()===0x222222&&!a.vertexColors)Object.assign(b,{polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:24});}  // Unterbau flimmert nicht durch die Fahrbahn
      m.material=b;m.receiveShadow=true;
      const named=/^QK (trackside netz|landmark|Koopa cave)/.test(m.name)||g.name==='QK road guardrails';
      m.castShadow=!base&&!road&&!moves(m)&&(named||slopeShare(T,g)>.8);
      if(road&&M.sea!=='strand'){                               // Brücken: abgesenkte, unsichtbare Kopie wirft den Schatten, sonst entstehen Streifen
        const low=new T.Mesh(g,new T.MeshBasicMaterial({colorWrite:false,depthWrite:false,side:T.DoubleSide}));
        low.position.y=-.5;low.castShadow=true;low.name='QK Brückenschatten';bridges.push(low);}
    }
    for(const [a,b] of basics)if(a!==b)a.dispose();
    if(sand&&M.tint)sand.material.color.setHex(M.tint);
    // Ein Schattenbild für die ganze Karte, passend auf die Sonnenrichtung zugeschnitten
    const dir=new T.Vector3(...SUN),mid=new T.Vector3(MAP_W/2,0,MAP_H/2),cam=sun.shadow.camera;
    sun.target.position.copy(mid);sun.position.copy(mid).addScaledVector(dir,190);
    const view=new T.Matrix4().lookAt(sun.position,mid,new T.Vector3(0,1,0)).setPosition(sun.position).invert(),p=new T.Vector3();
    let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
    for(const x of [-9,MAP_W+9])for(const z of [-9,MAP_H+9])for(const y of [0,6]){p.set(x,y,z).applyMatrix4(view);x0=Math.min(x0,p.x);x1=Math.max(x1,p.x);y0=Math.min(y0,p.y);y1=Math.max(y1,p.y);}
    Object.assign(cam,{left:x0,right:x1,bottom:y0,top:y1,near:20,far:400});cam.updateProjectionMatrix();
    sun.shadow.bias=-.0012;sun.shadow.normalBias=.1;
    scene.add(sun,sun.target);
    renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.BasicShadowMap;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
    for(const m of o.skip||[])if(m?.material)m.material.visible=false;       // die Wolken sind im Himmel gemalt
    // Meer
    const root=new T.Group();root.name='QK Abendlicht';scene.add(root);for(const b of bridges)root.add(b);
    if(M.sea)for(const m of meshes)if(m.name==='QK trackside wasser')m.visible=false;
    // Rahmen statt Vollfläche: unter der Insel muss das Meer nicht gerechnet werden
    const ix=isle?100:MAP_W/2+6,iz=isle?66:MAP_H/2+6,R=750,V=[],quad=(a,b,c,d)=>V.push(a,0,b, a,0,d, c,0,b, c,0,b, a,0,d, c,0,d);
    quad(-R,-R,R,-iz);quad(-R,iz,R,R);quad(-R,-iz,-ix,iz);quad(ix,-iz,R,iz);
    const wet=[];                                              // alle Wasserflächen, für den Nebelabstand je Bild
    if(M.sea){
      const ring=new T.BufferGeometry();ring.setAttribute('position',new T.Float32BufferAttribute(V,3));
      const sea=new T.Mesh(ring,water(T,res,M.sea));
      sea.position.set(MAP_W/2,M.sea==='lava'?.17:.1,MAP_H/2);sea.renderOrder=-5;sea.name='QK Abendmeer';root.add(sea);wet.push(sea);
    }
    if(rivers.length){const mat=water(T,res,'pool');mat.side=T.DoubleSide;
      for(const m of rivers){const w=new T.Mesh(m.geometry.clone(),mat);w.geometry.rotateX(-Math.PI/2);w.position.copy(m.position);w.position.y+=.004;w.rotation.y=m.rotation.z;w.userData.full=true;
        w.geometry.setAttribute('uv',new T.BufferAttribute(new Float32Array(w.geometry.attributes.position.count*2),2));root.add(w);}
      wet.push({material:mat});}
    // Lagunen neben der Piste spiegeln ebenfalls
    const tubes=meshes.find(m=>m.name==='QK landmark tube'),mats=[];
    if(tubes?.instanceColor){const c=new T.Color(),m=new T.Matrix4();
      for(let i=0;i<tubes.count;i++){tubes.getColorAt(i,c);if(Math.hypot(c.r-.2196,c.g-.6,c.b-.6588)<.01||Math.hypot(c.r-.349,c.g-.792,c.b-.851)<.01){tubes.getMatrixAt(i,m);mats.push(m.clone());}}}
    let pools=null;
    if(mats.length){
      pools=new T.InstancedMesh(new T.CircleGeometry(.5,28).rotateX(-Math.PI/2),water(T,res,'pool'),mats.length);
      const lift=new T.Matrix4().makeTranslation(0,2.6,0);mats.forEach((m,i)=>pools.setMatrixAt(i,m.multiply(lift)));
      pools.frustumCulled=false;pools.name='QK Abendlagune';root.add(pools);wet.push(pools);
    }
    // Sonnenscheibe und weicher Lichtschein
    const sprite=(tex,size,depth,opacity)=>{const s=new T.Sprite(new T.SpriteMaterial({map:tex,blending:T.AdditiveBlending,transparent:true,depthWrite:false,depthTest:depth,fog:false,opacity}));s.scale.set(size,size,1);s.frustumCulled=false;root.add(s);return s;};
    const ball=sprite(res.discTex,M.moon?30:44,true,1),glow=sprite(res.glowTex,M.moon?90:170,false,.5);glow.renderOrder=20;
    const DS=ball.scale.x,rgb=t=>t.split(',').map(v=>v/255);ball.material.color.setRGB(...rgb(M.halo[2]));glow.material.color.setRGB(...rgb(M.halo[1]));
    // Möwen, nur auf mittlerer und hoher Stufe
    const birds=new T.Group();root.add(birds);
    if(M.birds){const P=[],F=[];for(let k=0;k<9;k++){const a=k*2.4,r=18+k*6,x=MAP_W/2+Math.cos(a)*r*1.7,z=MAP_H/2+Math.sin(a)*r,y=13+k%4*2.2;
      for(const s of [-1,1]){P.push(0,0,.45, 0,0,-.35, s*1.7,0,-.25);F.push(0,k,s, 0,k,s, 1,k,s);P.splice(P.length-9,9,...[[0,0,.45],[0,0,-.35],[s*1.7,0,-.25]].flatMap(q=>[x+q[0],y,z+q[2]]));}}
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('qkB',new T.Float32BufferAttribute(F,3));
      const m=new T.Mesh(g,new T.ShaderMaterial({side:T.DoubleSide,uniforms:{qkT:res.time},vertexShader:`attribute vec3 qkB;uniform float qkT;varying float vS;void main(){vec3 p=position;float t=qkT*.35+qkB.y*1.7;
        p.y+=qkB.x*(.25+.75*sin(qkT*5.5+qkB.y*2.))+sin(t)*1.2;p.xz+=vec2(cos(t),sin(t))*9.;vS=qkB.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
        fragmentShader:'precision mediump float;varying float vS;void main(){gl_FragColor=vec4(mix('+glsl(M.birds[0])+','+glsl(M.birds[1])+',smoothstep(.55,1.,vS)),1.);}'}));
      m.frustumCulled=false;m.name='QK Möwen';birds.add(m);}
    const air=M.air?particles(T,res,M.air):null;if(air)root.add(air);
    const calm=(()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches;}catch{return false;}})();
    const karts=new Set(),inv=new T.Quaternion(),L=new T.Vector3(),flat=new T.Matrix4(),eye=new T.Vector3(),look=new T.Vector3(),toSun=new T.Vector3(...DISC);
    let frames=0,level=-1;
    scene.userData.qkSunsetKarts=karts;
    scene.userData.qkSunset=(seconds,quality,camera)=>{
      if(!calm)res.time.value=seconds%3600;
      if(quality!==level){level=quality;frames=0;renderer.shadowMap.needsUpdate=true;}      // neue Stufe zeigt andere Kulissen
      res.quality.value=quality;res.height.value=renderer.domElement.height;
birds.visible=quality>=1&&!calm;if(air)air.visible=quality>=1&&!calm;
      const far=scene.fog.far,near=scene.fog.near;
      for(const m of wet){m.material.uniforms.fogNear.value=near;m.material.uniforms.fogFar.value=far;}
      camera.getWorldPosition(eye);res.eye.value.copy(eye);const reach=Math.min(camera.far*.9,234);
      ball.position.copy(eye).addScaledVector(toSun,reach);ball.scale.setScalar(DS*reach/234);
      glow.position.copy(ball.position);camera.getWorldDirection(look);
      glow.visible=quality>=1;glow.material.opacity=(M.moon?.3:.5)*Math.max(0,Math.min(1,(look.dot(toSun)-.35)/.5));
      for(const k of karts){
        if(!k.g.parent){karts.delete(k);continue;}
        k.shade.visible=quality>=1;if(!k.g.visible||quality<1)continue;
        // Umriss entlang der Sonnenstrahlen auf die Fahrbahn drücken
        L.set(...SUN).applyQuaternion(inv.copy(k.g.quaternion).invert()).divide(k.g.scale);
        const y=k.blob.position.y+.01,ly=Math.max(.3/k.g.scale.y,L.y),a=L.x/ly,b=L.z/ly;
        flat.set(1,-a,0,a*y, 0,0,0,y, 0,-b,1,b*y, 0,0,0,1);
        k.inner.updateMatrix();k.shade.matrix.multiplyMatrices(flat,k.inner.matrix);k.shade.matrixWorldNeedsUpdate=true;
      }
      // Sicherheitsnetz: meldet ein Gerät einen Shaderfehler, kommt die bisherige Ansicht zurück
      if(frames<90&&++frames%10===3&&renderer.info.programs.some(q=>q.diagnostics&&q.diagnostics.runnable===false))giveUp();
    };
    return true;
  }
  function paint(T,mat){                                      // Lack und Chrom spiegeln den Abendhimmel
    mat.envMap=shared.env;mat.envMapIntensity=mat.userData.qkEnv??.7;mat.needsUpdate=true;}
  /* Nach dem Bau eines Karts: gespiegelter Himmel im Lack und ein Schatten in Kartform. */
  function kart(T,scene,k){
    const karts=scene.userData.qkSunsetKarts;if(!karts||!shared)return;
    const old=k.bodyMat,lack=new T.MeshStandardMaterial({color:old.color.clone(),roughness:.27,metalness:.12});
    lack.userData.qkEnv=.62;paint(T,lack);
    k.g.traverse(m=>{if(!m.isMesh)return;if(m.material===old)m.material=lack;else if(m.material.isMeshStandardMaterial&&m.material!==lack)paint(T,m.material);});
    old.dispose();k.bodyMat=lack;
    k.blob.material=shared.blob;
    const shade=new T.Mesh(k.hull,shared.cast);shade.matrixAutoUpdate=false;shade.frustumCulled=false;shade.renderOrder=-1;shade.name='QK Kartschatten';
    k.g.add(shade);karts.add({g:k.g,inner:k.inner,blob:k.blob,shade});
  }
  globalThis.QuizKartSunset=Object.freeze({dress,kart,ids:Object.keys(MOODS)});
})();
