{
const $=s=>document.querySelector(s);
/* ---------------- pixel chibi builder ---------------- */
const SW=19,SH=23,OL='#120e1a';
function grid(s){
  const g=Array.from({length:SH},()=>Array(SW).fill(0));
  const P=(x,y,c)=>{y+=1;if(c&&x>=0&&x<SW&&y>=0&&y<SH)g[y][x]=c};
  const R=(a,b,c,d,col)=>{for(let y=b;y<=d;y++)for(let x=a;x<=c;x++)P(x,y,col)};
  const sk=s.skin||'#f6cfa6',h=s.hair,o=s.outfit,a=s.accent||o,p=s.pants||a,sh=s.shoe||'#2a2230',e=s.eye||'#1b1426',st=s.style;
  if(st==='long')R(3,5,4,14,h);
  if(st==='twin'){R(1,5,3,12,h);R(14,5,16,12,h)}
  if(st==='hood')R(3,4,14,12,h);
  if(s.noLegs){R(6,17,11,18,o);R(7,19,10,19,o);R(8,20,9,20,o)}
  else{R(6,17,8,19,p);R(10,17,12,19,p);R(5,20,8,20,sh);R(10,20,13,20,sh)}
  R(5,11,12,16,o);R(5,15,12,15,a);R(7,11,10,11,a);
  R(4,12,4,14,o);P(4,15,sk);R(12,12,14,13,o);P(15,12,sk);P(15,13,sk);
  R(5,3,12,9,sk);R(6,10,11,10,sk);
  if(s.face==='mask'){R(7,5,13,8,'#f4f1ea');P(9,6,'#d4373b');P(12,6,'#d4373b');R(10,8,11,8,'#d4373b')}
  else if(s.face==='four'){R(8,5,9,6,e);R(11,5,12,6,e);P(8,8,e);P(12,8,e);P(10,9,'#3a0f2a')}
  else{R(8,6,9,7,e);P(8,6,'#fff');R(11,6,12,7,e);P(11,6,'#fff');P(10,9,'#9b3b3b');P(7,8,'#f39a9a');P(13,8,'#f39a9a')}
  if(st==='spiky'){R(4,1,13,3,h);P(5,0,h);P(8,0,h);P(11,0,h);P(14,1,h);P(3,2,h);R(4,4,6,7,h);R(7,4,12,4,h);P(12,5,h);P(9,5,h)}
  if(st==='bob'||st==='long'||st==='twin'){R(4,1,13,3,h);R(4,4,6,9,h);R(7,4,13,4,h);P(13,5,h);P(10,5,h)}
  if(st==='bun'){R(4,1,13,3,h);R(6,-1,9,0,h);R(4,4,6,7,h);R(7,4,12,4,h)}
  if(st==='bandana'){R(4,2,13,3,h);R(4,4,6,7,h);R(7,4,12,4,h);P(13,1,h);P(9,1,h);R(4,2,13,3,s.band);R(1,2,3,3,s.band);P(2,4,s.band)}
  if(st==='hood'){R(3,1,14,3,h);R(3,4,5,10,h);R(13,4,14,6,h)}
  if(st==='cap'){R(4,4,6,6,h);R(4,0,13,2,s.band||'#f4f7ff');R(9,3,15,3,'#2a2230');R(4,2,13,2,a)}
  if(st==='tricorn'){R(4,4,6,8,h);R(7,4,12,4,h);R(3,1,14,3,'#3b2a1f');R(6,0,11,0,'#3b2a1f');R(3,3,14,3,'#ffd54a')}
  if(s.horns){const c=s.hornC||'#f3e6c4';P(5,0,c);P(5,1,c);P(12,0,c);P(12,1,c);if(s.hornC){P(4,-1,c);P(13,-1,c)}}
  if(s.face==='goggles'){R(5,3,12,3,'#5a4630');R(7,3,8,3,'#7fd3ff');R(10,3,11,3,'#7fd3ff')}
  const it=s.item;
  if(it==='coin'){R(15,10,17,12,'#ffd54a');P(16,11,'#c99a1e')}
  if(it==='scroll'){R(15,9,16,14,'#f3e6c4');P(15,11,'#d4373b');P(16,12,'#d4373b')}
  if(it==='staff'){R(16,3,16,19,'#8a5a2b');R(15,1,17,3,'#ffd54a');P(16,2,'#e8453c')}
  if(it==='sword'){R(16,3,16,11,'#d7e0ea');R(15,12,17,12,'#6b4a2a');P(16,13,'#6b4a2a')}
  if(it==='gun'){R(15,12,17,12,'#3a3a44');P(15,13,'#3a3a44');P(17,11,'#3a3a44')}
  if(it==='ray'){R(15,11,17,12,'#7b8794');P(17,10,'#7dff9a');P(15,13,'#3a3a44')}
  if(it==='shield'){R(13,9,16,17,a);R(14,10,15,16,'#ffd54a')}
  if(it==='fan'){R(15,9,17,12,'#bfe9ff');P(16,10,'#ffffff')}
  if(it==='bomb'){R(15,11,17,13,'#2b2b33');P(16,10,'#8a5a2b');P(16,9,'#ff5a2a')}
  if(it==='fists'){R(14,11,17,14,s.gaunt||'#c7d0db');P(17,12,'#ffd54a')}
  if(it==='cannon'){R(12,9,17,11,'#3b3b46');P(17,10,'#111111');R(12,12,13,12,'#6b4a2a')}
  if(it==='anchor'){R(16,4,16,16,'#8b97a5');R(14,16,17,16,'#8b97a5');P(14,15,'#8b97a5');P(17,15,'#8b97a5');R(15,4,17,4,'#8b97a5')}
  if(it==='club'){R(15,5,17,12,'#6b4a2a');P(16,6,'#c7d0db');P(16,9,'#c7d0db')}
  const out=g.map(r=>r.slice());
  for(let y=0;y<SH;y++)for(let x=0;x<SW;x++)if(!g[y][x]){
    if((g[y-1]&&g[y-1][x])||(g[y+1]&&g[y+1][x])||g[y][x-1]||g[y][x+1])out[y][x]=OL;
  }
  return out;
}
function sprite(look,k,flip){
  const g=grid(look),c=document.createElement('canvas');c.width=SW*k;c.height=SH*k;
  const x=c.getContext('2d');
  for(let y=0;y<SH;y++)for(let i=0;i<SW;i++)if(g[y][i]){x.fillStyle=g[y][i];x.fillRect((flip?SW-1-i:i)*k,y*k,k,k)}
  return c;
}

/* ---------------- data ----------------
   Heroes:  role = design role (money, shooter, wall, slow, lobber, area, trap, oneshot)
            element = ice, fire, lightning, curse, wind, or null (no effect yet: step 2.5)
            attack = how the hero fights in code (coin, shoot, beam, brawl, lob, bomb, wall)
   Villains: tier = grunt, heavy or boss
   Worlds:  foes (grunt, mid, heavy), boss, hpm (world health boost), crowd (extra foes per wave),
            levels: waves = number of waves, hp = level health boost, boss = boss shows in the final wave,
                    unlock = the Legacy hero this level unlocks on its first clear
   Legacy (fair side): heroes are unlocked by playing (LEGACY_START, then each level's unlock),
            used at base stats, and stay usable in every later world. Summoned heroes, stars
            and traits belong to the summon side (save.own / save.load) and never enter Legacy. */
const HEROES={
  penny:{n:'Coin Support',t:'Resource Specialist',w:1,rar:'R',cost:80,cd:7,hp:420,role:'money',element:null,attack:'coin',make:25,every:9,d:'Generates yen: +25 every 9s',look:{hair:'#168bd0',style:'bob',outfit:'#f4f7ff',accent:'#e8453c',pants:'#168bd0',item:'coin'}},
  ren:{n:'Brawler',t:'Martial Striker',w:1,rar:'R',cost:80,cd:7,hp:900,role:'shooter',element:null,attack:'brawl',dmg:48,rate:1.0,range:2.4,d:'Rushes nearby foes with powerful punches',look:{hair:'#17121a',style:'spiky',outfit:'#c92d32',accent:'#f2c23b',pants:'#315fb0',item:'fists'}},
  tetsu:{n:'Arcane Striker',t:'Energy Specialist',w:1,rar:'R',cost:100,cd:15,hp:650,role:'area',element:null,attack:'beam',dmg:65,rate:3,ult:25,d:'Fires a lane-wide energy attack and periodic area burst',look:{hair:'#f4f1ff',style:'spiky',outfit:'#20172c',accent:'#7650a8',pants:'#20172c',item:'staff'}},
  yuki:{n:'Yuki',t:'Frost Maiden',w:1,rar:'E',cost:175,cd:7,hp:300,role:'slow',element:'ice',attack:'shoot',dmg:16,rate:1.4,pc:'#bfe9ff',slow:1,d:'Frost charms that slow foes by half',look:{hair:'#bfe9ff',style:'long',outfit:'#f4f7ff',accent:'#5fa8e8',pants:'#dfe9f8',item:'fan'}},
  bakuha:{n:'Bakuha',t:'Blast Bomber',w:1,rar:'E',cost:150,cd:30,hp:9999,role:'oneshot',element:'fire',attack:'bomb',dmg:900,d:'One-use blast hitting a 3×3 area',look:{hair:'#ff5a2a',style:'spiky',outfit:'#3d2b2b',accent:'#ffd54a',pants:'#2a1f1f',item:'bomb'}},
  akane:{n:'Akane',t:'Crimson Mask Sorceress',w:1,rar:'M',cost:300,cd:15,hp:500,role:'area',element:'curse',attack:'beam',dmg:65,rate:3,ult:25,d:'Beam hits the whole lane; Domain every 25s hits every foe',look:{hair:'#d22a4a',style:'long',face:'mask',outfit:'#1d1730',accent:'#e8453c',pants:'#151024',item:'staff'}},
  goldie:{n:'Goldie',t:'Treasure Navigator',w:2,rar:'E',cost:75,cd:7,hp:300,role:'money',element:null,attack:'coin',make:25,every:7,d:'Finds treasure: +25 every 7s',look:{hair:'#ffd54a',style:'tricorn',outfit:'#2f6fa8',accent:'#ffd54a',pants:'#1f3a6b',item:'coin'}},
  rook:{n:'Rook',t:'Deckhand Gunner',w:2,rar:'R',cost:175,cd:7,hp:300,role:'shooter',element:null,attack:'shoot',dmg:12,rate:.55,pc:'#ffd54a',d:'Rapid-fire flintlock',look:{hair:'#8a5a34',style:'bandana',band:'#2f6fa8',outfit:'#e9e4d4',accent:'#2f6fa8',pants:'#3b3b46',item:'gun'}},
  gus:{n:'Gus',t:'Anchor Brute',w:2,rar:'R',cost:125,cd:20,hp:3400,role:'wall',element:'wind',attack:'wall',push:1,d:'Toughest wall; sometimes knocks foes back',look:{hair:'#3b2a1f',style:'bandana',band:'#8b97a5',skin:'#d9a37a',outfit:'#4b5a6b',accent:'#c7d0db',pants:'#2e3540',item:'anchor'}},
  mae:{n:'Mae',t:'Mortar Gunner',w:2,rar:'E',cost:250,cd:8,hp:300,role:'lobber',element:null,attack:'lob',dmg:50,rate:2.6,d:'Lobs shells that splash nearby lanes',look:{hair:'#ff6f61',style:'bun',outfit:'#3a5a40',accent:'#d9b26f',pants:'#2b3f2e',item:'cannon'}},
  ruffo:{n:'Ruffo',t:'Storm Brawler',w:2,rar:'M',cost:225,cd:10,hp:1100,role:'shooter',element:'lightning',attack:'brawl',dmg:70,rate:.8,range:2.6,d:'Close-range storm punches, tanky',look:{hair:'#2fd0b0',style:'bandana',band:'#ff8a1c',outfit:'#7a4e2c',accent:'#ff8a1c',pants:'#3b2a1f',item:'fists',gaunt:'#c7d0db'}},
};
const FOES={
  blob:{n:'Goo Blob',hp:110,spd:26,dmg:20,tier:'grunt',look:{skin:'#9be86b',style:'none',eye:'#1b1426',outfit:'#6bc24f',noLegs:1}},
  crawler:{n:'Star Raider',hp:300,spd:15,dmg:40,tier:'grunt',look:{skin:'#b48cff',style:'none',face:'four',eye:'#ffd54a',horns:1,hornC:'#e7d6ff',outfit:'#4b2f8a',accent:'#7dff9a',pants:'#2a1f4a',item:'ray'}},
  hulk:{n:'Crag Hulk',hp:850,spd:10,dmg:50,tier:'heavy',look:{skin:'#5fa38f',style:'none',eye:'#ff4f6d',outfit:'#7b8794',accent:'#ffd54a',pants:'#4b5663',item:'club'}},
  zorvax:{n:'Overmind Zorvax',hp:9000,spd:5,dmg:300,tier:'boss',look:{skin:'#7a5cff',hair:'#2a1f4a',style:'long',face:'four',eye:'#ffd54a',horns:1,hornC:'#e7d6ff',outfit:'#2a1f4a',accent:'#7dff9a',pants:'#1a1330',item:'staff'}},
  raider:{n:'Raider',hp:200,spd:24,dmg:30,tier:'grunt',look:{skin:'#e8b98f',hair:'#2b2440',style:'bandana',band:'#c0392b',outfit:'#5a3a2a',accent:'#c9a227',pants:'#2e2a33',item:'sword'}},
  marine:{n:'Rogue Marine',hp:520,spd:14,dmg:45,tier:'grunt',look:{hair:'#3b2a1f',style:'cap',outfit:'#f4f7ff',accent:'#2f6fa8',pants:'#1f3a6b',item:'gun'}},
  brute:{n:'Keg Brute',hp:1150,spd:9,dmg:70,tier:'heavy',look:{skin:'#c98d6a',style:'none',outfit:'#3b4a3b',accent:'#6b4a2a',pants:'#2b2b33',item:'bomb'}},
  admiral:{n:'Admiral Tidebreaker',hp:15000,spd:5,dmg:300,tier:'boss',look:{hair:'#e9e4d4',style:'cap',band:'#1f3a6b',outfit:'#1f3a6b',accent:'#ffd54a',pants:'#13254a',item:'sword'}},
};
const WORLDS=[
  {id:1,n:'Alien Planet',sub:'A strange world under a striped giant. Raiders pour out of the canyon.',foes:['blob','crawler','hulk'],boss:'zorvax',hpm:1,crowd:0,
    levels:[{waves:4,hp:1,unlock:'yuki'},{waves:5,hp:1.15,unlock:'bakuha'},{waves:6,hp:1.3,boss:1,unlock:'akane'}]},
  {id:2,n:'Harbor Fortress',sub:'Pirates have stormed the navy docks. Hold the gate.',foes:['raider','marine','brute'],boss:'admiral',hpm:1.25,crowd:2,
    levels:[{waves:5,hp:1,unlock:'rook'},{waves:6,hp:1.15,unlock:'gus'},{waves:7,hp:1.3,boss:1,unlock:'mae'}]},
];
for(const id in FOES)FOES[id].boss=FOES[id].tier==='boss'?1:0;   // older code reads .boss
const LEVEL=(w,L)=>WORLDS[w-1].levels[L-1];
const LAST=w=>WORLDS[w-1].levels.length;   // the last level of a world (clearing it opens the next world)
const LEGACY_START=['penny','ren','tetsu'];   // the Legacy heroes you begin with
const TRAITS={
  swift:{n:'Swift',d:'+25% attack speed',w:28,spd:1.25,r:'R'},
  mighty:{n:'Mighty',d:'+30% damage',w:28,dmg:1.3,r:'R'},
  sturdy:{n:'Sturdy',d:'+60% health',w:24,hp:1.6,r:'R'},
  golden:{n:'Golden',d:'+40% yen made',w:10,coin:1.4,r:'E'},
  lucky:{n:'Lucky',d:'20% chance to crit for 2.5×',w:7,crit:.2,r:'E'},
  piercing:{n:'Piercing',d:'Shots pass through 1 extra foe',w:2.5,pierce:1,r:'M'},
  ascended:{n:'Ascended',d:'+50% damage and +30% speed',w:.5,dmg:1.5,spd:1.3,r:'M'},
};
const BANNERS={1:{R:['penny','ren','tetsu'],E:['yuki','bakuha'],M:['akane']},2:{R:['rook','gus'],E:['goldie','mae'],M:['ruffo']}};
const ODDS={R:70,E:25,M:5},PITY=40,RCOL={R:'#5fa8e8',E:'#b36bff',M:'#ffc93c'},RN={R:'Rare',E:'Epic',M:'Mythic'};

/* ---------------- art cache ---------------- */
const SPR={},IMG={},FSPR={};
for(const id in HEROES){SPR[id]=sprite(HEROES[id].look,4);IMG[id]=sprite(HEROES[id].look,6).toDataURL()}
// Custom uploaded pixel-art PNGs replace the procedural starter portraits.
for(const id in CUSTOM_HERO_PNG){
  const data='data:image/png;base64,'+CUSTOM_HERO_PNG[id];IMG[id]=data;
  const canvas=document.createElement('canvas');canvas.width=96;canvas.height=110;SPR[id]=canvas;
  const img=new Image();img.onload=()=>{const g=canvas.getContext('2d');g.imageSmoothingEnabled=false;g.clearRect(0,0,96,110);g.drawImage(img,0,0,96,110)};img.src=data;
}
for(const id in FOES){FSPR[id]=sprite(FOES[id].look,FOES[id].boss?7:4,true)}

/* ---------------- save ---------------- */
const KEY='chibi-lane-save-v2';
const DEF={gems:500,tok:10,own:{penny:{s:1},ren:{s:1},tetsu:{s:1}},load:['penny','ren','tetsu'],pity:{1:0,2:0}};
let save=null;
try{save=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!save||!save.own)save=JSON.parse(JSON.stringify(DEF));
// Drop hero ids that no longer exist (older builds gifted a removed 'unit_08').
for(const id in save.own)if(!HEROES[id]){if(id==='unit_08'&&!save.own.rook)save.own.rook=save.own[id];delete save.own[id]}
save.load=save.load.filter(id=>save.own[id]);if(!save.load.length)save.load=Object.keys(save.own).slice(0,6);
/* Legacy (fair side) has its own heroes, team and progress. Older saves kept one shared list:
   convert them, keeping progress and giving the Legacy heroes for every level already cleared. */
if(!save.legacy){
  const prog=save.prog||{},own={};
  for(const id of LEGACY_START)own[id]=1;
  for(const W of WORLDS)W.levels.forEach((lv,i)=>{if((prog[W.id]||0)>=i+1&&lv.unlock)own[lv.unlock]=1});
  save.legacy={own,load:Object.keys(own).slice(0,6),prog};
  delete save.prog;
}
for(const W of WORLDS)save.legacy.prog[W.id]=save.legacy.prog[W.id]||0;
for(const id in save.legacy.own)if(!HEROES[id])delete save.legacy.own[id];
save.legacy.load=save.legacy.load.filter(id=>save.legacy.own[id]);if(!save.legacy.load.length)save.legacy.load=Object.keys(save.legacy.own).slice(0,6);
if(!save.legacy.stars)save.legacy.stars={};   // step 2.3: best stars per level, e.g. {'1-2':3}
const LG=save.legacy;   // shorthand for the Legacy part of the save
const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify(save))}catch(e){}};
persist();   // store a converted save straight away
function cur(){$('#gems').textContent='💎 '+save.gems;$('#toks').textContent='🎲 '+save.tok;
  const mg=$('#mGems'),mt=$('#mToks');if(mg){mg.textContent='💎 '+save.gems;mt.textContent='🎲 '+save.tok}}

/* Battlefield geometry. Each world has its own grid, matched to its board art.
   A grid is CORNERS[row line][column line] = [x, y] in 1280x720 game pixels; each tile uses its own 4 corners.
   setGrid() switches the active grid; everything below derives from it. */
const CW=1280,CH=720;
// World 1: straight 5x9 grid. Each seam line was measured from assets/world1-board.png (1671x941, shown at 1280x720; re-checked on the 1672x941 version);
// the painted columns are not perfectly even, so every line is listed rather than one tile size.
const GRID_W1=(()=>{
  const sx=1280/1671,sy=720/941;
  const xs=[286,429,570,711,850,987,1124,1261,1395,1531].map(x=>x*sx);  // column lines, image pixels
  const ys=[265,398,532,670,806,926].map(y=>y*sy);                      // row lines, image pixels
  return ys.map(y=>xs.map(x=>[x,y]));
})();
// World 2: the original hand-measured 5x8 grid; Harbor Fortress's code-drawn scene is built on it.
const GRID_W2=[
  [[228.2,233.8],[343.5,233.2],[461.2,232.1],[579.1,232.9],[695.6,232.6],[809.8,232.1],[921.6,233.7],[1034.8,233.0],[1142.0,232.9]],
  [[221.2,304.7],[343.2,302.9],[460.1,303.0],[579.0,302.9],[696.4,303.4],[810.2,302.9],[923.7,303.1],[1037.0,302.9],[1150.2,302.6]],
  [[216.8,375.0],[342.3,373.1],[459.5,373.2],[578.9,373.4],[696.8,373.2],[810.8,373.2],[924.7,373.0],[1038.2,373.2],[1154.4,374.1]],
  [[214.4,445.9],[341.9,444.9],[459.7,444.8],[579.0,444.6],[696.6,445.0],[811.3,444.3],[925.5,444.8],[1040.3,444.6],[1162.3,444.7]],
  [[209.0,517.1],[340.9,516.0],[459.2,516.1],[579.2,516.5],[696.2,516.7],[811.8,516.5],[927.1,516.6],[1042.6,516.3],[1168.3,516.3]],
  [[204.3,593.0],[338.0,590.2],[458.8,589.9],[577.6,590.0],[694.8,589.3],[812.3,590.5],[928.4,590.8],[1041.1,589.7],[1175.0,593.7]]
];
const WORLD_GRID={1:GRID_W1,2:GRID_W2};
/* Character size on the board, per world (sprite pixels -> game pixels).
   World 1's rows are about 103 px tall: heroes (~100 px sprites) stand about one tile tall and
   villains are a bit taller, poking into the row above like PvZ zombies. World 2 keeps its original size. */
const UNIT_SCALES={1:{hero:1.0,foe:1.25},2:{hero:1.54,foe:1.54}};
let UNIT=UNIT_SCALES[2];
const unitScale=(r,foe)=>RG[r].s*(foe?UNIT.foe:UNIT.hero);
const CHEST=40; // sprite pixels from the feet up to where shots fly
const FOOT_POS=.3;
const lerp=(a,b,t)=>a+(b-a)*t;
let CORNERS,ROWS,COLS,GT,GB,RH,LT,RT,LB,RB,BW,RG;
function edgeX(j,y){
  const pts=CORNERS.map(row=>row[j]);
  if(y<=pts[0][1])return pts[0][0];
  for(let i=0;i<ROWS;i++){const a=pts[i],b=pts[i+1];if(y<=b[1])return lerp(a[0],b[0],(y-a[1])/(b[1]-a[1]))}
  return pts[ROWS][0];
}
const Lx=y=>edgeX(0,y),Rx=y=>edgeX(COLS,y);
const MID=(r,j)=>[(CORNERS[r][j][0]+CORNERS[r+1][j][0])/2,(CORNERS[r][j][1]+CORNERS[r+1][j][1])/2];
function setGrid(corners){
  CORNERS=corners;ROWS=CORNERS.length-1;COLS=CORNERS[0].length-1;
  GT=Math.min(...CORNERS[0].map(p=>p[1]));GB=Math.max(...CORNERS[ROWS].map(p=>p[1]));RH=(GB-GT)/ROWS;
  LT=Lx(GT);RT=Rx(GT);LB=Lx(GB);RB=Rx(GB);BW=(RB-LB)/COLS;
  RG=Array.from({length:ROWS},(_,r)=>{
    const top=CORNERS[r].reduce((s,p)=>s+p[1],0)/(COLS+1);
    const bot=CORNERS[r+1].reduce((s,p)=>s+p[1],0)/(COLS+1);
    const l=MID(r,0)[0],w=(MID(r,COLS)[0]-l)/COLS;
    return {top,bot,yc:(top+bot)/2,l,w,s:w/BW};
  });
}
setGrid(GRID_W2);
function ux(r,u){
  const c=Math.max(0,Math.min(COLS-1,Math.floor(u))),a=MID(r,c),b=MID(r,c+1);
  return lerp(a[0],b[0],u-c);
}
function lane(r,x){
  let c=0;while(c<COLS-1&&x>MID(r,c+1)[0])c++;
  const a=MID(r,c),b=MID(r,c+1),t=(x-a[0])/(b[0]-a[0]);
  return {top:lerp(CORNERS[r][c][1],CORNERS[r][c+1][1],t),bot:lerp(CORNERS[r+1][c][1],CORNERS[r+1][c+1][1],t)};
}
const tileCenterX=(r,c)=>ux(r,c+.5);
const FOOT=(r,x)=>{
  if(x===undefined)return RG[r].yc+(RG[r].bot-RG[r].top)*FOOT_POS;
  const L=lane(r,x);return (L.top+L.bot)/2+(L.bot-L.top)*FOOT_POS;
};

/* ---------------- painted scenes (drawn at 640×360, shown at 2×) ---------------- */
function scene(w){
  const c=document.createElement('canvas');c.width=640;c.height=360;const x=c.getContext('2d');
  let sd=w*977+13;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
  const R=(a,b,ww,hh,col)=>{x.fillStyle=col;x.fillRect(Math.round(a),Math.round(b),Math.round(ww),Math.round(hh))};
  const disc=(cx,cy,r,col)=>{x.fillStyle=col;for(let yy=-r;yy<=r;yy++){const hw=Math.round(Math.sqrt(r*r-yy*yy));x.fillRect(Math.round(cx-hw),Math.round(cy+yy),hw*2+1,1)}};
  const odisc=(cx,cy,r,col)=>{disc(cx,cy,r+1,'#1a1430');disc(cx,cy,r,col)};
  const poly=(pts,col)=>{x.fillStyle=col;x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();x.fill()};
  const gt=GT/2,gb=GB/2,lt=LT/2,rt=RT/2,lb=LB/2,rb=RB/2;
  const lx=y=>lt+(lb-lt)*(y-gt)/(gb-gt),rx=y=>rt+(rb-rt)*(y-gt)/(gb-gt);
  const cloud=(cx,cy,s,a,b)=>{R(cx,cy,24*s,6*s,b);R(cx+4*s,cy-5*s,14*s,6*s,a);R(cx-6*s,cy+2*s,36*s,5*s,a);R(cx+10*s,cy-8*s,8*s,4*s,a);R(cx-6*s,cy+6*s,36*s,2*s,b)};
  const tree=(tx,ty,s,can,hi)=>{R(tx-1,ty,3,18*s,'#1a1430');R(tx,ty,1,18*s,'#6b3a22');odisc(tx,ty-4*s,9*s,can);disc(tx-3*s,ty-7*s,4*s,hi)};
  const mesa=(mx,my,ww,hh,rock,dark,cap,capd)=>{R(mx-1,my-1,ww+2,hh+2,'#1a1430');R(mx,my,ww,hh,rock);R(mx+ww*.65,my,ww*.35,hh,dark);for(let i=8;i<hh;i+=9)R(mx+2,my+i,ww*.5,1,dark);R(mx-3,my-4,ww+6,6,cap);R(mx-3,my+1,ww+6,2,capd)};
  if(w===1){
    ['#3d2a73','#4b3283','#5c3c93','#7048a0','#8653a8','#a062ad','#bb73ad','#d58aa8','#e9a4a2'].forEach((col,i)=>R(0,i*16,640,17,col));
    for(let i=0;i<40;i++)R(rnd()*640,rnd()*60,1,1,'#e7d6ff');
    odisc(520,56,52,'#f08a3c');
    for(let yy=-52;yy<=52;yy++){const hw=Math.floor(Math.sqrt(52*52-yy*yy));const band=Math.floor((yy+52+Math.sin(yy*.3)*3)/7)%3;if(band===1)R(520-hw,56+yy,hw*2+1,1,'#d9572b');if(band===2&&hw>4)R(520-hw+3,56+yy,hw*2-5,1,'#ffb35c')}
    disc(500,36,10,'#ffc78a');
    odisc(436,86,9,'#e84a3c');disc(433,83,3,'#ff8a7a');
    cloud(40,40,1.2,'#ffd9a0','#f0a868');cloud(180,26,1,'#ffd9a0','#f0a868');cloud(300,60,.9,'#ffd9a0','#f0a868');cloud(600,110,.8,'#ffd9a0','#f0a868');
    R(0,128,640,40,'#2b6fbf');
    [[30,92,36,46],[150,74,40,62],[350,60,50,76],[470,96,34,42],[580,88,30,50]].forEach(m=>mesa(m[0],m[1],m[2],m[3],'#b4643c','#7a3a2a','#3f7be0','#2a5bb5'));
    for(const cx of [240,262,410,428,520]){const h=14+rnd()*16;poly([[cx,138-h],[cx+5,138],[cx-5,138]],'#b98cff');R(cx-1,138-h+4,1,h-6,'#e7d6ff')}
    R(0,136,640,224,'#3a8ad8');for(let i=0;i<500;i++)R(rnd()*640,136+rnd()*224,2,1,rnd()<.5?'#2f74c0':'#5aa8f0');
    [[110,128],[205,122],[290,130],[560,124],[612,132],[16,140]].forEach(t=>tree(t[0],t[1],.9+rnd()*.4,'#3f7be0','#6aa0f5'));
    poly([[rx(gt)-4,gt-4],[640,gt-8],[640,gb+6],[rx(gb)-6,gb+6]],'#e09a52');
    for(let i=0;i<180;i++){const yy=gt+rnd()*(gb-gt),xx=rx(yy)+rnd()*(640-rx(yy));R(xx,yy,2,1,'#b8703a')}
    for(let i=0;i<8;i++){const yy=gt+10+rnd()*(gb-gt-10),xx=rx(yy)+8+rnd()*(640-rx(yy)-14);R(xx-1,yy-1,8,6,'#1a1430');R(xx,yy,6,4,'#8a8094');R(xx,yy,3,1,'#b8b0c4')}
    // landed rocket base (left)
    R(18,80,64,150,'#1a1430');R(22,84,56,142,'#d7dde6');R(58,84,20,142,'#9aa3b2');poly([[22,84],[50,48],[78,84]],'#1a1430');poly([[26,84],[50,54],[74,84]],'#e84a3c');
    R(4,180,20,48,'#1a1430');R(6,184,16,42,'#e84a3c');R(76,180,20,48,'#1a1430');R(78,184,16,42,'#e84a3c');
    odisc(50,112,11,'#2a3a5a');disc(50,112,8,'#5fd0ff');disc(47,109,3,'#c9f2ff');
    R(36,184,28,42,'#1a1430');R(39,187,22,39,'#4b5663');R(40,226,40,3,'#1a1430');poly([[40,226],[64,226],[92,250],[68,250]],'#b8bfca');
    for(let i=0;i<4;i++)R(28,150+i*8,44,1,'#b8bfca');
    // tiles
    for(let r=0;r<ROWS;r++)for(let k=0;k<COLS;k++){
      const y0=gt+r*(gb-gt)/ROWS,y1=y0+(gb-gt)/ROWS,w0=(rx(y0)-lx(y0))/COLS,w1=(rx(y1)-lx(y1))/COLS;
      const p=[[lx(y0)+k*w0,y0],[lx(y0)+(k+1)*w0,y0],[lx(y1)+(k+1)*w1,y1],[lx(y1)+k*w1,y1]];
      poly(p,'#1d3a5a');const ins=[[p[0][0]+1.5,p[0][1]+1.5],[p[1][0]-1.5,p[1][1]+1.5],[p[2][0]-1.5,p[2][1]-1.5],[p[3][0]+1.5,p[3][1]-1.5]];
      poly(ins,(r+k)%2?'#2f9fbc':'#35a9c4');
      for(let i=0;i<10;i++){const t=rnd(),v=rnd(),yy=y0+3+v*(y1-y0-6),xx=lx(yy)+(k+.1+t*.8)*(rx(yy)-lx(yy))/COLS;R(xx,yy,2,1,rnd()<.5?'#2884a6':'#62cde0');if(rnd()<.3)R(xx,yy-2,1,2,'#62cde0')}
      if(rnd()<.32){const yy=y0+5+rnd()*(y1-y0-12),xx=lx(yy)+(k+.2+rnd()*.5)*(rx(yy)-lx(yy))/COLS;R(xx,yy,12,4,'#e8a04e');R(xx+3,yy-2,7,2,'#e8a04e');R(xx-3,yy+2,5,2,'#e8a04e');R(xx+8,yy+4,6,2,'#e8a04e')}
    }
    poly([[lx(gb)-2,gb],[rx(gb)+2,gb],[rx(gb)+8,gb+8],[lx(gb)-8,gb+8]],'#1d3a5a');
    // foreground cliffs
    R(0,gb+8,640,60,'#1d1630');
    poly([[0,282],[70,286],[96,310],[110,360],[0,360]],'#1a1430');poly([[0,286],[66,290],[90,312],[104,360],[0,360]],'#8a4a2a');R(0,286,68,6,'#3f7be0');R(0,291,66,2,'#2a5bb5');
    poly([[640,280],[574,288],[548,312],[536,360],[640,360]],'#1a1430');poly([[640,284],[578,292],[552,314],[540,360],[640,360]],'#8a4a2a');R(578,288,62,6,'#3f7be0');R(578,293,62,2,'#2a5bb5');
    for(let i=0;i<10;i++){R(10+rnd()*80,300+rnd()*50,6,1,'#6b3a22');R(560+rnd()*70,300+rnd()*50,6,1,'#6b3a22')}
    const shroom=(mx,my)=>{R(mx-1,my,5,8,'#1a1430');R(mx,my,3,8,'#f3e6c4');R(mx-7,my-7,17,8,'#1a1430');R(mx-6,my-6,15,6,'#e8453c');R(mx-3,my-5,2,2,'#fff');R(mx+3,my-3,2,2,'#fff')};
    shroom(92,276);shroom(566,278);shroom(578,284);
  }else{
    ['#5fb6f0','#6cc0f4','#7ccbf6','#8fd5f8','#a6dffa','#bfe8fb','#d6f1fc'].forEach((col,i)=>R(0,i*18,640,19,col));
    odisc(520,50,24,'#ffe27a');disc(514,44,9,'#fff3b8');
    cloud(60,36,1.2,'#ffffff','#cfe3f0');cloud(250,22,1,'#ffffff','#cfe3f0');cloud(380,64,.9,'#ffffff','#cfe3f0');
    R(0,110,640,30,'#2f7fc0');for(let i=0;i<60;i++)R(rnd()*640,112+rnd()*26,8,1,'#5aa8e0');
    const ship=(sx,sy,s)=>{R(sx-1,sy-1,30*s+2,8*s+2,'#1a1430');R(sx,sy,30*s,8*s,'#5e3a20');R(sx+13*s,sy-26*s,2*s,26*s,'#3b2a1f');R(sx+4*s,sy-24*s,20*s,16*s,'#1a1430');R(sx+5*s,sy-23*s,18*s,14*s,'#f4f1ea');R(sx+11*s,sy-19*s,6*s,4*s,'#1a1430')};
    ship(150,118,1);ship(420,122,.8);ship(300,114,.6);
    R(0,136,640,224,'#7d5030');for(let y=136;y<360;y+=8)R(0,y,640,1,'#5e3a20');
    R(0,0,0,0,'#000');
    R(0,70,90,170,'#1a1430');R(2,72,86,166,'#7b808c');for(let y=74;y<238;y+=10)for(let i=(y/10)%2?2:12;i<86;i+=20){R(i,y,1,10,'#5a5f6a');R(i,y,20,1,'#5a5f6a')}
    R(20,40,40,34,'#1a1430');R(22,42,36,30,'#7b808c');for(let i=22;i<58;i+=8)R(i,36,5,6,'#7b808c');R(38,8,2,32,'#3b2a1f');R(40,10,18,10,'#e8453c');
    R(30,180,30,58,'#1a1430');R(33,183,24,55,'#3b2a1f');
    poly([[rx(gt)-4,gt-4],[640,gt-8],[640,gb+6],[rx(gb)-6,gb+6]],'#1f5f8b');for(let i=0;i<90;i++){const yy=gt+rnd()*(gb-gt),xx=rx(yy)+rnd()*(640-rx(yy));R(xx,yy,8,1,'#5aa8e0')}
    for(let r=0;r<ROWS;r++)for(let k=0;k<COLS;k++){
      const q=[CORNERS[r][k],CORNERS[r][k+1],CORNERS[r+1][k+1],CORNERS[r+1][k]].map(p=>[p[0]/2,p[1]/2]);
      poly(q,'#3b2414');
      poly([
        [q[0][0]+1.5,q[0][1]+1.5],
        [q[1][0]-1.5,q[1][1]+1.5],
        [q[2][0]-1.5,q[2][1]-1.5],
        [q[3][0]+1.5,q[3][1]-1.5]
      ],(r+k)%2?'#a06a3e':'#94603a');
      for(let j=1;j<4;j++){
        const t=j/4,lx_=lerp(q[0][0],q[3][0],t),ly=lerp(q[0][1],q[3][1],t);
        const rx_=lerp(q[1][0],q[2][0],t),ry=lerp(q[1][1],q[2][1],t);
        R(lx_+2,(ly+ry)/2,rx_-lx_-4,1,'#6b4226');
      }
    }
    R(0,gb+8,640,60,'#1f5f8b');for(let i=0;i<60;i++)R(rnd()*640,gb+10+rnd()*50,10,1,'#3f8fc2');
  }
  return c;
}
/* Lane guards (this game's lawnmowers), per world. The owner's sprite is drawn scaled down, never edited.
   crop = the visible part of the image [x, y, w, h]; px = image pixels per art pixel, so the guard is drawn
   at its true pixel-art size (about 72 x 63 game pixels). go = optional "engines on" sprite file. */
const LANE_GUARD={1:{src:'assets/world1-lane-guard.png',go:null,crop:[304,147,831,720],px:11.5,speed:5}};
const GUARD_IMG={};
for(const w in LANE_GUARD){const L=LANE_GUARD[w];GUARD_IMG[w]={park:new Image()};GUARD_IMG[w].park.src=L.src;
  if(L.go){GUARD_IMG[w].go=new Image();GUARD_IMG[w].go.src=L.go}}
/* Money: the owner's yen-bundle sprite, drawn scaled, never edited.
   CASH_CROP = the visible part of the image [x, y, w, h]; CASH_COUNTER = the counter icon collected cash flies to. */
const CASH_IMG=new Image();CASH_IMG.src='assets/'+encodeURIComponent('Pixel Yen Money Stack Icon.png');
const CASH_CROP=[107,261,1046,833],CASH_COUNTER=[46,37];
const cashSize=v=>v<20?52:v<45?62:78;   // width in game pixels: small / normal / big
function drawCash(x,y,w){
  if(!CASH_IMG.complete||!CASH_IMG.naturalWidth){coinIcon(x,y,w/3);return}
  const [cx,cy,cw,ch]=CASH_CROP,h=w*ch/cw;
  ctx.drawImage(CASH_IMG,cx,cy,cw,ch,Math.round(x-w/2),Math.round(y-h/2),Math.round(w),Math.round(h));
}
const ALIEN_BOARD_DATA='assets/world1-board.png';
const ALIEN_BOARD=new Image();ALIEN_BOARD.src=ALIEN_BOARD_DATA;
const BG={1:ALIEN_BOARD,2:scene(2)},BGURL={1:ALIEN_BOARD_DATA,2:BG[2].toDataURL()};

/* ---------------- views ---------------- */
let view='menu';
function show(v){
  view=v;document.querySelectorAll('.view').forEach(s=>s.classList.toggle('on',s.id==='v-'+v));
  scrollTo(0,0);
  ({play:renderPlay,team:renderTeam,summon:renderSummon,traits:renderTraits}[v]||(()=>{}))();
  cur();
}
// step 2.2b: no tab bar. Every screen is reached from the home menu and only leads back to it
// (its corner close button, its Menu button, or Esc). Battles return to the world list as before.
document.addEventListener('click',e=>{if(e.target.closest('.go-home'))show('menu')});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&['play','team','summon','traits'].includes(view)&&getComputedStyle($('#modal')).display==='none')show('menu');
});

/* ---------------- main menu (step 1.9) ----------------
   The owner's art: background, one sheet of mode signs, and a featured hero.
   Change MENU.hero (and heroCrop) to feature a new hero each update.
   Positions are game pixels on a 1280 x 720 stage; crops are [x,y,w,h] in the image. */
const MENU={
  bg:'assets/menu-bg.png',
  hero:'assets/menu-hero.png',heroCrop:[42,7,919,1529],heroBox:{x:60,feet:700,h:520},
  signs:'assets/menu-signs.png',signsSize:[1536,1024],
  modes:[ // go: a view to open; no go = "Coming soon"
    {id:'legacy',    label:'Legacy',    crop:[125,10,1286,339],box:[740,215,480],go:'play'},
    {id:'roguelike', label:'Roguelike', crop:[17,388,692,240], box:[720,375,245]},
    {id:'summon',    label:'Summon',    crop:[816,388,699,240],box:[975,375,245],go:'summon'},
    {id:'infinite',  label:'Infinite',  crop:[17,704,695,238], box:[720,480,245]},
    {id:'challenges',label:'Challenges',crop:[817,704,698,238],box:[975,480,245]},
  ],
  bar:{x:720,y:620,w:500,h:60},
};
const pct=(v,of)=>(v/of*100).toFixed(3)+'%';
function cropHTML(src,[cx,cy,cw,ch],[iw,ih]){ // shows only the [cx,cy,cw,ch] part of the image, scaled to fill its box
  return `<span class="menu-crop" style="inset:0"><img src="${src}" alt="" draggable="false" style="width:${pct(iw,cw)};left:-${pct(cx,cw)};top:-${pct(cy,ch)}"></span>`;
}
function buildMenu(){
  const M=MENU,st=$('#menuStage');
  const [hx,hy,hw,hh]=M.heroCrop,hb=M.heroBox,w=hb.h*hw/hh;
  const box=(x,y,bw,bh)=>`left:${pct(x,1280)};top:${pct(y,720)};width:${pct(bw,1280)};height:${pct(bh,720)}`;
  st.innerHTML=`<img class="menu-bg" src="${M.bg}" alt="" draggable="false">
    <div class="menu-hero" style="${box(hb.x,hb.feet-hb.h,w,hb.h)}">${cropHTML(M.hero,M.heroCrop,[1024,1536])}</div>
    ${M.modes.map(m=>{const [,,cw,ch]=m.crop,[x,y,bw]=m.box,bh=bw*ch/cw;
      return `<button class="menu-sign${m.go?'':' soon'}" data-mode="${m.id}" style="${box(x,y,bw,bh)}" aria-label="${m.label}${m.go?'':' (coming soon)'}">${cropHTML(M.signs,m.crop,M.signsSize)}${m.go?'':'<span class="ribbon">COMING SOON</span>'}</button>`}).join('')}
    <div class="menu-bar" style="${box(M.bar.x,M.bar.y,M.bar.w,M.bar.h)}">
      <span class="menu-cur"><span id="mGems"></span><span id="mToks"></span></span>
      <button data-go="team">Team</button><button data-go="traits">Traits</button>
    </div>`;
  // the hero image is 1024 x 1536; size it from its real size once loaded, in case the owner swaps it
  const him=st.querySelector('.menu-hero img');
  const fitHero=()=>{if(!him.naturalWidth)return;const [cx,cy,cw,ch]=M.heroCrop;him.style.width=pct(him.naturalWidth,cw);him.style.left='-'+pct(cx,cw);him.style.top='-'+pct(cy,ch)};
  him.complete?fitHero():him.addEventListener('load',fitHero);
  st.addEventListener('click',e=>{
    const s=e.target.closest('.menu-sign'),g=e.target.closest('[data-go]');
    if(g)return show(g.dataset.go);
    if(!s)return;
    const m=M.modes.find(o=>o.id===s.dataset.mode);
    if(m.go)return show(m.go);
    s.classList.remove('shake');void s.offsetWidth;s.classList.add('shake');
  });
  cur();
}
buildMenu();

/* ---------------- menu look (step 2.2) ----------------
   Dresses the HTML screens in the owner's UI kit (assets/ui-kit.png). Pieces are [x,y,w,h] in the
   sheet; cap = the width of each fixed end of a button or tab, whose middle stretches to fit the text.
   The panel is cut into 9 slices: its corners keep their shape, its plain edges and middle stretch.
   Screens redraw often, so a watcher re-applies the look to anything new. */
const KIT={
  panel:[18,28,718,600],panelCorner:118,
  green:{r:[796,458,666,130],cap:150},gold:{r:[796,600,666,124],cap:150},
  red:{r:[796,736,666,124],cap:150},blue:{r:[798,872,664,128],cap:150},
  tabOn:{r:[762,284,356,140],cap:70},tabOff:{r:[1138,284,360,140],cap:70},
};
const BUTTON_SKINS=[   // which buttons get which colour; the first match wins
  ['#mretry','green'],['#mback','blue'],['#bquit','red'],['.menu-bar button','blue'],['.to-menu','blue'],
  ['.lg-play','green'],['.pull button','gold'],
];
const cropVars=([x,y,w,h])=>`--cx:${x};--cy:${y};--cw:${w};--ch:${h}`;
function skinHTML(name){
  const {r:[x,y,w,h],cap:c}=KIT[name];
  return `<span class="sk" aria-hidden="true" style="--ch:${h};--cap:${c}"><i class="crop kit l" style="${cropVars([x,y,c,h])}"></i><i class="crop kit m" style="${cropVars([x+c,y,w-2*c,h])}"></i><i class="crop kit r" style="${cropVars([x+w-c,y,c,h])}"></i></span>`;
}
function dressButton(b,name){
  const has=b.querySelector(':scope > .sk');
  if(has&&b.dataset.skin===name)return;
  if(has)has.remove();
  b.dataset.skin=name;
  b.classList.add('skinned');
  for(const k of ['green','gold','red','blue','tab','on'])b.classList.remove(k);
  if(name.startsWith('tab')){b.classList.add('tab');if(name==='tabOn')b.classList.add('on')}else b.classList.add(name);
  b.insertAdjacentHTML('afterbegin',skinHTML(name));
}
function dressPanel(el){
  if(el.querySelector(':scope > .f9'))return;
  el.classList.add('skinned-panel');
  const [x,y,w,h]=KIT.panel,c=KIT.panelCorner,xs=[x,x+c,x+w-c],ws=[c,w-2*c,c],ys=[y,y+c,y+h-c],hs=[c,h-2*c,c];
  let cells='';for(let r=0;r<3;r++)for(let q=0;q<3;q++)cells+=`<i class="crop kit" style="${cropVars([xs[q],ys[r],ws[q],hs[r]])}"></i>`;
  el.insertAdjacentHTML('afterbegin',`<div class="f9" aria-hidden="true">${cells}</div>`);
}
function dressAll(){
  document.querySelectorAll('main > .view:not(#v-menu):not(#v-battle):not(#v-play), #mbody, #lgSide').forEach(dressPanel);
  document.querySelectorAll('.intro h2, #mbody h2').forEach(h=>{if(!h.classList.contains('plaque'))h.classList.add('plaque','crop','kit')});
  const done=new Set();
  for(const [sel,name] of BUTTON_SKINS)document.querySelectorAll(sel).forEach(b=>{if(!done.has(b)){done.add(b);dressButton(b,name)}});
  document.querySelectorAll('#teamTabs button').forEach(b=>
    dressButton(b,b.getAttribute('aria-current')==='true'||b.getAttribute('aria-pressed')==='true'?'tabOn':'tabOff'));
  const mb=$('#mbody');
  if(mb&&$('#mback')&&!mb.querySelector(':scope > .xbtn')){
    mb.insertAdjacentHTML('beforeend','<button class="xbtn crop kit" aria-label="Close"></button>');
    mb.querySelector(':scope > .xbtn').addEventListener('click',()=>$('#mback')?.click());
  }
}
let dressQueued=false;
new MutationObserver(()=>{if(dressQueued)return;dressQueued=true;queueMicrotask(()=>{dressAll();dressQueued=false})})
  .observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-current','aria-pressed']});
dressAll();

/* ---------------- Legacy map (step 2.3) ----------------
   The owner's art: legacy-bg.png behind everything, each world's map, and level-nodes.png markers.
   MAPS: where each clearing is, in the map image's own pixels (measured from the art). Normal levels take
   the clearings in order, the boss level takes the arena. A world with no map art yet shows its battle
   board with the nodes in a row. NODE_ART: [x, y, w, h] of each marker in level-nodes.png. */
const MAPS={
  1:{src:'assets/world1-map.png',size:[1672,941],
     spots:[[324,819],[458,687],[702,616],[868,502],[929,361],[1207,315]],arena:[1445,212]},
};
const NODE_ART={locked:[24,416,326,272],open:[378,416,318,272],cleared:[722,416,320,272],boss:[1072,334,432,376]};
const STAR_RULE=['Clear the level','No lane guard used','No hero lost'];
let mapW=1,mapSel=null;   // the world shown and the node picked
const worldOpen=w=>w===1||LG.prog[w-1]>=LAST(w-1);
const levelOpen=(w,L)=>worldOpen(w)&&(L===1||LG.prog[w]>=L-1);
const starsOf=(w,L)=>LG.stars[w+'-'+L]||0;
const starText=n=>`<span class="star-on">${'★'.repeat(n)}</span><span class="star-off">${'★'.repeat(3-n)}</span>`;   // the pixel font draws ☆ like ★, so empty stars are dim ★
function mapNodes(w){
  const W=WORLDS[w-1],M=MAPS[w],out=[];let k=0;
  const pos=M?([x,y])=>[x/M.size[0]*100,y/M.size[1]*100]:null;
  W.levels.forEach((lev,i)=>{const L=i+1;
    const at=M?pos(lev.boss?M.arena:M.spots[k++]):(lev.boss?[84,48]:[14+i*24,64]);
    out.push({L,lev,at});
  });
  if(M)for(;k<M.spots.length;k++)out.push({soon:1,at:pos(M.spots[k])});   // clearings with no level yet
  return out;
}
function nodeState(w,nd){
  if(nd.soon)return 'soon';
  if(!levelOpen(w,nd.L))return 'locked';
  return LG.prog[w]>=nd.L?'cleared':'open';
}
function renderPlay(){
  if(!worldOpen(mapW))mapW=1;
  const W=WORLDS[mapW-1],M=MAPS[mapW],nodes=mapNodes(mapW);
  if(!mapSel||mapSel.w!==mapW){   // pick the next level to play
    const next=nodes.find(nd=>!nd.soon&&nodeState(mapW,nd)==='open')||nodes.filter(nd=>!nd.soon).pop();
    mapSel={w:mapW,L:next.L};
  }
  const cards=WORLDS.map(V=>{
    const open=worldOpen(V.id),cleared=LG.prog[V.id]>=LAST(V.id);
    const st=V.levels.reduce((a,_,i)=>a+starsOf(V.id,i+1),0);
    return `<button class="lg-world ${V.id===mapW?'on':''}" data-world="${V.id}" ${open?'':'disabled'} aria-pressed="${V.id===mapW}">
      <span class="lg-pic" style="background-image:url(${BGURL[V.id]})">${cleared?'<span class="lg-stamp">CLEAR</span>':''}${open?'':'<span class="lg-lock">🔒</span>'}</span>
      <span class="lg-wname">${V.id}. ${V.n}</span>
      <span class="lg-wsub">${open?`★ ${st} / ${V.levels.length*3}`:'Clear '+(V.id-1)+'-'+LAST(V.id-1)+' to unlock'}</span></button>`}).join('');
  const nodeHTML=nodes.map(nd=>{
    const s=nodeState(mapW,nd),boss=nd.lev&&nd.lev.boss,art=NODE_ART[boss?'boss':s==='soon'?'locked':s];
    const sel=!nd.soon&&mapSel.L===nd.L,label=nd.soon?'Coming soon':`Level ${mapW}-${nd.L}${boss?' (boss)':''}, ${s}`;
    return `<button class="lg-node ${s} ${boss?'boss':''} ${sel?'sel':''} ${s==='open'?'next':''}" style="left:${nd.at[0]}%;top:${nd.at[1]}%" data-l="${nd.L||''}" aria-label="${label}">
      <i class="crop lnode" style="--cx:${art[0]};--cy:${art[1]};--cw:${art[2]};--ch:${art[3]}"></i>
      ${nd.soon?'':`<span class="lg-nnum">${mapW}-${nd.L}</span><span class="lg-nstars">${s==='cleared'?starText(starsOf(mapW,nd.L)):boss&&s==='locked'?'LOCKED':''}</span>`}</button>`}).join('');
  $('#lgStage').innerHTML=`
    <img class="lg-bg" src="assets/legacy-bg.png" alt="">
    <button class="go-home to-menu lg-menu">Menu</button>
    <button class="xbtn crop kit go-home lg-x" aria-label="Back to the menu" title="Back to the menu"></button>
    <h2 class="plaque crop kit lg-title">Legacy</h2>
    <div class="lg-worlds">${cards}</div>
    <div class="lg-map"><div class="lg-mapbox ${M?'':'board'}">
      <img src="${M?M.src:BGURL[mapW]}" alt="${W.n} map">${nodeHTML}</div>
      <div class="lg-cap"><b>${W.n}</b> · ${W.sub}</div></div>
    <div class="lg-side" id="lgSide"></div>`;
  renderPreview();
}
function renderPreview(){
  const w=mapW,L=mapSel.L,W=WORLDS[w-1],lev=LEVEL(w,L),open=levelOpen(w,L),done=LG.prog[w]>=L,st=starsOf(w,L);
  const foes=[...W.foes,...(lev.boss?[W.boss]:[])];
  const u=lev.unlock,newHero=u&&!LG.own[u];
  const gems=done?100:300+(lev.boss?500:0);
  $('#lgSide').innerHTML=`
    <h3>${w}-${L}${lev.boss?' Boss':''}</h3>
    <div class="lg-sub">${lev.boss?FOES[W.boss].n:'Level '+L} · ${lev.waves} waves</div>
    <div class="lg-h">Villains</div>
    <div class="lg-foes">${foes.map(f=>`<img src="${FSPR[f].toDataURL()}" alt="${FOES[f].n}" title="${FOES[f].n}" class="${FOES[f].tier}">`).join('')}</div>
    <div class="lg-h">Stars <span class="lg-st">${starText(st)}</span></div>
    <ul class="lg-rule">${STAR_RULE.map((r,i)=>`<li class="${st>i?'got':''}">★ ${r}</li>`).join('')}</ul>
    <div class="lg-h">${done?'Replay loot':'First clear'}</div>
    <div class="lg-loot">💎${gems} &nbsp;🎲5${newHero?`<span class="lg-hero"><img src="${IMG[u]}" alt="">${HEROES[u].n} joins!</span>`:''}</div>
    ${open?'<button class="lg-play">PLAY</button>':`<p class="lg-locked">Clear ${w}-${L-1} first.</p>`}`;
}
$('#lgStage').addEventListener('click',e=>{
  const wb=e.target.closest('.lg-world'),nb=e.target.closest('.lg-node'),pb=e.target.closest('.lg-play');
  if(wb&&!wb.disabled){mapW=+wb.dataset.world;mapSel=null;renderPlay();return}
  if(nb){
    if(!nb.dataset.l){nb.classList.remove('shake');void nb.offsetWidth;nb.classList.add('shake');return}   // coming soon
    mapSel={w:mapW,L:+nb.dataset.l};
    document.querySelectorAll('.lg-node').forEach(b=>b.classList.toggle('sel',b===nb));
    renderPreview();return;
  }
  if(pb)startLevel(mapW,mapSel.L);
});

// Where a Legacy hero is unlocked, e.g. "clear 1-2"
function unlockAt(id){
  if(LEGACY_START.includes(id))return 'start';
  for(const W of WORLDS){const i=W.levels.findIndex(l=>l.unlock===id);if(i>=0)return W.id+'-'+(i+1)}
  return null;
}
function heroCard(id,extra='',side='summon'){
  const d=HEROES[id],legacy=side==='legacy',o=legacy?(LG.own[id]?{s:1}:null):save.own[id],tr=!legacy&&o&&o.tr?TRAITS[o.tr]:null,at=legacy&&unlockAt(id);
  const info=o?(legacy?`<span class="small">Base stats (Legacy)</span>`:`<span class="small">${'★'.repeat(o.s)}${'☆'.repeat(5-o.s)} · ${tr?tr.n:'No trait'}</span>`)+`<span class="small">${d.d}</span>`
    :legacy?`<span class="small">${at?'Unlock: clear level '+at:'Not in Legacy yet'}</span>`:'<span class="small">Not owned — summon on World '+d.w+'</span>';
  return `<button class="card ${d.rar} ${o?'':'locked'} ${extra}" data-id="${id}"><span class="rframe crop rf ${d.rar}"><img src="${IMG[id]}" alt=""><span class="rname">${d.n}</span></span><span class="small">${d.t}</span>
  <span><span class="tag ${d.rar}">${RN[d.rar]}</span> <span class="tag">● ${d.cost}</span> <span class="tag">W${d.w}</span></span>
  ${info}</button>`;
}
let teamSide='legacy';
function renderTeam(){
  const legacy=teamSide==='legacy',load=legacy?LG.load:save.load;
  document.querySelectorAll('#teamTabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.side===teamSide));
  $('#teamNote').textContent=legacy
    ?'Legacy team: heroes you unlock by clearing levels, at base stats (no stars, no traits). They stay usable in every later world. Used in story levels.'
    :'Summon team: heroes from summons, with stars and traits. Used in summon-side modes (Infinite and more, coming soon).';
  $('#loadN').textContent=load.length+' / 6';
  $('#team').innerHTML=Object.keys(HEROES).map(id=>heroCard(id,load.includes(id)?'sel':'',teamSide)).join('');
}
$('#teamTabs').addEventListener('click',e=>{const b=e.target.closest('button[data-side]');if(b){teamSide=b.dataset.side;renderTeam()}});
$('#team').addEventListener('click',e=>{
  const b=e.target.closest('.card');if(!b)return;const id=b.dataset.id,legacy=teamSide==='legacy';
  if(legacy?!LG.own[id]:!save.own[id])return;
  const load=legacy?LG.load:save.load,i=load.indexOf(id);
  if(i>=0){if(load.length>1)load.splice(i,1)}else if(load.length<6)load.push(id);
  persist();renderTeam();
});

function renderSummon(){
  $('#banners').innerHTML=WORLDS.map(W=>{
    const open=W.id===1||LG.prog[W.id-1]>=LAST(W.id-1),B=BANNERS[W.id],feat=[...B.E,...B.M];
    return `<div class="banner ${W.id===2?'w2':''}"><h2 style="font-size:28px">${W.n} banner</h2>
      <div class="feat">${feat.map(id=>`<img src="${IMG[id]}" alt="${HEROES[id].n}" class="${HEROES[id].rar==='M'?'big':''}">`).join('')}</div>
      <div class="small">Featured: ${feat.map(id=>HEROES[id].n+' ('+RN[HEROES[id].rar]+')').join(', ')}</div>
      <div class="odds">${Object.keys(ODDS).map(r=>`<div><span class="tag ${r}">${RN[r]}</span><i style="width:${ODDS[r]}%;background:${RCOL[r]}"></i><span>${ODDS[r]}%</span></div>`).join('')}</div>
      <div class="small">Mythic pity: ${save.pity[W.id]} / ${PITY}</div>
      ${open?`<div class="pull"><button data-w="${W.id}" data-n="1" ${save.gems<100?'disabled':''}>Summon ×1 · 💎100</button><button data-w="${W.id}" data-n="10" ${save.gems<1000?'disabled':''}>Summon ×10 · 💎1000</button></div>`:'<p class="lock">Clear World 1 to unlock.</p>'}
    </div>`}).join('');
}
function pull(w,n){
  const cost=n===10?1000:100;if(save.gems<cost)return;save.gems-=cost;
  const B=BANNERS[w],got=[];
  for(let i=0;i<n;i++){
    save.pity[w]++;const r=Math.random()*100;let rar=r<ODDS.M?'M':r<ODDS.M+ODDS.E?'E':'R';
    if(save.pity[w]>=PITY)rar='M';if(rar==='M')save.pity[w]=0;
    const id=B[rar][Math.floor(Math.random()*B[rar].length)],o=save.own[id];let note='NEW';
    if(!o)save.own[id]={s:1};else if(o.s<5){o.s++;note='★'+o.s}else{save.gems+=50;note='+💎50'}
    got.push({id,note});
  }
  persist();renderSummon();cur();
  $('#results').innerHTML=`<h3 style="font-size:24px;margin-bottom:10px">You got</h3><div class="grid">${got.map(g=>{const d=HEROES[g.id];return `<div class="card ${d.rar}"><img src="${IMG[g.id]}" alt=""><b>${d.n}</b><span><span class="tag ${d.rar}">${RN[d.rar]}</span> <span class="tag">${g.note}</span></span></div>`}).join('')}</div>`;
}
$('#banners').addEventListener('click',e=>{const b=e.target.closest('button[data-w]');if(b&&!b.disabled)pull(+b.dataset.w,+b.dataset.n)});

const TW=Object.values(TRAITS).reduce((a,t)=>a+t.w,0);
function rollTrait(){let r=Math.random()*TW;for(const k in TRAITS){r-=TRAITS[k].w;if(r<=0)return k}return 'swift'}
function renderTraits(){
  const sel=$('#thero'),keep=sel.value;
  sel.innerHTML=Object.keys(save.own).map(id=>`<option value="${id}">${HEROES[id].n} — ${HEROES[id].t}</option>`).join('');
  if(keep&&save.own[keep])sel.value=keep;
  const id=sel.value,o=save.own[id],t=o.tr?TRAITS[o.tr]:null;
  $('#timg').src=IMG[id];$('#tcur').textContent=t?t.n:'None';$('#tcur').style.color=t?RCOL[t.r]:'';$('#tdesc').textContent=t?t.d:'Roll to add a trait.';
  $('#troll').disabled=$('#tauto').disabled=save.tok<1;
  $('#todds').innerHTML=Object.values(TRAITS).map(t=>`<div><span class="tag ${t.r}">${t.n}</span><i style="width:${Math.max(2,t.w/TW*100*2.5)}%;background:${RCOL[t.r]}"></i><span>${(t.w/TW*100).toFixed(1)}%</span></div><div class="small" style="display:block;margin:-2px 0 4px">${t.d}</div>`).join('');
}
$('#thero').addEventListener('change',renderTraits);
$('#troll').addEventListener('click',()=>{if(save.tok<1)return;save.tok--;const id=$('#thero').value,k=rollTrait();save.own[id].tr=k;persist();renderTraits();cur();$('#tlog').textContent='Rolled '+TRAITS[k].n+'.'});
$('#tauto').addEventListener('click',()=>{
  const id=$('#thero').value,goal=$('#tgoal').value,ok=k=>goal==='M'?TRAITS[k].r==='M':TRAITS[k].r!=='R';let n=0,k=null;
  while(save.tok>0){save.tok--;n++;k=rollTrait();save.own[id].tr=k;if(ok(k))break}
  persist();renderTraits();cur();$('#tlog').textContent=k?`Used ${n} 🎲 → ${TRAITS[k].n}${ok(k)?' — target hit!':' (out of tokens)'}`:'No tokens.';
});

/* ---------------- battle ---------------- */
const cv=$('#cv'),ctx=cv.getContext('2d');
let B=null,mouse=null,UI=[];
const T=64;
// Which side a battle is on: every battle today is Legacy; summon-side modes (Infinite...) will set 'summon'.
const TEAM=()=>B&&B.side==='summon'?save.load:LG.load;
function stats(id,lvl){
  const legacy=!B||B.side!=='summon';   // Legacy: base stats only, no stars, no traits
  const d=HEROES[id],o=legacy?{s:1}:(save.own[id]||{s:1}),tr=o.tr?TRAITS[o.tr]:{},st=1+(o.s-1)*.1,lv=1+(lvl-1)*.4;
  return{hp:Math.round(d.hp*st*lv*(tr.hp||1)),dmg:(d.dmg||0)*st*lv*(tr.dmg||1),rate:(d.rate||1)/(tr.spd||1),make:Math.round((d.make||0)*(tr.coin||1)*lv),crit:tr.crit||0,pierce:tr.pierce||0};
}
function makeWaves(w,L){
  const W=WORLDS[w-1],lv=LEVEL(w,L),n=lv.waves,out=[];
  for(let i=0;i<n;i++){
    const fin=i===n-1,cnt=Math.round((3+i*2+L)*(fin?1.5:1)+W.crowd),list=[];
    for(let k=0;k<cnt;k++){const r=Math.random()*(1+i*.4+L*.3);list.push(r<1?W.foes[0]:r<1.9?W.foes[1]:W.foes[2])}
    if(fin&&lv.boss)list.push(W.boss);
    out.push({list,fin});
  }
  return out;
}
function startLevel(w,L){
  setGrid(WORLD_GRID[w]);UNIT=UNIT_SCALES[w];
  B={w,L,side:'legacy',coins:150,heroes:[],foes:[],shots:[],drops:[],fx:[],t:0,wi:0,next:18,last:0,queue:[],waves:makeWaves(w,L),bells:[1,1,1,1,1],pick:null,shovel:false,cds:{},speed:1,paused:false,over:false,sky:6,banner:null,tint:0,selH:null,flying:[],pop:0,poor:0,shake:{},dying:[],lastKill:null,reward:null};
  B.guards=LANE_GUARD[w]?Array.from({length:ROWS},()=>({u:-.35,go:false,gone:false,hit:new Set()})):null;
  show('battle');banner('READY?','Place heroes before the first wave',1.8);info();
}
function banner(txt,sub,t,col){if(B)B.banner={txt,sub,t,max:t,col:col||'#ffc93c'}}
function fx(o){B.fx.push(Object.assign({t:.8,max:.8},o))}
function pick(id){
  if(!B)return;
  if(id==='shovel'){B.shovel=!B.shovel;B.pick=null}
  else{const d=HEROES[id];if(B.coins<d.cost&&!(B.cds[id]>0)){B.poor=.45;B.shake[id]=.35;return}if(B.coins<d.cost||(B.cds[id]||0)>0)return;B.pick=B.pick===id?null:id;B.shovel=false}
  B.selH=null;info();
}
function spawnWave(){
  const wv=B.waves[B.wi];B.wi++;B.last=B.t;B.next=B.t+32;
  if(wv.fin)banner('FINAL WAVE','Hold the line!',2.2,'#e8453c');else banner('WAVE '+B.wi,'',1.4);
  let at=B.t+(wv.fin?2:.5);
  for(const id of wv.list){const boss=FOES[id].boss;B.queue.push({id,at:boss?at+3:at,r:boss?2:Math.floor(Math.random()*ROWS)});at+=wv.fin?.7:1.3}
}
function spawnFoe(q){
  const d=FOES[q.id],m=WORLDS[B.w-1].hpm*LEVEL(B.w,B.L).hp;
  const f={id:q.id,r:q.r,u:q.u??COLS+1.7,hp:Math.round(d.hp*m),max:Math.round(d.hp*m),spd:d.spd/T,dmg:d.dmg,atk:0,slow:0,boss:!!d.boss,sk:6,hit:0};
  B.foes.push(f);
  if(f.boss){banner(d.n.toUpperCase()+' DESCENDS','Defeat the boss to win',2.8,'#e8453c');B.tint=1.2}
}
function hurt(f,dmg,src){
  const crit=src&&src.crit&&Math.random()<src.crit;if(crit)dmg*=2.5;
  f.hp-=dmg;f.hit=.12;fx({type:'txt',x:ux(f.r,f.u),y:RG[f.r].top-(f.boss?60:10),s:Math.round(dmg)+(crit?'!':''),col:crit?'#ffc93c':'#fff'});
}
function place(r,c){
  const id=B.pick,d=HEROES[id];if(B.heroes.some(h=>h.r===r&&h.c===c))return;
  if(B.coins<d.cost||(B.cds[id]||0)>0)return;
  B.coins-=d.cost;B.cds[id]=d.cd;
  const s=stats(id,1);B.heroes.push(Object.assign({id,r,c,lvl:1,cd:d.attack==='coin'?d.every*.5:.3,ult:d.ult||0,fuse:1,max:s.hp,ph:Math.random()*6,drop:.35,kick:0},s));
  fx({type:'dust',x:ux(r,c+.5),y:FOOT(r,ux(r,c+.5)),t:.6,max:.6,delay:.2});
  fx({type:'ring',x:ux(r,c+.5),y:RG[r].yc,col:'#ffc93c',t:.4,max:.4});
  B.pick=null;info();
}
function upgrade(h){
  const d=HEROES[h.id],cost=d.cost*h.lvl;if(h.lvl>=3||B.coins<cost)return;
  B.coins-=cost;const ratio=h.hp/h.max;h.lvl++;Object.assign(h,stats(h.id,h.lvl));h.max=h.hp;h.hp=Math.round(h.max*Math.max(ratio,.6));
  fx({type:'txt',x:tileCenterX(h.r,h.c),y:RG[h.r].top,s:'LV '+h.lvl,col:'#3fd0b6'});info();
}
function info() {
  const el=$('#info');
  if(!B)return;

  if(B.selH&&B.heroes.includes(B.selH)) {
    const h=B.selH,d=HEROES[h.id],cost=d.cost*h.lvl;

    el.innerHTML=`
      <img src="${IMG[h.id]}" width="44" alt="" class="px">
      <b style="font-size:18px">${d.n} · Lv ${h.lvl}</b>
      <span>
        HP ${Math.max(0,Math.round(h.hp))}/${h.max}
        ${h.dmg?` · DMG ${Math.round(h.dmg)}`:''}
        ${h.make?` · +¥${h.make}`:''}
      </span>
      ${h.lvl<3
        ?`<button id="iup" ${B.coins<cost?'disabled':''}>Upgrade · ● ${cost}</button>`
        :'<span class="tag M">MAX</span>'
      }
      <button id="ix">Close</button>`;

    const u=$('#iup');
    if(u)u.onclick=()=>upgrade(h);
    $('#ix').onclick=()=>{B.selH=null;info()};

  } else if(B.pick) {
    el.textContent=`Placing ${HEROES[B.pick].n}: click an empty tile. Right-click or Esc to cancel.`;
  } else if(B.shovel) {
    el.textContent='Remove mode: click a hero to remove it (refunds half its cost).';
  } else {
    el.textContent='Pick a hero card, then click a tile. Click a placed hero to upgrade it. Click yen to collect. Keys: 1–6 pick, S remove, Space pause.';
  }
}

function pt(e) {
  const r=cv.getBoundingClientRect();
  return {
    x:(e.clientX-r.left)*CW/r.width,
    y:(e.clientY-r.top)*CH/r.height
  };
}

function pointInTileInterior(x,y,poly,margin=3.5) {
  let inside=false,minDist=Infinity;

  for(let i=0,j=poly.length-1;i<poly.length;j=i++) {
    const [xi,yi]=poly[i],[xj,yj]=poly[j];

    const crosses=((yi>y)!==(yj>y))&&
      (x<(xj-xi)*(y-yi)/(yj-yi)+xi);

    if(crosses)inside=!inside;

    const dx=xj-xi,dy=yj-yi;
    const len2=dx*dx+dy*dy;

    const t=len2
      ?Math.max(0,Math.min(1,((x-xi)*dx+(y-yi)*dy)/len2))
      :0;

    minDist=Math.min(
      minDist,
      Math.hypot(x-(xi+t*dx),y-(yi+t*dy))
    );
  }

  return inside&&minDist>=margin;
}

/* Exact polygon-based tile hit detection */
function tileAt(p) {
  if(!p||p.y<GT||p.y>=GB)return null;

  for(let r=0;r<ROWS;r++) {
    for(let c=0;c<COLS;c++) {
      const poly=tilePoly(r,c);

      if(pointInTileInterior(p.x,p.y,poly,3.25))
        return {r,c};
    }
  }

  return null;
}

cv.addEventListener('mousemove',e=>{mouse=pt(e)});
cv.addEventListener('mouseleave',()=>mouse=null);

cv.addEventListener('contextmenu',e=>{
  e.preventDefault();
  if(B) {
    B.pick=null;
    B.shovel=false;
    info();
  }
});

cv.addEventListener('click',e=>{
  if(!B||B.over)return;

  const p=pt(e);

  for(const u of UI) {
    if(p.x>=u.x&&p.x<=u.x+u.w&&p.y>=u.y&&p.y<=u.y+u.h) {
      u.act();
      return;
    }
  }

  if(B.paused)return;

  for(let i=B.drops.length-1;i>=0;i--) {
    const d=B.drops[i];

    if(Math.hypot(d.x+(d.sx||0)-p.x,d.y-p.y)<Math.max(30,cashSize(d.val)*.7)) {
      B.flying.push({x:d.x+(d.sx||0),y:d.y,val:d.val,s:cashSize(d.val),t:0});
      fx({
        type:'txt',x:d.x,y:d.y-14,
        s:'+'+d.val,col:'#ffc93c'
      });
      B.drops.splice(i,1);
      return;
    }
  }

  const t=tileAt(p);
  if(!t)return;

  const h=B.heroes.find(h=>h.r===t.r&&h.c===t.c);

  if(B.shovel) {
    if(h) {
      B.coins+=Math.floor(HEROES[h.id].cost/2);
      B.heroes.splice(B.heroes.indexOf(h),1);
    }
    B.shovel=false;
    info();
    return;
  }

  if(B.pick) {
    place(t.r,t.c);
    return;
  }

  B.selH=h||null;
  info();
});

document.addEventListener('keydown',e=>{
  if(view!=='battle'||!B)return;

  if(e.key==='Escape') {
    B.pick=null;
    B.shovel=false;
    B.selH=null;
    info();
  } else if(e.key==='g'||e.key==='G') {
    B.showGrid=!B.showGrid;
  } else if(e.key==='s'||e.key==='S') {
    pick('shovel');
  } else if(e.key===' ') {
    e.preventDefault();
    togglePause();
  } else if(/^[1-6]$/.test(e.key)&&TEAM()[+e.key-1]) {
    pick(TEAM()[+e.key-1]);
  }
});

function togglePause() {
  if(B&&!B.over)B.paused=!B.paused;
}

$('#bquit').onclick=()=>{
  if(B&&!B.over)end(false);
};

/* Main game update */
function update(dt) {
  B.t+=dt;
  B.tint=Math.max(0,B.tint-dt);

  if(B.banner) {
    B.banner.t-=dt;
    if(B.banner.t<=0)B.banner=null;
  }

  for(const k in B.cds)
    B.cds[k]=Math.max(0,B.cds[k]-dt);

  if((B.sky-=dt)<=0) {
    B.sky=10;
    const r=Math.floor(Math.random()*ROWS);
    const x=ux(r,.6+Math.random()*(COLS-1.2));
    B.drops.push({x,y:-24,ty:RG[r].yc,val:25,life:8,kind:'sky',ph:Math.random()*6,age:0,sx:0});
  }

  const field=!B.queue.length&&!B.foes.length;

  if(B.wi<B.waves.length&&
    (B.t>=B.next||(B.wi>0&&field&&B.t-B.last>3))) {
    spawnWave();
  }

  for(let i=B.queue.length-1;i>=0;i--) {
    if(B.t>=B.queue[i].at) {
      spawnFoe(B.queue[i]);
      B.queue.splice(i,1);
    }
  }

  for(const h of B.heroes) {
    const d=HEROES[h.id],hu=h.c+.5;
    h.cd-=dt;h.kick=Math.max(0,(h.kick||0)-dt);h.drop=Math.max(0,(h.drop||0)-dt);

    const ahead=B.foes
      .filter(f=>f.r===h.r&&f.u>hu-.2&&ux(f.r,f.u)<CW-6)
      .sort((a,b)=>a.u-b.u);

    if(d.attack==='coin'&&h.cd<=0) {
      h.cd=d.every;h.kick=.18;
      const hx=ux(h.r,hu);
      B.drops.push({
        x:hx,y:FOOT(h.r,hx)-CHEST*unitScale(h.r),
        ty:RG[h.r].yc+8,vx:(30+Math.random()*30)*(Math.random()<.5?-1:1),vy:-280,b:0,
        val:h.make,life:10,kind:'hop',ph:Math.random()*6,age:0,sx:0
      });
    }

    if(d.attack==='shoot'&&ahead.length&&h.cd<=0) {
      h.cd=h.rate;h.kick=.18;
      B.shots.push({
        r:h.r,u:hu+.3,dmg:h.dmg,
        slow:d.slow,p:h.pierce,
        col:d.pc,src:h,hit:new Set()
      });
    }

    if(d.attack==='beam') {
      if(ahead.length&&h.cd<=0) {
        h.cd=h.rate;h.kick=.18;
        ahead.forEach(f=>hurt(f,h.dmg,h));
        fx({type:'beam',r:h.r,u:hu+.2,t:.25,max:.25});
      }

      h.ult-=dt;

      if(h.ult<=0&&B.foes.length) {
        h.ult=d.ult;
        B.tint=1.6;
        banner(
          'ULTIMATE BURST',
          (h.id==='tetsu'?'Arcane Field':'Crimson Field')+' · '+d.n,
          2,'#7650a8'
        );
        B.foes.forEach(f=>hurt(f,h.dmg*3,h));
      }
    }

    if(d.attack==='brawl'&&h.cd<=0) {
      const f=ahead.find(f=>f.u-hu<d.range);

      if(f) {
        h.cd=h.rate;h.kick=.18;
        hurt(f,h.dmg,h);
        fx({
          type:'ring',
          x:ux(f.r,f.u),y:RG[f.r].yc,
          col:'#2fd0b0',t:.25,max:.25
        });
      }
    }

    if(d.attack==='lob'&&ahead.length&&h.cd<=0) {
      h.cd=h.rate;h.kick=.18;
      B.shots.push({
        lob:1,r:h.r,su:hu,tu:ahead[0].u,
        k:0,dmg:h.dmg,src:h
      });
    }

    if(d.attack==='bomb') {
      h.fuse-=dt;

      if(h.fuse<=0) {
        h.hp=0;
        fx({
          type:'boom',
          x:ux(h.r,hu),y:RG[h.r].yc,
          t:.6,max:.6
        });

        B.foes.forEach(f=>{
          if(Math.abs(f.r-h.r)<=1&&Math.abs(f.u-hu)<1.6)
            hurt(f,h.dmg,h);
        });
      }
    }
  }

  for(const s of B.shots) {
    if(s.lob) {
      s.k+=dt/.9;
      s.u=s.su+(s.tu-s.su)*Math.min(1,s.k);

      if(s.k>=1) {
        s.dead=1;
        fx({
          type:'boom',x:ux(s.r,s.tu),y:RG[s.r].yc,
          t:.4,max:.4,small:1
        });

        B.foes.forEach(f=>{
          if(Math.abs(f.r-s.r)<=1&&Math.abs(f.u-s.tu)<1)
            hurt(f,f.r===s.r?s.dmg:s.dmg*.6,s.src);
        });
      }
      continue;
    }

    s.u+=4.7*dt;
    if(ux(s.r,s.u)>CW+20)s.dead=1;

    const f=B.foes.find(f=>
      f.r===s.r&&!s.hit.has(f)&&Math.abs(f.u-s.u)<.25
    );

    if(f) {
      hurt(f,s.dmg,s.src);
      if(s.slow)f.slow=2.5;
      s.hit.add(f);
      if(!(s.p-->0))s.dead=1;
    }
  }

  B.shots=B.shots.filter(s=>!s.dead);

  for(const f of B.foes) {
    f.slow-=dt;
    f.hit-=dt;

    const blk=B.heroes.find(h=>
      h.r===f.r&&h.hp>0&&
      f.u-(h.c+.5)<.47&&f.u-(h.c+.5)>-.2
    );

    if(blk) {
      f.atk-=dt;
      if(f.atk<=0) {
        f.atk=1;
        blk.hp-=f.dmg;
        if(HEROES[blk.id].push&&Math.random()<.25&&!f.boss)
          f.u+=.45;
      }
    } else {
      f.u-=f.spd*(f.slow>0?.5:1)*dt;
    }

    if(f.boss) {
      f.sk-=dt;

      if(f.sk<=0) {
        f.sk=8;

        if(B.w===1) {
          for(let i=0;i<2;i++) {
            B.queue.push({
              id:'blob',at:B.t+i*.3,
              r:Math.floor(Math.random()*ROWS),u:f.u
            });
          }
        } else if(B.heroes.length) {
          const h=B.heroes[Math.floor(Math.random()*B.heroes.length)];
          h.hp-=400;
          fx({
            type:'boom',
            x:tileCenterX(h.r,h.c),y:RG[h.r].yc,
            t:.5,max:.5
          });
          fx({
            type:'txt',
            x:tileCenterX(h.r,h.c),y:RG[h.r].top,
            s:'CANNON!',col:'#e8453c'
          });
        }
      }
    }

    if(f.u<-.05) {
      if(B.bells[f.r]) {
        B.bells[f.r]=0;
        if(B.guards)B.guards[f.r].go=true;   // the row's guard drives across (see update loop)
        else{
          fx({type:'sweep',r:f.r,t:.7,max:.7});
          B.foes.forEach(o=>{
            if(o.r===f.r) {
              if(o.boss)hurt(o,3000);
              else o.hp=0;
            }
          });
        }
      } else if(f.u<-1.1) {
        end(false);
        return;
      }
    }
  }

  if(B.guards)B.guards.forEach((g,r)=>{
    if(!g.go||g.gone)return;
    g.u+=LANE_GUARD[B.w].speed*dt;
    for(const o of B.foes)if(o.r===r&&!g.hit.has(o)&&o.u<=g.u+.45&&o.u>=g.u-.6){
      g.hit.add(o);
      if(o.boss)hurt(o,3000);else o.hp=0;
    }
    if(ux(r,g.u)>CW+80)g.gone=true;
  });

  for(const f of B.foes)if(f.hp<=0){
    const x=ux(f.r,f.u);B.dying.push({id:f.id,r:f.r,x,t:.75,max:.75});B.lastKill={x,y:FOOT(f.r,x)-50};
  }
  B.foes=B.foes.filter(f=>f.hp>0);
  for(const k of B.dying)k.t-=dt;
  B.dying=B.dying.filter(k=>k.t>0);
  for(const h of B.heroes)if(h.hp<=0)B.lost=(B.lost||0)+1;   // for the 'no hero lost' star
  B.heroes=B.heroes.filter(h=>h.hp>0);

  if(B.selH&&!B.heroes.includes(B.selH)) {
    B.selH=null;
    info();
  }

  for(const d of B.drops) {
    d.age=(d.age||0)+dt;
    let landed=d.y>=d.ty;
    if(d.kind==='hop') {
      if(!d.landed) {
        d.vy+=900*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;
        if(d.y>=d.ty&&d.vy>0) {
          if(d.b<1){d.b++;d.y=d.ty;d.vy*=-.35;d.vx*=.5}
          else{d.y=d.ty;d.landed=true}
        }
      }
      landed=!!d.landed;
    } else if(!landed) {
      d.y=Math.min(d.ty,d.y+90*dt);           // sky cash drifts down slowly...
      d.sx=Math.sin(d.age*2.2+d.ph)*7;          // ...swaying side to side
    } else d.sx*=Math.max(0,1-dt*4);
    if(landed)d.life-=dt;                       // the timer starts once it lands
  }
  for(const f of B.flying) {
    f.t+=dt/.5;
    if(f.t>=1){B.coins+=f.val;B.pop=.25}
  }
  B.flying=B.flying.filter(f=>f.t<1);
  B.pop=Math.max(0,B.pop-dt);B.poor=Math.max(0,B.poor-dt);
  for(const k in B.shake)B.shake[k]=Math.max(0,B.shake[k]-dt);

  B.drops=B.drops.filter(d=>d.life>0);
  for(const e of B.fx)e.t-=dt;
  B.fx=B.fx.filter(e=>e.t>0);

  if(B.wi>=B.waves.length&&!B.queue.length&&!B.foes.length) {
    if(!B.reward)B.reward={x:B.lastKill?B.lastKill.x:CW/2,y:B.lastKill?B.lastKill.y:CH/2,t:0};
    B.reward.t+=dt;
    if(B.reward.t>=1.7)end(true);
  }
}

/* Drawing */
const F=(sz,w=700)=>`${w} ${sz}px "Pixelify Sans",monospace`;

function pill(x,y,w,h) {
  ctx.fillStyle='#120e1a';
  ctx.fillRect(x+4,y,w-8,h);
  ctx.fillRect(x,y+4,w,h-8);
  ctx.fillRect(x+2,y+2,w-4,h-4);

  ctx.fillStyle='#4a3f6b';
  ctx.fillRect(x+5,y+4,w-10,h-8);
  ctx.fillRect(x+4,y+5,w-8,h-10);

  ctx.fillStyle='#2a2340';
  ctx.fillRect(x+7,y+7,w-14,h-14);
}

function text(s,x,y,sz,col,align='left') {
  ctx.font=F(sz);
  ctx.textAlign=align;
  ctx.textBaseline='middle';
  ctx.fillStyle='#120e1a';
  ctx.fillText(s,x+2,y+3);
  ctx.fillStyle=col;
  ctx.fillText(s,x,y);
  ctx.textAlign='left';
  ctx.textBaseline='alphabetic';
}

function coinIcon(x,y,r) {
  ctx.fillStyle='#120e1a';
  ctx.fillRect(x-r,y-r+3,r*2,r*2-6);
  ctx.fillRect(x-r+3,y-r,r*2-6,r*2);

  ctx.fillStyle='#c99a1e';
  ctx.fillRect(x-r+2,y-r+4,r*2-4,r*2-8);
  ctx.fillRect(x-r+4,y-r+2,r*2-8,r*2-4);

  ctx.fillStyle='#ffd54a';
  ctx.fillRect(x-r+4,y-r+5,r*2-9,r*2-11);
  ctx.fillRect(x-r+5,y-r+4,r*2-11,r*2-9);

  ctx.fillStyle='#c99a1e';
  ctx.fillRect(x-2,y-r/2,4,r);
  ctx.fillStyle='#fff6c2';
  ctx.fillRect(x-r+6,y-r+6,4,4);
}

function hpbar(x,y,w,p,col) {
  ctx.fillStyle='#120e1a';
  ctx.fillRect(x-2,y-2,w+4,10);
  ctx.fillStyle='#3a2f3f';
  ctx.fillRect(x,y,w,6);
  ctx.fillStyle=col;
  ctx.fillRect(x,y,w*Math.max(0,p),6);
}

function tilePoly(r,c){
  return [CORNERS[r][c],CORNERS[r][c+1],CORNERS[r+1][c+1],CORNERS[r+1][c]];
}

function fillPoly(p) {
  ctx.beginPath();
  p.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));
  ctx.closePath();
  ctx.fill();
}

function draw() {
  ctx.imageSmoothingEnabled=false;
  UI=[];
  ctx.drawImage(BG[B.w],0,0,CW,CH);
  if(B.showGrid){
    ctx.strokeStyle='rgba(255,255,0,.9)';ctx.lineWidth=2;
    for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){
      const p=tilePoly(r,c);ctx.beginPath();
      p.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));
      ctx.closePath();ctx.stroke();
    }
  }

  if(mouse&&(B.pick||B.shovel)&&!B.paused) {
    const t=tileAt(mouse);

    if(t) {
      ctx.fillStyle=B.shovel
        ?'rgba(232,69,60,.35)'
        :'rgba(255,201,60,.3)';
      fillPoly(tilePoly(t.r,t.c));

      if(B.pick&&!B.heroes.some(h=>h.r===t.r&&h.c===t.c)) {
        ctx.globalAlpha=.55;
        drawUnit(SPR[B.pick],t.r,tileCenterX(t.r,t.c),0);
        ctx.globalAlpha=1;
      }
    }
  }

  const ents=[
    ...B.heroes.map(h=>({h,r:h.r,z:0})),
    ...B.foes.map(f=>({f,r:f.r,z:1})),
    ...B.dying.map(k=>({k,r:k.r,z:1})),
    ...(B.guards||[]).map((g,r)=>({g,r,z:2})).filter(e=>!e.g.gone)
  ].sort((a,b)=>a.r-b.r||a.z-b.z);

  for(const e of ents) {
    if(e.g){drawGuard(e.g,e.r);continue}
    if(e.k){                                     // defeated villain tips over backwards, slides and fades
      const k=e.k,p=1-k.t/k.max,q=Math.min(1,p/.55),ease=1-(1-q)*(1-q);
      ctx.globalAlpha=p<.5?1:Math.max(0,1-(p-.5)/.5);
      drawUnit(FSPR[k.id],k.r,k.x,0,1,{rot:1.45*ease,dx:12*ease,dy:-2*Math.sin(q*Math.PI)});
      ctx.globalAlpha=1;continue;
    }
    if(e.h) {
      const h=e.h,x=tileCenterX(h.r,h.c),s=RG[h.r].s;
      shadow(x,h.r);

      drawUnit(SPR[h.id],h.r,x,0,false,heroMotion(h));

      if(h===B.selH) {
        ctx.strokeStyle='#ffc93c';
        ctx.lineWidth=3;
        const p=tilePoly(h.r,h.c);
        ctx.beginPath();
        p.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));
        ctx.closePath();
        ctx.stroke();
      }

      if(h.lvl>1)
        text('LV'+h.lvl,x-40*s,RG[h.r].top+4,16,'#3fd0b6');

      if(h.hp<h.max&&HEROES[h.id].attack!=='bomb')
        hpbar(x-32*s,unitTop(SPR[h.id],h.r,x)-14,64*s,h.hp/h.max,'#3fd0b6');

      if(HEROES[h.id].attack==='bomb'&&Math.floor(B.t*8)%2) {
        ctx.fillStyle='rgba(255,90,42,.35)';
        fillPoly(tilePoly(h.r,h.c));
      }

    } else {
      const f=e.f,x=ux(f.r,f.u),spr=FSPR[f.id];
      const bob=Math.round(Math.sin(B.t*6+f.u*3)*2);
      shadow(x,f.r,1);
      const jig=f.hit>0?{dx:Math.round(3*f.hit/.12+Math.sin(f.hit*90)*2),rot:.04*f.hit/.12}:null;
      drawUnit(spr,f.r,x,bob,1,jig);

      const s=unitScale(f.r,1),hh=spr.height*s;
      const yTop=unitTop(spr,f.r,x,1)+bob;

      if(f.hit>0) {
        ctx.globalCompositeOperation='lighter';
        ctx.globalAlpha=.5;
        drawUnit(spr,f.r,x,bob,1,jig);
        ctx.globalAlpha=1;
        ctx.globalCompositeOperation='source-over';
      }

      if(f.slow>0) {
        ctx.fillStyle='rgba(150,210,255,.3)';
        ctx.fillRect(x-spr.width*s/2+8,yTop+8,spr.width*s-16,hh-12);
      }

      if(!f.boss)
        hpbar(x-24*s,yTop-8,48*s,f.hp/f.max,'#e8453c');
    }
  }

  for(const s of B.shots) {
    const x=ux(s.r,s.u),sc=RG[s.r].s;
    let y=FOOT(s.r,x)-CHEST*unitScale(s.r);

    if(s.lob) {
      y-=Math.sin(Math.min(1,s.k)*Math.PI)*130;
      ctx.fillStyle='#120e1a';
      ctx.fillRect(x-10,y-10,20,20);
      ctx.fillStyle='#3b3b46';
      ctx.fillRect(x-7,y-7,14,14);
      ctx.fillStyle='#8a8094';
      ctx.fillRect(x-5,y-5,4,4);
    } else {
      ctx.fillStyle='#120e1a';
      ctx.fillRect(x-10*sc,y-8*sc,20*sc,16*sc);
      ctx.fillStyle=s.col;
      ctx.fillRect(x-7*sc,y-5*sc,14*sc,10*sc);
      ctx.fillStyle='#fff';
      ctx.fillRect(x-5*sc,y-3*sc,4*sc,3*sc);
    }
  }

  for(const d of B.drops) {
    if(d.life<3&&Math.floor(d.life*6)%2)continue;
    drawCash(d.x+(d.sx||0),d.y,cashSize(d.val)*(1+Math.sin(d.age*4+d.ph)*.06));
  }

  for(const e of B.fx) {
    const a=e.t/e.max;

    if(e.type==='txt') {
      ctx.globalAlpha=a;
      text(e.s,e.x,e.y-(1-a)*30,22,e.col,'center');
      ctx.globalAlpha=1;
    }

    if(e.type==='dust') {                       // small dust puff when a hero lands
      const age=e.max-e.t;
      if(age>=e.delay) {
        const q=(age-e.delay)/(e.max-e.delay);
        ctx.globalAlpha=Math.max(0,1-q);ctx.fillStyle='#efe6cf';
        for(let i=0;i<6;i++){const ang=Math.PI*(.05+i*.18),r=10+q*34,sz=Math.max(2,Math.round(8*(1-q)));
          ctx.fillRect(Math.round(e.x+Math.cos(ang)*r*(i<3?-1:1)-sz/2),Math.round(e.y-Math.sin(ang)*r*.35-sz/2),sz,sz)}
        ctx.globalAlpha=1;
      }
    }

    if(e.type==='ring') {
      ctx.strokeStyle=e.col;
      ctx.globalAlpha=a;
      ctx.lineWidth=4;
      ctx.beginPath();
      ctx.arc(e.x,e.y,(1-a)*40+8,0,7);
      ctx.stroke();
      ctx.globalAlpha=1;
    }

    if(e.type==='beam') {
      const x=ux(e.r,e.u),y=FOOT(e.r,x)-CHEST*unitScale(e.r);
      ctx.globalAlpha=a;
      ctx.fillStyle='#e8453c';
      ctx.fillRect(x,y-11,CW-x,22);
      ctx.fillStyle='#ffd1d1';
      ctx.fillRect(x,y-4,CW-x,8);
      ctx.globalAlpha=1;
    }

    if(e.type==='boom') {
      const R=(e.small?60:130)*(1-a*.6);
      ctx.globalAlpha=a;
      ctx.fillStyle='#ff5a2a';
      ctx.fillRect(e.x-R,e.y-R*.55,R*2,R*1.1);
      ctx.fillStyle='#ffd54a';
      ctx.fillRect(e.x-R*.6,e.y-R*.3,R*1.2,R*.6);
      ctx.globalAlpha=1;
    }

    if(e.type==='sweep') {
      const y=RG[e.r].yc;
      ctx.globalAlpha=a;
      ctx.fillStyle=B.w===1?'#7dff9a':'#e9e4d4';
      const x0=ux(e.r,0);
      ctx.fillRect(x0,y-12,(1-a)*(CW-x0),24);
      ctx.globalAlpha=1;
    }
  }

  if(B.tint>0) {
    ctx.fillStyle=`rgba(200,20,40,${Math.min(.35,B.tint*.25)})`;
    ctx.fillRect(0,0,CW,CH);
  }

  hud();

  for(const f of B.flying) {     // collected cash arcs up to the counter
    const e=f.t*f.t,[tx,ty]=CASH_COUNTER;
    drawCash(f.x+(tx-f.x)*e,f.y+(ty-f.y)*e-Math.sin(Math.PI*f.t)*60,f.s*(1-.35*e));
  }

  if(B.banner) {
    const b=B.banner;
    const a=Math.max(0,Math.min(1,b.t*3,(b.max-b.t)*6));
    ctx.globalAlpha=a;
    ctx.fillStyle='rgba(10,6,20,.82)';
    ctx.fillRect(0,CH/2-70,CW,b.sub?130:100);
    text(b.txt,CW/2,CH/2-18,64,b.col,'center');
    if(b.sub)text(b.sub,CW/2,CH/2+34,24,'#f3eefe','center');
    ctx.globalAlpha=1;
  }

  if(B.reward)drawReward(B.reward);   // level prize card, above banners

  if(B.paused) {
    ctx.fillStyle='rgba(0,0,0,.5)';
    ctx.fillRect(0,0,CW,CH);
    text('PAUSED',CW/2,CH/2,72,'#fff','center');
    text('Click the pause button or press Space',CW/2,CH/2+56,22,'#b9aedb','center');
    if(!HUD_ART[B.w])hudPause();
  }
}

function drawGuard(g,r){
  const L=LANE_GUARD[B.w],imgs=GUARD_IMG[B.w],img=(g.go&&imgs.go&&imgs.go.complete&&imgs.go.naturalWidth)?imgs.go:imgs.park;
  if(!img.complete||!img.naturalWidth)return;
  const [cx,cy,cw,ch]=L.crop,w=cw/L.px,h=ch/L.px,x=ux(r,g.u),foot=FOOT(r,x);
  shadow(x,r);
  ctx.drawImage(img,cx,cy,cw,ch,Math.round(x-w/2),Math.round(foot-h),Math.round(w),Math.round(h));
}
function shadow(x,r,foe){
  const s=unitScale(r,foe);
  ctx.fillStyle='rgba(10,20,40,.35)';
  ctx.fillRect(x-22*s,FOOT(r,x)-4*s,44*s,7*s);
}
/* Finds the visible (non-transparent) part of a sprite so it can be centered on its tile */
const BOX=new WeakMap();
function bounds(spr){
  const full={x0:0,y0:0,x1:spr.width-1,y1:spr.height-1};
  if(!spr.width||!spr.height)return full;
  if(BOX.has(spr))return BOX.get(spr);
  let d;
  try{d=spr.getContext('2d').getImageData(0,0,spr.width,spr.height).data}catch(e){return full}
  let x0=spr.width,y0=spr.height,x1=-1,y1=-1;
  for(let y=0;y<spr.height;y++)for(let x=0;x<spr.width;x++)if(d[(y*spr.width+x)*4+3]>20){
    if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;
  }
  if(x1<0)return full;
  const b={x0,y0,x1,y1};BOX.set(spr,b);return b;
}
function unitTop(spr,r,x,foe){
  const b=bounds(spr),s=unitScale(r,foe);
  return FOOT(r,x)-(b.y1+1-b.y0)*s;
}
function drawUnit(spr,r,x,bob,foe,m){
  const b=bounds(spr),s=unitScale(r,foe);
  const w=spr.width*s,h=spr.height*s;
  const cx=(b.x0+b.x1+1)/2*s,foot=(b.y1+1)*s;
  if(!m){ctx.drawImage(spr,Math.round(x-cx),Math.round(FOOT(r,x)-foot+bob),Math.round(w),Math.round(h));return}
  // game feel: m = {sx, sy, rot, dx, dy}; the sprite pivots at its feet
  ctx.save();
  ctx.translate(Math.round(x+(m.dx||0)),Math.round(FOOT(r,x)+bob+(m.dy||0)));
  if(m.rot)ctx.rotate(m.rot);
  ctx.scale(m.sx||1,m.sy||1);
  ctx.drawImage(spr,Math.round(-cx),Math.round(-foot),Math.round(w),Math.round(h));
  ctx.restore();
}
/* Hero motion: idle breathing (out of sync per hero), attack recoil, and the drop-in bounce when placed. */
function drawReward(R){
  // the level's prize card pops out where the last villain fell and grows toward the camera
  const p=Math.min(1,R.t/1.1),e=1-Math.pow(1-p,3);
  const x=R.x+(CW/2-R.x)*e,y=R.y+(CH/2-30-R.y)*e-Math.sin(p*Math.PI)*90;
  const w=Math.round(40+170*e),h=Math.round(w*1.25);
  const g=LEVEL(B.w,B.L).unlock,gift=g&&!LG.own[g]?SPR[g]:null;
  pill(Math.round(x-w/2),Math.round(y-h/2),w,h);
  if(gift&&gift.width)ctx.drawImage(gift,Math.round(x-w*.4),Math.round(y-h*.42),Math.round(w*.8),Math.round(w*.8*gift.height/gift.width));
  else drawCash(x,y-h*.08,w*.72);
  if(p>.6)text('CLEAR!',x,y+h*.36,Math.max(12,Math.round(w*.14)),'#ffc93c','center');
}
function heroMotion(h){
  const ph=h.ph||0,br=Math.sin(B.t*2.6+ph);
  const m={sy:1+br*.025,sx:1-br*.015,rot:Math.sin(B.t*1.3+ph)*.02,dx:0,dy:0};
  if(h.kick>0){                                   // lean back, then snap forward
    const p=1-h.kick/.18,back=p<.35?p/.35:0,fwd=p>=.35?Math.sin((p-.35)/.65*Math.PI):0;
    m.rot+=-.1*back+.07*fwd;m.dx+=-4*back+4*fwd;m.sy*=1-.05*back;
  }
  if(h.drop>0){                                   // fall in, then squash on landing
    const p=1-h.drop/.35;
    if(p<.55){const q=p/.55;m.dy=-70*(1-q)*(1-q)}
    else{const q=(p-.55)/.45,k=Math.sin(q*Math.PI)*(1-q*.5);m.sy*=1-.22*k;m.sx*=1+.16*k}
  }
  return m;
}

function btn(x,y,w,h,act) {
  UI.push({x,y,w,h,act});
}

function hudPause() {
  const x=1195,y=0;
  pill(x,y,78,64);
  ctx.fillStyle='#f3eefe';

  if(B.paused) {
    ctx.beginPath();
    ctx.moveTo(x+27,y+18);
    ctx.lineTo(x+52,y+32);
    ctx.lineTo(x+27,y+46);
    ctx.fill();
  } else {
    ctx.fillRect(x+24,y+18,10,28);
    ctx.fillRect(x+43,y+18,10,28);
  }

  btn(x,y,72,64,togglePause);
}

/* Worlds whose board image has the HUD frames painted in: positions (game pixels) measured from that art.
   The game only writes text, numbers, hero portraits and prices into those frames. */
const HUD_ART={1:{
  coin:[137,38],title:[640,38],wave:[1101,38],
  moneyIcon:[46,37,64],   // the owner's yen sprite, in the empty icon slot at the left of the money frame
  pause:[1205,0,70,72],
  speed:{hit:[8,628,84,86],x:49},
  // left card column: [x0, y0, x1, y1] of each painted slot's dark interior, top to bottom
  cards:[[12,182,78,236],[12,258,78,311],[12,331,78,387],[12,405,78,459],[12,481,78,536],[12,553,78,608]],
  shovel:[1188,630,84,80]
}};
function hudArt(L){
  drawCash(...L.moneyIcon);
  text(String(B.coins),L.coin[0],L.coin[1],Math.round(29*(1+B.pop*1.2)),kiCol(),'center');
  text(`${WORLDS[B.w-1].n} - ${B.L}`,L.title[0],L.title[1],30,'#fff','center');
  text(`Wave ${Math.max(1,B.wi)} / ${B.waves.length}`,L.wave[0],L.wave[1],24,'#fff','center');
  btn(...L.pause,togglePause);
  const boss=B.foes.find(f=>f.boss);
  if(boss){const w=460,x=CW/2-w/2;pill(x,84,w,44);text(FOES[boss.id].n,x+16,98,16,'#ffc93c');hpbar(x+16,110,w-32,boss.hp/boss.max,'#e8453c')}
  text('x'+B.speed,L.speed.x,660,23,'#3fd0b6','center');
  text('SPEED',L.speed.x,685,11,'#b9aedb','center');
  btn(...L.speed.hit,()=>{B.speed=B.speed===1?2:B.speed===2?3:1});
  L.cards.forEach(([x0,y0,x1,y1],i)=>{
    const id=TEAM()[i],w=x1-x0,h=y1-y0;
    if(id&&B.shake[id]>0){x0+=shakeX(id);x1+=shakeX(id)}
    const cx=(x0+x1)/2;
    if(!id){btn(x0,y0,w,h,()=>{});return}
    const d=HEROES[id],cd=B.cds[id]||0,ok=B.coins>=d.cost&&cd<=0,spr=SPR[id];
    if(spr&&spr.width){
      const b=bounds(spr),bw=b.x1-b.x0+1,bh=Math.round((b.y1-b.y0+1)*.62); // top 62%: head and shoulders
      const k=Math.min((w-4)/bw,(h-3)/bh),dw=bw*k,dh=bh*k;
      ctx.drawImage(spr,b.x0,b.y0,bw,bh,Math.round(cx-dw/2),y0+1,Math.round(dw),Math.round(dh));
    }
    if(!ok){ctx.fillStyle='rgba(10,6,20,.32)';ctx.fillRect(x0,y0,w,h)}
    if(cd>0){ctx.fillStyle='rgba(10,6,20,.42)';ctx.fillRect(x0,y0,w,h*cd/d.cd)}
    text(String(d.cost),x1-2,y1-8,15,'#ffc93c','right');
    if(B.pick===id){ctx.strokeStyle='#ffc93c';ctx.lineWidth=4;ctx.strokeRect(x0-3,y0-3,w+6,h+6)}
    btn(x0-4,y0-4,w+8,h+8,()=>pick(id));
  });
  if(B.shovel){ctx.strokeStyle='#e8453c';ctx.lineWidth=4;ctx.strokeRect(...L.shovel)}
  btn(...L.shovel,()=>pick('shovel'));
}
const kiCol=()=>B.poor>0&&Math.floor(B.poor*12)%2?'#ff5a5a':'#fff';
const shakeX=id=>B.shake[id]>0?Math.round(Math.sin(B.shake[id]*60)*4*B.shake[id]/.35):0;
function hud() {
  if(HUD_ART[B.w])return hudArt(HUD_ART[B.w]);
  {
    pill(10,8,206,58);
    drawCash(46,37,54);
    const title=`${WORLDS[B.w-1].n} - ${B.L}`;
    ctx.font=F(30);
    const tw=Math.max(300,ctx.measureText(title).width+60);
    pill(CW/2-tw/2,8,tw,58);
    text(title,CW/2,37,30,'#fff','center');
    pill(975,8,215,58);
    if(!B.paused)hudPause();
    for(let i=0;i<6;i++){
      const x=256+i*126;
      pill(x+3,600,120,108);
      if(!TEAM()[i]){
        ctx.fillStyle='#8a80a8';
        ctx.fillRect(x+59,634,8,36);
        ctx.fillRect(x+45,648,36,8);
      }
    }
  }
  ctx.fillStyle='#201d3b';
  ctx.fillRect(76,18,130,38);
  text(String(B.coins),141,38,Math.round(29*(1+B.pop*1.2)),kiCol(),'center');

  ctx.fillStyle='#1f1b38';
  ctx.fillRect(987,18,196,38);
  text(`Wave ${Math.max(1,B.wi)} / ${B.waves.length}`,1085,38,24,'#fff','center');

  btn(1193,0,64,70,togglePause);

  const boss=B.foes.find(f=>f.boss);

  if(boss) {
    const w=460,x=CW/2-w/2;
    pill(x,84,w,44);
    text(FOES[boss.id].n,x+16,98,16,'#ffc93c');
    hpbar(x+16,110,w-32,boss.hp/boss.max,'#e8453c');
  }

  // Characters and prices are drawn inside the existing card frames.
  const by=600,bh=108,sw=126,gap=0,x0=256;

  pill(12,by+17,82,bh-26);
  text('x'+B.speed,53,by+47,23,'#3fd0b6','center');
  text('SPEED',53,by+70,11,'#b9aedb','center');

  btn(12,by+17,82,bh-26,()=>{
    B.speed=B.speed===1?2:B.speed===2?3:1;
  });

  for(let i=0;i<6;i++) {
    const id=TEAM()[i],x=x0+i*(sw+gap)+(id?shakeX(id):0),cx=x+sw/2;

    if(id) {
      const d=HEROES[id],cd=B.cds[id]||0;
      const ok=B.coins>=d.cost&&cd<=0;
      const spr=SPR[id];

      if(spr&&spr.width)
        ctx.drawImage(spr,cx-39,by+1,78,88);

      drawCash(cx-22,by+94,30);
      text(String(d.cost),cx+4,by+94,18,'#fff');

      if(!ok) {
        ctx.fillStyle='rgba(10,6,20,.28)';
        ctx.fillRect(x+12,by+8,sw-24,70);
      }

      if(cd>0) {
        ctx.fillStyle='rgba(10,6,20,.42)';
        ctx.fillRect(x+12,by+8,sw-24,70*cd/d.cd);
      }

      if(B.pick===id) {
        ctx.strokeStyle='#ffc93c';
        ctx.lineWidth=4;
        ctx.strokeRect(x+3,by+3,sw-6,bh-6);
      }

      btn(x,by,sw,bh,()=>pick(id));

    } else {
      btn(x,by,sw,bh,()=>{});
    }
  }

  const sx=CW-94;
  pill(sx,by+17,82,bh-26);

  ctx.fillStyle='#120e1a';
  ctx.fillRect(sx+35,by+32,12,34);
  ctx.fillRect(sx+26,by+56,30,18);
  ctx.fillStyle='#8a5a2b';
  ctx.fillRect(sx+38,by+34,6,28);
  ctx.fillStyle='#c7d0db';
  ctx.fillRect(sx+29,by+59,24,13);

  if(B.shovel) {
    ctx.strokeStyle='#e8453c';
    ctx.lineWidth=4;
    ctx.strokeRect(sx+3,by+18,76,bh-30);
  }

  btn(sx,by+17,82,bh-26,()=>pick('shovel'));
}

/* End of level */
function end(win) {
  if(!B||B.over)return;
  B.over=true;
  draw();

  const {w,L}=B;
  const first=win&&LG.prog[w]<L;
  const gems=win?(first?300+(LEVEL(w,L).boss?500:0):100):25;
  const tok=win?5:1;
  let extra='';

  if(win&&first) {
    LG.prog[w]=L;

    if(L===LAST(w)&&WORLDS[w])
      extra='World '+(w+1)+' and its summon banner are unlocked!';

    const u=LEVEL(w,L).unlock;
    if(u&&!LG.own[u]) {
      LG.own[u]=1;
      if(LG.load.length<6)LG.load.push(u);
      extra+=(extra?' ':'')+'New Legacy hero: '+HEROES[u].n+' joins your team!';
    }
  }

  // stars (step 2.3): clear, no lane guard used, no hero lost; the best result is kept
  const stars=win?1+(B.bells.every(b=>b)?1:0)+(B.lost?0:1):0,key=w+'-'+L,best=win&&stars>(LG.stars[key]||0);
  if(best)LG.stars[key]=stars;
  if(win&&first&&L<LAST(w))mapSel={w,L:L+1};
  if(win&&first&&L===LAST(w)&&WORLDS[w]){mapW=w+1;mapSel=null}

  save.gems+=gems;
  save.tok+=tok;
  persist();
  cur();

  $('#mbody').innerHTML=`
    <h2 style="color:${win?'#3fd0b6':'#e8453c'}">${win?'Victory!':'Defeated'}</h2>
    <p>${win?'The lane holds.':'A foe broke through to your base.'}</p>
    ${win?`<p class="res-stars">${starText(stars)}</p><p class="small">${STAR_RULE.map((r,i)=>`<span class="${i===0||(i===1?B.bells.every(b=>b):!B.lost)?'star-on':'star-off'}">★</span> `+r).join(' · ')}${best&&stars>1?' · New best!':''}</p>`:''}
    <p style="font-size:20px">+💎${gems} &nbsp; +🎲${tok}</p>
    ${extra?`<p>${extra}</p>`:''}
    <div class="pull">
      <button id="mretry">${win?'Play again':'Retry'}</button>
      <button id="mback">Back to map</button>
    </div>`;

  $('#modal').style.display='grid';

  $('#mretry').onclick=()=>{
    $('#modal').style.display='none';
    startLevel(w,L);
  };

  $('#mback').onclick=()=>{
    $('#modal').style.display='none';
    B=null;
    show('play');
  };

  $('#mback').focus();
}

/* Main animation loop */
let lt=performance.now(),ui=0;

function loop(now) {
  const raw=Math.min(.05,(now-lt)/1000);
  lt=now;

  if(B&&view==='battle') {
    if(!B.paused&&!B.over) {
      for(let i=0;i<B.speed&&B&&!B.over;i++)
        update(raw);
    }

    if(B) {
      draw();
      if((ui+=raw)>.25) {
        ui=0;
        if(B.selH)info();
      }
    }
  }

  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
cur();
renderPlay();
}
