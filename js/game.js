{
const $=s=>document.querySelector(s);
/* ---------------- CODES (Settings > Codes) ----------------
   Add a code: one line, NAME:{gems:N, tok:N}. Players type it in any case (release = RELEASE);
   each save can use a code once. tok = reroll tokens. Remove a line to switch a code off. */
const CODES={
  RELEASE:{gems:100},
  NAMEK:{gems:250,tok:5},
};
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
            attack = how the hero fights in code (coin, shoot, beam, brawl, lob, oneshot, wall)
            os = a one-shot hero's move (step 2.12): blast (3x3 after a charge) or counter (waits, then one-shots the first villain close by)
            art = a stand-in hero borrows this hero's sprite, unchanged, until its own art arrives
            img = the owner's sprite for this hero, from js/sprites-w1.js (built from assets/heroes by tools/build_sprites.py)
            story = a Legacy-only hero: unlocked by clearing a level, never summoned
            move, tag = the special move's name and tag on its banner (step 2.7)
   Villains: tier = grunt, heavy or boss; weak = the element that hits it for WEAK x damage (step 2.6)
   Worlds:  foes (grunt, mid, heavy), boss, hpm (world health boost), soon = shown but not playable yet,
            levels: waves = each wave's villains (id -> count), hp = level health boost, safe = used lane guards come back (learning levels),
            ch = challenge level (noGuard: no lane guards, slots: team size, ban: heroes not allowed, coins: starting yen, sky: seconds between sky cash), boss = boss shows in the final wave,
                    unlock = the Legacy hero this level unlocks on its first clear
   Legacy (fair side): heroes are unlocked by playing (LEGACY_START, then each level's unlock),
            used at base stats, and stay usable in every later world. Summoned heroes, stars
            and traits belong to the summon side (save.own / save.load) and never enter Legacy. */
const HEROES={
  penny:{n:'Bulma',t:'Capsule Corp Genius',img:'heroes/Chibi Bulma Ready for Battle',w:1,rar:'R',cost:80,cd:7,hp:420,role:'money',element:null,attack:'coin',make:50,every:16,d:'Capsule Corp gadgets make yen: +50 every 16s',look:{hair:'#168bd0',style:'bob',outfit:'#f4f7ff',accent:'#e8453c',pants:'#168bd0',item:'coin'}},
  ren:{n:'Krillin',t:'Turtle School Fighter',img:'heroes/krillin',w:1,rar:'R',cost:80,cd:7,hp:900,role:'brawler',element:null,attack:'brawl',dmg:48,rate:1.0,range:2.4,d:'Rushes nearby villains with fast martial-arts punches',look:{hair:'#17121a',style:'spiky',outfit:'#c92d32',accent:'#f2c23b',pants:'#315fb0',item:'fists'}},
  tetsu:{n:'Goku',t:'Saiyan Hero',img:'heroes/goku',w:1,rar:'R',cost:100,cd:15,hp:650,role:'area',element:null,attack:'beam',dmg:55,rate:3,ult:28,ultX:2.5,move:'Spirit Bomb',tag:'AOE',fxc:'#7cc8ff',d:'Kamehameha hits the whole lane; a Spirit Bomb every 28s hits every villain',look:{hair:'#f4f1ff',style:'spiky',outfit:'#20172c',accent:'#7650a8',pants:'#20172c',item:'staff'}},
  vegeta:{n:'Vegeta',t:'Saiyan Prince',w:1,rar:'R',cost:100,cd:7,hp:300,role:'shooter',element:null,attack:'shoot',dmg:24,rate:1.4,pc:'#8fd8ff',img:'heroes/vegeta',story:1,d:'Rapid ki blasts down his lane'},
  gohan:{n:'Gohan',t:'Super Saiyan 2',w:1,rar:'E',cost:150,cd:7,hp:300,role:'shooter',element:'lightning',attack:'shoot',dmg:28,rate:1.4,pc:'#ffe066',img:'heroes/gohan-ss2',story:1,d:'Lightning ki shots that jump to nearby villains and can stun'},
  yuki:{n:'Yuki',t:'Frost Maiden',w:1,rar:'E',cost:175,cd:7,hp:300,role:'slow',element:'ice',attack:'shoot',dmg:16,rate:1.4,pc:'#bfe9ff',slow:1,d:'Frost charms that slow foes by half',look:{hair:'#bfe9ff',style:'long',outfit:'#f4f7ff',accent:'#5fa8e8',pants:'#dfe9f8',item:'fan'}},
  piccolo:{n:'Piccolo',t:'Namekian Warrior',w:1,rar:'E',cost:200,cd:8,hp:300,role:'lobber',element:null,attack:'lob',dmg:50,rate:2.6,fxc:'#c8f560',img:'heroes/piccolo',story:1,d:'Hellzone Grenade: ki blasts arc over shields and splash nearby lanes'},
  chiaotzu:{n:'Chiaotzu',t:'Crane School Psychic',w:1,rar:'E',cost:150,cd:30,hp:9999,role:'oneshot',element:null,attack:'oneshot',os:'blast',dmg:1500,img:'heroes/chiaotzu',story:1,d:'Self-destruct: one-use blast hitting a 3×3 area'},
  // World 1 only uses mechanics that match the show: no element for
  // Tien (no ice powers), Android 16 (not wind) or Chiaotzu (a plain explosion, no burn); Gohan keeps SS2 lightning.
  tien:{n:'Tien',t:'Triclops Fighter',w:1,rar:'E',cost:175,cd:7,hp:300,role:'shooter',element:null,attack:'shoot',dmg:75,rate:3,pc:'#ffe9a8',ps:1.5,muz:'tri',img:'heroes/tien',story:1,d:'Tri-Beam: a slow, heavy blast down his lane'},
  a16:{n:'Android 16',t:'Gentle Giant',w:1,rar:'R',cost:125,cd:20,hp:3400,role:'wall',element:null,attack:'wall',img:'heroes/android-16',story:1,d:'The toughest wall: villains have to chew through him'},
  bakuha:{n:'Bakuha',t:'Blast Bomber',w:1,rar:'E',cost:150,cd:30,hp:9999,role:'oneshot',element:'fire',attack:'oneshot',os:'blast',dmg:900,d:'One-use blast hitting a 3×3 area',look:{hair:'#ff5a2a',style:'spiky',outfit:'#3d2b2b',accent:'#ffd54a',pants:'#2a1f1f',item:'bomb'}},
  jin:{n:'Jin',t:'Counter Monk',w:1,rar:'E',cost:75,cd:25,hp:9999,role:'oneshot',element:null,attack:'oneshot',os:'counter',dmg:3000,art:'ren',d:'Waits in a counter stance, then one-shots the first villain that comes close',look:{}},
  akane:{n:'Akane',t:'Crimson Mask Sorceress',w:1,rar:'M',cost:300,cd:15,hp:500,role:'area',element:'curse',attack:'beam',dmg:65,rate:3,ult:25,move:'Crimson Field',tag:'AOE',d:'Beam hits the whole lane; Domain every 25s hits every foe',look:{hair:'#d22a4a',style:'long',face:'mask',outfit:'#1d1730',accent:'#e8453c',pants:'#151024',item:'staff'}},
  goldie:{n:'Goldie',t:'Treasure Navigator',w:2,rar:'E',cost:75,cd:7,hp:300,role:'money',element:null,attack:'coin',make:50,every:12,d:'Finds treasure: +50 every 12s',look:{hair:'#ffd54a',style:'tricorn',outfit:'#2f6fa8',accent:'#ffd54a',pants:'#1f3a6b',item:'coin'}},
  rook:{n:'Rook',t:'Deckhand Gunner',w:2,rar:'R',cost:175,cd:7,hp:300,role:'shooter',element:null,attack:'shoot',dmg:12,rate:.55,pc:'#ffd54a',d:'Rapid-fire flintlock',look:{hair:'#8a5a34',style:'bandana',band:'#2f6fa8',outfit:'#e9e4d4',accent:'#2f6fa8',pants:'#3b3b46',item:'gun'}},
  gus:{n:'Gus',t:'Anchor Brute',w:2,rar:'R',cost:125,cd:20,hp:3400,role:'wall',element:'wind',attack:'wall',d:'Toughest wall; sometimes knocks foes back',look:{hair:'#3b2a1f',style:'bandana',band:'#8b97a5',skin:'#d9a37a',outfit:'#4b5a6b',accent:'#c7d0db',pants:'#2e3540',item:'anchor'}},
  mae:{n:'Mae',t:'Mortar Gunner',w:2,rar:'E',cost:250,cd:8,hp:300,role:'lobber',element:null,attack:'lob',dmg:50,rate:2.6,d:'Lobs shells that splash nearby lanes',look:{hair:'#ff6f61',style:'bun',outfit:'#3a5a40',accent:'#d9b26f',pants:'#2b3f2e',item:'cannon'}},
  ruffo:{n:'Ruffo',t:'Storm Brawler',w:2,rar:'M',cost:225,cd:10,hp:1100,role:'shooter',element:'lightning',attack:'brawl',dmg:70,rate:.8,range:2.6,d:'Close-range storm punches, tanky',look:{hair:'#2fd0b0',style:'bandana',band:'#ff8a1c',outfit:'#7a4e2c',accent:'#ff8a1c',pants:'#3b2a1f',item:'fists',gaunt:'#c7d0db'}},
};
const FOES={
  blob:{n:'Frieza Soldier',img:'villains/frieza-soldier',hp:110,spd:26,dmg:20,tier:'grunt',look:{skin:'#9be86b',style:'none',eye:'#1b1426',outfit:'#6bc24f',noLegs:1}},
  crawler:{n:'Appule',img:'villains/appule',hp:300,spd:15,dmg:40,tier:'grunt',look:{skin:'#b48cff',style:'none',face:'four',eye:'#ffd54a',horns:1,hornC:'#e7d6ff',outfit:'#4b2f8a',accent:'#7dff9a',pants:'#2a1f4a',item:'ray'}},
  hulk:{n:'Nappa',img:'villains/nappa',hp:850,spd:10,dmg:50,tier:'heavy',look:{skin:'#5fa38f',style:'none',eye:'#ff4f6d',outfit:'#7b8794',accent:'#ffd54a',pants:'#4b5663',item:'club'}},
  // Step 2.10 types. A villain still waiting for art has `art`: it names the villain whose sprite they borrow,
  // unchanged. armor = extra health that soaks every hit first, then breaks off. shield = held in front: soaks
  // straight hits (shots, beams, punches) but not lobs, bombs, burns, lightning jumps or special moves.
  trooper:{n:'Cui',img:'villains/cui',hp:300,armor:370,spd:15,dmg:40,tier:'grunt',kind:'Armor'},
  elite:{n:'Zarbon',img:'villains/zarbon',bare:'villains/zarbon-bare',hp:300,armor:1100,spd:15,dmg:40,tier:'grunt',kind:'Heavy armor'},
  scout:{n:'Burter',img:'villains/burter',hp:190,spd:44,dmg:20,tier:'grunt',kind:'Fast'},
  shield:{n:'Android 19',img:'villains/android-19',bare:'villains/android-19-bare',hp:300,shield:800,shieldVs:['shoot','beam','lob'],spd:13,dmg:40,tier:'grunt',kind:'Shield'},
  // Step 2.11 types. fly = passes over heroes without stopping; punches and lobs can't reach it.
  // dig = travels underground where nothing can hit it, pops up at the far left, then walks right into heroes
  // from behind. heal = every 4 s heals nearby villains. rally = villains near it move faster.
  drone:{n:'Cell Jr.',img:'villains/cell-jr',hp:160,spd:20,dmg:0,tier:'grunt',kind:'Flying',fly:1},
  burrower:{n:'Saibaman',img:'villains/saibaman',hp:300,spd:15,dmg:40,tier:'grunt',kind:'Digger',dig:1},
  medic:{n:'Field Medic',art:'crawler',hp:260,spd:13,dmg:20,tier:'grunt',kind:'Healer',weak:'curse',heal:1},   // not in World 1 (no DBZ villain heals); kept for a later world
  // Babidi (1-6, 1-7): physically feeble, but his Majin mark makes villains near him move faster (the rally rule).
  babidi:{n:'Babidi',img:'villains/babidi',hp:220,spd:12,dmg:15,tier:'grunt',kind:'Majin mark',rally:1},
  captain:{n:'Captain Ginyu',img:'villains/ginyu',hp:700,spd:10,dmg:50,tier:'heavy',kind:'Rallies allies',rally:1},
  // Step 2.13 heavies (Raditz and Majin Buu, drawn bigger). smash = instead of biting,
  // winds up for `wind` s, then smashes the hero in front for `hit` damage every `every` s, shaking the screen.
  // regen = heals this share of its health per second after 3 s without being hit.
  brute:{n:'Raditz',img:'villains/raditz',hp:1800,spd:12,dmg:0,tier:'heavy',kind:'Smasher',smash:{hit:700,every:2.6,wind:.7}},
  glutton:{n:'Majin Buu',img:'villains/fat-buu',hp:3200,spd:7,dmg:0,tier:'heavy',kind:'Smasher, regrows',smash:{hit:2000,every:3.6,wind:.9},regen:.02},
  // Step 2.14 Frieza (World 1 boss). phases = forms, each starting at a share of his health (at); the boss bar
  // has a line at each one. Crossing a line: he stops, can't be hurt for a moment, and turns into the next form.
  // Big hits can't skip a form. wide = every lane's heroes can hit him; hover = floats; hold = stays in the
  // last column instead of walking; rage = moves faster.
  // size = the boss boost on top of the form's own size class (2026-12-19, with the villain pupil pictures: second
  // form XL, third L, final M, so one shared 1.4 keeps the third and final forms about as tall as before and makes
  // the second the tallest).
  // Step 2.15 attacks, per form: beam = every `every` s a lane flashes red for 1.2 s (he stands still), then a
  // Death Beam hits every hero in that lane in front of him for `dmg`; afterwards he is open for 2.5 s and takes
  // double damage. freeze = every `every` s his telekinesis holds one hero for `t` s; it can't act.
  frieza:{n:'Frieza',img:'villains/frieza-pod',hp:12000,spd:5,dmg:300,tier:'boss',phases:[
    {at:1,img:'villains/frieza-pod',n:'Frieza · Hover Pod',size:1.5,wide:1,hover:1,hold:1,beam:{every:9,dmg:150}},
    {at:.8,img:'villains/frieza-2',n:'Frieza · Second Form',size:1.4,say:'THIS ISN\'T EVEN MY FINAL FORM!',beam:{every:8,dmg:200}},
    {at:.6,img:'villains/frieza-3',n:'Frieza · Third Form',size:1.4,say:'BEHOLD MY THIRD FORM!',beam:{every:8,dmg:200},freeze:{every:12,t:4}},
    {at:.4,img:'villains/frieza-4-chill',n:'Frieza · Final Form',size:1.4,say:'MY FINAL FORM!',beam:{every:7,dmg:250},freeze:{every:10,t:4}},
    {at:.15,img:'villains/frieza-4-distraught',n:'Frieza · Last Stand',size:1.4,rage:1,say:'I\'LL DESTROY YOU ALL!',beam:{every:5,dmg:300},freeze:{every:8,t:5}}]},
  zorvax:{n:'Overmind Zorvax',hp:9000,spd:5,dmg:300,tier:'boss',weak:'fire',look:{skin:'#7a5cff',hair:'#2a1f4a',style:'long',face:'four',eye:'#ffd54a',horns:1,hornC:'#e7d6ff',outfit:'#2a1f4a',accent:'#7dff9a',pants:'#1a1330',item:'staff'}},
};
/* Worlds and their levels, as data (step 2.4).
   Each level's waves are written out: one object per wave, villain id -> how many. The last wave is the
   final wave; a boss level adds the world's boss to it. Villains come in an even mix in the order listed,
   each in a random lane. hp = villain health multiplier. unlock = the Legacy hero won on first clear
   (levels 1-4 to 1-6 use stand-in heroes until step 2.8 adds the real World 1 heroes).
   Levels 1-1 to 1-3 match the average size and mix of the old random waves; 2.17 tunes the rest.
   diff = the difficulty shown on the world select (1-5 skulls). island = the owner's island picture for the world
   select, once there is one (until then it shows a stand-in, see renderWorlds); World 1's is the owner's ChatGPT Namek
   island (2026-12-20, the second one they made, copied unchanged); World 2's their ChatGPT Marineford island (the third
   version, copied unchanged); World 3's their skull-hill farm island. zoom = how much bigger the world select draws
   that island (only its picture's size on screen, the picture unchanged): Marineford's picture leaves more empty
   space around the island than the others do, so 1.1 makes it look the same size as them. */
const WORLDS=[
  {id:1,n:'Alien Planet',sub:'Planet Namek. Frieza\'s army has landed to hunt the Dragon Balls.',foes:['blob','crawler','hulk'],boss:'frieza',hpm:1,diff:1,island:'assets/worlds/island-1.webp',
    levels:[
      {hp:1,safe:1,unlock:'vegeta',waves:[
        {blob:3,crawler:1},{blob:4,crawler:2},{blob:4,crawler:3,hulk:1},{blob:6,crawler:5,hulk:4}]},
      {hp:1.15,safe:1,unlock:'gohan',waves:[
        {blob:3,crawler:2},{blob:4,crawler:3},{blob:4,crawler:3,hulk:2},{blob:4,crawler:4,hulk:3},{blob:6,crawler:6,hulk:8}]},
      {hp:1.3,unlock:'piccolo',waves:[
        {blob:3,crawler:3},{blob:4,crawler:3,hulk:1},{blob:4,crawler:2,trooper:1,hulk:3},{blob:4,crawler:3,trooper:1,hulk:4},{blob:4,crawler:3,trooper:1,hulk:6},{blob:6,crawler:4,trooper:2,hulk:12}]},
      // Challenge (PvZ 2-style special level): no lane guards, one villain through and the village falls.
      {hp:1.3,ch:{n:'Protect the Village',d:'No lane guards: if one villain gets through, the village falls. Start with 250 yen.',noGuard:1,coins:250},waves:[
        {blob:2,crawler:1},{blob:3,crawler:3,hulk:1},{blob:3,scout:1,crawler:2,hulk:2},{blob:4,crawler:3,trooper:1,hulk:3},{blob:4,scout:1,crawler:3,trooper:1,hulk:7}]},
      {hp:1.4,unlock:'tien',waves:[
        {blob:4,crawler:2},{blob:3,scout:1,crawler:3,hulk:1},{blob:3,scout:1,crawler:3,trooper:1,hulk:2},{blob:3,scout:1,crawler:3,trooper:1,hulk:4,drone:1},{blob:4,scout:1,crawler:3,trooper:1,hulk:5},{blob:6,scout:2,crawler:5,trooper:2,hulk:10,drone:2}]},
      {hp:1.45,unlock:'a16',waves:[
        {blob:4,crawler:3},{blob:3,scout:1,crawler:3,hulk:2},{blob:3,scout:1,crawler:3,shield:1,hulk:3,drone:1},{blob:3,scout:1,crawler:3,trooper:1,hulk:4,burrower:1},{blob:4,scout:1,crawler:2,trooper:1,shield:1,hulk:5},{blob:4,scout:1,crawler:3,trooper:1,shield:1,hulk:6,drone:1,burrower:1},{blob:6,scout:2,crawler:4,trooper:2,shield:2,hulk:11,drone:2,burrower:2}]},
      // Challenge: a team of at most three heroes.
      {hp:1.6,ch:{n:'Three Warriors',d:'Only 3 heroes in your team for this fight.',slots:3},waves:[
        {blob:3,crawler:2},{blob:3,crawler:3,hulk:1},{blob:3,scout:1,crawler:3,hulk:2},{blob:3,crawler:2,trooper:1,shield:1,hulk:3},{blob:4,scout:1,crawler:3,trooper:1,hulk:4,drone:1},{blob:4,scout:1,crawler:3,trooper:1,hulk:5,drone:1,burrower:1},{blob:5,scout:2,crawler:4,trooper:2,shield:1,hulk:9,drone:2,brute:1}]},
      {hp:1.55,unlock:'chiaotzu',waves:[
        {blob:4,crawler:3,hulk:1},{blob:3,scout:1,crawler:3,trooper:1,hulk:2},{blob:4,scout:1,crawler:3,shield:1,elite:1,hulk:3},{blob:4,scout:1,crawler:2,trooper:1,shield:1,hulk:5,drone:1,burrower:1,babidi:1},{blob:4,scout:1,crawler:3,trooper:1,elite:1,hulk:6,brute:1},{blob:4,scout:1,crawler:3,trooper:1,shield:1,elite:1,hulk:7,drone:1,burrower:1,babidi:1},{blob:6,scout:2,crawler:5,trooper:2,shield:2,elite:1,hulk:12,drone:2,burrower:2,brute:2,babidi:2}]},
      // Challenge: Ginyu Force raid. No Bulma; extra starting yen and faster sky cash instead.
      {hp:1.45,ch:{n:'Ginyu Force Raid',d:'Bulma sits this one out: start with 350 yen, and cash falls from the sky a bit faster.',ban:['penny'],coins:350,sky:14},waves:[
        {blob:3,crawler:2,scout:1},{blob:3,scout:2,crawler:2,hulk:2},{blob:3,scout:2,crawler:2,trooper:1,hulk:3,captain:1},{blob:3,scout:2,crawler:3,elite:1,hulk:4,babidi:1},{blob:4,scout:2,crawler:3,trooper:1,elite:1,hulk:5,brute:1},{blob:5,scout:3,crawler:4,trooper:2,elite:1,hulk:9,captain:2,brute:1,babidi:1}]},
      {hp:1.4,boss:1,waves:[
        {blob:4,crawler:3,hulk:1},{blob:3,scout:1,crawler:3,trooper:1,hulk:2,drone:1},{blob:4,scout:1,crawler:2,trooper:1,shield:1,hulk:4,burrower:1,brute:1,babidi:1},{blob:4,scout:1,crawler:4,elite:1,shield:1,hulk:5,captain:1},{blob:4,scout:1,crawler:3,trooper:1,elite:1,hulk:6,drone:1,burrower:1,brute:1,glutton:1,babidi:1},{blob:4,scout:2,crawler:3,trooper:1,shield:1,elite:1,hulk:7,captain:1,brute:1},{blob:6,scout:2,crawler:6,trooper:2,shield:2,elite:1,hulk:12,drone:2,burrower:2,captain:2,brute:2,glutton:2,babidi:2}]},
    ]},
  // World 2 will be Marineford (One Piece). Only its island exists so far (owner: "put it in for now", 2026-12-20),
  // so it shows "coming soon".
  {id:2,n:'Marineford',sub:'The great war at the navy fortress.',diff:2,soon:1,island:'assets/worlds/island-2.webp',zoom:1.1,foes:[],levels:[]},
  // World 3 will be Leaf Kingdom (Black Clover; name: owner, 2026-12-20). Only its island exists so far, so it shows "coming soon".
  {id:3,n:'Leaf Kingdom',sub:'A farming village under a giant demon skull.',diff:3,soon:1,island:'assets/worlds/island-3.webp',foes:[],levels:[]},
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
// Summon banners (owner, 2026-12-20): not tied to worlds. "lim" is the limited banner (the newest heroes; a limited
// hero is on no other banner), "std" the standard one. pool: who you can get, per rarity; a rarity left out means
// every summon hero of it that isn't limited. show: who stands in the banner's picture (5-star big, 4-stars beside).
const SUMMON_HEROES=['penny','ren','tetsu','yuki','bakuha','jin','akane','rook','gus','goldie','mae','ruffo'];   // Legacy story heroes stay off the summon side (owner, 2026-12-17)
const BANNERS={
  lim:{n:'Crimson Mask',kind:'Limited',limited:['akane'],pool:{M:['akane'],E:['yuki','bakuha','jin']},show:{M:['akane'],E:['yuki','bakuha','jin']},
    line:'Akane is only on this banner. Yuki, Bakuha and Jin are its 4★ heroes.'},
  std:{n:'Standard',kind:'Standard',show:{M:['ruffo'],E:['goldie','mae','yuki']},line:'Every summon hero that isn\'t limited, always here.'}
};
const LIMITED=Object.values(BANNERS).flatMap(B=>B.limited||[]);
function bannerPool(b){const B=BANNERS[b],P={};for(const r of ['R','E','M'])P[r]=B.pool?.[r]||SUMMON_HEROES.filter(id=>HEROES[id].rar===r&&!LIMITED.includes(id));return P}
const STARS={R:3,E:4,M:5},PITY4=10;   // rarity in stars; a 4-star or better at least every PITY4 pulls
const ODDS={R:74.8,E:25,M:.2},PITY=2500,RCOL={R:'#5fa8e8',E:'#b36bff',M:'#ffc93c'},RN={R:'Rare',E:'Epic',M:'Mythic'};

/* ---------------- art cache ---------------- */
const SPR={},IMG={},FSPR={};
for(const id in HEROES)if(!HEROES[id].art&&!HEROES[id].img){SPR[id]=sprite(HEROES[id].look,4);IMG[id]=sprite(HEROES[id].look,6).toDataURL()}
// Custom uploaded pixel-art PNGs replace the procedural starter portraits.
for(const id in CUSTOM_HERO_PNG){
  const data='data:image/png;base64,'+CUSTOM_HERO_PNG[id];IMG[id]=data;
  const canvas=document.createElement('canvas');canvas.width=96;canvas.height=110;SPR[id]=canvas;
  const img=new Image();img.onload=()=>{const g=canvas.getContext('2d');g.imageSmoothingEnabled=false;g.clearRect(0,0,96,110);g.drawImage(img,0,0,96,110)};img.src=data;
}
for(const id in HEROES)if(HEROES[id].art){SPR[id]=SPR[HEROES[id].art];IMG[id]=IMG[HEROES[id].art]}   // stand-ins share the art, untouched
// The owner's sprites (js/sprites-w1.js): drawn unchanged, feet on the bottom edge of a 120 x 112 box.
// Stand-ins above keep the art they borrowed (Jin keeps the old Ren sprite).
// a villain picture's leg split for the walk (js/walk-rigs.js), or null when it doesn't walk
const walkRig=key=>typeof WALK_RIG!=='undefined'&&key&&WALK_RIG[key]||null;
function pngSprite(b64,k=1,key,walk,stride){
  // an XL character (128 px) gets a taller box; everyone else keeps 120 x 112. The PNG's height is read from its header.
  // k = how many real pixels per game pixel (3 for the Sharp look's sprites): the box grows k times, c.k remembers it.
  // key = the picture's name, for villains: c.wr is its leg split when it walks. A walking villain's box is 8 game pixels
  // wider on each side (empty), so a foot at full stride never runs off its edge; drawUnit places it by the picture, not the box.
  // walk = its frame-by-frame walk (SPRITE_WALK), if it has one: c.wf holds the frames and the cut-up walk is not used.
  // stride = how far one cycle of those frames carries it, as a share of its standing height (SPRITE_STRIDE), or none.
  const head=atob(b64.slice(0,32)),ph=(head.charCodeAt(20)<<24|head.charCodeAt(21)<<16|head.charCodeAt(22)<<8|head.charCodeAt(23))>>>0;
  const c=document.createElement('canvas');c.k=k;c.wr=walk?null:walkRig(key);c.width=(120+(c.wr?16:0))*k;c.height=Math.max(112*k,ph||0);
  const img=new Image();img.onload=()=>{const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(img,Math.round((c.width-img.width)/2),c.height-img.height)};img.src='data:image/png;base64,'+b64;
  c.ws=walk&&stride||0;
  if(walk)c.wf=walk.map(b=>{   // each frame: same box as the standing picture, feet on its bottom edge, placed by it (.base)
    const w=document.createElement('canvas');w.k=k;w.base=c;w.width=c.width;w.height=c.height;
    const im=new Image();im.onload=()=>{const g=w.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(im,Math.round((w.width-im.width)/2),w.height-im.height)};im.src='data:image/png;base64,'+b;
    return w;
  });
  return c;
}
/* LOOK (2026-12-16): 'sharp' draws the battle at the screen's real pixel size from 3x sprites (js/sprites-w1-hd.js);
   'classic' is the old way: a 1280 x 720 canvas stretched by the browser, 1x sprites. The player switches with the
   Look button or the V key; the choice is saved. */
const LOOK_KEY='ahvv-look';
let SHARP=localStorage.getItem(LOOK_KEY)!=='classic'&&typeof SPRITE_PNG_HD!=='undefined';
/* SETTINGS (2026-12-17): the player's sound, graphics and gameplay choices. Kept apart from the game save, so dev
   mode and the real game share them; gems and redeemed codes stay in the game save (save.codes). */
const SET_KEY='ahvv-settings';
const SET_DEF={masterOn:1,masterVol:100,musicOn:1,musicVol:70,sfxOn:1,sfxVol:80,
  effects:'high',shake:1,dmgNums:1,lowDetail:0,placeTiles:1,showRange:1,speed:1,autoPause:1,skipSummon:0,fullscreen:1};
const SET=Object.assign({},SET_DEF);
try{Object.assign(SET,JSON.parse(localStorage.getItem(SET_KEY))||{})}catch(e){}
const saveSet=()=>{try{localStorage.setItem(SET_KEY,JSON.stringify(SET))}catch(e){}};
const HIRES=()=>SHARP&&!SET.lowDetail;   // Low detail mode draws the way the Classic look does
const STANDIN=[];
function loadSprites(){
  const P=HIRES()?SPRITE_PNG_HD:SPRITE_PNG,k=HIRES()?3:1;
  const WK=(HIRES()?typeof SPRITE_WALK_HD!=='undefined'&&SPRITE_WALK_HD:typeof SPRITE_WALK!=='undefined'&&SPRITE_WALK)||{};   // frame-by-frame walks
  const ST=(HIRES()?typeof SPRITE_STRIDE_HD!=='undefined'&&SPRITE_STRIDE_HD:typeof SPRITE_STRIDE!=='undefined'&&SPRITE_STRIDE)||{};   // their strides
  for(const id in HEROES){const p=HEROES[id].img&&P[HEROES[id].img];if(p){SPR[id]=pngSprite(p,k);IMG[id]='data:image/png;base64,'+SPRITE_PNG[HEROES[id].img]}}
  for(const id in FOES){const p=FOES[id].img&&P[FOES[id].img];if(p)FSPR[id]=pngSprite(p,k,FOES[id].img,WK[FOES[id].img],ST[FOES[id].img])}
  // bare = the owner's picture once the armor or shield has broken (Zarbon's monster form, Android 19's broken palms)
  for(const id in FOES){const p=FOES[id].bare&&P[FOES[id].bare];if(p)FSPR[id+':bare']=pngSprite(p,k,FOES[id].bare,WK[FOES[id].bare],ST[FOES[id].bare])}
  // a boss's forms (phases): FSPR['frieza#2'] = the third form
  for(const id in FOES)(FOES[id].phases||[]).forEach((P2,i)=>{const p=P[P2.img];FSPR[id+'#'+i]=p?pngSprite(p,k,P2.img,WK[P2.img],ST[P2.img]):FSPR[id]});
  STANDIN.forEach(id=>FSPR[id]=FSPR[FOES[id].art]);
}
loadSprites();
const fspr=(id,bare)=>bare&&FSPR[id+':bare']||FSPR[id];
const foeSpr=f=>f.ph!=null?FSPR[f.id+'#'+f.ph]:fspr(f.id,f.bare);
for(const id in FOES)if(!FOES[id].art&&!FSPR[id])FSPR[id]=sprite(FOES[id].look,FOES[id].boss?7:4,true);
for(const id in FOES)if(FOES[id].art&&!FSPR[id]){FSPR[id]=FSPR[FOES[id].art];STANDIN.push(id)}   // stand-ins share the art, untouched, until their own PNG is built in

/* ---------------- save ---------------- */
/* Dev mode: open index.html?dev (or dev.html). It keeps its own save, so the real one is never touched, and
   every time it opens it unlocks every Legacy level and Legacy hero and tops gems and tokens right up. */
const DEV=/[?&]dev(=|&|$)/.test(location.search);
const KEY=DEV?'chibi-lane-save-dev':'chibi-lane-save-v2';
const DEF={gems:500,tok:10,own:{penny:{s:1},ren:{s:1},tetsu:{s:1}},load:['penny','ren','tetsu'],pity:{1:0,2:0},bp:{}};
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
if(!save.legacy.up)save.legacy.up={};   // step 2.16b: Legacy heroes upgraded with gems, e.g. {tetsu:1}
/* World 1 grew from 7 to 10 levels (challenge levels at 4, 7 and 9): move old progress and stars
   to the new numbers, e.g. old 1-4 (Tien) is now 1-5, old 1-7 (Frieza) is now 1-10. */
if(!save.legacy.w1x10){
  const to=[0,1,2,3,5,6,8,10],P=save.legacy.prog,S=save.legacy.stars,old={};
  if(P[1]>0&&P[1]<to.length)P[1]=to[P[1]];
  for(let L=1;L<=7;L++)if(S['1-'+L]!=null){old[L]=S['1-'+L];delete S['1-'+L]}
  for(const L in old)S['1-'+to[L]]=old[L];
  save.legacy.w1x10=1;
}
if(DEV){
  save.gems=Math.max(save.gems,999999);save.tok=Math.max(save.tok,9999);
  save.legacy.own={};for(const id of LEGACY_START)save.legacy.own[id]=1;   // exactly the current Legacy heroes
  for(const W of WORLDS){save.legacy.prog[W.id]=W.levels.length;W.levels.forEach(lv=>{if(lv.unlock)save.legacy.own[lv.unlock]=1})}
  const tag=document.createElement('button');tag.id='devTag';tag.textContent='DEV MODE';tag.title='Dev mode: separate save, everything unlocked. Click to reset the dev save.';
  tag.onclick=()=>{if(confirm('Reset the dev save? (Your real save is not touched.)')){localStorage.removeItem(KEY);location.reload()}};
  document.body.appendChild(tag);
  save.legacy.load=save.legacy.load.filter(id=>save.legacy.own[id]);if(!save.legacy.load.length)save.legacy.load=Object.keys(save.legacy.own).slice(0,6);
}
if(!(save.tix>=0))save.tix=0;
if(!save.bp)save.bp={};for(const b in BANNERS)save.bp[b]=Object.assign({m:0,e:0},save.bp[b]);   // each banner's pity: pulls since its last 5-star (m) and since the last 4-star or better (e)   // summon tickets (Phase UI): one pays for a x1 pull on any open banner
const LG=save.legacy;   // shorthand for the Legacy part of the save
const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify(save))}catch(e){}};
persist();   // store a converted save straight away
function cur(){$('#gems').textContent='💎 '+save.gems;$('#toks').textContent='🎲 '+save.tok;
  const mg=$('#mGems'),mt=$('#mToks');
  if(mg && mg.closest('.vs-home'))return window.AHVVDuels.amounts(save.gems,save.tok);
  if(mg){mg.textContent='💎 '+save.gems;mt.textContent='🎲 '+save.tok}}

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
const WORLD_GRID={1:GRID_W1};
/* Character size on the board, per world (sprite pixels -> game pixels).
   The owner's rule (2026-12-16): a character's SIZE CLASS decides how big it is, not whether it's a hero or
   a villain. So heroes and villains share one scale, and an M hero stands as tall as an M villain; L is
   taller, XS smaller (class heights: tools/build_sprites.py). World 1's rows are about 103 px tall, so M
   (100 px sprites x 1.15 = 115 px) stands a little over one row, heads just reaching the row above. */
const UNIT_SCALES={1:{hero:1.15,foe:1.15}};
let UNIT=UNIT_SCALES[1];
const unitScale=(r,foe)=>RG[r].s*(foe?UNIT.foe*(+foe||1):UNIT.hero);   // foe may be a size, e.g. 1.3 for a bigger heavy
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
setGrid(GRID_W1);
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
const BG={1:ALIEN_BOARD},BGURL={1:ALIEN_BOARD_DATA};   // a world with no board art yet has none here
// The owner's crisp redraw of a board (same tiles and HUD frames in the same places): used by the Sharp look;
// the Classic look keeps the original, so V compares them. A world with no crisp board uses its original in both.
const BG_SHARP={1:Object.assign(new Image(),{src:'assets/world1-board-crisp-2.png'})};
const boardImg=w=>{const c=BG_SHARP[w];return HIRES()&&c&&c.complete&&c.naturalWidth?c:BG[w]};

/* ---------------- views ---------------- */
let view='menu';
function show(v){
  if(v!=='menu')window.AHVVDuels?.leave();
  if(v==='traits'){tmTraits=true;teamSide='summon';v='team'}   // Traits is a tab in Heroes since 2026-12-20
  view=v;if(v!=='battle')playMusic('menu');document.querySelectorAll('.view').forEach(s=>s.classList.toggle('on',s.id==='v-'+v));
  scrollTo(0,0);if(v==='menu')menuBadges();
  ({worlds:renderWorlds,play:renderPlay,team:renderTeam,summon:renderSummon,index:renderIndex,pass:renderPass}[v]||(()=>{}))();
  cur();
}
// step 2.2b: no tab bar. Every screen is reached from the home menu and only leads back to it
// (its corner close button, its Menu button, or Esc). Battles return to the world list as before.
document.addEventListener('click',e=>{if(e.target.closest('.go-home'))show('menu')});
/* ---------------- full screen ----------------
   The whole page goes full screen (so pop-ups still show over the battle). Since 2026-12-20 it is always on (owner:
   "the game should always kind of be full screen"), with no button for it. Browsers only allow full screen right
   after a click or key press, so the first one (the loading screen's "press to start") turns it on, and after Esc
   (the browser's way out) the next click in the game turns it back on. Settings > Graphics > Full screen turns
   this off and on; so does F. iPhones have no full screen for web pages, so nothing happens there. */
const fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement;
function goFull(){
  if(fsEl())return;
  const d=document.documentElement,go=d.requestFullscreen||d.webkitRequestFullscreen;
  if(go)try{const p=go.call(d);if(p&&p.catch)p.catch(()=>{})}catch(e){}
}
function leaveFull(){if(fsEl())(document.exitFullscreen||document.webkitExitFullscreen).call(document)}
function toggleFullscreen(){SET.fullscreen=SET.fullscreen?0:1;saveSet();SET.fullscreen?goFull():leaveFull();if(setOpen())renderSettings()}
function fsSync(){document.body.classList.toggle('fs',!!fsEl())}
// any click in the game turns it (back) on; the Settings switches are left out so turning it off never flashes it on
document.addEventListener('click',e=>{if(SET.fullscreen&&!fsEl()&&!e.target.closest('.set-tog'))goFull()},true);
// the intro and loading screens also start on a key press
window.addEventListener('keydown',e=>{
  if(SET.fullscreen&&($('#game-image-loader')||$('#game-intro'))&&!['Tab','Shift','Control','Alt','Meta','Escape','F11'].includes(e.key))goFull();
},true);
// Look switch (Sharp / Classic): the Look button or V, at any time, even mid-battle, to compare
const lookLabel=()=>SHARP?'Look: Sharp':'Look: Classic';
function toggleLook(){
  if(typeof SPRITE_PNG_HD==='undefined')return;
  SHARP=!SHARP;localStorage.setItem(LOOK_KEY,SHARP?'sharp':'classic');loadSprites();lookSync();
}
function lookSync(){document.querySelectorAll('.look-btn').forEach(b=>{const n=[...b.childNodes].find(n=>n.nodeType===3&&n.nodeValue.trim());if(n)n.nodeValue=lookLabel()})}
lookSync();
document.addEventListener('click',e=>{if(e.target.closest('.look-btn'))toggleLook()});
document.addEventListener('keydown',e=>{
  if((e.key==='v'||e.key==='V')&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)&&!$('#game-image-loader'))toggleLook();
});
document.addEventListener('fullscreenchange',fsSync);document.addEventListener('webkitfullscreenchange',fsSync);
document.addEventListener('keydown',e=>{
  if((e.key==='f'||e.key==='F')&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)&&!$('#game-image-loader'))toggleFullscreen();
});

document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&view==='play'&&picking){setPicking(false);return}   // Esc leaves the team pick first
  if(e.key==='Escape'&&['worlds','play','team','summon','index','pass'].includes(view)&&getComputedStyle($('#modal')).display==='none'){
    e.preventDefault();view==='play'?backToWorlds():show('menu')}   // preventDefault: the menu's own Esc (below) leaves this press alone
});

/* ---------------- main menu (step 1.9; condensed 2026-12-20) ----------------
   The owner's art: background, one sheet of mode signs, and a featured hero.
   Change MENU.hero (and heroCrop) to feature a new hero each update.
   Two pages of signs on the same stage (owner, 2026-12-20): home (Play, with Game modes, Summon
   and Heroes in a row under it: owner, 2026-12-21; Play opens the Legacy worlds) and Game modes
   (Legacy, Roguelike, Infinite, Challenges, Back). The bar keeps Daily, Pass and Settings; the Index lives in Summon,
   Traits in Heroes, and full screen comes on by itself (Settings > Graphics).
   Positions are game pixels on a 1280 x 720 stage; crops are [x,y,w,h] in the image. A sign with "word" instead
   of a crop is the blank wooden sign from the UI kit with its word written on in the lettering of the Summon sign
   (Bowlby One, a free font, in the sign's colours: owner, 2026-12-20), until the owner
   draws that sign (none left since 2026-12-21). "sheet" picks the picture in signs (none = the first). The background has no title since 2026-12-20 (the owner's copy without
   it), so the signs sit in the middle of the right side. */
const MENU={
  bg:'assets/menu-bg-no-title.webp',
  hero:'assets/menu-hero.png',heroCrop:[42,7,919,1529],heroBox:{x:60,feet:700,h:520},
  signs:['assets/menu-signs-gold.webp','assets/menu-signs-gold-small.webp','assets/menu-sign-play.webp'],signsSize:[1536,1024],   // the owner's gold signs (2026-12-21): the big ones, the eight small ones, then Play and a blank spare
  plank:[758,14,750,242],   // the blank sign in assets/ui-kit.png (the screen-title plaque)
  pages:{ // go: a view to open; page: another page of signs; neither = "Coming soon"
    home:[
      {id:'play',      label:'Play',      sheet:2,crop:[95,31,1346,431],box:[590,212,560],go:'worlds',mode:'legacy'},
      {id:'modes',     label:'Game modes',sheet:1,crop:[52,24,670,219], box:[485,440,245],page:'modes'},
      {id:'summon',    label:'Summon',    sheet:1,crop:[820,24,670,219],box:[748,440,245],go:'summon'},
      {id:'heroes',    label:'Heroes',    sheet:1,crop:[52,280,670,219],box:[1010,440,245],go:'team'},
    ],
    modes:[
      {id:'legacy',    label:'Legacy',    crop:[95,537,1346,428],box:[735,122,490],go:'worlds',mode:'legacy'},
      {id:'story',     label:'Story',     sheet:1,crop:[820,280,670,219],box:[720,298,245],go:'worlds',mode:'story'},
      {id:'roguelike', label:'Roguelike', sheet:1,crop:[52,536,670,219], box:[975,298,245]},
      {id:'infinite',  label:'Infinite',  sheet:1,crop:[820,536,670,219],box:[720,400,245]},
      {id:'challenges',label:'Challenges',sheet:1,crop:[52,792,670,219], box:[975,400,245]},
      {id:'back',      label:'Back',      sheet:1,crop:[820,792,670,219],box:[857,502,245],page:'home'},
    ],
  },
  bar:{x:330,y:620,w:890,h:60},
};
let menuPage='home';
const pct=(v,of)=>(v/of*100).toFixed(3)+'%';
const menuBox=(x,y,bw,bh)=>`left:${pct(x,1280)};top:${pct(y,720)};width:${pct(bw,1280)};height:${pct(bh,720)}`;
function cropHTML(src,[cx,cy,cw,ch],[iw,ih]){ // shows only the [cx,cy,cw,ch] part of the image, scaled to fill its box
  return `<span class="menu-crop" style="inset:0"><img src="${src}" alt="" draggable="false" style="width:${pct(iw,cw)};left:-${pct(cx,cw)};top:-${pct(cy,ch)}"></span>`;
}
function menuSignsHTML(){
  const M=MENU;
  return M.pages[menuPage].map(m=>{
    const [,,cw,ch]=m.crop||M.plank,[x,y,bw]=m.box,bh=bw*ch/cw,soon=!m.go&&!m.page;
    const [px,py,pw,ph]=M.plank,art=m.word?`<i class="crop kit" style="--cx:${px};--cy:${py};--cw:${pw};--ch:${ph}"></i><b class="sign-word"><span class="sw-x">${m.word}</span><span class="sw-f">${m.word}</span></b>`:cropHTML(M.signs[m.sheet||0],m.crop,M.signsSize);
    return `<button class="menu-sign${soon?' soon':''}${m.word?' worded':''}" data-mode="${m.id}" style="${menuBox(x,y,bw,bh)}" aria-label="${m.label}${soon?' (coming soon)':''}">${art}${soon?'<span class="ribbon">COMING SOON</span>':''}</button>`}).join('');
}
function menuGo(page){
  menuPage=page;renderStage();cur();menuBadges();
  const s=$('#menuSigns')||$('#menuStage');
  s.classList.remove('pop');void s.offsetWidth;s.classList.add('pop');
  s.querySelector('.menu-sign')?.focus({preventScroll:true});
}
function renderStage(){
  if(window.AHVVDuels && menuPage==='home'){
    const home=$('#menuStage');
    home.classList.add('vs-legacy');
    home.innerHTML=window.AHVVDuels.home(MENU.pages.home,[
      {go:'daily',label:'Daily'},{go:'pass',label:'Pass'},{settings:1,label:'Settings'}
    ]);
    return;
  }
  const M=MENU,st=$('#menuStage');
  const [hx,hy,hw,hh]=M.heroCrop,hb=M.heroBox,w=hb.h*hw/hh;
  st.innerHTML=`<img class="menu-bg" src="${M.bg}" alt="" draggable="false">
    <div class="menu-hero" style="${menuBox(hb.x,hb.feet-hb.h,w,hb.h)}">${cropHTML(M.hero,M.heroCrop,[1024,1536])}</div>
    <div class="menu-signs" id="menuSigns">${menuSignsHTML()}</div>
    <div class="menu-bar" style="${menuBox(M.bar.x,M.bar.y,M.bar.w,M.bar.h)}">
      <span class="menu-cur"><span id="mGems"></span><span id="mToks"></span></span>
      <button data-go="daily">Daily</button><button data-go="pass">Pass</button><button class="set-btn">Settings</button>
    </div>`;
  // the hero image is 1024 x 1536; size it from its real size once loaded, in case the owner swaps it
  const him=st.querySelector('.menu-hero img');
  const fitHero=()=>{if(!him.naturalWidth)return;const [cx,cy,cw,ch]=M.heroCrop;him.style.width=pct(him.naturalWidth,cw);him.style.left='-'+pct(cx,cw);him.style.top='-'+pct(cy,ch)};
  him.complete?fitHero():him.addEventListener('load',fitHero);
 }
function buildMenu(){
  const M=MENU,st=$('#menuStage');
  renderStage();
  st.addEventListener('click',e=>{
    const s=e.target.closest('.menu-sign'),g=e.target.closest('[data-go]');
    if(g)return g.dataset.go==='daily'?openDaily():show(g.dataset.go);
    if(!s)return;
    const m=M.pages[menuPage].find(o=>o.id===s.dataset.mode);
    if(m.page)return menuGo(m.page);
    if(m.go){if(m.mode){wsMode=m.mode;wsAt=m.mode==='legacy'?mapW:1}return show(m.go)}
    s.classList.remove('shake');void s.offsetWidth;s.classList.add('shake');
  });
  cur();
}
// Esc on the Game modes page goes back to the home page
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!e.defaultPrevented&&view==='menu'&&menuPage!=='home'&&$('#daily').hidden&&getComputedStyle($('#modal')).display==='none')menuGo('home')});
/* Menu badges (Phase UI): a red "!" on a menu button when something waits behind it (a daily reward to claim, a pass
   reward ready) and on the Summon sign when the Index (inside Summon) has a NEW find. */
function menuBadges(){
  const next=$('#menuNext');
  if(next){
    next.textContent='More levels soon';
    for(const w of WORLDS){
      if(!worldOpen(w.id))break;
      const done=LG.prog[w.id]||0;
      if(done<w.levels.length){next.textContent='Next: level '+w.id+'-'+(done+1);break}
    }
  }
  window.AHVVDuels?.sync(view==='menu' && menuPage==='home',SET.lowDetail);
  const need={daily:typeof dailyReady==='function'&&dailyReady(),pass:typeof passAnyReady==='function'&&passAnyReady(),summon:typeof anyNew==='function'&&anyNew()};
  document.querySelectorAll('.menu-bar [data-go], .menu-tile[data-go], .menu-sign[data-mode="summon"]').forEach(b=>{const k=b.dataset.go||b.dataset.mode;if(!(k in need))return;
    let i=b.querySelector('.mb-alert');if(need[k]&&!i){b.insertAdjacentHTML('beforeend',`<span class="mb-alert" aria-label="(something new)">${ico('alert')}</span>`)}else if(!need[k]&&i)i.remove()});
}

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
  ['#mretry','green'],['.set-close','green'],['.set-redeem','gold'],['.set-reset','blue'],['.set-act','blue'],['.set-btn:not(.menu-tile)','gold'],['#mback','blue'],['#bquit','red'],['.look-btn','blue'],['.menu-bar button','blue'],['.to-menu','blue'],
  ['.lg-play','green'],['.ws-go','green'],['.lg-back','blue'],['.pull button','gold'],['.sm-pull','gold'],['.sm-ok','green'],['.sm-skip','blue'],
  ['.tm-act.add','green'],['.tm-act.rem','red'],['.tm-up','gold'],['.tm-traits','blue'],['.tm-roll','gold'],['.tm-auto','blue'],['.tm-go','blue'],['.ix-open','blue'],['.sm-oddsbtn','blue'],['.sm-skipset','blue'],['.dl-claim','green'],['.ps-all','gold'],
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
  document.querySelectorAll('main > .view:not(#v-menu):not(#v-battle):not(#v-worlds):not(#v-play):not(#v-summon):not(#v-team):not(#v-index):not(#v-pass), #mbody, #lgSide, #lgPick, #smBan, #smRes, #tmMain, #tmSide, #ixMain, #ixSide, #dlPanel').forEach(dressPanel);
  document.querySelectorAll('.intro h2, #mbody h2').forEach(h=>{if(!h.classList.contains('plaque'))h.classList.add('plaque','crop','kit')});
  const done=new Set();
  for(const [sel,name] of BUTTON_SKINS)document.querySelectorAll(sel).forEach(b=>{if(!done.has(b)){done.add(b);dressButton(b,name)}});
  document.querySelectorAll('#teamTabs button, #ixTabs button, #smTabs button').forEach(b=>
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

/* ---------------- Settings (2026-12-17) ----------------
   Opened by the Settings button (menu bar, under the battle) and the SETTINGS button on the pause screen.
   ADD A TAB (e.g. Social for trade / PvP requests later): add an entry to SETTINGS_TABS. Rows are drawn from
   their type: toggle (ON / OFF), choice (one of a few buttons), volume (ON / OFF and a 0-100% slider), button.
   A row saves to SET[key] (defaults in SET_DEF) unless it has its own get / set; then() runs after a change;
   off() returns a reason when the row can't be changed right now. A tab with no rows draws itself (Codes). */
const SETTINGS_TABS=[
  {id:'codes',label:'Codes',html:()=>codesHTML()},
  {id:'audio',label:'Audio',note:'Music and sound effects are still being added, so some moments are silent for now.',rows:[
    {type:'volume',key:'master',label:'Master'},
    {type:'volume',key:'music',label:'Music'},
    {type:'volume',key:'sfx',label:'Sound effects'},
  ]},
  {id:'graphics',label:'Graphics',rows:[
    {type:'choice',key:'look',label:'Look',hint:'Sharp uses your screen\'s real pixels. Classic is the old 1280 x 720 (V key).',
      opts:[['sharp','Sharp'],['classic','Classic']],get:()=>SHARP?'sharp':'classic',set:v=>{if((v==='sharp')!==SHARP)toggleLook()},def:'sharp',
      off:()=>SET.lowDetail?'Low detail mode is on, so the Classic look is used':''},
    {type:'choice',key:'effects',label:'Effects',hint:'Explosions, dust, flashes and rings',
      opts:[['off','Off'],['low','Low'],['med','Med'],['high','High']],off:()=>SET.lowDetail?'Low detail mode keeps effects at Low':''},
    {type:'toggle',key:'shake',label:'Camera shake',hint:'Bosses, bombs and special moves shake the screen'},
    {type:'toggle',key:'dmgNums',label:'Damage numbers'},
    {type:'toggle',key:'lowDetail',label:'Low detail mode',hint:'For slow phones: Classic look, Low effects, no idle animation',then:()=>{loadSprites();menuBadges()}},
    {type:'toggle',key:'fullscreen',label:'Full screen',hint:'The game fills your screen by itself. Esc leaves it until your next click; F switches it too.',then:()=>SET.fullscreen?goFull():leaveFull()},
  ]},
  {id:'gameplay',label:'Gameplay',rows:[
    {type:'toggle',key:'placeTiles',label:'Show free tiles',hint:'Light up the tiles you can use while placing a hero'},
    {type:'toggle',key:'showRange',label:'Show hero range',hint:'Shade the tiles a hero can hit while placing it'},
    {type:'choice',key:'speed',label:'Game speed',hint:'The speed button in battle changes this too',opts:[[1,'1x'],[2,'2x'],[3,'3x']],then:()=>{if(B)B.speed=SET.speed}},
    {type:'toggle',key:'autoPause',label:'Pause when you leave',hint:'Switching tabs or apps pauses the battle'},
    {type:'toggle',key:'skipSummon',label:'Skip summon animation',hint:'Go straight to the results after summoning'},
  ]},
];
let setTab='codes',setMsg=null;
const setOpen=()=>$('#modal').style.display==='grid'&&$('#mbody').classList.contains('settings');
const setCurTab=()=>SETTINGS_TABS.find(t=>t.id===setTab)||SETTINGS_TABS[0];
const rowVal=r=>r.get?r.get():SET[r.key];
function setRow(r,v){if(r.set)r.set(v);else{SET[r.key]=v;saveSet()}if(r.then)r.then()}
function rowHTML(r,i){
  const why=r.off&&r.off(),dis=why?'disabled':'';
  const lab=`<div class="set-lab"><b>${r.label}</b>${why||r.hint?`<small>${why||r.hint}</small>`:''}</div>`;
  if(r.type==='toggle'){const on=!!rowVal(r);return `<div class="set-row">${lab}<button class="set-tog" data-i="${i}" aria-pressed="${on}" aria-label="${r.label}" ${dis}>${on?'ON':'OFF'}</button></div>`}
  if(r.type==='choice'){const v=rowVal(r);return `<div class="set-row">${lab}<div class="set-seg" role="group" aria-label="${r.label}">${r.opts.map(([k,t],j)=>`<button class="set-opt" data-i="${i}" data-j="${j}" aria-pressed="${k===v}" ${dis}>${t}</button>`).join('')}</div></div>`}
  if(r.type==='volume'){const on=!!SET[r.key+'On'],vol=SET[r.key+'Vol'];
    return `<div class="set-row vol">${lab}<button class="set-tog" data-i="${i}" aria-pressed="${on}" aria-label="${r.label}">${on?'ON':'OFF'}</button>
      <div class="set-slide"><input type="range" min="0" max="100" step="5" value="${vol}" style="--p:${vol}%" data-i="${i}" aria-label="${r.label} volume" ${on?'':'disabled'}><span class="set-pct">${vol}%</span></div></div>`}
  if(r.type==='button')return `<div class="set-row">${lab}<button class="${r.cls||'set-act'}" data-i="${i}">${r.text()}</button></div>`;
  return '';
}
function codesHTML(){
  const used=Object.keys(save.codes||{});
  return `<div class="set-row codes"><div class="set-lab"><b>Redeem a code</b><small>Codes give free gems and reroll tokens. Each code works once.</small></div>
    <form class="set-code"><input id="setCode" maxlength="24" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Enter code..." aria-label="Code"><button class="set-redeem" type="submit">Redeem</button></form>
    ${setMsg?`<p class="set-msg ${setMsg.ok?'ok':'bad'}" role="status">${setMsg.s}</p>`:''}
    ${used.length?`<p class="set-used">Used: ${used.join(', ')}</p>`:''}</div>`;
}
function redeem(raw){
  const c=raw.trim().toUpperCase(),k=Object.keys(CODES).find(n=>n.toUpperCase()===c),R=CODES[k];
  if(!c)return {ok:0,s:'Type a code first.'};
  if(!R)return {ok:0,s:'That code is not valid.'};
  save.codes=save.codes||{};
  if(save.codes[c])return {ok:0,s:'You already used that code.'};
  save.codes[c]=Date.now();save.gems+=R.gems||0;save.tok+=R.tok||0;persist();cur();
  return {ok:1,s:'Code redeemed! '+[R.gems?'+'+R.gems+' 💎':'',R.tok?'+'+R.tok+' 🎲':''].filter(Boolean).join('  ')};
}
let setDrawn=null;
function renderSettings(focus){
  const T=setCurTab(),mb=$('#mbody'),old=mb.querySelector('.set-body'),keep=setDrawn===T.id&&old?old.scrollTop:0;   // same tab: keep the scroll place
  setDrawn=T.id;
  mb.innerHTML=`<h2>Settings</h2>
    <div class="set-tabs" role="tablist" aria-label="Settings">${SETTINGS_TABS.map(t=>`<button class="set-tab" role="tab" data-tab="${t.id}" aria-selected="${t===T}">${t.label}</button>`).join('')}</div>
    <div class="set-body" role="tabpanel" aria-label="${T.label}">${T.note?`<p class="set-note">${T.note}</p>`:''}${T.rows?T.rows.map(rowHTML).join(''):T.html()}</div>
    <div class="set-foot">${T.rows?'<button class="set-reset">Reset to default</button>':''}<button class="set-close">Close</button></div>
    <button class="xbtn crop kit set-x" aria-label="Close settings"></button>`;
  mb.querySelectorAll('.set-tab').forEach(b=>dressButton(b,b.getAttribute('aria-selected')==='true'?'tabOn':'tabOff'));
  mb.querySelectorAll('.set-opt').forEach(b=>dressButton(b,b.getAttribute('aria-pressed')==='true'?'tabOn':'tabOff'));
  mb.querySelectorAll('.set-tog').forEach(b=>dressButton(b,b.getAttribute('aria-pressed')==='true'?'green':'red'));
  dressAll();
  mb.querySelector('.set-body').scrollTop=keep;
  const f=focus&&mb.querySelector(focus);if(f)f.focus({preventScroll:true});
}
function openSettings(tab){
  if(B&&!B.over&&view==='battle')B.paused=true;   // the battle waits while the panel is open
  if(tab)setTab=tab;setMsg=null;
  const mb=$('#mbody');mb.classList.remove('results');mb.classList.add('settings');
  $('#modal').style.display='grid';setDrawn=null;renderSettings(`[data-tab="${setCurTab().id}"]`);
}
function closeSettings(){$('#modal').style.display='none';$('#mbody').classList.remove('settings')}
$('#mbody').addEventListener('click',e=>{
  if(!setOpen())return;
  const b=e.target.closest('button');if(!b)return;
  if(b.matches('.set-x,.set-close'))return closeSettings();
  if(b.dataset.tab){setTab=b.dataset.tab;setMsg=null;return renderSettings(`[data-tab="${setTab}"]`)}
  const T=setCurTab();if(!T.rows)return;
  if(b.matches('.set-reset')){
    for(const r of T.rows){
      if(r.type==='volume'){SET[r.key+'On']=SET_DEF[r.key+'On'];SET[r.key+'Vol']=SET_DEF[r.key+'Vol']}
      else if(r.type!=='button'&&rowVal(r)!==(r.def??SET_DEF[r.key]))setRow(r,r.def??SET_DEF[r.key]);
    }
    saveSet();applyAudio();return renderSettings('.set-reset');
  }
  const i=+b.dataset.i,r=T.rows[i];if(!r||b.dataset.i==null)return;
  if(r.type==='toggle')setRow(r,rowVal(r)?0:1);
  else if(r.type==='choice')setRow(r,r.opts[+b.dataset.j][0]);
  else if(r.type==='volume'){SET[r.key+'On']=SET[r.key+'On']?0:1;saveSet();applyAudio()}
  else if(r.type==='button'){if(r.act)r.act();return}
  renderSettings(`[data-i="${i}"]${b.dataset.j!=null?`[data-j="${b.dataset.j}"]`:''}`);
});
$('#mbody').addEventListener('submit',e=>{
  if(!e.target.matches('.set-code'))return;
  e.preventDefault();setMsg=redeem($('#setCode').value);renderSettings('#setCode');
});
$('#mbody').addEventListener('input',e=>{   // volume sliders: change the sound at once, save when let go
  const s=e.target;if(!setOpen()||s.type!=='range')return;
  const r=setCurTab().rows[+s.dataset.i];SET[r.key+'Vol']=+s.value;s.style.setProperty('--p',s.value+'%');s.nextElementSibling.textContent=s.value+'%';applyAudio();
});
$('#mbody').addEventListener('change',e=>{if(e.target.type==='range')saveSet()});
document.addEventListener('click',e=>{if(e.target.closest('.set-btn'))openSettings()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&setOpen()){e.preventDefault();closeSettings()}});
// Pause when you leave (Settings > Gameplay): switching tab or app pauses the battle
const autoPause=()=>{if(SET.autoPause&&B&&!B.over&&view==='battle')B.paused=true};
document.addEventListener('visibilitychange',()=>{if(document.hidden)autoPause()});
window.addEventListener('blur',autoPause);

/* ---------------- sound (2026-12-17) ----------------
   Every sound the game can play, by name. The files don't exist yet: the owner adds them one at a time as
     assets/audio/sfx/<name>.mp3     (effects, list below)
     assets/audio/music/<name>.mp3   (music: menu, world1, world1-boss; a new world adds world2, world2-boss)
   A missing file is tried once, then skipped quietly, so the game simply stays silent where a sound is missing.
   Plain <audio>, so it also works when the game is opened from disk. Volumes follow Settings > Audio.
   gap = shortest time in seconds between two plays of the same sound (for busy sounds like shots),
   vol = the sound's own loudness (1 = full). The full list with what each one is for: docs/SOUNDS.md */
const SFX_DIR='assets/audio/sfx/',MUSIC_DIR='assets/audio/music/';
const SFX={
  click:{vol:.7},              // any button or menu click
  place:{},                    // a hero lands on a tile
  shovel:{},                   // a hero is removed for half its cost back
  upgrade:{},                  // a placed hero levels up
  nope:{vol:.7},               // not enough yen for that hero
  coin:{gap:.05},              // collecting yen
  shoot:{gap:.09,vol:.6},      // a shooter fires
  beam:{gap:.12,vol:.7},       // a beam hero fires
  punch:{gap:.08,vol:.7},      // a brawler hits
  lob:{gap:.1,vol:.7},         // a lobber throws
  hit:{gap:.06,vol:.5},        // a villain takes a hit
  special:{},                  // a hero's special move (the banner slides across)
  boom:{gap:.1},               // a blast hero goes off
  counter:{},                  // a counter hero strikes
  bite:{gap:.15,vol:.6},       // a villain attacks a hero
  smash:{gap:.1},              // a heavy villain smashes a hero
  heroDown:{gap:.1},           // a hero is defeated
  defeat:{gap:.06,vol:.6},     // a villain is defeated
  guard:{},                    // a lane guard drives across
  wave:{},                     // a new wave starts
  finalWave:{},                // the final wave starts
  bossArrive:{},               // the boss appears
  bossForm:{},                 // the boss changes form
  bossBeam:{},                 // the boss's beam attack
  bossDown:{},                 // the boss is defeated
  win:{},                      // victory screen
  lose:{},                     // defeat screen
  sealDrop:{},                 // summon: the seal drops in
  sealShake:{},                // summon: the seal shakes
  sealUp:{},                   // summon: the seal climbs a colour (blue to purple, purple to gold)
  sealBurst:{},                // summon: the seal bursts (Rare or Epic)
  burstMythic:{},              // summon: the seal bursts gold (Mythic)
  reveal:{},                   // summon: a hero card appears
  revealMythic:{},             // summon: a Mythic hero card appears
  reward:{},                   // daily login or pass: a reward is claimed
};
const audioLevel=ch=>SET.masterOn&&SET[ch+'On']?SET.masterVol/100*SET[ch+'Vol']/100:0;
const AUD_MISS=new Set(),SFX_BASE={},SFX_LAST={};
let MUSIC=null,SFX_ON=0;
function applyAudio(){if(!MUSIC||AUD_MISS.has(MUSIC.src))return;if(window.INTRO_ON){MUSIC.pause();return}   // the studio intro has its own sound
 MUSIC.volume=audioLevel('music');if(MUSIC.volume<=0||MUSIC.stopped)MUSIC.pause();else if(MUSIC.paused)MUSIC.play().catch(()=>{})}
// name = a music file name without .mp3 ('menu', 'world1', 'world1-boss')
function playMusic(name){
  if(!MUSIC){MUSIC=new Audio();MUSIC.loop=true;MUSIC.addEventListener('error',()=>{AUD_MISS.add(MUSIC.src);MUSIC.pause()})}
  const src=new URL(MUSIC_DIR+name+'.mp3',location.href).href;
  MUSIC.stopped=false;
  if(MUSIC.src!==src){MUSIC.pause();if(AUD_MISS.has(src)){MUSIC.removeAttribute('src');MUSIC.load();return}MUSIC.src=src}
  applyAudio();
}
function stopMusic(){if(MUSIC){MUSIC.stopped=true;MUSIC.pause()}}
// name = a key of SFX
function playSfx(name){
  const o=SFX[name],v=audioLevel('sfx');if(!o||v<=0||AUD_MISS.has(name)||SFX_ON>=10)return;
  const now=performance.now()/1000;if(now-(SFX_LAST[name]||-9)<(o.gap||0))return;SFX_LAST[name]=now;
  let b=SFX_BASE[name],a;
  if(!b){a=b=SFX_BASE[name]=new Audio(SFX_DIR+name+'.mp3');b.preload='auto';b.addEventListener('error',()=>AUD_MISS.add(name))}   // the first play loads the file
  else if(b.readyState<2)return;   // still loading (or missing): skip, so a missing file is asked for once
  else a=b.cloneNode();            // loaded: copies can overlap
  a.volume=Math.min(1,v*(o.vol??1));SFX_ON++;
  const done=()=>{if(a.done)return;a.done=1;SFX_ON--};
  a.addEventListener('ended',done);a.addEventListener('error',()=>{AUD_MISS.add(name);done()});
  a.play().catch(done);
}
// browsers only allow sound after the first click or key press: start the music then
['pointerdown','keydown'].forEach(t=>document.addEventListener(t,()=>applyAudio(),{capture:true}));
addEventListener('game-intro:done',()=>applyAudio());   // menu music starts once the intro is over
// every page button clicks (canvas buttons click in the canvas handler)
document.addEventListener('click',e=>{if(e.target.closest('button'))playSfx('click')},true);
playMusic('menu');   // the game opens on the menu (it starts with the first click or key)

/* ---------------- World select (Phase UI step U.8, 2026-12-20) ----------------
   Owner: a world select like Plants vs. Zombies 2's floating islands (art-inbox/ui-refs/world-islands-select*.webp),
   one screen for Legacy and for the Story mode ("this will be applicable for both the legacy and normal story").
   One world floats big in the middle with its name, difficulty and progress under it; locked worlds show the padlock;
   dots at the bottom say which world you are on. How the row moves follows the owner's PvZ2 video (2026-12-20, "use
   this for the way you can move from world to world fov wise and perspective wise"): five islands in view on one line,
   each a little smaller the further it is from the middle, the neighbours in full colour and the outer pair faded a
   little into space, and locked worlds dimmed a bit ("if its locked make it dimmed out a bit like in this reference"); dragging slides the whole row with the finger (islands grow and shrink as they pass the middle)
   and letting go snaps to the nearest world, a quick flick going on to the next. The arrows (also the arrow keys and
   the mouse wheel), a side island or a dot glide to a world; the middle island, Play or Enter opens it. Backdrops: the owner's space pictures, the dark teal one for Legacy and the pink one for Story
   (owner, 2026-12-20). Islands: a world's island picture (WORLDS island:, the owner's art: Worlds 1, 2 and 3 so far);
   until then a stand-in: the world's battle board picture in a frame, or an empty frame for a world with no board yet. */
// levels = how many levels each world has in that mode (owner, 2026-12-20: 15 in Legacy, 10 in Story). World 1's Legacy
// map has 10 built so far, so its islands count to 15 and levels 11-15 are still to make.
const WSEL={
  legacy:{title:'Legacy',bg:'assets/world-select-legacy.webp',levels:15},
  story:{title:'Story',bg:'assets/world-select-story.webp',levels:10,soon:1},   // soon: the Story mode itself isn't built yet
};
// Where an island sits by how far it is from the middle of the view (d, in worlds; between these steps it slides
// smoothly): [x from the middle (% of the screen), size, haze (a dark layer fading it into space)]
const WS_STEP=[[0,1,0],[24,.76,0],[42.5,.56,.3],[56,.44,.5]];
const wsCurve=d=>{const a=Math.min(Math.abs(d),3),i=Math.min(Math.floor(a),2),f=a-i;return WS_STEP[i].map((v,k)=>v+(WS_STEP[i+1][k]-v)*f)};
let wsMode='legacy',wsAt=1,wsPos=1,wsShown='',wsDrag=null,wsWheel=0;   // wsAt: the world picked; wsPos: where the view is (a drag moves it between worlds)
function wsInfo(V){   // what a world shows under it
  const n=Math.max(WSEL[wsMode].levels,V.levels.length);
  if(V.soon)return {locked:1,n,note:'Coming soon'};
  if(WSEL[wsMode].soon)return {soon:1,n,note:'Story mode: coming soon'};
  if(!worldOpen(V.id))return {locked:1,n,note:`Clear ${V.id-1}-${LAST(V.id-1)} to unlock`};
  return {open:1,n,done:Math.min(LG.prog[V.id]||0,V.levels.length),st:V.levels.reduce((a,_,i)=>a+starsOf(V.id,i+1),0)};
}
function renderWorlds(){
  const S=WSEL[wsMode];
  if(!(wsAt>=1&&wsAt<=WORLDS.length))wsAt=1;
  wsPos=wsAt;wsShown='';
  const isle=V=>{const pic=V.island||BGURL[V.id],lock=wsInfo(V).locked;
    return `<button class="ws-isle ${V.island?'art':'stand'} ${lock?'locked':''}" data-world="${V.id}"${V.zoom?` style="--zoom:${V.zoom}"`:''} aria-label="World ${V.id}: ${V.n}${lock?' (locked)':''}">
      <span class="ws-bob">${V.island?`<img src="${V.island}" alt="" draggable="false"><canvas class="ws-shade"></canvas>`
        :`<span class="ws-card${pic?'':' none'}">${pic?`<img src="${pic}" alt="" draggable="false">`:''}</span>`}${lock?`<span class="ws-lock">${ico('lock')}</span>`:''}</span></button>`};
  $('#wsStage').innerHTML=`
    <img class="lg-bg" src="${S.bg}" alt="" draggable="false">
    <button class="go-home to-menu lg-menu">Menu</button>
    <button class="xbtn crop kit go-home lg-x" aria-label="Back to the menu" title="Back to the menu"></button>
    <h2 class="plaque crop kit lg-title ws-title ${wsMode}">${S.title}</h2>
    <div class="ws-track">${WORLDS.map(isle).join('')}</div>
    <div class="ws-info" id="wsInfo" aria-live="polite"></div>
    <div class="ws-nav"><button class="ws-arrow l" aria-label="Previous world">◀</button>${WORLDS.map(V=>`<button class="ws-dot" data-world="${V.id}" aria-label="World ${V.id}: ${V.n}"></button>`).join('')}<button class="ws-arrow r" aria-label="Next world">▶</button></div>`;
  wsShades();wsPlace();
}
/* The dark layer over a side or locked island picture, in the island's own shape: the picture drawn once onto a canvas,
   then filled with one dark colour where it isn't see-through (the island's pixels are never changed). A canvas because
   browsers won't use a picture file as a CSS mask when the game is opened from disk. */
function wsShades(){
  document.querySelectorAll('#wsStage canvas.ws-shade').forEach(cv=>{
    const img=cv.previousElementSibling,go=()=>{
      if(!img.naturalWidth)return;const k=Math.min(1,512/Math.max(img.naturalWidth,img.naturalHeight));
      cv.width=Math.round(img.naturalWidth*k);cv.height=Math.round(img.naturalHeight*k);
      const c=cv.getContext('2d');c.drawImage(img,0,0,cv.width,cv.height);c.globalCompositeOperation='source-in';c.fillStyle='#080416';c.fillRect(0,0,cv.width,cv.height)};
    img.complete?go():img.addEventListener('load',go,{once:true});
  });
}
function wsPlace(){   // moves every island to its place for where the view is (they glide there, or follow a drag)
  document.querySelectorAll('#wsStage .ws-isle').forEach(b=>{
    const d=+b.dataset.world-wsPos,a=Math.abs(d),[x,s,h]=wsCurve(d);
    b.style.left=(50+Math.sign(d)*x)+'%';b.style.transform=`translate(-50%,-50%) scale(${s})`;b.style.zIndex=15-Math.round(a*4);
    const dim=b.classList.contains('locked')?.38:0;   // locked worlds a little dimmed, wherever they are (owner, 2026-12-20, from the PvZ2 video)
    b.style.opacity=a<2.4?1:Math.max(0,(3-a)/.6);b.style.setProperty('--haze',Math.min(.75,h+dim).toFixed(3));
    b.classList.toggle('mid',+b.dataset.world===wsAt);b.classList.toggle('gone',a>=2.95);b.tabIndex=a<1.5?0:-1;
  });
  if(wsShown===wsMode+wsAt)return;wsShown=wsMode+wsAt;   // the dots, arrows and the sign below change only with the picked world
  document.querySelectorAll('#wsStage .ws-dot').forEach(d=>{const on=+d.dataset.world===wsAt;d.classList.toggle('on',on);d.setAttribute('aria-current',on?'true':'false')});
  $('#wsStage .ws-arrow.l').disabled=wsAt<=1;$('#wsStage .ws-arrow.r').disabled=wsAt>=WORLDS.length;
  const V=WORLDS[wsAt-1],i=wsInfo(V),diff=Array.from({length:5},(_,k)=>ico('boss',k<(V.diff||1)?'on':'off')).join('');
  const [px,py,pw,ph]=MENU.plank;
  $('#wsInfo').innerHTML=`
    <div class="ws-name"><i class="crop kit" style="--cx:${px};--cy:${py};--cw:${pw};--ch:${ph}"></i><span class="ws-wno">World ${V.id}</span><b class="sign-word"><span class="sw-x">${V.n}</span><span class="sw-f">${V.n}</span></b></div>
    <div class="ws-diff" aria-label="Difficulty ${V.diff||1} of 5, ${i.n} levels"><span>Difficulty</span>${diff}<span class="ws-nlev">${i.n} levels</span></div>
    <div class="ws-prog">${i.open?`<span class="ws-pill" title="Levels cleared">${ico('check')}${i.done} / ${i.n}</span><span class="ws-pill" title="Stars">${ico('star')}${i.st} / ${i.n*3}</span><button class="ws-go">Play</button>`
      :`<span class="ws-pill note">${i.locked?ico('lock'):''}${i.note}</span>`}</div>`;
}
function wsTo(w){w=Math.max(1,Math.min(WORLDS.length,w));if(w===wsAt&&wsPos===w)return;wsAt=w;wsPos=w;wsPlace()}
function wsOpen(){
  const V=WORLDS[wsAt-1];
  if(!wsInfo(V).open){const b=$(`#wsStage .ws-isle[data-world="${wsAt}"]`);b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');return}
  if(wsMode==='legacy'){if(mapW!==V.id){mapW=V.id;mapSel=null}picking=false;show('play')}
}
function backToWorlds(){wsMode='legacy';wsAt=mapW;picking=false;show('worlds')}
$('#wsStage').addEventListener('click',e=>{
  if(wsDrag&&wsDrag.moved){const late=performance.now()-(wsDrag.up||0)>400;wsDrag=null;if(!late)return}   // the end of a drag isn't a click
  const t=e.target,ar=t.closest('.ws-arrow'),dot=t.closest('.ws-dot'),isle=t.closest('.ws-isle');
  if(ar)return wsTo(wsAt+(ar.classList.contains('l')?-1:1));
  if(dot)return wsTo(+dot.dataset.world);
  if(isle)return +isle.dataset.world===wsAt?wsOpen():wsTo(+isle.dataset.world);
  if(t.closest('.ws-go'))wsOpen();
});
// drag sideways anywhere on the screen: the row follows the finger, then snaps to the nearest world
$('#wsStage').addEventListener('pointerdown',e=>{if(e.button===0)wsDrag={x:e.clientX,p:wsPos,id:e.pointerId,moved:false,t:performance.now(),v:0}});
$('#wsStage').addEventListener('dragstart',e=>e.preventDefault());   // a picture dragged like a file would cancel the drag
$('#wsStage').addEventListener('pointermove',e=>{
  const g=wsDrag,st=$('#wsStage');if(!g||e.pointerId!==g.id)return;
  const dx=e.clientX-g.x,step=st.clientWidth*WS_STEP[1][0]/100;   // one world = the gap between two islands
  if(!g.moved){if(Math.abs(dx)<6)return;g.moved=true;st.classList.add('drag');try{st.setPointerCapture(e.pointerId)}catch(_){}}
  const now=performance.now(),p=Math.max(.65,Math.min(WORLDS.length+.35,g.p-dx/step));   // a little give past the ends
  g.v=(p-wsPos)/Math.max(1,now-g.t);g.t=now;   // speed in worlds per ms, for a flick
  wsPos=p;wsAt=Math.round(Math.max(1,Math.min(WORLDS.length,p)));wsPlace();
});
function wsDrop(e){
  const g=wsDrag,st=$('#wsStage');if(!g||e.pointerId!==g.id)return;st.classList.remove('drag');
  if(!g.moved){wsDrag=null;return}
  const v=performance.now()-g.t>90?0:g.v,from=Math.round(g.p);   // held still before letting go: no flick
  const near=Math.round(wsPos);let to=Math.max(near-1,Math.min(near+1,Math.round(wsPos+v*140)));   // a flick goes at most one world further
  if(to===from&&Math.abs(wsPos-g.p)>.12)to=from+(wsPos>g.p?1:-1);   // a short swipe still moves one world
  g.up=performance.now();to=Math.max(1,Math.min(WORLDS.length,to));wsAt=to;wsPos=to;wsPlace();   // the islands glide the rest of the way
}
$('#wsStage').addEventListener('pointerup',wsDrop);
$('#wsStage').addEventListener('pointercancel',wsDrop);
$('#wsStage').addEventListener('wheel',e=>{const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;e.preventDefault();
  const now=performance.now();if(Math.abs(d)<8||now-wsWheel<350)return;wsWheel=now;wsTo(wsAt+(d>0?1:-1))},{passive:false});
document.addEventListener('keydown',e=>{
  if(view!=='worlds'||getComputedStyle($('#modal')).display!=='none')return;
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){wsTo(wsAt+(e.key==='ArrowLeft'?-1:1));e.preventDefault()}
  else if(e.key==='Enter'&&!(e.target instanceof Element&&e.target.closest('button,input,select,textarea'))){wsOpen();e.preventDefault()}
});

/* ---------------- Legacy map (step 2.3) ----------------
   The owner's art: legacy-bg.png behind everything, each world's map, and level-nodes.png markers.
   MAPS: where each clearing is, in the map image's own pixels (measured from the art). Normal levels take
   the clearings in order, the boss level takes the arena. A world with no map art yet shows its battle
   board with the nodes in a row. NODE_ART: [x, y, w, h] of each marker in level-nodes.png. */
const MAPS={
  // the owner's wide Namek map (PvZ 2-style): 9 pads and the boss arena, measured from the art. wide = it scrolls sideways
  1:{src:'assets/world1-map-new.png',size:[2172,724],wide:1,
     spots:[[125,532],[347,589],[557,502],[757,366],[968,284],[1187,488],[1400,596],[1605,501],[1777,376]],arena:[2020,325]},
};
const NODE_ART={locked:[24,416,326,272],open:[378,416,318,272],cleared:[722,416,320,272],boss:[1072,334,432,376]};
const STAR_RULE=['Clear the level','No lane guard used','No hero lost'];
let mapW=1,mapSel=null;   // the world shown and the node picked
const worldOpen=w=>!WORLDS[w-1].soon&&(w===1||LG.prog[w-1]>=LAST(w-1));
const worldReached=w=>w===1||LG.prog[w-1]>=LAST(w-1);   // the world before it is cleared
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
  const nodeHTML=nodes.map(nd=>{
    const s=nodeState(mapW,nd),boss=nd.lev&&nd.lev.boss,art=NODE_ART[boss?'boss':s==='soon'?'locked':s];
    const sel=!nd.soon&&mapSel.L===nd.L,label=nd.soon?'Coming soon':`Level ${mapW}-${nd.L}${boss?' (boss)':''}, ${s}`;
    return `<button class="lg-node ${s} ${boss?'boss':''} ${sel?'sel':''} ${s==='open'?'next':''}" style="left:${nd.at[0]}%;top:${nd.at[1]}%" data-l="${nd.L||''}" aria-label="${label}">
      <i class="crop lnode" style="--cx:${art[0]};--cy:${art[1]};--cw:${art[2]};--ch:${art[3]}"></i>
      ${nd.soon?'':`<span class="lg-nnum">${mapW}-${nd.L}</span><span class="lg-nstars">${s==='cleared'?starText(starsOf(mapW,nd.L)):boss&&s==='locked'?'LOCKED':''}</span>`}</button>`}).join('');
  $('#lgStage').innerHTML=`
    <img class="lg-bg" src="assets/legacy-bg.png" alt="">
    <button class="to-menu lg-menu lg-wsel">Worlds</button>
    <button class="xbtn crop kit go-home lg-x" aria-label="Back to the menu" title="Back to the menu"></button>
    <h2 class="plaque crop kit lg-title">Legacy</h2>
    <div class="lg-map"><div class="lg-mapbox ${M?'':'board'} ${M&&M.wide?'wide':''}">
      ${M&&M.wide?`<div class="lg-track" style="aspect-ratio:${M.size[0]}/${M.size[1]}"><img src="${M.src}" alt="${W.n} map">${nodeHTML}</div>`
        :`<img src="${M?M.src:BGURL[mapW]}" alt="${W.n} map">${nodeHTML}`}</div>
      ${M&&M.wide?'<button class="lg-arrow l" aria-label="Scroll the map left">◀</button><button class="lg-arrow r" aria-label="Scroll the map right">▶</button>':''}
      <div class="lg-cap"><b>${W.n}</b> · ${W.sub}</div></div>
    <div class="lg-side" id="lgSide"></div>
    <div class="lg-pick" id="lgPick" hidden></div>`;
  if(M&&M.wide)wideMap();
  renderPreview();
}
// every villain that appears in a level, in order of first appearance, boss last
function levelFoes(w,L){const W=WORLDS[w-1],lev=LEVEL(w,L),ids=[];lev.waves.forEach(v=>Object.keys(v).forEach(id=>{if(!ids.includes(id))ids.push(id)}));return lev.boss?[...ids,W.boss]:ids}
function renderPreview(){
  const w=mapW,L=mapSel.L,W=WORLDS[w-1],lev=LEVEL(w,L),open=levelOpen(w,L),done=LG.prog[w]>=L,st=starsOf(w,L);
  const foes=levelFoes(w,L);
  const u=lev.unlock,newHero=u&&!LG.own[u];
  const gems=winLoot(w,L).gems;
  $('#lgSide').innerHTML=`
    <h3>${w}-${L}${lev.boss?' Boss':''}</h3>
    <div class="lg-sub">${lev.boss?FOES[W.boss].n:lev.ch?'Challenge':'Level '+L} · ${lev.waves.length} waves</div>
    ${lev.ch?`<div class="lg-ch"><b>Challenge: ${lev.ch.n}</b>${lev.ch.d}</div>`:''}
    <div class="lg-h">Villains</div>
    <div class="lg-foes${foes.length>8?' many':''}">${foes.map(f=>{const wk=FOES[f].weak;return `<span class="lg-foe" title="${FOES[f].n}${FOES[f].kind?' · '+FOES[f].kind:''}${wk?' · weak to '+EL_NAME[wk]:''}"><img src="${FSPR[f].toDataURL()}" alt="${FOES[f].n}" class="${FOES[f].tier}">${FOES[f].kind?`<b class="lg-kind">${FOES[f].kind}</b>`:''}${wk?`<i style="color:${ELEMENTS[wk].col}">${EL_NAME[wk]}</i>`:''}</span>`}).join('')}</div>
    ${foes.some(f=>FOES[f].weak)?'<div class="lg-weak">Coloured words: what each villain is weak to.</div>':''}
    <div class="lg-h">Stars <span class="lg-st">${starText(st)}</span></div>
    <ul class="lg-rule">${STAR_RULE.map((r,i)=>`<li class="${st>i?'got':''}">★ ${r}</li>`).join('')}</ul>
    <div class="lg-h">${done?'Replay loot':'First clear'}</div>
    <div class="lg-loot">💎${gems} &nbsp;🎲5${newHero?`<span class="lg-hero"><img src="${IMG[u]}" alt="">${HEROES[u].n} joins!</span>`:''}</div>
    ${!open?`<p class="lg-locked">Clear ${w}-${L-1} first.</p>`:picking
      ?`${fightNote(w,L)}<button class="lg-play lg-fight" ${fightOK(w,L)?'':'disabled'}>FIGHT!</button><button class="lg-back">Back to map</button>`
      :'<button class="lg-play">PLAY</button>'}`;
  renderPick();
}
/* Team pick (step 2.9): PLAY opens this over the map, so you choose heroes while the villain list
   (with weaknesses) stays in view beside it. It edits the same Legacy team as the Team screen. */
let picking=false;
const ROLE_NAME={money:'Money',shooter:'Shooter',brawler:'Brawler',wall:'Wall',slow:'Slow',lobber:'Lobber',area:'Area',oneshot:'One-shot',trap:'Trap'};
function renderPick(){
  const box=$('#lgPick');if(!box)return;
  box.hidden=!picking;if(!picking){box.innerHTML='';return}
  const w=mapW,L=mapSel.L,W=WORLDS[w-1],lev=LEVEL(w,L);
  const foes=levelFoes(w,L);
  const counters=id=>{const el=HEROES[id].element;return el?foes.filter(f=>FOES[f].weak===el).map(f=>FOES[f].n):[]};
  const ch=lev.ch||{},ban=ch.ban||[],owned=Object.keys(HEROES).filter(id=>LG.own[id]),slots=[0,1,2,3,4,5].map(i=>LG.load[i]);
  const tile=(id,inTeam)=>{const d=HEROES[id],c=counters(id),el=d.element;
    return `<button class="pk-hero ${inTeam?'in':''} ${ban.includes(id)?'ban':''}" data-id="${id}" aria-pressed="${inTeam}" title="${d.n}: ${ban.includes(id)?'not allowed in this challenge':d.d}">
      <img src="${IMG[id]}" alt=""><b>${d.n}${LG.up[id]?' <span class="pk-up" title="Upgraded: '+UP_TEXT[upKind(id)]+'">▲</span>':''}</b>
      <span class="pk-tags"><span>● ${d.cost}</span><span>${ROLE_NAME[d.role]||d.role}</span>${el?`<span style="color:${ELEMENTS[el].col}">${EL_NAME[el]}</span>`:''}</span>
      ${c.length?`<span class="pk-good">Strong vs ${c.join(', ')}</span>`:''}</button>`};
  box.innerHTML=`<h3>Choose your team · ${w}-${L}</h3>
    <div class="pk-slots">${slots.map((id,i)=>id
      ?`<button class="pk-slot" data-id="${id}" aria-label="Remove ${HEROES[id].n}" title="Click to remove"><img src="${IMG[id]}" alt=""></button>`
      :`<span class="pk-slot empty">${i+1}</span>`).join('')}</div>
    ${lev.ch?`<div class="pk-ch">Challenge: ${ch.d}</div>`:''}
    <div class="pk-note">${LG.load.length} / ${chSlots(w,L)} · Click a hero to add or remove it. "Strong vs" means the hero hits that villain's weakness.</div>
    <div class="pk-grid">${owned.map(id=>tile(id,LG.load.includes(id))).join('')}</div>`;
}
function setPicking(on){picking=on;renderPreview()}
/* A wide map scrolls sideways: drag it, use the mouse wheel or the arrows. It opens centred on the
   level picked (normally the next one to play). */
let mapDragged=false,mapDrag=null;
addEventListener('pointermove',e=>{if(!mapDrag)return;const d=e.clientX-mapDrag.x0;if(Math.abs(d)>5){mapDragged=true;mapDrag.box.classList.add('drag')}if(mapDragged)mapDrag.box.scrollLeft=mapDrag.s0-d});
addEventListener('pointerup',()=>{if(mapDrag)mapDrag.box.classList.remove('drag');mapDrag=null});
function wideMap(){
  const box=document.querySelector('.lg-mapbox.wide');if(!box)return;
  const sel=box.querySelector('.lg-node.sel');
  const edge=()=>{box.parentNode.querySelector('.lg-arrow.l').disabled=box.scrollLeft<4;box.parentNode.querySelector('.lg-arrow.r').disabled=box.scrollLeft>box.scrollWidth-box.clientWidth-4};
  requestAnimationFrame(()=>{if(sel)box.scrollLeft=sel.offsetLeft-box.clientWidth/2;edge()});
  box.addEventListener('scroll',edge);
  box.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){box.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});
  box.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0){mapDrag={box,x0:e.clientX,s0:box.scrollLeft};mapDragged=false}});
  box.parentNode.querySelectorAll('.lg-arrow').forEach(b=>b.onclick=()=>box.scrollBy({left:(b.classList.contains('l')?-1:1)*box.clientWidth*.6,behavior:REDUCED?'auto':'smooth'}));
}
const fightOK=(w,L)=>{const n=chTeam(w,L).length;return n>0&&n<=chSlots(w,L)};
function fightNote(w,L){const n=chTeam(w,L).length,m=chSlots(w,L);
  return n>m?`<p class="lg-locked">Too many heroes: remove ${n-m} (${m} max).</p>`:n?'':'<p class="lg-locked">Pick at least one allowed hero.</p>'}
$('#lgStage').addEventListener('click',e=>{
  const nb=e.target.closest('.lg-node'),pb=e.target.closest('.lg-play');
  if(e.target.closest('.lg-wsel')){backToWorlds();return}   // the world select replaced the world list (U.8)
  if(nb){
    if(mapDragged){mapDragged=false;return}   // the end of a drag across the map isn't a click
    if(!nb.dataset.l){nb.classList.remove('shake');void nb.offsetWidth;nb.classList.add('shake');return}   // coming soon
    mapSel={w:mapW,L:+nb.dataset.l};picking=false;
    document.querySelectorAll('.lg-node').forEach(b=>b.classList.toggle('sel',b===nb));
    renderPreview();return;
  }
  const pk=e.target.closest('.pk-hero,.pk-slot[data-id]');
  if(pk){const id=pk.dataset.id,i=LG.load.indexOf(id);
    if(i>=0)LG.load.splice(i,1);else if(pk.classList.contains('ban'))return;else if(LG.load.length<6)LG.load.push(id);
    persist();renderPreview();return}
  if(e.target.closest('.lg-back')){setPicking(false);return}
  if(pb&&pb.classList.contains('lg-fight')){if(fightOK(mapW,mapSel.L)){picking=false;startLevel(mapW,mapSel.L)}return}
  if(pb)setPicking(true);
});

// Where a Legacy hero is unlocked, e.g. "clear 1-2"
function unlockAt(id){
  if(LEGACY_START.includes(id))return 'start';
  for(const W of WORLDS){const i=W.levels.findIndex(l=>l.unlock===id);if(i>=0)return W.id+'-'+(i+1)}
  return null;
}
/* ---------------- Heroes: the team view (Phase UI step U.2, 2026-12-20) ----------------
   One screen in place of the old scrolling Team page, laid out by the ten ideas in docs/DESIGN.md Part 3:
   your team first (6 slots), then the tools (side tabs, search, role and element filters, sort, counters),
   then your heroes as face tiles; the panel on the right answers "how good is this hero, and how do I make
   them better?". Legacy and summon heroes stay apart, as before (each side has its own team and heroes).
   All pictures are the owner's art, only cut out and scaled: icons from assets/ui-icons-hd.webp and
   assets/ui-stat-icons.png, the slot frame from the UI kit, the rarity frames, and the heroes' own sprites.
   A face tile shows a square cut of the hero's sprite around the head (face()); nothing is redrawn. */
// [x, y, w, h] of each icon. UI_ICON: assets/ui-icons-hd.webp, UI_STAT: assets/ui-stat-icons-hd.webp (both in 1536 x 1024 numbers),
// measured with a margin so no icon takes in part of its neighbour.
const UI_ICON={gem:[16,48,296,296],token:[324,56,288,288],ticket:[616,40,304,304],xp:[924,48,296,296],gift:[1228,48,296,296],
  star:[24,372,272,272],starOff:[328,372,272,272],lock:[616,360,288,288],check:[928,368,288,288],alert:[1232,372,280,280],
  hourglass:[8,688,296,296],boss:[312,680,304,304],stamp:[624,700,288,288],blossom:[920,688,296,296],chest:[1224,692,296,296]};
const UI_STAT={money:[28,88,240,240],shooter:[280,88,240,240],brawler:[540,104,224,224],wall:[768,80,264,264],slow:[1032,100,216,216],lobber:[1264,76,256,256],
  area:[24,400,248,248],trap:[284,400,240,240],oneshot:[516,384,264,264],ice:[776,400,240,240],fire:[1024,392,248,248],lightning:[1276,400,248,248],
  curse:[24,696,240,288],wind:[264,704,256,256],health:[528,724,232,232],damage:[756,712,248,248],speed:[1016,712,256,256],recharge:[1264,704,256,256]};
const UI_YEN=CASH_CROP;   // the owner's yen bundle (assets/Pixel Yen Money Stack Icon.png), for a hero's cost
function ico(name,cls=''){
  const r=name==='yen'?UI_YEN:UI_STAT[name]||UI_ICON[name];if(!r)return '';
  const sheet=name==='yen'?'yen':UI_STAT[name]?'ust':'uic';
  return `<i class="ico crop ${sheet} ${cls}" aria-hidden="true" style="${cropVars(r)};aspect-ratio:${r[2]} / ${r[3]}"></i>`;
}
const starRow=n=>Array.from({length:5},(_,i)=>ico(i<n?'star':'starOff')).join('');

/* Face crops: the hero's own sprite (the 3x one when there is one), cut to a square around the head.
   The head is found from the picture: its top, and the middle of the solid pixels in the top third.
   FACE_FIX can nudge one hero: k = square size as a share of the hero's height (default .5, .64 for the old
   code-drawn stand-ins), dx / dy = shift in shares of the square. */
const FACE={},FACE_FIX={};
function faceSrc(id){
  const k=HEROES[id].art||id,img=HEROES[k].img,hd=typeof SPRITE_PNG_HD!=='undefined'&&img&&SPRITE_PNG_HD[img];
  return hd?'data:image/png;base64,'+hd:IMG[k];
}
function cutFace(key,src,fx){   // key: a hero id, or 'v:' + a villain id
  if(!src)return;
  const im=new Image();
  im.onload=()=>{
    const W=im.naturalWidth,H=im.naturalHeight,c=document.createElement('canvas');c.width=W;c.height=H;
    const g=c.getContext('2d');g.drawImage(im,0,0);
    let a;try{a=g.getImageData(0,0,W,H).data}catch(e){return}
    let top=-1,bot=-1;
    for(let y=0;y<H&&top<0;y++)for(let x=0;x<W;x++)if(a[(y*W+x)*4+3]>40){top=y;break}
    for(let y=H-1;y>=0&&bot<0;y--)for(let x=0;x<W;x++)if(a[(y*W+x)*4+3]>40){bot=y;break}
    if(top<0)return;
    const h=bot-top+1;let sx=0,n=0;
    for(let y=top;y<top+h/3;y++)for(let x=0;x<W;x++)if(a[(y*W+x)*4+3]>40){sx+=x;n++}
    const s=Math.round(h*(fx.k||.5)),cx=sx/n+(fx.dx||0)*s,y0=Math.round(top-s*.05+(fx.dy||0)*s);
    const f=document.createElement('canvas');f.width=f.height=s;
    const fg=f.getContext('2d');fg.imageSmoothingEnabled=false;fg.drawImage(im,-Math.round(cx-s/2),-y0);
    FACE[key]=f.toDataURL();
    document.querySelectorAll(`img[data-face="${key}"]`).forEach(e=>e.src=FACE[key]);
  };
  im.src=src;
}
// the old code-drawn stand-ins have bigger heads
const makeFace=id=>cutFace(id,faceSrc(id),FACE_FIX[id]||(HEROES[HEROES[id].art||id].img?{}:{k:.64}));
for(const id in HEROES)makeFace(id);
const face=id=>FACE[id]||IMG[id];

// Which heroes each side can have: Legacy in the order they unlock; summon from the banners. Anything owned is added.
function sideHeroes(side){
  const ids=[],add=id=>{if(HEROES[id]&&!ids.includes(id))ids.push(id)};
  if(side==='legacy'){LEGACY_START.forEach(add);for(const W of WORLDS)W.levels.forEach(l=>l.unlock&&add(l.unlock));Object.keys(LG.own).forEach(add)}
  else{for(const b in BANNERS){const P=bannerPool(b);for(const r of ['M','E','R'])P[r].forEach(add)}Object.keys(save.own).forEach(add)}
  return ids;
}
const owns=(id,side)=>side==='legacy'?!!LG.own[id]:!!save.own[id];
const teamOf=side=>side==='legacy'?LG.load:save.load;
function howToGet(id,side){
  if(side==='legacy'){const at=unlockAt(id);return at==='start'?'A starting hero.':at?`Clear level ${at} in Legacy.`:'Not in Legacy yet.'}
  const r=HEROES[id].rar;
  const bs=Object.keys(BANNERS).filter(b=>bannerPool(b)[r].includes(id));
  if(bs.length)return `Summon, ${RN[r]} ${STARS[r]}★: `+bs.map(b=>`${BANNERS[b].n} banner (${oddsPct(heroOdds(b,id))} a pull)`).join(' or ')+'.';
  return HEROES[id].story?'A Legacy hero: unlock it by playing Legacy.':'Not on a banner yet.';
}
const num=v=>String(+(+v).toFixed(2));
function statRows(id,side){
  const d=HEROES[id],s=stats(id,1,side),row=(i,label,v)=>`<div class="tm-stat">${ico(i)}<span>${label}</span><b>${v}</b></div>`,out=[row('yen','Cost',d.cost)];
  if(d.hp<9999)out.push(row('health','Health',s.hp));
  if(d.attack==='coin')out.push(row('money','Makes',`¥${s.make} / ${num(s.every)}s`));
  else if(d.dmg){out.push(row('damage','Damage',Math.round(s.dmg)));if(d.attack!=='oneshot')out.push(row('speed','Attacks every',num(s.rate)+'s'))}
  out.push(row('recharge','Recharge',d.cd+'s'));
  return out.join('');
}

let teamSide='legacy',tmSel={legacy:null,summon:null},tmQ='',tmRole=null,tmEl=null,tmSort='rar',tmMsg='',tmDrag=null;
let upAsk=null;   // the hero whose upgrade button is waiting for a second tap (so a stray click never spends gems)
/* Traits (a tab in Heroes since 2026-12-20; it was its own screen): summon heroes only. tmGoal = the auto-roll target,
   tmLog = what the last roll did. */
let tmTraits=false,tmGoal='E',tmLog='';
const RAR_ORDER={M:0,E:1,R:2};
function tmList(){
  const side=teamSide,q=tmQ.trim().toLowerCase();
  return sideHeroes(side).filter(id=>{const d=HEROES[id];
    return (!q||(d.n+' '+d.t).toLowerCase().includes(q))&&(!tmRole||d.role===tmRole)&&(!tmEl||d.element===tmEl)})
    .sort((a,b)=>{const A=HEROES[a],Bh=HEROES[b],o=owns(b,side)-owns(a,side);if(o)return o;
      return tmSort==='cost'?A.cost-Bh.cost:tmSort==='name'?A.n.localeCompare(Bh.n):RAR_ORDER[A.rar]-RAR_ORDER[Bh.rar]||A.cost-Bh.cost});
}
function tmTile(id){
  const side=teamSide,d=HEROES[id],own=owns(id,side),inT=teamOf(side).includes(id),o=save.own[id],el=d.element;
  const mark=side==='summon'?own&&`<span class="tm-st">${starRow(o.s)}</span>`:LG.up[id]&&'<span class="tm-st up" title="Upgraded">▲</span>';
  return `<button class="tm-tile ${d.rar}${own?'':' locked'}${inT?' in':''}${tmSel[side]===id?' sel':''}" data-id="${id}"${own?' draggable="true"':''} aria-pressed="${tmSel[side]===id}"
    aria-label="${d.n}, ${RN[d.rar]}${own?inT?', in your team':'':', locked'}" title="${d.n}${own?inT?' · in your team':'':' · locked'}">
    <span class="tm-face"><img data-face="${id}" src="${face(id)}" alt="" draggable="false"></span>
    ${el?`<span class="tm-el" title="${EL_NAME[el]}">${ico(el)}</span>`:''}
    ${inT?`<span class="tm-mk">${ico('check')}</span>`:own?'':`<span class="tm-mk">${ico('lock')}</span>`}
    <span class="tm-nm">${d.n}</span>${mark||''}</button>`;
}
function tmSlotsHTML(){
  const load=teamOf(teamSide);
  return [0,1,2,3,4,5].map(i=>{const id=load[i],d=id&&HEROES[id];
    return `<div class="tm-sw" data-slot="${i}">${id
      ?`<button class="tm-slot crop kit ${d.rar}" data-id="${id}" draggable="true" aria-label="${d.n}: take out of the team" title="${d.n} · click to take out, or drag to move"><span class="tm-face"><img data-face="${id}" src="${face(id)}" alt="" draggable="false"></span></button>
        <span class="tm-snm ${d.rar}">${d.n}</span>`
      :`<span class="tm-slot crop kit empty"><b>${i+1}</b></span><span class="tm-snm empty">Empty</span>`}</div>`}).join('');
}
// the chosen hero's picture, name and pills at the top of the side panel
function tmTopHTML(id,side){
  const d=HEROES[id],own=owns(id,side),el=d.element;
  const pills=`<span class="tm-pill ${d.rar}">${RN[d.rar]}</span><span class="tm-pill">${ico(d.role)}${ROLE_NAME[d.role]||d.role}</span>${el?`<span class="tm-pill el" style="--c:${ELEMENTS[el].col}">${ico(el)}${EL_NAME[el]}</span>`:''}`;
  return `<div class="tm-top">
      <span class="rframe crop rf ${d.rar}${own?'':' locked'}"><img src="${IMG[id]}" alt="">${own?'':`<span class="tm-lockpic">${ico('lock')}</span>`}<span class="rname">${d.n}</span></span>
      <div class="tm-who"><h3>${d.n}</h3><div class="tm-t">${d.t}</div><div class="tm-pills">${pills}</div></div>
    </div>`;
}
function tmSideHTML(){
  if(tmTraits)return tmTraitHTML();
  const side=teamSide,legacy=side==='legacy',id=tmSel[side];
  if(!id)return `<p class="tm-pick">Click a hero to see what they do.</p>`;
  const d=HEROES[id],own=owns(id,side),load=teamOf(side),inT=load.includes(id),o=save.own[id];
  let better='',act='';
  if(!own){
    better=`<div class="tm-h">How to get</div><p class="tm-txt">${howToGet(id,side)}</p>`;
    act=`<button class="tm-go" data-go="${legacy?'play':'summon'}">${legacy?'Go to Legacy':'Go to Summon'}</button>`;
  }else{
    if(legacy){
      const can=save.gems>=UP_COST,ask=upAsk===id;
      better=`<div class="tm-h">Make them stronger</div>`+(LG.up[id]
        ?`<p class="tm-done">▲ Upgraded: ${UP_TEXT[upKind(id)]}</p>`
        :`<p class="tm-txt">One gem upgrade per hero: ${UP_TEXT[upKind(id)]}.${can?'':' Earn gems by clearing levels.'}</p>
          <button class="tm-up${ask?' ask':''}" data-up="${id}" ${can?'':'disabled'}>${ask?'Tap again to buy':`▲ Upgrade · ${ico('gem')} ${UP_COST}`}</button>`);
    }else{
      const tr=o.tr&&TRAITS[o.tr];
      better=`<div class="tm-h">Make them stronger</div>
        <div class="tm-stars" title="${o.s} of 5 stars">${starRow(o.s)}<span>${o.s<5?'A copy from a summon adds a star (+10%).':'Max stars.'}</span></div>
        <div class="tm-trait"><span>Trait</span><b${tr?` style="color:${RCOL[tr.r]}"`:''}>${tr?tr.n:'None'}</b>${tr?`<em>${tr.d}</em>`:''}</div>
        <button class="tm-traits" data-id="${id}">Traits</button>`;
    }
    const full=!inT&&load.length>=6,last=inT&&load.length<=1;
    act=`<button class="tm-act ${inT?'rem':'add'}" ${full||last?'disabled':''}>${inT?'Take out of team':'Add to team'}</button>
      ${full?'<p class="tm-why">Your team is full: take a hero out first.</p>':last?'<p class="tm-why">A team needs at least one hero.</p>':''}`;
  }
  return `${tmTopHTML(id,side)}
    <div class="tm-stats">${statRows(id,side)}</div>
    <div class="tm-move">${d.move?`<b>${d.move}</b> `:''}${d.d}</div>
    ${better}<div class="tm-actbox">${act}</div>`;
}
// the Traits tab's side panel: the chosen hero's trait, the odds, and the Roll and Auto-roll buttons
function tmTraitHTML(){
  const id=tmSel.summon;
  if(!id)return `<p class="tm-pick">Click a hero you own to give them a trait.</p>`;
  const own=owns(id,'summon'),tr=own&&save.own[id].tr&&TRAITS[save.own[id].tr];
  if(!own)return `${tmTopHTML(id,'summon')}<div class="tm-h">How to get</div><p class="tm-txt">${howToGet(id,'summon')}</p><p class="tm-txt">Summon them first, then give them a trait here.</p>`;
  const none=save.tok<1;
  return `${tmTopHTML(id,'summon')}
    <div class="tm-trait tt-now"><span>Trait</span><b${tr?` style="color:${RCOL[tr.r]}"`:''}>${tr?tr.n:'None'}</b>${tr?'':'<em>Roll to give them a trait.</em>'}</div>
    <div class="tm-h">Trait odds</div>
    <div class="tt-odds">${Object.entries(TRAITS).map(([k,t])=>`<div class="tt-row${tr&&tr===t?' on':''}" style="--c:${RCOL[t.r]}"><b>${t.n}</b><span>${t.d}</span><i>${num(t.w/TW*100)}%</i></div>`).join('')}</div>
    <div class="tm-actbox">
      <p class="tt-log" aria-live="polite">${tmLog||(none?'No reroll tokens left. Codes and the pass give more.':'Each roll uses 1 reroll token.')}</p>
      <button class="tm-roll" ${none?'disabled':''}>Roll · ${ico('token')} 1</button>
      <label class="tt-auto">Auto-roll stops at <select id="tmGoal" aria-label="Auto-roll stops at"><option value="E"${tmGoal==='E'?' selected':''}>Epic+</option><option value="M"${tmGoal==='M'?' selected':''}>Mythic</option></select></label>
      <button class="tm-auto" ${none?'disabled':''}>Auto-roll</button>
    </div>`;
}
function tmHelp(){return tmMsg||(tmTraits?'Click a hero you own · Roll gives a random trait · Auto-roll keeps rolling until it hits the rarity you pick'
  :'Click a hero to see them · double-click or drag one to a slot to add it · click a slot to take it out')}
function renderTeam(){
  const side=teamSide,legacy=side==='legacy',all=sideHeroes(side),load=teamOf(side);
  if(!tmSel[side]||!HEROES[tmSel[side]])tmSel[side]=load[0]||all[0]||null;
  const roles=[...new Set(all.map(id=>HEROES[id].role))],els=[...new Set(all.map(id=>HEROES[id].element).filter(Boolean))];
  if(tmRole&&!roles.includes(tmRole))tmRole=null;if(tmEl&&!els.includes(tmEl))tmEl=null;
  const chip=(k,v,on,label)=>`<button class="tm-chip" data-${k}="${v}" aria-pressed="${on}" title="${label}" aria-label="Show only ${label}">${ico(v)}</button>`;
  $('#tmStage').innerHTML=`
    <img class="tm-bg" src="assets/${legacy?'legacy':'summon'}-bg.png" alt="">
    <button class="go-home to-menu tm-menu">Menu</button>
    <button class="xbtn crop kit go-home tm-x" aria-label="Back to the menu" title="Back to the menu"></button>
    <h2 class="plaque crop kit tm-title">Heroes</h2>
    <div class="tm-cur" id="tmCur"></div>
    <div class="tm-tabs" id="teamTabs" role="group" aria-label="Which team, or traits"><button data-side="legacy" aria-pressed="${legacy&&!tmTraits}">Legacy team</button><button data-side="summon" aria-pressed="${!legacy&&!tmTraits}">Summon team</button><button data-traits="1" aria-pressed="${tmTraits}">Traits</button></div>
    <div class="tm-main${tmTraits?' traits':''}" id="tmMain">
      ${tmTraits?`<div class="tm-head"><h3>Traits</h3><span>Summon heroes only · a trait stays until you roll again · Legacy never uses traits</span></div>`
      :`<div class="tm-head"><h3>${legacy?'Legacy team':'Summon team'} <span id="tmCount"></span></h3>
        <span>${legacy?'For story levels · base stats, one gem upgrade each':'For summon modes (coming soon) · stars and traits count'}</span></div>
      <div class="tm-slots" id="tmSlots"></div>`}
      <div class="tm-tools">
        <input type="search" id="tmQ" placeholder="Search heroes" aria-label="Search heroes" value="${tmQ.replace(/"/g,'&quot;')}">
        <div class="tm-chips" role="group" aria-label="Role">${roles.map(r=>chip('role',r,tmRole===r,ROLE_NAME[r]||r)).join('')}</div>
        ${els.length?`<div class="tm-chips" role="group" aria-label="Element">${els.map(e=>chip('el',e,tmEl===e,EL_NAME[e])).join('')}</div>`:''}
        <select id="tmSort" aria-label="Sort by"><option value="rar">Rarity</option><option value="cost">Cost</option><option value="name">Name</option></select>
        <span class="tm-owned" id="tmOwned"></span>
      </div>
      <div class="tm-help" id="tmHelp" aria-live="polite"></div>
      <div class="tm-grid" id="tmGrid"></div>
    </div>
    <div class="tm-side" id="tmSide" aria-live="polite"></div>`;
  $('#tmSort').value=tmSort;
  tmRefresh();
}
function tmRefresh(){
  const side=teamSide,all=sideHeroes(side),load=teamOf(side);
  $('#tmCur').innerHTML=`<span>${ico('gem')}<b>${save.gems}</b></span>${side==='summon'?`<span>${ico('token')}<b>${save.tok}</b></span>`:''}`;
  if(!tmTraits){$('#tmCount').textContent=load.length+' / 6';$('#tmSlots').innerHTML=tmSlotsHTML()}
  $('#tmOwned').textContent=`Owned ${all.filter(id=>owns(id,side)).length} / ${all.length}`;
  const list=tmList();
  $('#tmGrid').innerHTML=list.length?list.map(tmTile).join(''):'<p class="tm-none">No heroes match.</p>';
  $('#tmSide').innerHTML=tmSideHTML();
  $('#tmHelp').textContent=tmHelp();
  $('#tmStage').querySelectorAll('.tm-chip').forEach(b=>b.setAttribute('aria-pressed',b.dataset.role?b.dataset.role===tmRole:b.dataset.el===tmEl));
  cur();
}
function tmSay(m){tmMsg=m;const h=$('#tmHelp');if(h)h.textContent=tmHelp()}
// put a hero in slot i: swap if it's already in the team, replace whoever is there, or add at the end
function tmPlace(id,i){
  const side=teamSide,load=teamOf(side);if(!owns(id,side))return;
  const j=load.indexOf(id);
  if(j>=0){if(i<load.length)[load[i],load[j]]=[load[j],load[i]]}
  else if(i<load.length)load[i]=id;else if(load.length<6)load.push(id);else return tmSay('Your team is full: take a hero out first.');
  tmSel[side]=id;tmMsg='';persist();tmRefresh();
}
function tmToggle(id){
  const side=teamSide,load=teamOf(side),i=load.indexOf(id);if(!owns(id,side))return;
  tmSel[side]=id;
  if(i>=0){if(load.length<=1)return tmSay('A team needs at least one hero.');load.splice(i,1)}
  else if(load.length<6)load.push(id);else{tmRefresh();return tmSay('Your team is full: take a hero out first.')}
  tmMsg='';persist();tmRefresh();
}
(()=>{
  const st=$('#tmStage');
  st.addEventListener('click',e=>{
    const t=e.target,side=teamSide,up=t.closest('.tm-up');
    if(up){if(up.disabled)return;const id=up.dataset.up;
      if(!LG.up[id]&&save.gems>=UP_COST){if(upAsk!==id)upAsk=id;else{save.gems-=UP_COST;LG.up[id]=1;upAsk=null;persist()}}
      tmRefresh();return}
    if(upAsk){upAsk=null;if(!t.closest('.tm-side'))$('#tmSide').innerHTML=tmSideHTML()}
    const tab=t.closest('#teamTabs button');
    if(tab){const tr=!!tab.dataset.traits,to=tr?'summon':tab.dataset.side;
      if(tr!==tmTraits||to!==side){tmTraits=tr;teamSide=to;tmMsg='';tmLog='';renderTeam()}return}
    if(t.closest('.tm-roll')){traitRoll(false);return}
    if(t.closest('.tm-auto')){traitRoll(true);return}
    const chip=t.closest('.tm-chip');
    if(chip){if(chip.dataset.role)tmRole=tmRole===chip.dataset.role?null:chip.dataset.role;else tmEl=tmEl===chip.dataset.el?null:chip.dataset.el;tmRefresh();return}
    const slot=t.closest('.tm-slot[data-id]');
    if(slot){tmToggle(slot.dataset.id);return}
    const tile=t.closest('.tm-tile');
    if(tile){tmSel[side]=tile.dataset.id;tmMsg='';tmLog='';
      st.querySelectorAll('.tm-tile').forEach(b=>{const on=b===tile;b.classList.toggle('sel',on);b.setAttribute('aria-pressed',on)});
      $('#tmSide').innerHTML=tmSideHTML();$('#tmHelp').textContent=tmHelp();
      if(matchMedia('(max-aspect-ratio:1/1)').matches)$('#tmSide').scrollIntoView({behavior:REDUCED?'auto':'smooth',block:'start'});   // phones: the details sit below
      return}
    if(t.closest('.tm-act')){tmToggle(tmSel[side]);return}
    const tr=t.closest('.tm-traits');if(tr){tmTraits=true;tmSel.summon=tr.dataset.id;tmMsg='';tmLog='';renderTeam();return}
    const go=t.closest('.tm-go');if(go){show(go.dataset.go);return}
  });
  st.addEventListener('dblclick',e=>{const tile=!tmTraits&&e.target.closest('.tm-tile:not(.locked)');if(tile&&!teamOf(teamSide).includes(tile.dataset.id))tmToggle(tile.dataset.id)});
  st.addEventListener('input',e=>{if(e.target.id!=='tmQ')return;tmQ=e.target.value;const list=tmList();
    $('#tmGrid').innerHTML=list.length?list.map(tmTile).join(''):'<p class="tm-none">No heroes match.</p>'});
  st.addEventListener('change',e=>{if(e.target.id==='tmSort'){tmSort=e.target.value;tmRefresh()}if(e.target.id==='tmGoal')tmGoal=e.target.value});
  // drag a hero from your heroes (or between slots) onto a slot; drag a team hero back onto your heroes to take it out
  st.addEventListener('dragstart',e=>{const s=e.target.closest('[draggable="true"][data-id]');if(!s)return;
    tmDrag={id:s.dataset.id,fromSlot:s.classList.contains('tm-slot')};e.dataTransfer.setData('text/plain',s.dataset.id);e.dataTransfer.effectAllowed='move';st.classList.add('dragging')});
  st.addEventListener('dragend',()=>{tmDrag=null;st.classList.remove('dragging');st.querySelectorAll('.over').forEach(x=>x.classList.remove('over'))});
  st.addEventListener('dragover',e=>{if(!tmDrag)return;const s=e.target.closest('.tm-sw')||tmDrag.fromSlot&&e.target.closest('.tm-grid');
    st.querySelectorAll('.over').forEach(x=>x!==s&&x.classList.remove('over'));if(s){e.preventDefault();e.dataTransfer.dropEffect='move';s.classList.add('over')}});
  st.addEventListener('drop',e=>{if(!tmDrag)return;const s=e.target.closest('.tm-sw'),g=e.target.closest('.tm-grid'),d=tmDrag;tmDrag=null;
    if(s){e.preventDefault();tmPlace(d.id,+s.dataset.slot)}else if(g&&d.fromSlot){e.preventDefault();if(teamOf(teamSide).includes(d.id))tmToggle(d.id)}});
})();

/* ---------------- Index: every character (Phase UI step U.3, 2026-12-20) ----------------
   Browse on the left, look closer on the right (docs/DESIGN.md Part 3). Heroes: the 13 you can get (Legacy and
   summon). Villains: World 1's 14. Not found yet stays visible under a dark layer with a padlock (an unseen
   villain's name stays "???"); a fresh find wears NEW until you look at it. Stats get a grade (S/A/B/C) next to
   every other hero or villain, so the numbers mean something. It reuses the team view's screen pieces (tm-*).
   Villain pictures: their own sprites in the owner's villain-frames-hd.webp (grunt, heavy, boss). Look-only. */
const IX_HEROES=()=>{const ids=[];for(const s of ['legacy','summon'])sideHeroes(s).forEach(id=>{if(!ids.includes(id))ids.push(id)});return ids};
const IX_VILLAINS=()=>{const ids=[];for(const W of WORLDS)W.levels.forEach((l,i)=>levelFoes(W.id,i+1).forEach(id=>{if(!ids.includes(id))ids.push(id)}));return ids};
// villain card frames in assets/villain-frames-hd.webp (1536 x 1024): the frame, then its window and name plate in shares of it
const VFRAME={grunt:{r:[16,80,488,888],win:[.098,.099,.098,.225],plate:[.12,.82,.12,.09]},
  heavy:{r:[520,72,496,896],win:[.145,.125,.145,.223],plate:[.13,.82,.13,.09]},
  boss:{r:[1024,8,496,976],win:[.161,.189,.161,.221],plate:[.14,.808,.14,.09]}};
const TIER_NAME={grunt:'Grunt',heavy:'Heavy',boss:'Boss'},TIER_COL={grunt:'#aab3bf',heavy:'#e0675a',boss:'#c77dff'};
// a villain's standing picture (the 3x one when there is one) as an image address, or null
function vpic(id){const d=FOES[id],k=d.art?FOES[d.art].img:d.img;if(!k)return null;
  const hd=typeof SPRITE_PNG_HD!=='undefined'&&SPRITE_PNG_HD[k],p=hd||typeof SPRITE_PNG!=='undefined'&&SPRITE_PNG[k];return p?'data:image/png;base64,'+p:null}
for(const id in FOES)cutFace('v:'+id,vpic(id),{});

// What the save remembers: villains you've met (save.seen) and finds you've looked at in the Index (save.ix.looked).
// Villains in levels you'd already cleared count as met; anything found before the Index existed counts as looked at.
if(!save.seen){save.seen={};for(const W of WORLDS)W.levels.forEach((l,i)=>{if(LG.prog[W.id]>=i+1)levelFoes(W.id,i+1).forEach(id=>save.seen[id]=1)})}
const found=id=>!!(LG.own[id]||save.own[id]);
if(!save.ix){save.ix={looked:{}};IX_HEROES().forEach(id=>{if(found(id))save.ix.looked[id]=1});Object.keys(save.seen).forEach(id=>save.ix.looked['v:'+id]=1)}
persist();
const ixNew=key=>!save.ix.looked[key]&&(key.startsWith('v:')?!!save.seen[key.slice(2)]:found(key));
const anyNew=()=>IX_HEROES().some(ixNew)||IX_VILLAINS().some(id=>ixNew('v:'+id));

// grades: S / A / B / C by rank among the group (higher is better unless low)
function gradeOf(v,all,low){const vs=all.filter(x=>x>0).sort((a,b)=>low?a-b:b-a);if(!(v>0)||vs.length<2)return '';
  const p=vs.indexOf(v)/(vs.length-1);return p<=.15?'S':p<=.4?'A':p<=.75?'B':'C'}
const heroDps=d=>d.dmg&&d.attack!=='oneshot'?d.dmg/(d.rate||1):0;
const villainHp=d=>d.hp+(d.armor||0)+(d.shield||0),villainHit=d=>d.smash?d.smash.hit/d.smash.every:d.dmg;
function villainLines(d){
  const L=[];
  if(d.tier==='boss')L.push('The World boss: changes form as it loses health, fires a Death Beam down a lane and can hold a hero still.');
  if(d.armor)L.push('Armor soaks every hit first, then breaks off.');
  if(d.shield)L.push('Holds a shield that stops shots, beams and punches; lobs, bombs, burns and lightning get past.');
  if(d.fly)L.push('Flies over your heroes without stopping; punches and lobs can\'t reach it.');
  if(d.dig)L.push('Digs underground, pops up at the far left and walks into your heroes from behind.');
  if(d.rally)L.push('Villains near it move faster.');
  if(d.heal)L.push('Heals nearby villains every few seconds.');
  if(d.smash)L.push('Winds up, then smashes the hero in front of it.');
  if(d.regen)L.push('Regrows health when nothing hits it for a while.');
  if(d.spd>=40)L.push('Runs fast.');
  return L.length?L.join(' '):d.tier==='heavy'?'A big brute with lots of health: walks up the lane and bites whatever hero is in its way.':'A foot soldier: walks up the lane and bites whatever hero is in its way.';
}
function firstLevel(id){for(const W of WORLDS)for(let i=0;i<W.levels.length;i++)if(levelFoes(W.id,i+1).includes(id))return W.id+'-'+(i+1);return null}

let ixTab='heroes',ixSel={heroes:null,villains:null},ixRar=null,ixSide=null,ixTier=null,ixQ='';
function ixList(){
  const q=ixQ.trim().toLowerCase();
  if(ixTab==='heroes')return IX_HEROES().filter(id=>{const d=HEROES[id],legacy=sideHeroes('legacy').includes(id),summon=sideHeroes('summon').includes(id);
    return (!q||(found(id)&&(d.n+' '+d.t).toLowerCase().includes(q)))&&(!ixRar||d.rar===ixRar)&&(!ixSide||(ixSide==='legacy'?legacy:summon))});
  return IX_VILLAINS().filter(id=>{const d=FOES[id];return (!q||(save.seen[id]&&d.n.toLowerCase().includes(q)))&&(!ixTier||d.tier===ixTier)});
}
function ixTile(id){
  const sel=ixSel[ixTab]===id;
  if(ixTab==='heroes'){const d=HEROES[id],f=found(id),nw=ixNew(id),el=d.element;
    return `<button class="tm-tile ix-tile ${d.rar}${f?'':' locked'}${sel?' sel':''}" data-id="${id}" aria-pressed="${sel}" aria-label="${f?d.n:'Not found yet'}${nw?', new':''}">
      <span class="tm-face"><img data-face="${id}" src="${face(id)}" alt="" draggable="false"></span>
      ${el?`<span class="tm-el">${ico(el)}</span>`:''}${f?nw?'<span class="ix-new">NEW</span>':'':`<span class="tm-mk">${ico('lock')}</span>`}
      <span class="tm-nm">${f?d.n:'???'}</span></button>`}
  const d=FOES[id],s=!!save.seen[id],nw=ixNew('v:'+id);
  return `<button class="tm-tile ix-tile v${s?'':' locked'}${sel?' sel':''}" style="--c:${TIER_COL[d.tier]}" data-id="${id}" aria-pressed="${sel}" aria-label="${s?d.n:'Not seen yet'}${nw?', new':''}">
    <span class="tm-face"><img data-face="v:${id}" src="${FACE['v:'+id]||vpic(id)||''}" alt="" draggable="false"></span>
    ${d.tier==='boss'?`<span class="tm-el" title="Boss">${ico('boss')}</span>`:''}${s?nw?'<span class="ix-new">NEW</span>':'':`<span class="tm-mk">${ico('lock')}</span>`}
    <span class="tm-nm">${s?d.n:'???'}</span></button>`;
}
function ixGradeRow(i,label,v,g){return `<div class="tm-stat">${ico(i)}<span>${label}</span><b>${v}${g?` <em class="ix-g ${g}">${g}</em>`:''}</b></div>`}
function ixSideHTML(){
  const id=ixSel[ixTab];if(!id)return '<p class="tm-pick">Click a card to look closer.</p>';
  if(ixTab==='heroes'){
    const d=HEROES[id],f=found(id),el=d.element,all=IX_HEROES().map(k=>HEROES[k]),inL=sideHeroes('legacy').includes(id),inS=sideHeroes('summon').includes(id);
    const sides=[inL&&'Legacy',inS&&'Summon'].filter(Boolean).join(' + ');
    const get=[inL&&howToGet(id,'legacy'),inS&&howToGet(id,'summon')].filter(Boolean).map(s=>`<li>${s}</li>`).join('');
    const rows=[ixGradeRow('yen','Cost',d.cost,gradeOf(d.cost,all.map(h=>h.cost),true))];
    if(d.hp<9999)rows.push(ixGradeRow('health','Health',d.hp,gradeOf(d.hp,all.filter(h=>h.hp<9999).map(h=>h.hp))));
    if(d.attack==='coin')rows.push(ixGradeRow('money','Makes',`¥${d.make} / ${d.every}s`,''));
    else if(d.dmg){rows.push(ixGradeRow('damage',d.attack==='oneshot'?'Blast':'Damage / s',d.attack==='oneshot'?d.dmg:num(heroDps(d)),d.attack==='oneshot'?'':gradeOf(heroDps(d),all.map(heroDps))));
      if(d.attack!=='oneshot')rows.push(ixGradeRow('speed','Attacks every',num(d.rate)+'s',''))}
    rows.push(ixGradeRow('recharge','Recharge',d.cd+'s',gradeOf(d.cd,all.map(h=>h.cd),true)));
    const go=LG.own[id]?'legacy':save.own[id]?'summon':null;
    return `<div class="tm-top">
        <span class="rframe crop rf ${d.rar}${f?'':' locked'}"><img src="${IMG[id]}" alt="">${f?'':`<span class="tm-lockpic">${ico('lock')}</span>`}<span class="rname">${f?d.n:'???'}</span></span>
        <div class="tm-who"><h3>${f?d.n:'???'}</h3><div class="tm-t">${f?d.t:'Not found yet'}</div><div class="tm-pills"><span class="tm-pill ${d.rar}">${RN[d.rar]}</span><span class="tm-pill">${ico(d.role)}${ROLE_NAME[d.role]||d.role}</span>${el?`<span class="tm-pill el" style="--c:${ELEMENTS[el].col}">${ico(el)}${EL_NAME[el]}</span>`:''}<span class="tm-pill">${sides}</span><span class="tm-pill">World ${d.w}</span></div></div>
      </div>
      <div class="tm-stats">${rows.join('')}</div>
      <div class="tm-move">${d.move?`<b>${d.move}</b> `:''}${d.d}</div>
      <div class="tm-h">${f?'Found':'How to get'}</div><ul class="ix-get">${get}</ul>
      <div class="tm-actbox">${go?`<button class="ix-open" data-side="${go}">See in Heroes</button>`:`<button class="tm-go" data-go="${inL?'play':'summon'}">${inL?'Go to Legacy':'Go to Summon'}</button>`}</div>`;
  }
  const d=FOES[id],s=!!save.seen[id],F=VFRAME[d.tier]||VFRAME.grunt,all=IX_VILLAINS().map(k=>FOES[k]),[x,y,w,h]=F.r,[wl,wt,wr,wb]=F.win,[pl,pt,pr,ph]=F.plate,at=firstLevel(id);
  const pills=`<span class="tm-pill" style="--c:${TIER_COL[d.tier]}">${TIER_NAME[d.tier]}</span>${d.kind?`<span class="tm-pill">${d.kind}</span>`:''}${d.weak?`<span class="tm-pill el" style="--c:${ELEMENTS[d.weak].col}">Weak: ${ico(d.weak)}${EL_NAME[d.weak]}</span>`:''}`;
  const rows=[ixGradeRow('health','Health',villainHp(d)+(d.armor?` (${d.armor} armor)`:d.shield?` (${d.shield} shield)`:''),gradeOf(villainHp(d),all.map(villainHp))),
    ixGradeRow('speed','Speed',d.spd,gradeOf(d.spd,all.map(v=>v.spd))),
    ixGradeRow('damage',d.smash?'Smash':'Bite',d.smash?d.smash.hit:d.dmg||'—',gradeOf(villainHit(d),all.map(villainHit)))];
  return `<div class="tm-top ix-vtop">
      <span class="ix-vframe crop vfr${s?'':' locked'}" style="${cropVars(F.r)};aspect-ratio:${w} / ${h}">
        <span class="ix-vwin" style="left:${wl*100}%;top:${wt*100}%;right:${wr*100}%;bottom:${wb*100}%"><img src="${vpic(id)||''}" alt="">${s?'':`<span class="tm-lockpic">${ico('lock')}</span>`}</span>
        <span class="ix-vname" style="left:${pl*100}%;top:${pt*100}%;right:${pr*100}%;height:${ph*100}%">${s?d.n:'???'}</span></span>
      <div class="tm-who"><h3>${s?d.n:'???'}</h3><div class="tm-t">${s?`${at?'First met in level '+at:''}`:'Not seen yet'}</div><div class="tm-pills">${s?pills:`<span class="tm-pill" style="--c:${TIER_COL[d.tier]}">${TIER_NAME[d.tier]}</span>`}</div></div>
    </div>
    ${s?`<div class="tm-stats">${rows.join('')}</div><div class="tm-h">What it does</div><div class="tm-move">${villainLines(d)}</div>`
      :`<div class="tm-h">How to see it</div><p class="tm-txt">Meet it in a battle${at?`: it first shows up in level ${at}`:''}.</p>`}`;
}
function renderIndex(){
  const H=IX_HEROES(),V=IX_VILLAINS(),heroes=ixTab==='heroes';
  if(!ixSel[ixTab])ixSel[ixTab]=(heroes?H:V)[0];
  $('#ixStage').innerHTML=`
    <img class="tm-bg" src="assets/legacy-bg.png" alt="">
    <button class="go-home to-menu tm-menu">Menu</button>
    <button class="xbtn crop kit go-home tm-x" aria-label="Back to the menu" title="Back to the menu"></button>
    <h2 class="plaque crop kit tm-title ix-title">Index</h2>
    <div class="tm-tabs" id="ixTabs" role="group" aria-label="Heroes or villains"><button data-tab="heroes" aria-pressed="${heroes}">Heroes</button><button data-tab="villains" aria-pressed="${!heroes}">Villains</button></div>
    <div class="tm-main ix-main" id="ixMain">
      <div class="tm-head"><h3>${heroes?'Every hero':'Every villain'}</h3><span class="ix-count">${ico('chest')} Heroes found <b>${H.filter(found).length} / ${H.length}</b> · Villains seen <b>${V.filter(id=>save.seen[id]).length} / ${V.length}</b></span></div>
      <div class="tm-tools">
        <input type="search" id="ixQ" placeholder="Search" aria-label="Search" value="${ixQ.replace(/"/g,'&quot;')}">
        ${heroes?`<div class="tm-chips ix-chips" role="group" aria-label="Rarity">${['R','E','M'].map(r=>`<button class="tm-chip ix-chip ${r}" data-rar="${r}" aria-pressed="${ixRar===r}">${RN[r]}</button>`).join('')}</div>
          <div class="tm-chips ix-chips" role="group" aria-label="Side">${['legacy','summon'].map(s=>`<button class="tm-chip ix-chip" data-side="${s}" aria-pressed="${ixSide===s}">${s==='legacy'?'Legacy':'Summon'}</button>`).join('')}</div>`
        :`<div class="tm-chips ix-chips" role="group" aria-label="Type">${['grunt','heavy','boss'].map(t=>`<button class="tm-chip ix-chip" data-tier="${t}" aria-pressed="${ixTier===t}" style="--c:${TIER_COL[t]}">${TIER_NAME[t]}</button>`).join('')}</div>`}
        <span class="tm-owned">World 1 · Alien Planet</span>
      </div>
      <div class="tm-help">Click a card to look closer${heroes?' · heroes come from Legacy levels and summon banners':' · you meet villains in battles'}</div>
      <div class="tm-grid ix-grid" id="ixGrid"></div>
    </div>
    <div class="tm-side" id="ixSide" aria-live="polite"></div>`;
  ixRefresh();
}
function ixRefresh(){
  const list=ixList(),key=id=>ixTab==='heroes'?id:'v:'+id,id=ixSel[ixTab];
  $('#ixSide').innerHTML=ixSideHTML();
  if(id&&ixNew(key(id))){save.ix.looked[key(id)]=1;persist()}   // looked at: its NEW goes
  $('#ixGrid').innerHTML=list.length?list.map(ixTile).join(''):'<p class="tm-none">Nothing matches.</p>';
  menuBadges();
}
(()=>{
  const st=$('#ixStage');
  st.addEventListener('click',e=>{
    const t=e.target,tab=t.closest('#ixTabs button');
    if(tab){if(tab.dataset.tab!==ixTab){ixTab=tab.dataset.tab;renderIndex()}return}
    const c=t.closest('.ix-chip');
    if(c){if(c.dataset.rar)ixRar=ixRar===c.dataset.rar?null:c.dataset.rar;else if(c.dataset.side)ixSide=ixSide===c.dataset.side?null:c.dataset.side;else ixTier=ixTier===c.dataset.tier?null:c.dataset.tier;
      st.querySelectorAll('.ix-chip').forEach(b=>b.setAttribute('aria-pressed',b.dataset.rar?b.dataset.rar===ixRar:b.dataset.side?b.dataset.side===ixSide:b.dataset.tier===ixTier));ixRefresh();return}
    const tile=t.closest('.ix-tile');
    if(tile){ixSel[ixTab]=tile.dataset.id;ixRefresh();
      if(matchMedia('(max-aspect-ratio:1/1)').matches)$('#ixSide').scrollIntoView({behavior:REDUCED?'auto':'smooth',block:'start'});return}
    const op=t.closest('.ix-open');if(op){teamSide=op.dataset.side;tmSel[teamSide]=ixSel.heroes;show('team');return}
    const go=t.closest('.tm-go');if(go){show(go.dataset.go);return}
  });
  st.addEventListener('input',e=>{if(e.target.id!=='ixQ')return;ixQ=e.target.value;const list=ixList();
    $('#ixGrid').innerHTML=list.length?list.map(ixTile).join(''):'<p class="tm-none">Nothing matches.</p>'});
})();

/* ---------------- Daily login (Phase UI step U.5, 2026-12-20) ----------------
   A 7-day reward window over the menu (docs/DESIGN.md Part 3). Today's reward is the one thing to look at: the
   biggest, brightest card (the owner's login-cards-hd.webp) with the one green Claim button; claimed days wear the
   owner's red stamp, coming days stay visible with their padlock, day 7 has its own ornate card. One claim per
   calendar day (the device's clock); a missed day doesn't reset you, you carry on from the next day; after day 7
   it starts again at day 1. It opens once a day after the loading screen when a reward is waiting, and the Daily
   button on the menu bar wears a red "!" until you claim. It pays only summon-side things (gems, tokens,
   summon tickets). The rewards are data: change DAILY to change them. */
const DAILY=[{gems:100},{tok:3},{gems:150},{tok:5},{gems:200},{gems:150,tok:5},{gems:600,tix:1}];
// login-cards-hd.webp (1536 x 1024): [x,y,w,h] of each card, and the plain middle of each in shares of the card
const LC={coming:[48,48,320,400],claimed:[416,48,320,400],bigComing:[784,32,352,416],bigClaimed:[1160,32,352,416],
  today:[24,472,704,512],bigToday:[736,472,784,512]};
const REWARD_ICON={gems:'gem',tok:'token',tix:'ticket'},REWARD_NAME={gems:'gems',tok:'trait tokens',tix:'summon ticket'};
const dayKey=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
if(!save.login)save.login={day:0,last:null,auto:null};   // day: rewards claimed this cycle; last: the date of the last claim
function dailyState(){
  const L=save.login,today=dayKey(),done=L.last===today;
  const day=!done&&L.day>=7?0:L.day;   // after day 7 a new cycle starts on the next day
  return {done,day,focus:done?day-1:day};   // focus: the day on the big card (index 0-6)
}
const dailyReady=()=>!dailyState().done;
function rewardLine(r,sep=' + '){return Object.keys(r).map(k=>`${ico(REWARD_ICON[k])}<b>${r[k]}</b>`).join(sep)}
function rewardWords(r){return Object.keys(r).map(k=>r[k]+' '+(k==='tix'&&r[k]>1?'summon tickets':REWARD_NAME[k])).join(' and ')}
function dlCard(i,S){
  const big=i===S.focus,best=i===6,claimed=i<S.day||(S.done&&i===S.focus),r=DAILY[i];
  const key=big?(best?'bigToday':'today'):claimed?(best?'bigClaimed':'claimed'):(best?'bigComing':'coming'),[,,w,h]=LC[key];
  const lab=big?(S.done?'Claimed':'Today'):'Day '+(i+1);
  return `<div class="dl-card crop lcf ${key}${big?' big':''}${claimed?' got':''}" style="${cropVars(LC[key])};aspect-ratio:${w} / ${h}" aria-label="Day ${i+1}: ${rewardWords(r)}${claimed?', claimed':big?', ready':''}">
    <span class="dl-in"><span class="dl-day">${big?`Day ${i+1} · `:''}${lab}</span>
      ${claimed&&!big?'':`<span class="dl-ico">${Object.keys(r).map(k=>ico(REWARD_ICON[k])).join('')}</span>`}
      <span class="dl-amt">${Object.keys(r).map(k=>(claimed&&!big?ico(REWARD_ICON[k]):'')+r[k]).join(' + ')}</span></span>
    ${big&&S.done?`<span class="dl-stamp">${ico('stamp')}</span>`:''}</div>`;
}
function renderDaily(){
  const S=dailyState(),n=S.done?S.day:S.day+1;
  const status=S.done?(S.day>=7?'All 7 claimed! Come back tomorrow: it starts again at Day 1.':`Claimed! Come back tomorrow for Day ${S.day+1}.`):'Ready to claim!';
  $('#dlBox').innerHTML=`
    <div class="dl-panel" id="dlPanel">
      <h2 class="plaque crop kit dl-title">Daily Login</h2>
      <button class="xbtn crop kit dl-x" aria-label="Close" title="Close"></button>
      <div class="dl-head">
        <div class="dl-prog"><span>Day <b>${n}</b> of 7</span><span class="dl-bar" role="progressbar" aria-valuemin="0" aria-valuemax="7" aria-valuenow="${S.day+(S.done?0:0)}">${DAILY.map((r,i)=>`<i class="${i<S.day?'on':''}${i===S.focus&&!S.done?' now':''}"></i>`).join('')}</span></div>
        <div class="dl-status ${S.done?'':'ready'}" aria-live="polite">${status}</div>
      </div>
      <div class="dl-row" style="--big:${S.focus+1}">${DAILY.map((r,i)=>dlCard(i,S)).join('')}
        <div class="dl-claimbox" style="grid-column:${S.focus+1}"><button class="dl-claim" ${S.done?'disabled':''}>${S.done?'Claimed':'Claim'}</button></div></div>
      <p class="dl-note">One reward a day. Miss a day and you simply carry on from the next one. Rewards go to the summon side: gems, trait tokens and summon tickets.</p>
    </div>`;
  dressAll();
}
function openDaily(){$('#daily').hidden=false;renderDaily();($('#dlBox .dl-claim:not(:disabled)')||$('#dlBox .dl-x')).focus()}
function closeDaily(){$('#daily').hidden=true;menuBadges();if(view==='menu')$('.menu-bar [data-go="daily"], .menu-tile[data-go="daily"]')?.focus()}
function claimDaily(){
  const S=dailyState();if(S.done)return;
  const r=DAILY[S.day];save.gems+=r.gems||0;save.tok+=r.tok||0;save.tix+=r.tix||0;
  save.login={...save.login,day:S.day+1,last:dayKey()};passXP(PASS_XP.daily);
  persist();cur();renderDaily();playSfx('reward');
  const st=$('#dlBox .dl-status');st.textContent=`+ ${rewardWords(r)} and ${PASS_XP.daily} pass XP! `+st.textContent;
  $('#dlBox .dl-x').focus();
}
$('#daily').addEventListener('click',e=>{
  if(e.target.closest('.dl-claim'))return claimDaily();
  if(e.target.closest('.dl-x')||e.target.id==='daily')closeDaily();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#daily').hidden){closeDaily();e.stopImmediatePropagation()}},true);
// once a day, after the loading screen, when a reward is waiting
function dailyAuto(){const t=dayKey();if(dailyReady()&&save.login.auto!==t&&view==='menu'){save.login.auto=t;persist();openDaily()}}

/* ---------------- Battle pass (Phase UI step U.6, 2026-12-20) ----------------
   The basic, always-on pass (docs/DESIGN.md Part 3): Season 1, 50 tiers, no end date until Season 2 exists.
   The prize is on show: the hero the pass advertises (its tier-50 reward) stands big in the owner's alcove on the
   left (pass-showcase-hd.webp). The track runs left to right (pass-track-hd.webp): free rewards on top, premium below, the
   road between them with a numbered marker per tier; the part you've travelled is lit. Free tiles are wood,
   premium gold; not reached is plain, ready glows, claimed wears the stamp. XP comes from every battle (more for a
   win) and the daily login claim. Rewards are summon-side only (gems, tokens, summon tickets, a summon hero),
   never anything that enters Legacy. The browser game never takes real money: the premium row is shown locked
   ("comes with the Roblox version") until the owner decides otherwise. The season is data: Season 2 is mostly a
   new PASS. */
const PASS_XP={win:40,loss:15,daily:30};   // XP per battle won / lost and per daily login claim
const PASS=(()=>{
  const tiers=[];
  for(let t=1;t<=50;t++){
    const free=t===50?{hero:'akane'}:t%10===0?{tix:2}:t%5===0?{tix:1}:t%2?{gems:60}:{tok:3};
    const prem=t===50?{gems:1500}:t%10===0?{tix:3}:t%5===0?{gems:300}:t%2?{gems:120}:{tok:6};
    tiers.push({free,prem});
  }
  return {season:1,n:'Season 1',per:100,hero:'akane',premium:false,tiers};   // per: XP for each tier
})();
// pass-track-hd.webp and pass-showcase-hd.webp (1536 x 1024): [x,y,w,h]; full = the whole piece (rays and crown included),
// tile = the part that lines up with the others
const PT={free:{off:{full:[168,48,296,272],tile:[168,48,296,272]},ready:{full:[560,0,408,360],tile:[616,48,304,272]},done:{full:[1072,48,304,288],tile:[1072,48,296,272]}},
  prem:{off:{full:[152,368,328,328],tile:[160,408,312,288]},ready:{full:[552,368,424,376],tile:[608,408,312,288]},done:{full:[1056,368,320,336],tile:[1064,408,304,288]}},
  road:[40,824,384,104],roadLit:[464,824,384,104],
  mark:{off:{full:[880,792,168,168],tile:[880,792,168,168]},on:{full:[1080,792,168,168],tile:[1080,792,168,168]},now:{full:[1264,752,248,248],tile:[1304,792,168,168]}}};
const PSH={alcove:[24,8,608,992],emblem:[728,40,688,536],bar:[648,648,848,136],fill:[672,848,800,80]};
// a piece drawn over the box of its `tile` part, sticking out where the art does (rays, crown, stamp)
function ptPiece(cls,P){const [fx,fy,fw,fh]=P.full,[tx,ty,tw,th]=P.tile;
  return `<span class="crop ${cls}" style="${cropVars(P.full)};left:${(fx-tx)/tw*100}%;top:${(fy-ty)/th*100}%;width:${fw/tw*100}%;height:${fh/th*100}%"></span>`}
if(!save.pass||save.pass.s!==PASS.season)save.pass={s:PASS.season,xp:0,got:{}};
const passTier=()=>Math.min(PASS.tiers.length,1+Math.floor(save.pass.xp/PASS.per));   // tiers reached (you start on tier 1)
const passReady=t=>t<=passTier()&&!save.pass.got['f'+t];
const passAnyReady=()=>PASS.tiers.some((x,i)=>passReady(i+1));
function passXP(n){save.pass.xp+=n;persist()}
function rewardHTML(r){
  if(r.hero)return `<span class="ps-hero"><img data-face="${r.hero}" src="${face(r.hero)}" alt=""></span><b>${HEROES[r.hero].n}</b>`;
  const k=Object.keys(r)[0];return `${ico(REWARD_ICON[k])}<b>${r[k]}</b>`;
}
function rewardText(r){return r.hero?HEROES[r.hero].n+' (a summon hero; a star if you have them)':rewardWords(r)}
function psTile(t,row){
  const T=PASS.tiers[t-1],r=row==='free'?T.free:T.prem,reached=t<=passTier(),got=row==='free'&&save.pass.got['f'+t];
  const locked=row==='prem'&&!PASS.premium,st=got?'done':reached&&!locked?'ready':'off';
  const lab=`Tier ${t} ${row==='free'?'free':'premium'} reward: ${rewardText(r)}${got?', claimed':st==='ready'?', ready to claim':locked?', premium (locked)':', not reached'}`;
  return `<button class="ps-tile ${row} ${st}${locked?' locked':''}" data-t="${t}" data-row="${row}" ${st==='ready'?'':'aria-disabled="true"'} aria-label="${lab}" title="${lab}">
    ${ptPiece(row==='free'?'ptf':'ptf',PT[row][st])}<span class="ps-rw">${rewardHTML(r)}</span>${locked?`<span class="ps-lock">${ico('lock')}</span>`:''}</button>`;
}
function renderPass(){
  const cur=passTier(),xp=save.pass.xp,max=cur>=PASS.tiers.length,into=max?PASS.per:xp%PASS.per,H=HEROES[PASS.hero],ready=PASS.tiers.filter((x,i)=>passReady(i+1)).length;
  const cols=PASS.tiers.map((T,i)=>{const t=i+1,m=t<cur?'on':t===cur?'now':'off',lit=t<cur?100:t===cur?50:0;
    return `<div class="ps-col${t===cur?' now':''}">${psTile(t,'free')}
      <div class="ps-road"><span class="crop ptf ps-seg" style="${cropVars(PT.road)}"></span>${lit?`<span class="crop ptf ps-seg lit" style="${cropVars(PT.roadLit)};clip-path:inset(0 ${100-lit}% 0 0)"></span>`:''}
        <span class="ps-mark ${m}">${ptPiece('ptf',PT.mark[m])}<b>${t}</b></span></div>
      ${psTile(t,'prem')}</div>`}).join('');
  const [,,bw,bh]=PSH.bar,[fx,fy,fw,fh]=PSH.fill,[ax,ay,aw,ah]=PSH.alcove,[ex,ey,ew,eh]=PSH.emblem;
  $('#psStage').innerHTML=`
    <img class="tm-bg" src="assets/summon-bg.png" alt="">
    <button class="go-home to-menu tm-menu">Menu</button>
    <button class="xbtn crop kit go-home tm-x" aria-label="Back to the menu" title="Back to the menu"></button>
    <h2 class="plaque crop kit tm-title ps-title">Battle Pass</h2>
    <div class="ps-alcove crop psh" style="${cropVars(PSH.alcove)};aspect-ratio:${aw} / ${ah}">
      <img class="ps-prize" src="${IMG[PASS.hero]}" alt="${H.n}">
    </div>
    <div class="ps-prizecap"><span>Tier ${PASS.tiers.length} prize</span><b class="${H.rar}">${H.n}</b><i>${RN[H.rar]} · ${ROLE_NAME[H.role]||H.role}</i></div>
    <div class="ps-top">
      <div class="ps-emblem crop psh" style="${cropVars(PSH.emblem)};aspect-ratio:${ew} / ${eh}"><span>${PASS.n}</span></div>
      <div class="ps-xp">
        <div class="ps-tier">Tier <b>${cur}</b><span>/ ${PASS.tiers.length}</span></div>
        <div class="ps-bar crop psh" style="${cropVars(PSH.bar)};aspect-ratio:${bw} / ${bh}" role="progressbar" aria-valuemin="0" aria-valuemax="${PASS.per}" aria-valuenow="${into}" aria-label="XP to the next tier">
          <span class="crop psh ps-fill" style="${cropVars(PSH.fill)};left:${(fx-PSH.bar[0])/bw*100}%;top:${(fy-PSH.bar[1])/bh*100}%;width:${fw/bw*100}%;height:${fh/bh*100}%;clip-path:inset(0 ${100-into/PASS.per*100}% 0 0)"></span>
          <b>${max?'MAX':`${into} / ${PASS.per} XP`}</b></div>
        <div class="ps-how">Earn XP from every battle (${PASS_XP.win} for a win, ${PASS_XP.loss} for a loss) and your daily login (${PASS_XP.daily}).</div>
      </div>
    </div>
    <div class="ps-rows" aria-hidden="true"><span class="ps-rl free">Free</span><span class="ps-rl prem">Premium</span></div>
    <div class="ps-track" id="psTrack" tabindex="0" aria-label="Pass rewards, tier 1 to ${PASS.tiers.length}">${cols}</div>
    <div class="ps-foot">
      <span class="ps-msg" id="psMsg" aria-live="polite">${ready?`${ready} reward${ready>1?'s':''} ready!`:'Win battles to reach the next tier.'}</span>
      <button class="ps-all" ${ready?'':'disabled'}>Claim all${ready?` (${ready})`:''}</button>
      <span class="ps-prem">${ico('lock')} The premium row comes with the Roblox version.</span>
    </div>`;
  dressAll();
  const tr=$('#psTrack'),now=tr.querySelector('.ps-col.now');
  if(now)tr.scrollLeft=Math.max(0,now.offsetLeft-tr.clientWidth*.3);   // open at your tier
}
function passClaim(ts){
  const got=[];
  for(const t of ts){if(!passReady(t))continue;const r=PASS.tiers[t-1].free;save.pass.got['f'+t]=1;
    if(r.hero){const o=save.own[r.hero];if(!o)save.own[r.hero]={s:1};else if(o.s<5)o.s++;else save.gems+=50}
    else{save.gems+=r.gems||0;save.tok+=r.tok||0;save.tix+=r.tix||0}
    got.push(r)}
  if(!got.length)return;
  persist();cur();playSfx('reward');
  const sum={};let hero=null;got.forEach(r=>{if(r.hero)hero=r.hero;else for(const k in r)sum[k]=(sum[k]||0)+r[k]});
  const left=$('#psTrack').scrollLeft;renderPass();$('#psTrack').scrollLeft=left;
  $('#psMsg').textContent='+ '+[rewardWords(sum),hero&&HEROES[hero].n].filter(Boolean).join(' and ')+'!';
  menuBadges();
}
(()=>{
  const st=$('#psStage');
  st.addEventListener('click',e=>{
    const tile=e.target.closest('.ps-tile');
    if(tile){if(tile.classList.contains('ready'))passClaim([+tile.dataset.t]);
      else if(tile.classList.contains('locked'))$('#psMsg').textContent='The premium row comes with the Roblox version.';
      else if(!tile.classList.contains('done'))$('#psMsg').textContent=`Reach tier ${tile.dataset.t} to claim this.`;return}
    if(e.target.closest('.ps-all'))passClaim(PASS.tiers.map((x,i)=>i+1));
  });
  // a mouse wheel scrolls the track sideways
  st.addEventListener('wheel',e=>{const tr=e.target.closest('#psTrack');if(!tr||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;tr.scrollLeft+=e.deltaY;e.preventDefault()},{passive:false});
})();

/* ---------------- Summon (step 3.1; Phase UI step U.4; banners redone 2026-12-20 from the owner's pitch) ----------------
   Two banners, not tied to worlds (BANNERS): Limited (the newest heroes) and Standard (every other summon hero),
   picked with the tabs at the top; a third tab opens the Index. The banner fills the middle like a poster: its
   name, what's special and the pity on the left; its 5-star big in the middle on the glowing floor of the owner's
   shrine (summon-bg.png); its 4-stars on the right. Show odds swaps the picture for every hero's exact chance.
   Rarity in stars: Rare 3, Epic 4, Mythic 5. Every PITY4 pulls bring a 4-star or better; pull PITY brings the
   banner's 5-star at the latest (each banner counts its own pulls, save.bp). Summon x1 / x10 at the bottom; a
   summon ticket pays for one x1 pull. Skip animation (also in Settings) goes straight to the results. */
const SUM_COST={1:100,10:1000};
let sumB='lim',sumGot=null,smOdds=false;   // the banner shown; the last pull's results (shown until closed); the odds list shown
const heroOdds=(b,id)=>{const r=HEROES[id].rar,P=bannerPool(b)[r];return P.includes(id)?ODDS[r]/P.length:0};
const oddsPct=p=>(Math.round(p*100)/100)+'%';
const rarStars=r=>`<span class="sm-stars ${r}" aria-hidden="true">${'★'.repeat(STARS[r])}</span>`;
function sumHero(id,x,up){
  const d=HEROES[id],r=d.rar;
  return `<button class="sm-hero ${r}" style="--x:${x}" data-id="${id}" title="See ${d.n} in the Index" aria-label="${d.n}, ${RN[r]}, ${STARS[r]} stars, ${oddsPct(heroOdds(sumB,id))} a pull. See in the Index">
    <img class="sm-spr" src="${IMG[id]}" alt=""><span class="sm-plate ${r}"><b>${d.n}${up?'<em class="sm-up">UP!</em>':''}</b>${rarStars(r)}</span></button>`;
}
function sumOddsHTML(){
  const P=bannerPool(sumB),ids=['M','E','R'].flatMap(r=>P[r]);
  return `<div class="sm-odds" aria-label="Every hero's chance">
    <div class="sm-oh"><span>Chance for each hero, per pull</span><span>${ids.length} heroes</span></div>
    <div class="sm-orows">${ids.map(id=>{const d=HEROES[id],r=d.rar;return `<button class="sm-orow ${r}" data-id="${id}" title="See ${d.n} in the Index">
      <span class="sm-oface"><img data-face="${id}" src="${face(id)}" alt=""></span>
      <span class="sm-oname"><b>${d.n}</b><i>${'★'.repeat(STARS[r])} ${RN[r]}</i></span><span class="sm-opct">${oddsPct(heroOdds(sumB,id))}</span></button>`}).join('')}</div>
    <div class="sm-ofoot"><span>Chances before pity, rounded.</span><span>A hero you own gains a star (up to 5★), then 💎50.</span></div></div>`;
}
function sumPityHTML(){
  const P=bannerPool(sumB),c=save.bp[sumB],m=PITY-c.m,e=PITY4-c.e,one=P.M.length===1?P.M[0]:null,who=one?HEROES[one].n:'A 5★ hero';
  const left=k=>`<b>${k.toLocaleString()}</b> pull${k===1?'':'s'}`;
  return `<div class="sm-pity5"><span class="sm-pface M">${one?`<img data-face="${one}" src="${face(one)}" alt="">`:'5★'}</span>
      <div><div class="sm-pt">${who} guaranteed in ${left(m)}</div><span class="sm-meter" role="progressbar" aria-valuemin="0" aria-valuemax="${PITY}" aria-valuenow="${c.m}" aria-label="${who} pity"><i style="--p:${c.m/PITY*100}%"></i></span></div></div>
    <div class="sm-pity4"><span class="sm-pface E">4★</span>
      <div><div class="sm-pt">4★ or better in ${left(e)}</div><span class="sm-meter" role="progressbar" aria-valuemin="0" aria-valuemax="${PITY4}" aria-valuenow="${c.e}" aria-label="4-star pity"><i style="--p:${c.e/PITY4*100}%"></i></span></div></div>`;
}
function renderSummon(){
  REV=null;   // a reveal never survives a re-draw (leaving, switching banners)
  if(!BANNERS[sumB])sumB='lim';
  const B=BANNERS[sumB],S=B.show,up=B.kind==='Limited',tix=save.tix||0;
  const tabs=Object.keys(BANNERS).map(b=>`<button data-b="${b}" aria-pressed="${b===sumB}">${BANNERS[b].kind==='Limited'?'Limited: ':''}${BANNERS[b].n}</button>`).join('')+'<button data-go="index" aria-pressed="false">Index</button>';
  const mid=S.M.map((id,i,a)=>sumHero(id,a.length===1?48:42+12*i,up)).join(''),right=S.E.slice(0,3).map((id,i)=>sumHero(id,[66,79.5,93][i],up)).join('');
  const btn=n=>{const t=n===1&&tix>0,ok=t||save.gems>=SUM_COST[n];
    return `<div class="sm-pullbox"><button class="sm-pull" data-n="${n}" ${t?'data-ticket="1"':''} ${ok?'':'disabled'} aria-label="Summon ${n}, costs ${t?'1 summon ticket':SUM_COST[n]+' gems'}">Summon ×${n}</button><div class="sm-cost" aria-hidden="true">${t?`${ico('ticket')} 1 ticket`:`${ico('gem')} ${SUM_COST[n]}`}</div></div>`};
  $('#smStage').innerHTML=`
    <img class="sm-bg" src="assets/summon-bg.png" alt="">
    <button class="go-home to-menu sm-menu">Menu</button>
    <button class="xbtn crop kit go-home sm-x" aria-label="Back to the menu" title="Back to the menu"></button>
    <h2 class="plaque crop kit sm-title">Summon</h2>
    <div class="sm-wallet" aria-label="Your gems and summon tickets"><span title="Gems">${ico('gem')}<b>${save.gems}</b></span><span title="Summon tickets">${ico('ticket')}<b>${tix}</b></span></div>
    <div class="tm-tabs sm-tabs" id="smTabs" role="group" aria-label="Banners">${tabs}</div>
    <div class="sm-ban" id="smBan"><div class="sm-win">
      <img class="sm-banbg" src="assets/summon-bg.png" alt="">
      ${smOdds?sumOddsHTML():`<div class="sm-show" aria-label="${B.n} banner heroes">${mid}${right}</div>`}
      <div class="sm-btxt">
        <span class="sm-kind ${sumB}">${B.kind} banner</span>
        <h3 class="sm-bname">${B.n}</h3>
        <p class="sm-bline">${B.line}</p>
        <p class="sm-rule">Every ${PITY4} pulls: a 4★ or better.</p>
        ${sumPityHTML()}
        <button class="sm-oddsbtn" aria-pressed="${smOdds}">${smOdds?'Hide odds':'Show odds'}</button>
      </div></div></div>
    <div class="sm-bar">
      <button class="sm-skipset" aria-pressed="${!!SET.skipSummon}">Skip animation: ${SET.skipSummon?'On':'Off'}</button>
      <div class="sm-earn">Earn gems by winning battles, from the daily login and the pass. A summon ticket pays for one ×1 pull.</div>
      ${btn(1)}${btn(10)}
    </div>
    ${sumGot?sumResults():''}`;
  dressAll();
}
function sumResults(){
  const one=sumGot.length===1;
  return `<div class="sm-res ${one?'one':''}" id="smRes" role="dialog" aria-label="Summon results">
    <h3>${one?'You got':'You got '+sumGot.length+' heroes'}</h3>
    <div class="sm-cards">${sumGot.map(g=>{const d=HEROES[g.id];return `<div class="sm-card"><span class="rframe crop rf ${d.rar}"><img src="${IMG[g.id]}" alt=""><span class="rname">${d.n}</span></span><span class="sm-tag ${g.note==='NEW'?'new':''}">${g.note}</span></div>`}).join('')}</div>
    <div class="sm-resbtns"><button class="sm-ok">OK</button></div></div>`;
}
function pull(b,n,ticket){
  if(ticket){if(n!==1||!(save.tix>0))return;save.tix--}
  else{const cost=SUM_COST[n];if(save.gems<cost)return;save.gems-=cost}
  const P=bannerPool(b),c=save.bp[b],got=[];
  for(let i=0;i<n;i++){
    c.m++;c.e++;
    const r=Math.random()*100;let rar=r<ODDS.M?'M':r<ODDS.M+ODDS.E?'E':'R';
    if(c.m>=PITY)rar='M';else if(rar==='R'&&c.e>=PITY4)rar='E';   // the 5-star pity, then the every-10 4-star
    if(rar==='M')c.m=0;if(rar!=='R')c.e=0;
    const L=P[rar].length?P[rar]:P.E.length?P.E:P.R,id=L[Math.floor(Math.random()*L.length)],o=save.own[id];let note='NEW';
    if(!o)save.own[id]={s:1};else if(o.s<5){o.s++;note='★'+o.s}else{save.gems+=50;note='+💎50'}
    got.push({id,note});
  }
  persist();cur();
  if(SET.skipSummon){showResults(got);return}
  startReveal(got);
}
function showResults(got){REV=null;sumGot=got;renderSummon();$('#smRes .sm-ok')?.focus()}

/* ---------------- Summon reveal (step 3.2) ----------------
   The owner's seals (summon-seals.png: 3 x 2 cells of 512 px; top row the closed seals Rare / Epic / Mythic,
   bottom row the same seals bursting) drop onto a dimmed shrine, shake, climb through the colours up to the
   best hero pulled (blue, then purple, then gold) and burst with a flash. Then each Epic or Mythic gets its own
   card in its rarity frame (a single pull always does); Rares go straight to the results grid. Skip, Esc or
   Settings > Gameplay > Skip summon animation jump to the grid. Code only moves, scales and shows the art. */
const RANK={R:0,E:1,M:2},RORDER=['R','E','M'];
let REV=null;   // the reveal in progress: {got, best, show (indexes that get a card), i, tok}
const sealPos=(r,burst)=>`${RANK[r]*50}% ${burst?100:0}%`;
const revSlow=()=>REDUCED?.45:1;
function revAlive(tok){return REV&&REV.tok===tok&&view==='summon'&&$('#smRev')}
function startReveal(got){
  const best=got.reduce((b,g)=>RANK[HEROES[g.id].rar]>RANK[b]?HEROES[g.id].rar:b,'R');
  const show=got.length===1?[0]:got.map((g,i)=>HEROES[g.id].rar!=='R'?i:-1).filter(i=>i>=0);
  const tok={};REV={got,best,show,i:-1,tok};
  $('#smStage').insertAdjacentHTML('beforeend',`<div class="sm-rev" id="smRev" role="dialog" aria-label="Summoning" tabindex="-1">
    <div class="sm-rev-in"><div class="sm-seal" style="background-position:${sealPos('R')}"></div><div class="sm-word" aria-live="polite"></div><div class="sm-rcard"></div></div>
    <div class="sm-flash"></div><button class="sm-skip">Skip</button><div class="sm-hint" aria-hidden="true"></div></div>`);
  const rev=$('#smRev'),seal=rev.querySelector('.sm-seal');
  rev.querySelector('.sm-skip').focus();
  requestAnimationFrame(()=>rev.classList.add('dim','drop'));
  playSfx('sealDrop');
  // the colour climb: one shake per colour up to the best rarity; the last one is the hardest
  const steps=RORDER.slice(0,RANK[best]+1),len=(best==='R'?750:600)*revSlow();
  let t=450*revSlow();
  steps.forEach((r,k)=>{
    const last=k===steps.length-1;
    setTimeout(()=>{if(!revAlive(tok))return;
      seal.style.backgroundPosition=sealPos(r);
      seal.className='sm-seal shake'+(last&&best!=='R'?' hard':'')+(k?' pop':'');
      playSfx(k?'sealUp':'sealShake');
    },t);
    t+=last&&best!=='R'?len*1.5:len;
  });
  setTimeout(()=>{if(!revAlive(tok))return;   // the burst
    seal.style.backgroundPosition=sealPos(best,true);seal.className='sm-seal burst';
    flash(rev,best==='M'?'#fff6cf':'#ffffff');
    if(SET.shake&&!REDUCED){rev.classList.remove('quake');void rev.offsetWidth;rev.classList.add('quake')}
    const w=rev.querySelector('.sm-word');w.className='sm-word '+best;w.textContent=RN[best].toUpperCase()+'!';
    playSfx(best==='M'?'burstMythic':'sealBurst');
  },t);
  setTimeout(()=>{if(revAlive(tok))nextCard()},t+(best==='M'?1300:1000)*revSlow());
}
function flash(rev,col,o=.95){const f=rev.querySelector('.sm-flash');f.style.background=col;f.style.setProperty('--fo',o);f.classList.remove('go');void f.offsetWidth;f.classList.add('go')}
function revNote(note){   // stars after this pull and the tag under the card, from the note pull() wrote
  if(note==='NEW')return [1,'NEW!'];
  if(note[0]==='★')return [+note.slice(1),'+1 STAR'];
  return [5,'MAX STARS · +💎50'];
}
function nextCard(){
  if(!REV)return;
  REV.i++;
  if(REV.i>=REV.show.length){showResults(REV.got);$('#smRes')?.classList.add('after-rev');return}
  const rev=$('#smRev'),k=REV.show[REV.i],g=REV.got[k],d=HEROES[g.id],[s,tag]=revNote(g.note);
  if(!rev.classList.contains('cards')){rev.classList.add('cards');rev.focus()}
  rev.querySelector('.sm-seal').className='sm-seal gone';
  const w=rev.querySelector('.sm-word');w.className='sm-word '+d.rar;w.textContent=RN[d.rar].toUpperCase();
  const c=rev.querySelector('.sm-rcard');
  c.className='sm-rcard';void c.offsetWidth;c.className='sm-rcard in '+d.rar;
  c.innerHTML=`<span class="rframe crop rf ${d.rar}"><img src="${IMG[g.id]}" alt=""><span class="rname">${d.n}</span></span>
    <span class="sm-rstars" aria-label="${s} of 5 stars"><b>${'★'.repeat(s)}</b>${'★'.repeat(5-s)}</span><span class="sm-tag ${g.note==='NEW'?'new':''}">${tag}</span>`;
  w.setAttribute('aria-label',`${RN[d.rar]}: ${d.n}, ${tag}`);
  const many=REV.got.length>1,lastCard=REV.i===REV.show.length-1;
  rev.querySelector('.sm-hint').innerHTML=(many?`<span class="sm-count">${k+1} / ${REV.got.length}</span>`:'')+`<span>${lastCard?(many?'Tap to see all':'Tap to continue'):'Tap for next'}</span>`;
  flash(rev,RCOL[d.rar],.5);
  playSfx(d.rar==='M'?'revealMythic':'reveal');
}
$('#smStage').addEventListener('click',e=>{
  if(REV&&e.target.closest('#smRev')){
    if(e.target.closest('.sm-skip'))return showResults(REV.got);
    if($('#smRev').classList.contains('cards'))nextCard();
    return;
  }
  const tab=e.target.closest('#smTabs button'),b=e.target.closest('.sm-pull'),h=e.target.closest('.sm-hero,.sm-orow');
  if(tab){if(tab.dataset.go==='index'){ixTab='heroes';show('index');return}
    if(tab.dataset.b!==sumB){sumB=tab.dataset.b;sumGot=null;renderSummon();$(`#smTabs [data-b="${sumB}"]`)?.focus()}return}
  if(b&&!b.disabled){pull(sumB,+b.dataset.n,!!b.dataset.ticket);return}
  if(e.target.closest('.sm-oddsbtn')){smOdds=!smOdds;renderSummon();$('#smStage .sm-oddsbtn')?.focus();return}
  if(e.target.closest('.sm-skipset')){SET.skipSummon=SET.skipSummon?0:1;saveSet();renderSummon();$('#smStage .sm-skipset')?.focus();return}
  if(h&&!sumGot){ixTab='heroes';ixSel.heroes=h.dataset.id;show('index');return}
  if(e.target.closest('.sm-ok')){sumGot=null;renderSummon();$('#smStage .sm-pull')?.focus()}
});
document.addEventListener('keydown',e=>{
  if(view!=='summon')return;
  if(REV){
    if(e.key==='Escape'){showResults(REV.got);e.stopImmediatePropagation();e.preventDefault()}
    else if((e.key==='Enter'||e.key===' ')&&$('#smRev')?.classList.contains('cards')&&document.activeElement?.closest('.sm-skip')==null){nextCard();e.preventDefault()}
    return;
  }
  if(e.key==='Escape'&&sumGot){sumGot=null;renderSummon();e.stopImmediatePropagation()}
},true);

const TW=Object.values(TRAITS).reduce((a,t)=>a+t.w,0);
function rollTrait(){let r=Math.random()*TW;for(const k in TRAITS){r-=TRAITS[k].w;if(r<=0)return k}return 'swift'}
// Roll (one token) or Auto-roll (until the chosen rarity, or out of tokens) the Traits tab's chosen hero
function traitRoll(auto){
  const id=tmSel.summon;if(!id||!save.own[id]||save.tok<1)return;
  const ok=k=>tmGoal==='M'?TRAITS[k].r==='M':TRAITS[k].r!=='R';let n=0,k=null;
  do{save.tok--;n++;k=rollTrait();save.own[id].tr=k}while(auto&&save.tok>0&&!ok(k));
  persist();
  tmLog=auto?`Used ${n} token${n>1?'s':''}: ${TRAITS[k].n}${ok(k)?'. Target hit!':' (out of tokens)'}`:`Rolled ${TRAITS[k].n}.`;
  tmRefresh();$('#tmSide .'+(auto?'tm-auto':'tm-roll'))?.focus({preventScroll:true});
}

/* ---------------- battle ---------------- */
const cv=$('#cv'),ctx=cv.getContext('2d');
/* Sharp look: the canvas gets the screen's real pixels (its shown size x devicePixelRatio) and one scale keeps the
   game in its 1280 x 720 units. Pictures drawn bigger than their file stay blocky (nearest neighbour); pictures
   drawn smaller are averaged, so pixels stay even and edges stop flickering. Classic: 1280 x 720, always blocky. */
let VSCALE=1;
function sizeCanvas(){
  let W=CW,H=CH;
  if(HIRES()&&cv.clientWidth){const s=cv.clientWidth*(window.devicePixelRatio||1)/CW;W=Math.round(CW*s);H=Math.round(CH*s)}
  if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
  VSCALE=cv.width/CW;ctx.setTransform(VSCALE,0,0,VSCALE,0,0);
}
const rawDraw=ctx.drawImage.bind(ctx);
ctx.drawImage=function(img,...a){
  if(!HIRES())return rawDraw(img,...a);
  const sw=a.length===8?a[2]:img.width,dw=a.length===8?a[6]:a.length===4?a[2]:img.width;
  const t=ctx.getTransform(),scale=Math.hypot(t.a,t.b)*Math.abs(dw/(sw||1)),keep=ctx.imageSmoothingEnabled;
  ctx.imageSmoothingEnabled=scale<.999;if(scale<.999)ctx.imageSmoothingQuality='high';
  rawDraw(img,...a);ctx.imageSmoothingEnabled=keep;
};
let B=null,mouse=null,UI=[];
const T=64;
// Which side a battle is on: every battle today is Legacy; summon-side modes (Infinite...) will set 'summon'.
const TEAM=()=>B&&B.team?B.team:B&&B.side==='summon'?save.load:LG.load;
/* Legacy upgrade (step 2.16b): one per hero, bought with gems earned by playing. Levels are balanced
   without it, so it's a bonus. Money makers drop cash 25% sooner, walls get +25% health, everyone else +25% damage. */
const UP_COST=1000,UP_BOOST=1.25;
const upKind=id=>{const a=HEROES[id].attack;return a==='coin'?'cash':a==='wall'?'hp':'dmg'};
const UP_TEXT={cash:'Cash 25% faster',hp:'+25% health',dmg:'+25% damage'};
function stats(id,lvl,side){   // side: 'legacy' or 'summon' for screens outside a battle; in a battle, the battle's side
  const legacy=side?side!=='summon':!B||B.side!=='summon';   // Legacy: base stats only, no stars, no traits
  const d=HEROES[id],o=legacy?{s:1}:(save.own[id]||{s:1}),tr=o.tr?TRAITS[o.tr]:{},st=1+(o.s-1)*.1,lv=1+(lvl-1)*.4;
  const up=legacy&&LG.up[id]?upKind(id):null,U=k=>up===k?UP_BOOST:1;
  return{hp:Math.round(d.hp*st*lv*(tr.hp||1)*U('hp')),dmg:(d.dmg||0)*st*lv*(tr.dmg||1)*U('dmg'),rate:(d.rate||1)/(tr.spd||1),make:Math.round((d.make||0)*(tr.coin||1)*lv),every:(d.every||0)/U('cash'),crit:tr.crit||0,pierce:tr.pierce||0};
}
function makeWaves(w,L){
  const W=WORLDS[w-1],lv=LEVEL(w,L);
  return lv.waves.map((wave,i)=>{
    const fin=i===lv.waves.length-1,left={...wave},list=[];
    // deal the villains out evenly: one of each kind in turn while any are left
    while(Object.values(left).some(n=>n>0))for(const id in left)if(left[id]>0){list.push(id);left[id]--}
    if(fin&&lv.boss)list.push(W.boss);
    return {list,fin};
  });
}
function startLevel(w,L){
  setGrid(WORLD_GRID[w]);UNIT=UNIT_SCALES[w];
  B={w,L,side:'legacy',coins:150,heroes:[],foes:[],shots:[],drops:[],fx:[],t:0,wi:0,next:18,last:0,queue:[],waves:makeWaves(w,L),bells:[1,1,1,1,1],dmg:{},made:{},placed:[],pick:null,shovel:false,cds:{},speed:SET.speed||1,paused:false,over:false,sky:6,banner:null,tint:0,selH:null,flying:[],pop:0,poor:0,shake:{},dying:[],lastKill:null,reward:null};
  B.guards=LANE_GUARD[w]?Array.from({length:ROWS},()=>({u:-.35,go:false,gone:false,hit:new Set()})):null;
  const ch=LEVEL(w,L).ch;
  if(ch){B.ch=ch;B.team=chTeam(w,L).slice(0,chSlots(w,L));if(ch.coins)B.coins=ch.coins;if(ch.noGuard)B.guards=null}
  show('battle');playMusic('world'+w+(LEVEL(w,L).boss?'-boss':''));ch?banner('CHALLENGE: '+ch.n.toUpperCase(),ch.d,3.2,'#ff8a3c'):banner('READY?','Place heroes before the first wave',1.8);info();
}
/* Battle effects (step 2.7), all drawn by code; the art is only placed and scaled, never changed.
   A special move gets a banner that slides across in its element's colour (gold when it has none). */
const MOVE_COL={ice:'#5fa8e8',fire:'#ff7a2a',lightning:'#ffc93c',curse:'#a65be8',wind:'#3fd0b6',none:'#e8b730'};
const REDUCED=matchMedia('(prefers-reduced-motion: reduce)').matches;   // no screen shake for people who turn motion off
const SHOUTS=['HYAH!','HAA!','ORA!'];
function moveBanner(h){playSfx('special');const d=HEROES[h.id];B.move={id:h.id,name:d.move||'Special Move',hero:d.n,tag:d.tag||'',col:MOVE_COL[d.element||'none'],t:2,max:2}}
function shout(h,s,col){const x=tileCenterX(h.r,h.c);fx({type:'shout',x,y:unitTop(SPR[h.id],h.r,x)-14,s,col:col||'#ffffff',t:.9,max:.9})}   // just above the hero's head
function quake(t,amp){if(!REDUCED&&SET.shake&&B){B.quake=Math.max(B.quake||0,t);B.qAmp=Math.max(B.quake>t?B.qAmp||0:0,amp)}}
const fmtNum=n=>{n=Math.round(n);return n>=10000?Math.round(n/1000)+'K':n>=1000?(n/1000).toFixed(1).replace(/\.0$/,'')+'K':''+n};
// gems and tokens for winning a level (first clear pays more)
const winLoot=(w,L)=>({gems:LG.prog[w]<L?300+(LEVEL(w,L).boss?500:0)+(LEVEL(w,L).ch?100:0):100,tok:5});
// the Legacy team a level actually uses: challenge bans removed, cut to the challenge's team size
const chTeam=(w,L)=>{const ch=LEVEL(w,L).ch||{};return LG.load.filter(id=>!(ch.ban||[]).includes(id))};
const chSlots=(w,L)=>(LEVEL(w,L).ch||{}).slots||6;
function banner(txt,sub,t,col){if(B)B.banner={txt,sub,t,max:t,col:col||'#ffc93c'}}
// Effects setting: what each effect needs. 0 (or not listed) = always shown: attacks, beams, callout text.
const FX_TIER={boom:1,pop:1,sbomb:1,ring:2,flash:2,gust:2,sweep:2,muz:2,tri:2,dust:3};
const fxLevel=()=>Math.min({off:0,low:1,med:2,high:3}[SET.effects]??3,SET.lowDetail?1:3);
function fx(o){
  if(o.type==='dmg'&&!SET.dmgNums)return;   // Damage numbers setting
  if((FX_TIER[o.type]||0)>fxLevel())return;
  B.fx.push(Object.assign({t:.8,max:.8},o));
}
/* DBZ-style attack effects (code-made, owner's choice 2026-12-18). They belong to the hero or villain id, not
   the picture, so a copyright-free twin shares every one of them. fxc = a hero's ki colour for beams, lobs
   and aura (pc, the shot colour, is used when there is no fxc); ps = shot size; muz = muzzle flash shape. */
const heroKi=d=>d.fxc||d.pc||(d.element&&ELEMENTS[d.element]?ELEMENTS[d.element].col:'#8fd8ff');
const dk=(hex,k)=>{const n=parseInt(hex.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(v*k)));
  return '#'+((f(n>>16)<<16)|(f(n>>8&255)<<8)|f(n&255)).toString(16).padStart(6,'0')};
const KI=new Map();
// a pixel ki ball: white core, coloured body, darker rim; drawn once per size and colour, then reused
function kiBall(x,y,R,col,P){
  R=Math.max(3,Math.round(R));P=P||Math.max(2,Math.round(R/4));
  const key=R+'|'+col+'|'+P;let c=KI.get(key);
  if(!c){
    const n=Math.ceil(R/P)+1,S=(n*2+1)*P;c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');
    for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const d=Math.hypot(i,j)*P;if(d>R)continue;
      g.fillStyle=d<R*.45?'#ffffff':d<R*.8?col:dk(col,.62);g.fillRect((i+n)*P,(j+n)*P,P,P)}
    KI.set(key,c);
  }
  ctx.drawImage(c,Math.round(x-c.width/2),Math.round(y-c.height/2));
}
// a spiky pixel burst: white middle, rays in the attack's colour (hits, muzzle flashes)
function burst(x,y,R,col,a,P){
  P=P||Math.max(3,Math.round(R/7));ctx.globalAlpha=a;
  for(let i=0;i<8;i++){const an=i*Math.PI/4+.39,len=i%2?R*.6:R;
    for(let k=.25;k<=1;k+=.2){ctx.fillStyle=k<.5?'#ffffff':col;ctx.fillRect(Math.round(x+Math.cos(an)*len*k-P/2),Math.round(y+Math.sin(an)*len*k-P/2),P,P)}}
  ctx.fillStyle='#ffffff';ctx.fillRect(Math.round(x-P),Math.round(y-P),P*2,P*2);
  ctx.globalAlpha=1;
}
// a blocky round blob (three overlapping rectangles), used to build explosions cheaply
function blob(x,y,rx,ry){
  ctx.fillRect(Math.round(x-rx),Math.round(y-ry*.55),Math.round(rx*2),Math.round(ry*1.1));
  ctx.fillRect(Math.round(x-rx*.8),Math.round(y-ry*.82),Math.round(rx*1.6),Math.round(ry*1.64));
  ctx.fillRect(Math.round(x-rx*.5),Math.round(y-ry),Math.round(rx),Math.round(ry*2));
}
// a lane beam from x0 to x1: soft glow, coloured body with a ragged flickering edge, white core, and a ki
// ball where it leaves the hands (dir 1: the hands are at x0, a hero; dir -1: at x1, a villain facing left)
function kiBeam(x0,x1,y,half,col,glow,a,dir){
  if(half<1||x1<=x0)return;
  const P=4,w=x1-x0;
  ctx.globalAlpha=a*.4;ctx.fillStyle=glow;ctx.fillRect(Math.round(x0),Math.round(y-half*1.35),Math.round(w),Math.round(half*2.7));
  ctx.globalAlpha=a;ctx.fillStyle=col;ctx.fillRect(Math.round(x0),Math.round(y-half),Math.round(w),Math.round(half*2));
  for(let bx=x0;bx<x1;bx+=P*3){const j=Math.sin(bx*.21+B.t*55)>0?P:0;if(j){ctx.fillRect(Math.round(bx),Math.round(y-half-j),P*2,j);ctx.fillRect(Math.round(bx+P),Math.round(y+half),P*2,j)}}
  ctx.fillStyle='#ffffff';ctx.fillRect(Math.round(x0),Math.round(y-half*.42),Math.round(w),Math.max(2,Math.round(half*.84)));
  kiBall(dir>0?x0:x1,y,half*1.45,col);
  ctx.globalAlpha=1;
}
// power-up aura: flickering flame tongues around a sprite, drawn behind it
function aura(spr,r,x,foe,col,k){
  const b=bounds(spr),s=unitScale(r,foe),w=(b.x1+1-b.x0)*s,feet=FOOT(r,x),top=unitTop(spr,r,x,foe),hh=feet-top;
  const P=Math.max(3,Math.round(3*s)),n=9;ctx.globalAlpha=.75*k;
  for(let i=0;i<n;i++){
    const q=i/(n-1),cx=x+(q-.5)*w*1.25,edge=1-Math.abs(q-.5)*2;
    const h=hh*(.55+.5*edge)*(1+.12*Math.sin(B.t*19+i*2.3));
    for(let y=feet;y>feet-h;y-=P){const up=(feet-y)/h,wd=Math.max(1,Math.round((1-up)*3));
      ctx.fillStyle=up>.8?'#ffffff':col;ctx.fillRect(Math.round(cx-wd*P/2),Math.round(y-P),wd*P,P)}
  }
  ctx.globalAlpha=1;
}
function pick(id){
  if(!B)return;
  if(id==='shovel'){B.shovel=!B.shovel;B.pick=null}
  else{const d=HEROES[id];if(B.coins<d.cost&&!(B.cds[id]>0)){B.poor=.45;B.shake[id]=.35;playSfx('nope');return}if(B.coins<d.cost||(B.cds[id]||0)>0)return;B.pick=B.pick===id?null:id;B.shovel=false}
  B.selH=null;info();
}
function spawnWave(){
  const wv=B.waves[B.wi];B.wi++;B.last=B.t;B.next=B.t+32;
  if(wv.fin)banner('FINAL WAVE','Hold the line!',2.2,'#e8453c');else banner('WAVE '+B.wi,'',1.4);playSfx(wv.fin?'finalWave':'wave');
  let at=B.t+(wv.fin?2:.5);
  for(const id of wv.list){const boss=FOES[id].boss;B.queue.push({id,at:boss?at+3:at,r:boss?2:Math.floor(Math.random()*ROWS)});at+=wv.fin?.7:1.3}
}
/* ---------------- elements and status effects (step 2.5) ----------------
   A hero's element (HEROES[id].element) decides what its hits do to a villain:
   ice:  every hit slows for `slow` seconds (moves at slowBy speed). Hits while slowed build chill; at `chill`
         hits the villain freezes for `freeze` seconds (no moving, no biting), then can't freeze again for
         `guard` seconds. Bosses are slowed but never frozen.
   fire: every hit sets the villain burning for `burn` seconds, taking `burnPct` of that hit per second.
         Fire melts ice: a burning hit ends slow, chill and freeze.
   lightning (step 2.6): the hit jumps to up to `chain` more villains within `reach` tiles (this lane or the next)
         for `chainPct` of the damage; each villain hit has `stunChance` to be stunned for `stun` seconds.
   curse: the villain is cursed for `time` seconds and takes `amp` times damage from everything.
   wind:  a hit has `chance` to knock the villain back `knock` tiles. A wind wall (Gus) does it when bitten.
   Bosses are never frozen, stunned or knocked back. Villains weak to an element (FOES[id].weak) take WEAK
   times damage from it, shown in that element's colour. col = the element's colour for effects and numbers. */
const ELEMENTS={
  ice:{col:'#9fe0ff',slow:2.5,slowBy:.5,chill:5,freeze:1.6,guard:4},
  fire:{col:'#ff8a3c',burn:3,burnPct:.3},
  lightning:{col:'#ffe066',chain:2,reach:1.5,chainPct:.5,stunChance:.2,stun:.8},
  curse:{col:'#c77dff',time:4,amp:1.25},
  wind:{col:'#dff7ef',chance:.25,knock:.45},
};
const WEAK=1.5;
const EL_NAME={ice:'Ice',fire:'Fire',lightning:'Lightning',curse:'Curse',wind:'Wind'};
function knockBack(f){
  if(f.boss)return;
  f.u+=ELEMENTS.wind.knock;
  fx({type:'gust',x:ux(f.r,f.u),y:RG[f.r].yc,t:.35,max:.35});
}
function applyElement(f,el,dmg,chained){
  const E=ELEMENTS[el];if(!E||f.hp<=0)return;
  if(el==='ice'){
    if(f.slow<=0)f.chill=0;
    f.slow=E.slow;
    if(!f.boss&&f.frz<=0&&f.frzCd<=0&&++f.chill>=E.chill){
      f.frz=E.freeze;f.frzCd=E.freeze+E.guard;f.chill=0;
      fx({type:'txt',x:ux(f.r,f.u),y:RG[f.r].top-34,s:'FROZEN',col:E.col});
    }
  }
  if(el==='fire'){
    if(f.slow>0||f.frz>0){f.slow=0;f.frz=0;f.chill=0;fx({type:'txt',x:ux(f.r,f.u),y:RG[f.r].top-34,s:'MELT',col:E.col})}
    f.bdps=Math.max(f.burn>0?f.bdps:0,dmg*E.burnPct);   // a weaker hit never lowers a burn already going
    f.burn=E.burn;f.bsrc=credit;
  }
  if(el==='lightning'){
    if(!f.boss&&Math.random()<E.stunChance)f.stun=E.stun;
    if(!chained){   // jump to the nearest villains; a jump never jumps again
      const near=B.foes.filter(o=>o!==f&&o.hp>0&&Math.abs(o.r-f.r)<=1&&Math.abs(o.u-f.u)<=E.reach)
        .sort((a,b)=>Math.abs(a.u-f.u)+Math.abs(a.r-f.r)-Math.abs(b.u-f.u)-Math.abs(b.r-f.r)).slice(0,E.chain);
      for(const o of near){
        const ax=ux(f.r,f.u),bx=ux(o.r,o.u);
        fx({type:'zap',x1:ax,y1:RG[f.r].yc-20,x2:bx,y2:RG[o.r].yc-20,t:.25,max:.25,j:Array.from({length:5},()=>Math.random()*16-8)});
        hurt(o,dmg*E.chainPct,null,null,'lightning',true);
      }
    }
  }
  if(el==='curse')f.curse=E.time;
  if(el==='wind'&&Math.random()<E.chance)knockBack(f);
}
/* Boss attacks (step 2.15): lane beams with a warning, freezing heroes, openings after each beam. */
function bossAttacks(f,dt){
  const ps=FOES[f.id].phases,P=ps&&ps[f.ph];
  f.open=Math.max(0,(f.open||0)-dt);
  if(!P||f.trans>0)return;
  if(f.charge>0){f.charge-=dt;if(f.charge<=0)deathBeam(f,P.beam);return}
  if(P.beam){
    f.bcd=(f.bcd??P.beam.every*.6)-dt;
    if(f.bcd<=0){
      f.bcd=P.beam.every;
      const lanes=[...new Set(B.heroes.filter(h=>!h.gone&&h.c+.5<f.u).map(h=>h.r))];   // aims at a lane with heroes
      f.beamR=lanes.length?lanes[Math.floor(Math.random()*lanes.length)]:f.r;f.charge=1.2;
      fx({type:'txt',x:ux(f.r,f.u),y:RG[f.r].top-70,s:'DEATH BEAM!',col:'#d9a6ff'});
    }
  }
  if(P.freeze){
    f.fcd=(f.fcd??P.freeze.every*.5)-dt;
    if(f.fcd<=0){
      f.fcd=P.freeze.every;
      const hs=B.heroes.filter(h=>!h.gone&&!(h.frz>0)&&HEROES[h.id].attack!=='oneshot');
      if(hs.length){
        const h=hs[Math.floor(Math.random()*hs.length)],hx=tileCenterX(h.r,h.c);h.frz=P.freeze.t;
        fx({type:'txt',x:hx,y:RG[h.r].top-10,s:'HELD!',col:'#d9a6ff'});   // Frieza's telekinesis
        fx({type:'ring',x:hx,y:RG[h.r].yc,col:'#d9a6ff',t:.5,max:.5});
      }
    }
  }
}
function deathBeam(f,bm){
  const r=f.beamR;quake(.35,7);B.tint=1.2;B.tintC=null;playSfx('bossBeam');
  fx({type:'dbeam',r,u:f.u,t:.35,max:.35});
  for(const h of B.heroes)if(h.r===r&&!h.gone&&h.c+.5<f.u&&HEROES[h.id].attack!=='oneshot'){
    h.hp-=bm.dmg;fx({type:'txt',x:tileCenterX(h.r,h.c),y:RG[h.r].top-10,s:'-'+bm.dmg,col:'#ff8ad8'});
    const hx=tileCenterX(h.r,h.c);fx({type:'pop',x:hx,y:FOOT(h.r,hx)-CHEST*unitScale(h.r),col:'#ff8ad8',R:26,t:.25,max:.25});
  }
  f.open=2.5;fx({type:'txt',x:ux(f.r,f.u),y:RG[f.r].top-90,s:'OPENING!',col:'#ffe066'});
}
// Victory (step 2.15): the boss falls, every villain left is blown away, explosions, then the win screen.
function bossDown(f){
  const x=ux(f.r,f.u);B.queue.length=0;playSfx('bossDown');
  for(const o of B.foes)if(o!==f&&o.hp>0){o.hp=0;fx({type:'boom',x:ux(o.r,o.u),y:RG[o.r].yc,t:.5,max:.5,small:1})}
  banner(FOES[f.id].n.toUpperCase()+' DEFEATED!','The planet is saved!',2.6,'#ffc93c');
  B.tint=2;B.tintC=null;quake(1,12);B.victory={x,y:FOOT(f.r,x)-60,t:2.2,k:0};
}
// A wide villain (Frieza's hover pod) counts as being in every lane, so every hero can hit it.
const laneOf=(f,r)=>f.wide?r:f.r,onLane=(f,r)=>laneOf(f,r)===r;
function setPhase(f,i){
  const P=FOES[f.id].phases[i];
  f.ph=i;f.size=P.size||1;f.wide=!!P.wide;f.hover=!!P.hover;f.hold=!!P.hold;f.enrage=!!P.rage;
}
// after a hit: crossing the next line on the boss bar starts the next form
function phaseCheck(f){
  const ps=FOES[f.id].phases,nx=ps[f.ph+1];
  if(!nx||f.hp>nx.at*f.max)return;
  f.hp=Math.max(f.hp,Math.round(nx.at*f.max));   // a big hit can't skip a form
  setPhase(f,f.ph+1);
  f.trans=1.6;f.stun=0;f.slow=0;f.atk=1;f.charge=0;f.open=0;
  const x=ux(f.r,f.u);
  banner(nx.n.split('·').pop().trim().toUpperCase(),nx.say||'He transforms!',2.2,'#b36bff');
  B.tint=1.5;B.tintC=null;quake(.6,9);playSfx('bossForm');
  fx({type:'flash',x,y:FOOT(f.r,x)-CHEST*unitScale(f.r,f.size),t:.5,max:.5,big:true});
  fx({type:'ring',x,y:RG[f.r].yc,col:'#d9a6ff',t:.6,max:.6});
}
function spawnFoe(q){
  const d=FOES[q.id],m=WORLDS[B.w-1].hpm*LEVEL(B.w,B.L).hp;
  const f={id:q.id,r:q.r,u:q.u??COLS+1.7,hp:Math.round(d.hp*m),max:Math.round(d.hp*m),spd:d.spd/T,dmg:d.dmg,atk:0,slow:0,chill:0,frz:0,frzCd:0,burn:0,bdps:0,btick:.5,stun:0,curse:0,boss:!!d.boss,sk:6,hit:0,
    fly:!!d.fly,dig:d.dig?1:0,size:d.size||1,wind:0,since:9,dir:-1,rage:0,hcd:d.heal?2:0,dust:0,
    arm:Math.round((d.armor||0)*m),armMax:Math.round((d.armor||0)*m),shd:Math.round((d.shield||0)*m),shdMax:Math.round((d.shield||0)*m)};
  if(d.smash)f.atk=d.smash.wind;
  if(d.phases)setPhase(f,0);
  B.foes.push(f);
  if(!save.seen[q.id]){save.seen[q.id]=1;persist()}   // the Index counts this villain as seen
  if(f.boss){playSfx('bossArrive');banner(d.n.toUpperCase()+' DESCENDS','Defeat the boss to win',2.8,'#e8453c');B.tint=1.2;B.tintC=null;quake(.6,8)}
}
// el: the element of the hit (by default the element of src, the hero that hit); chained: a lightning jump
// open: the hit goes round shields (special moves)
/* Damage per hero (step 2.16a, for the results screen): who dealt each hit. Lightning jumps and burn
   ticks are credited to the hero whose hit caused them (credit = that hero's id while its effect runs). */
let credit=null;
const pool=f=>Math.max(0,f.hp)+(f.arm||0)+(f.shd||0);
function hurt(f,dmg,src,col,el,chained,open){
  const who=src&&src.id&&HEROES[src.id]?src.id:credit,before=pool(f);
  hurtRaw(f,dmg,src,col,el,chained,open);
  if(who&&B&&B.dmg)B.dmg[who]=(B.dmg[who]||0)+Math.max(0,before-pool(f));
}
function hurtRaw(f,dmg,src,col,el,chained,open){
  const crit=src&&src.crit&&Math.random()<src.crit;if(crit)dmg*=2.5;
  el=el||(src&&src.id&&HEROES[src.id]&&HEROES[src.id].element)||null;
  const weak=el&&FOES[f.id].weak===el;
  if(weak)dmg*=WEAK;
  if(f.curse>0)dmg*=ELEMENTS.curse.amp;
  if(f.open>0)dmg*=2;   // boss opening after a beam
  const att=src&&src.id&&HEROES[src.id]?HEROES[src.id].attack:null;
  if(f.dig||(f.fly&&(att==='brawl'||att==='lob')))return;   // underground, or out of reach in the air
  if(f.trans>0)return;   // a boss changing form can't be hurt
  if(f.shd>0&&!open&&(FOES[f.id].shieldVs||['shoot','beam','brawl']).includes(att)){   // straight hits land on the shield (Android 19: ki only, punches go through)
    const a=Math.min(f.shd,dmg);f.shd-=a;f.hp-=dmg-a;
    if(f.shd<=0){f.bare=1;breakOff(f,'SHIELD BROKE!')}
  }else if(f.arm>0){                                              // armor soaks any hit first
    const a=Math.min(f.arm,dmg);f.arm-=a;f.hp-=dmg-a;
    if(f.arm<=0){f.bare=1;breakOff(f,'ARMOR OFF!')}
  }else f.hp-=dmg;
  if(f.ph!=null)phaseCheck(f);
  f.hit=.12;f.since=0;if(src)playSfx('hit');
  const x=ux(f.r,f.u),big=crit||weak||dmg>=200;
  if(big)f.big=.1;   // a big hit turns the villain bright white for a moment
  fx({type:'dmg',x,y:RG[f.r].top-(f.boss?60:10),s:fmtNum(dmg)+(crit||weak?'!':''),col:crit?'#ffc93c':weak?ELEMENTS[el].col:col||'#fff',
      sz:big?34:col?20:26,t:.9,max:.9});
  if(big||dmg>=150)fx({type:'flash',x,y:FOOT(f.r,x)-CHEST*unitScale(f.r,1),t:.18,max:.18,big:dmg>=400});
  if(el){const prev=credit;credit=src&&src.id&&HEROES[src.id]?src.id:credit;applyElement(f,el,dmg,chained);credit=prev}
}
/* One-shot heroes (step 2.12): drop in, pose, strike once, leave. They are never "lost" and villains
   walk past them once they have struck. blast: charges for 1 s (tile blinks), then hits a 3x3 area.
   counter: waits in a stance (tile pulses) until a ground villain in its lane comes within about a tile,
   front or back, then leaps at it for a one-shot hit that goes round shields. */
function oneShot(h,d,hu,dt){
  if(h.gone){h.leave-=dt;if(h.leave<=0)h.hp=0;return}
  const strike=()=>{h.gone=true;h.leave=.45;fx({type:'dust',x:ux(h.r,hu),y:FOOT(h.r,ux(h.r,hu)),t:.5,max:.5,delay:.15})};
  if(d.os==='blast'){
    h.fuse-=dt;
    if(h.fuse<=0){
      shout(h,'KABOOM!',MOVE_COL[d.element||'none']);playSfx('boom');quake(.35,7);
      fx({type:'boom',x:ux(h.r,hu),y:RG[h.r].yc,t:.6,max:.6});
      B.foes.forEach(f=>{if(Math.abs(laneOf(f,h.r)-h.r)<=1&&Math.abs(f.u-hu)<1.6)hurt(f,h.dmg,h)});
      strike();
    }
  }
  if(d.os==='counter'&&h.drop<=0){
    const f=B.foes.filter(f=>onLane(f,h.r)&&!f.dig&&!f.fly&&Math.abs(f.u-hu)<1.15).sort((a,b)=>Math.abs(a.u-hu)-Math.abs(b.u-hu))[0];
    if(f){
      h.jump=f.u-hu;h.lunge=.28;
      shout(h,'COUNTER!','#7ff0d6');playSfx('counter');quake(.2,4);
      hurt(f,h.dmg,h,null,null,false,true);
      strike();
    }
  }
}
function breakOff(f,msg){
  const x=ux(f.r,f.u);
  fx({type:'txt',x,y:RG[f.r].top-40,s:msg,col:'#d8e2ec'});
  fx({type:'flash',x,y:FOOT(f.r,x)-CHEST*unitScale(f.r,1)*1.4,t:.22,max:.22,big:true});
}
function place(r,c){
  const id=B.pick,d=HEROES[id];if(B.heroes.some(h=>h.r===r&&h.c===c))return;
  if(B.coins<d.cost||(B.cds[id]||0)>0)return;
  B.coins-=d.cost;B.cds[id]=d.cd;if(!B.placed.includes(id))B.placed.push(id);
  const s=stats(id,1);B.heroes.push(Object.assign({id,r,c,lvl:1,cd:d.attack==='coin'?s.every*.5:.3,ult:d.ult||0,fuse:1,max:s.hp,ph:Math.random()*6,drop:.35,kick:0},s));
  fx({type:'dust',x:ux(r,c+.5),y:FOOT(r,ux(r,c+.5)),t:.6,max:.6,delay:.2});
  fx({type:'ring',x:ux(r,c+.5),y:RG[r].yc,col:'#ffc93c',t:.4,max:.4});
  playSfx('place');B.pick=null;info();
}
function upgrade(h){
  const d=HEROES[h.id],cost=d.cost*h.lvl;if(h.lvl>=3||B.coins<cost)return;
  B.coins-=cost;const ratio=h.hp/h.max;h.lvl++;Object.assign(h,stats(h.id,h.lvl));h.max=h.hp;h.hp=Math.round(h.max*Math.max(ratio,.6));
  fx({type:'txt',x:tileCenterX(h.r,h.c),y:RG[h.r].top,s:'LV '+h.lvl,col:'#3fd0b6'});playSfx('upgrade');info();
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
      playSfx('click');u.act();
      return;
    }
  }

  if(B.paused)return;

  for(let i=B.drops.length-1;i>=0;i--) {
    const d=B.drops[i];

    if(Math.hypot(d.x+(d.sx||0)-p.x,d.y-p.y)<Math.max(30,cashSize(d.val)*.7)) {
      B.flying.push({x:d.x+(d.sx||0),y:d.y,val:d.val,s:cashSize(d.val),t:0});playSfx('coin');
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
      B.coins+=Math.floor(HEROES[h.id].cost/2);playSfx('shovel');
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
  if(/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)||$('#modal').style.display==='grid')return;   // typing a code / a panel is open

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

function cycleSpeed(){B.speed=B.speed===1?2:B.speed===2?3:1;SET.speed=B.speed;saveSet()}   // remembered (Settings > Gameplay)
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

  if(B.move){B.move.t-=dt;if(B.move.t<=0)B.move=null}
  if(B.quake>0)B.quake-=dt;
  if(B.banner) {
    B.banner.t-=dt;
    if(B.banner.t<=0)B.banner=null;
  }

  for(const k in B.cds)
    B.cds[k]=Math.max(0,B.cds[k]-dt);

  if((B.sky-=dt)<=0) {
    B.sky=(B.ch&&B.ch.sky)||18;   // a 50-yen stack every 18 s (was 25 every 10 s)
    const r=Math.floor(Math.random()*ROWS);
    const x=ux(r,.6+Math.random()*(COLS-1.2));
    B.drops.push({x,y:-24,ty:RG[r].yc,val:50,life:8,kind:'sky',ph:Math.random()*6,age:0,sx:0});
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
    if(h.frz>0){h.frz-=dt;continue}   // held by the boss's telekinesis: can't act
    h.cd-=dt;h.kick=Math.max(0,(h.kick||0)-dt);h.lunge=Math.max(0,(h.lunge||0)-dt);h.drop=Math.max(0,(h.drop||0)-dt);h.aura=Math.max(0,(h.aura||0)-dt);

    const ahead=B.foes
      .filter(f=>onLane(f,h.r)&&!f.dig&&f.u>hu-.2&&ux(f.r,f.u)<CW-6)
      .sort((a,b)=>a.u-b.u);

    if(d.attack==='coin'&&h.cd<=0) {
      h.cd=h.every||d.every;h.kick=.18;
      const hx=ux(h.r,hu);
      B.drops.push({
        x:hx,y:FOOT(h.r,hx)-CHEST*unitScale(h.r),
        ty:RG[h.r].yc+8,vx:(30+Math.random()*30)*(Math.random()<.5?-1:1),vy:-280,b:0,
        val:h.make,life:10,kind:'hop',ph:Math.random()*6,age:0,sx:0
      });
      B.made[h.id]=(B.made[h.id]||0)+h.make;   // yen made, for the results screen
    }

    if(d.attack==='shoot'&&ahead.length&&h.cd<=0) {
      h.cd=h.rate;h.kick=.18;playSfx('shoot');
      B.shots.push({
        r:h.r,u:hu+.3,dmg:h.dmg,
        p:h.pierce,
        col:d.pc,R:8*(d.ps||1),src:h,hit:new Set()
      });
      const mx=ux(h.r,hu+.3),my=FOOT(h.r,mx)-CHEST*unitScale(h.r);
      fx({type:d.muz==='tri'?'tri':'muz',x:mx,y:my,col:d.pc,t:d.muz==='tri'?.22:.12,max:d.muz==='tri'?.22:.12});   // flash at the hands
    }

    if(d.attack==='beam') {
      h.aim=ahead.length>0;   // the beam charges at the hands just before it fires (drawn only)
      if(ahead.length&&h.cd<=0) {
        h.cd=h.rate;h.kick=.18;
        ahead.forEach(f=>{hurt(f,h.dmg,h);const fx_=ux(f.r,f.u);fx({type:'pop',x:fx_,y:FOOT(f.r,fx_)-CHEST*unitScale(f.r,f.size),col:heroKi(d),R:22,t:.2,max:.2})});playSfx('beam');
        fx({type:'beam',r:h.r,u:hu+.2,col:heroKi(d),t:.25,max:.25});
      }

      h.ult-=dt;

      if(h.ult<=0&&B.foes.length) {
        h.ult=d.ult;
        B.tint=1.6;B.tintC=d.fxc?'30,90,200':null;   // a blue hush for the Spirit Bomb; other specials keep the red one
        moveBanner(h);
        shout(h,(d.move||'Special').toUpperCase()+'!',MOVE_COL[d.element||'none']);
        quake(.25,4);h.aura=1.1;
        const hx=tileCenterX(h.r,h.c);
        fx({type:'sbomb',x:hx,y:unitTop(SPR[h.id],h.r,hx)-46,col:heroKi(d),t:1.1,max:1.1});
        B.foes.forEach(f=>{hurt(f,h.dmg*(d.ultX||3),h,null,null,false,true);   // goes round shields; ultX = the special's damage multiple (default 3)
          const fx_=ux(f.r,f.u);fx({type:'pop',x:fx_,y:FOOT(f.r,fx_)-CHEST*unitScale(f.r,f.size),col:heroKi(d),R:34,t:.45,max:.45,delay:.25})});
      }
    }

    if(d.attack==='brawl'&&h.cd<=0) {
      const f=ahead.find(f=>!f.fly&&f.u-hu<d.range);   // fists can't reach flyers

      if(f) {
        h.cd=h.rate;h.lunge=.28;   // lunge half a tile at the target, then step back
        if(Math.random()<.15)shout(h,SHOUTS[Math.floor(Math.random()*SHOUTS.length)]);
        hurt(f,h.dmg,h);playSfx('punch');
        fx({
          type:'ring',
          x:ux(f.r,f.u),y:RG[f.r].yc,
          col:'#2fd0b0',t:.25,max:.25
        });
        const px_=ux(f.r,f.u-.15);fx({type:'pop',x:px_,y:FOOT(f.r,px_)-CHEST*unitScale(f.r,f.size),col:'#ffe066',R:18,t:.16,max:.16,delay:.1});   // impact star as the fist lands
      }
    }

    const ground=ahead.filter(f=>!f.fly);   // lobs land on the ground
    if(d.attack==='lob'&&ground.length&&h.cd<=0) {
      h.cd=h.rate;h.kick=.18;playSfx('lob');
      B.shots.push({
        lob:1,r:h.r,su:hu,tu:ground[0].u,
        k:0,dmg:h.dmg,src:h,col:d.fxc   // fxc: a ki blast (Piccolo's Hellzone Grenade); none: a shell
      });
    }

    if(d.attack==='oneshot')oneShot(h,d,hu,dt);
  }

  for(const s of B.shots) {
    if(s.lob) {
      s.k+=dt/.9;
      s.u=s.su+(s.tu-s.su)*Math.min(1,s.k);

      if(s.k>=1) {
        s.dead=1;
        fx({
          type:'boom',x:ux(s.r,s.tu),y:RG[s.r].yc,
          t:.4,max:.4,small:1,
          ...(s.col?{c2:s.col,c3:dk(s.col,.6)}:{})   // a ki blast bursts in its own colour
        });

        B.foes.forEach(f=>{
          if(Math.abs(laneOf(f,s.r)-s.r)<=1&&Math.abs(f.u-s.tu)<1)
            hurt(f,onLane(f,s.r)?s.dmg:s.dmg*.6,s.src);
        });
      }
      continue;
    }

    s.u+=4.7*dt;
    if(ux(s.r,s.u)>CW+20)s.dead=1;

    const f=B.foes.find(f=>
      onLane(f,s.r)&&!f.dig&&!s.hit.has(f)&&Math.abs(f.u-s.u)<.25
    );

    if(f) {
      hurt(f,s.dmg,s.src);   // ice shots slow through the hero's element
      const hx=ux(s.r,s.u);fx({type:'pop',x:hx,y:FOOT(s.r,hx)-CHEST*unitScale(s.r),col:s.col||'#ffe066',R:(s.R||8)*2.2,t:.16,max:.16});
      s.hit.add(f);
      if(!(s.p-->0))s.dead=1;
    }
  }

  B.shots=B.shots.filter(s=>!s.dead);

  for(const f of B.foes) {
    f.slow-=dt;
    f.hit-=dt;f.big=(f.big||0)-dt;f.mv=0;
    f.frz-=dt;f.frzCd-=dt;f.stun-=dt;f.curse-=dt;
    if(f.burn>0){   // burning: a small fire tick every half second
      f.burn-=dt;f.btick-=dt;
      if(f.btick<=0){f.btick=.5;credit=f.bsrc||null;hurt(f,f.bdps*.5,null,ELEMENTS.fire.col);credit=null}
    }

    f.rage-=dt;f.slam=Math.max(0,(f.slam||0)-dt);f.since+=dt;
    if(FOES[f.id].regen&&f.since>3&&f.hp<f.max&&!(f.burn>0))f.hp=Math.min(f.max,f.hp+f.max*FOES[f.id].regen*dt);   // regrows when left alone
    if(f.dig){   // underground: move fast, kick up dust, pop up near the left end
      f.u-=FOES[f.id].spd*2.6/T*dt;f.dust-=dt;
      if(f.dust<=0){f.dust=.22;const x=ux(f.r,f.u);fx({type:'dust',x,y:FOOT(f.r,x),t:.5,max:.5})}
      if(f.u<=.55){f.dig=0;f.dir=1;f.stun=.7;const x=ux(f.r,f.u);
        fx({type:'dust',x,y:FOOT(f.r,x),t:.6,max:.6});fx({type:'txt',x,y:RG[f.r].top-20,s:'POP!',col:'#e8c27a'})}
      continue;
    }
    if(FOES[f.id].heal&&!(f.frz>0||f.stun>0)){   // healer: mends nearby villains every 4 s
      f.hcd-=dt;
      if(f.hcd<=0){f.hcd=4;let any=0;
        for(const o of B.foes)if(o!==f&&!o.boss&&!o.dig&&o.hp<o.max&&Math.abs(o.r-f.r)<=1&&Math.abs(o.u-f.u)<1.6){
          const add=Math.min(o.max-o.hp,Math.round(o.max*.15));o.hp+=add;any=1;
          const x=ux(o.r,o.u);fx({type:'txt',x,y:RG[o.r].top-20,s:'+'+add,col:'#7dff9a'})}
        if(any)fx({type:'ring',x:ux(f.r,f.u),y:RG[f.r].yc,col:'#7dff9a',t:.5,max:.5})}
    }
    if(FOES[f.id].rally)   // captain: nearby villains move faster while it lives
      for(const o of B.foes)if(o!==f&&!o.boss&&Math.abs(o.r-f.r)<=1&&Math.abs(o.u-f.u)<2)o.rage=.3;

    if(f.trans>0)f.trans-=dt;
    if(f.enrage)f.rage=.3;   // last stand: moves faster
    const blk=f.fly||f.hold?null:B.heroes.find(h=>{   // flyers pass over heroes; the hover pod never bites
      if(h.r!==f.r||h.hp<=0||h.gone)return false;
      const d=f.u-(h.c+.5);
      return f.dir>0?d>-.47&&d<.2:d<.47&&d>-.2;   // a popped-up digger bites from behind
    });

    let walked=0;   // how far it walks this frame, in columns
    if(f.frz>0||f.stun>0||f.trans>0||f.charge>0) {
      // frozen, stunned or changing form: no moving, no biting
    } else if(f.hold) {   // hover pod: glides in fast, then hangs over the last column
      f.wind=0;if(f.u>COLS-.6)f.u=Math.max(COLS-.6,f.u-1.2*dt)
    } else if(blk&&FOES[f.id].smash) {   // heavy: wind up, then smash the hero in front
      const S=FOES[f.id].smash;
      f.atk-=dt;f.wind=f.atk<=S.wind?1-f.atk/S.wind:0;
      if(f.atk<=0){
        f.atk=S.every;f.wind=0;f.slam=.25;
        blk.hp-=S.hit;playSfx('smash');
        const hx=tileCenterX(blk.r,blk.c);
        fx({type:'boom',x:hx,y:RG[blk.r].yc,t:.45,max:.45,small:1});
        fx({type:'txt',x:hx,y:RG[blk.r].top-10,s:'SMASH!',col:'#ff8a3c'});quake(.25,5);
      }
    } else if(blk) {
      f.atk-=dt;
      if(f.atk<=0) {
        f.atk=1;
        blk.hp-=f.dmg;playSfx('bite');
        if(HEROES[blk.id].element==='wind'&&Math.random()<ELEMENTS.wind.chance)
          knockBack(f);   // a wind wall shoves its biter back
      }
    } else {
      f.wind=0;f.mv=1;   // walking: no wind-up
      walked=f.spd*(f.slow>0?ELEMENTS.ice.slowBy:1)*(f.rage>0?1.35:1)*dt;
      f.u+=f.dir*walked;
      if(f.dir>0&&f.u>=COLS-.5)f.dir=-1;   // a digger that reaches the far end turns back
    }
    walkTick(f,walked,dt);   // the walk's step rhythm follows the distance walked (knockback doesn't count)

    if(f.boss) {
      bossAttacks(f,dt);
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
      if(B.bells[f.r]&&!(B.ch&&B.ch.noGuard)) {
        B.bells[f.r]=0;playSfx('guard');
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
    if(ux(r,g.u)>CW+80){g.gone=true;if(LEVEL(B.w,B.L).safe)g.back=6}
  });
  // safe = a learning level (like PvZ 2's first days): a used lane guard comes back after 6 s
  if(B.guards)B.guards.forEach((g,r)=>{
    if(g.gone&&g.back>0&&(g.back-=dt)<=0){B.guards[r]={u:-.35,go:false,gone:false,hit:new Set()};B.bells[r]=1}
  });

  const fallen=B.foes.find(f=>f.boss&&f.hp<=0);if(fallen&&!B.victory)bossDown(fallen);
  for(const f of B.foes)if(f.hp<=0){
    playSfx('defeat');const x=ux(f.r,f.u);B.dying.push({id:f.id,bare:f.bare,ph:f.ph,size:f.size,r:f.r,x,pic:f.pic,t:.75,max:.75});B.lastKill={x,y:FOOT(f.r,x)-50};
  }
  B.foes=B.foes.filter(f=>f.hp>0);
  for(const k of B.dying)k.t-=dt;
  B.dying=B.dying.filter(k=>k.t>0);
  for(const h of B.heroes)if(h.hp<=0&&HEROES[h.id].attack!=='oneshot'){B.lost=(B.lost||0)+1;playSfx('heroDown')}   // a one-shot leaving isn't a lost hero   // for the 'no hero lost' star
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

  if(B.victory&&B.victory.t>0){   // victory explosions around the fallen boss
    const v=B.victory;v.t-=dt;v.k-=dt;
    if(v.k<=0){v.k=.16;fx({type:'boom',x:v.x+(Math.random()-.5)*140,y:v.y+(Math.random()-.5)*110,t:.45,max:.45,small:Math.random()<.5?1:0})}
  }
  if(B.wi>=B.waves.length&&!B.queue.length&&!B.foes.length&&!(B.victory&&B.victory.t>0)) {
    if(!B.reward){const g=LEVEL(B.w,B.L).unlock;   // what was won, read once before the win is saved
      B.reward={x:B.lastKill?B.lastKill.x:CW/2,y:B.lastKill?B.lastKill.y:CH/2,t:0,loot:winLoot(B.w,B.L),gift:g&&!LG.own[g]?g:null}}
    B.reward.t+=dt;
    if(B.reward.t>=1.7)end(true);
  }
}

/* Drawing */
// Press Start 2P is the game font (owner, 2026-12-20; set up at the end of css/style.css), drawn in capitals (UP) like the menus.
const F=(sz,w=700)=>`${w} ${sz}px "Press Start 2P","Pixelify Sans",monospace`,UP=s=>String(s).toUpperCase();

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

// bold pixel text with a dark outline all round (damage numbers, callouts, loot)
function outlined(s,x,y,sz,col){
  s=UP(s);ctx.font=F(sz);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#120e1a';
  const o=Math.max(2,Math.round(sz/12));
  for(const [dx,dy] of [[-o,0],[o,0],[0,-o],[0,o],[-o,-o],[o,-o],[-o,o],[o,o+1]])ctx.fillText(s,Math.round(x+dx),Math.round(y+dy));
  ctx.fillStyle=col;ctx.fillText(s,Math.round(x),Math.round(y));
  ctx.textAlign='left';ctx.textBaseline='alphabetic';
}
function text(s,x,y,sz,col,align='left') {
  s=UP(s);ctx.font=F(sz);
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

// The boss's health bar at the top: one bar for the whole fight, a line where each new form starts,
// the current form's name, and "phase 2 / 5" on the right.
function bossBar(f){
  const d=FOES[f.id],ps=d.phases,w=460,x=CW/2-w/2,bx=x+16,bw=w-32,y=110;
  pill(x,84,w,44);
  text(ps?ps[f.ph].n:d.n,bx,98,16,'#ffc93c');
  if(ps)text('Phase '+(f.ph+1)+' / '+ps.length,bx+bw,98,13,'#d9a6ff','right');
  hpbar(bx,y,bw,f.hp/f.max,f.trans>0&&Math.floor(B.t*10)%2?'#d9a6ff':'#e8453c');
  if(ps)ps.forEach((P,i)=>{if(!i)return;
    const lx=Math.round(bx+bw*P.at);
    ctx.fillStyle='#120e1a';ctx.fillRect(lx-2,y-4,4,14);
    ctx.fillStyle=i<=f.ph?'#6b5a7a':'#ffe8a0';ctx.fillRect(lx-1,y-3,2,12);
  });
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
  sizeCanvas();
  // screen shake (step 2.7): bosses arriving, bombs, special moves; off when the player turns motion off
  if(B.quake>0){
    const k=B.qAmp*Math.min(1,B.quake/.2);
    ctx.save();ctx.translate(Math.round((Math.random()*2-1)*k),Math.round((Math.random()*2-1)*k));
    drawScene();ctx.restore();return;
  }
  drawScene();
}
function drawScene() {
  ctx.imageSmoothingEnabled=false;
  UI=[];
  ctx.drawImage(boardImg(B.w),0,0,CW,CH);
  if(B.showGrid){
    ctx.strokeStyle='rgba(255,255,0,.9)';ctx.lineWidth=2;
    for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){
      const p=tilePoly(r,c);ctx.beginPath();
      p.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));
      ctx.closePath();ctx.stroke();
    }
  }

  if(B.pick&&!B.paused&&SET.placeTiles){   // Show free tiles while placing (Settings > Gameplay)
    ctx.fillStyle='rgba(255,255,255,.12)';
    for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)if(!B.heroes.some(h=>h.r===r&&h.c===c))fillPoly(tilePoly(r,c));
  }
  if(mouse&&(B.pick||B.shovel)&&!B.paused) {
    const t=tileAt(mouse);

    if(t) {
      ctx.fillStyle=B.shovel
        ?'rgba(232,69,60,.35)'
        :'rgba(255,201,60,.3)';
      fillPoly(tilePoly(t.r,t.c));

      if(B.pick&&!B.heroes.some(h=>h.r===t.r&&h.c===t.c)) {
        if(SET.showRange){ctx.fillStyle='rgba(95,200,255,.3)';for(const [rr,cc] of reachTiles(B.pick,t.r,t.c))if(rr!==t.r||cc!==t.c)fillPoly(tilePoly(rr,cc))}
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

  for(const f of B.foes)if(f.charge>0&&Math.floor(B.t*8)%2){   // boss beam warning: the lane flashes red
    ctx.fillStyle='rgba(232,69,60,.38)';
    for(let c=0;c<Math.min(COLS,Math.ceil(f.u));c++)fillPoly(tilePoly(f.beamR,c));
  }
  for(const e of ents) {
    if(e.g){drawGuard(e.g,e.r);continue}
    if(e.k){                                     // defeated villain tips over backwards, slides and fades
      const k=e.k,p=1-k.t/k.max,q=Math.min(1,p/.55),ease=1-(1-q)*(1-q);
      ctx.globalAlpha=p<.5?1:Math.max(0,1-(p-.5)/.5);
      const kp=foeSpr(k);   // falls in the pose it was in (its walk frame), unless the look changed since
      drawUnit(k.pic&&(k.pic===kp||k.pic.base===kp)?k.pic:kp,k.r,k.x,0,k.size||1,{rot:1.45*ease,dx:12*ease,dy:-2*Math.sin(q*Math.PI)});
      ctx.globalAlpha=1;continue;
    }
    if(e.h) {
      const h=e.h,x=tileCenterX(h.r,h.c),s=RG[h.r].s;
      shadow(x,h.r);

      if(h.frz>0){ctx.fillStyle='rgba(179,107,255,.35)';fillPoly(tilePoly(h.r,h.c))}   // held by telekinesis: purple tile
      const hd=HEROES[h.id],chg=hd.attack==='beam'&&h.aim&&h.cd<.45&&!(h.frz>0)?1-Math.max(0,h.cd)/.45:0;   // Kamehameha charging
      if(fxLevel()>=2&&(h.aura>0||chg>0))aura(SPR[h.id],h.r,x,false,heroKi(hd),Math.max(Math.min(1,chg*1.8),Math.min(1,h.aura/.3)));   // power-up aura, behind the hero
      drawUnit(SPR[h.id],h.r,x,0,false,h.frz>0?null:heroMotion(h));
      if(chg>0&&fxLevel()>=1){const bx=ux(h.r,h.c+.72);kiBall(bx,FOOT(h.r,bx)-CHEST*unitScale(h.r),3+11*chg+Math.sin(B.t*40),heroKi(hd))}   // the ki ball growing at the hands
      if(h.frz>0){   // held: the sprite glows
        ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.4;
        drawUnit(SPR[h.id],h.r,x,0,false,null);
        ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
      }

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

      if(h.hp<h.max&&HEROES[h.id].attack!=='oneshot')
        hpbar(x-32*s,unitTop(SPR[h.id],h.r,x)-14,64*s,h.hp/h.max,'#3fd0b6');

      const os=HEROES[h.id].os;
      if(os==='blast'&&!h.gone&&Math.floor(B.t*8)%2) {   // charging: the tile blinks
        ctx.fillStyle='rgba(255,90,42,.35)';
        fillPoly(tilePoly(h.r,h.c));
      }
      if(os==='counter'&&!h.gone){   // armed: the tile pulses softly
        ctx.fillStyle=`rgba(127,240,214,${(.12+.1*Math.sin(B.t*4)).toFixed(3)})`;
        fillPoly(tilePoly(h.r,h.c));
      }

    } else {
      const f=e.f,x=ux(f.r,f.u),pic=foeSpr(f);
      if(f.dig)continue;   // underground: only its dust trail shows
      // a walking villain is drawn in its walk pose (the same picture, its pieces shifted); hit flashes,
      // afterimages and the fall when it is defeated all use that pose
      const spr=f.pic=walkFrame(f,pic),still=pic&&(pic.wr||pic.wf)?1-(f.wb||0):1;
      // frozen villains stand still; flyers hover about half a tile up, their shadow stays on the ground.
      // The old gentle bob fades out as the walk's own body bob takes over.
      const bob=(f.frz>0?0:Math.round(Math.sin(B.t*6+f.u*3)*2*still))-(f.fly||f.hover?Math.round((RG[f.r].bot-RG[f.r].top)*.55):0);
      shadow(x,f.r,1);
      let jig=f.hit>0?{dx:Math.round(3*f.hit/.12+Math.sin(f.hit*90)*2),rot:.04*f.hit/.12}:null;
      if(f.wind>0||f.slam>0){   // heavy: lean back while winding up, then slam forward
        jig=jig||{};jig.rot=(jig.rot||0)+.14*f.wind-.2*(f.slam/.25);jig.dx=(jig.dx||0)+6*f.wind-10*(f.slam/.25);
      }
      const fast=f.mv&&fxLevel()>=2&&(FOES[f.id].spd>=40||f.enrage);
      if(fast){   // speed afterimages: two faded copies of the same picture trail behind a fast villain
        const gap=RG[f.r].w*.16;
        for(let i=2;i>=1;i--){ctx.globalAlpha=.17*(3-i);drawUnit(spr,f.r,x-f.dir*gap*i,bob,f.size,jig)}
        ctx.globalAlpha=1;
      }
      drawUnit(spr,f.r,x,bob,f.size,jig);

      const s=unitScale(f.r,f.size),hh=spr.height/SK(spr)*s;
      const yTop=unitTop(spr,f.r,x,f.size)+bob;

      if(f.hit>0||(f.open>0&&Math.floor(B.t*6)%2)) {   // hit, or a boss opening: flashes bright
        ctx.globalCompositeOperation='lighter';
        ctx.globalAlpha=.5;
        drawUnit(spr,f.r,x,bob,f.size,jig);
        if(f.big>0&&fxLevel()>=2){ctx.globalAlpha=1;drawUnit(spr,f.r,x,bob,f.size,jig);drawUnit(spr,f.r,x,bob,f.size,jig)}   // big hit: near-white flash
        ctx.globalAlpha=1;
        ctx.globalCompositeOperation='source-over';
      }
      if(f.slam>0&&fxLevel()>=2){   // a heavy's smash: speed lines streak out behind it
        const q=f.slam/.25,P=Math.max(3,Math.round(2*s)),feet=FOOT(f.r,x)+bob;ctx.fillStyle='#ffffff';ctx.globalAlpha=.8*q;
        for(let i=0;i<4;i++){const ly=yTop+(feet-yTop)*(.2+i*.2),lx=x+(18+i*7)*s+(1-q)*30*s;ctx.fillRect(Math.round(lx),Math.round(ly),Math.round((34-i*6)*s),P)}
        ctx.globalAlpha=1;
      }
      if(f.charge>0&&fxLevel()>=1){   // Frieza's Death Beam: a pink ball grows at his fingertip before it fires
        const q=1-f.charge/1.2,bx=x-14*s,by=FOOT(f.r,x)-CHEST*unitScale(f.r);   // at the height the beam fires from
        kiBall(bx,by,4+12*q+Math.sin(B.t*45),"#ff8ad8");
        if(Math.floor(B.t*10)%2)burst(bx,by,10+16*q,'#d9a6ff',.6);
      }

      drawStatus(f,x,spr,bob);

      if(!f.boss){
        hpbar(x-24*s,yTop-8,48*s,f.hp/f.max,'#e8453c');
        // armor (grey) or shield (steel blue) bar above the health bar, with its icon on the left
        const gear=f.shd>0?['shield',f.shd/f.shdMax,'#7fa6d6']:f.arm>0?['armor',f.arm/f.armMax,'#c9d3dd']:null;
        if(gear){hpbar(x-24*s,yTop-20,48*s,gear[1],gear[2]);const ip=Math.max(2,Math.round(1.6*s));
          pixIcon(gear[0],x-24*s-7*ip-6,yTop-21-ip,ip,ICON_COL[gear[0]][0],ICON_COL[gear[0]][1])}
      }
    }
  }

  for(const s of B.shots) {
    const x=ux(s.r,s.u),sc=RG[s.r].s;
    let y=FOOT(s.r,x)-CHEST*unitScale(s.r);

    if(s.lob&&s.col) {   // a ki blast arcing over (Piccolo's Hellzone Grenade): glow and ki ball
      y-=Math.sin(Math.min(1,s.k)*Math.PI)*130;
      if(fxLevel()>=2){ctx.globalAlpha=.3;ctx.fillStyle=s.col;blob(x,y,14+Math.sin(B.t*30)*2,14);ctx.globalAlpha=1}
      kiBall(x,y,9,s.col);
    } else if(s.lob) {
      y-=Math.sin(Math.min(1,s.k)*Math.PI)*130;
      ctx.fillStyle='#120e1a';
      ctx.fillRect(x-10,y-10,20,20);
      ctx.fillStyle='#3b3b46';
      ctx.fillRect(x-7,y-7,14,14);
      ctx.fillStyle='#8a8094';
      ctx.fillRect(x-5,y-5,4,4);
    } else {   // a ki shot: fading tail, soft pulsing glow, then the ball with its white core
      const R=(s.R||8)*sc,col=s.col||'#ffe066',lvl=fxLevel();
      if(lvl>=2){
        ctx.fillStyle=col;
        for(let i=3;i>=1;i--){const z=Math.round(R*1.2*(1-i*.22));ctx.globalAlpha=.58-i*.14;ctx.fillRect(Math.round(x-i*R*.95-z/2),Math.round(y-z/2),z,z)}
        ctx.globalAlpha=.28;blob(x,y,R*1.55+Math.sin(B.t*30)*R*.15,R*1.4);ctx.globalAlpha=1;
      }
      kiBall(x,y,R,col);
      const sd=s.src&&HEROES[s.src.id];
      if(lvl>=2&&sd&&sd.element==='lightning'){   // lightning ki crackles: two tiny jagged sparks
        const P=Math.max(2,Math.round(R/4));
        for(let k=0;k<2;k++){const an=Math.random()*Math.PI*2;let px=x+Math.cos(an)*R*1.1,py=y+Math.sin(an)*R*1.1;
          for(let j=0;j<3;j++){ctx.fillStyle=j?'#ffe066':'#ffffff';ctx.fillRect(Math.round(px),Math.round(py),P,P);px+=Math.cos(an)*P*1.6+(j%2?P:-P);py+=Math.sin(an)*P*1.6}}
      }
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

    if(e.type==='beam') {   // Kamehameha (or another lane beam): ki ball at the hands, white core, ragged glowing edge
      const x=ux(e.r,e.u),y=FOOT(e.r,x)-CHEST*unitScale(e.r);
      kiBeam(x,CW,y,13*Math.min(1,a/.5),e.col||'#7cc8ff',e.col||'#7cc8ff',a,1);
    }

    if(e.type==='dbeam') {   // the boss's Death Beam: from the boss to the left edge of its lane, thin, pink on purple
      const x1=ux(e.r,e.u),y=FOOT(e.r,x1)-CHEST*unitScale(e.r);
      kiBeam(0,x1,y,10*Math.min(1,a/.5),'#ff8ad8','#b36bff',a,-1);
    }

    if(e.type==='boom') {   // explosion: a white pop, then a fireball with spikes, then smoke drifting up
      const q=1-a,R=(e.small?60:130)*(.5+.5*Math.min(1,q/.35)),c2=e.c2||'#ffd54a',c3=e.c3||'#ff5a2a',P=e.small?5:8;
      if(q<.12){ctx.fillStyle="#ffffff";blob(e.x,e.y,R*.5,R*.35)}
      else{
        ctx.globalAlpha=Math.min(1,a*1.6);
        if(q>.45){ctx.fillStyle='#4a4352';
          for(let i=0;i<5;i++){const an=i*1.26+.3,d=R*(.5+q*.5),z=Math.round(R*.3*(1.25-q));ctx.fillRect(Math.round(e.x+Math.cos(an)*d-z/2),Math.round(e.y+Math.sin(an)*d*.55-z/2-q*24),z,z)}}
        ctx.fillStyle=c3;blob(e.x,e.y,R,R*.6);
        for(let i=0;i<8;i++){const an=i*Math.PI/4+.2;for(let k=1;k<1.36;k+=.12)ctx.fillRect(Math.round(e.x+Math.cos(an)*R*k-P/2),Math.round(e.y+Math.sin(an)*R*.6*k-P/2),P,P)}
        ctx.fillStyle=c2;blob(e.x,e.y,R*.68*(1-q*.4),R*.42*(1-q*.4));
        ctx.fillStyle='#ffffff';blob(e.x,e.y,R*.32*(1-q),R*.2*(1-q));
      }
      ctx.globalAlpha=1;
    }

    if(e.type==='pop'||e.type==='muz') {   // impact star (or a muzzle flash) in the attack's colour
      const age=e.max-e.t,dl=e.delay||0;
      if(age>=dl){const q=(age-dl)/(e.max-dl);burst(e.x,e.y,(e.R||20)*(.55+.45*q),e.col||'#ffe066',Math.max(0,1-q))}
    }

    if(e.type==='tri') {   // Tien's Tri-Beam: a triangle of light flashes at his hands
      const q=1-a,R=8+20*q;ctx.globalAlpha=a;
      const pts=[[e.x,e.y-R],[e.x-R*.87,e.y+R*.5],[e.x+R*.87,e.y+R*.5]];
      for(const [lw,c] of [[7,e.col||'#ffe9a8'],[3,'#ffffff']]){ctx.lineWidth=lw;ctx.strokeStyle=c;ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.stroke()}
      ctx.fillStyle='#ffffff';ctx.fillRect(Math.round(e.x-4),Math.round(e.y-4),8,8);
      ctx.globalAlpha=1;
    }


    if(e.type==='dmg') {   // damage number: pops in big, settles, floats up, fades
      const age=e.max-e.t,pop=age<.12?1.5-age/.12*.5:1;
      ctx.globalAlpha=Math.min(1,e.t/(e.max*.4));
      outlined(e.s,e.x,e.y-age*42,Math.round(e.sz*pop),e.col);
      ctx.globalAlpha=1;
    }

    if(e.type==='flash') {   // impact: a quick white-gold pixel star where a big hit lands
      const q=1-a,R=(e.big?46:30)*(.4+q*.6),P=4;
      ctx.globalAlpha=a;
      for(let i=0;i<8;i++){const an=i*Math.PI/4,len=i%2?R*.55:R;
        for(let k=.3;k<=1;k+=.18){ctx.fillStyle=k>.7?'#ffe066':'#ffffff';ctx.fillRect(Math.round(e.x+Math.cos(an)*len*k-P/2),Math.round(e.y+Math.sin(an)*len*k-P/2),P,P)}}
      ctx.fillStyle='#ffffff';ctx.fillRect(Math.round(e.x-6),Math.round(e.y-6),12,12);
      ctx.globalAlpha=1;
    }

    if(e.type==='shout') {   // a hero's callout: hops up over the hero
      const age=e.max-e.t,hop=age<.15?Math.sin(age/.15*Math.PI/2):1;
      ctx.globalAlpha=Math.min(1,e.t/.25);
      outlined(e.s,e.x,e.y-hop*18-age*10,24,e.col);
      ctx.globalAlpha=1;
    }

    if(e.type==='zap') {   // lightning jump: a jagged pixel line, white core on yellow
      const pts=[[e.x1,e.y1],...e.j.map((o,i)=>[e.x1+(e.x2-e.x1)*(i+1)/6,e.y1+(e.y2-e.y1)*(i+1)/6+o]),[e.x2,e.y2]];
      ctx.globalAlpha=a;
      for(const [lw,c] of [[6,'#ffe066'],[2,'#ffffff']]){ctx.lineWidth=lw;ctx.strokeStyle=c;ctx.beginPath();pts.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.stroke()}
      ctx.globalAlpha=1;
    }

    if(e.type==='gust') {   // wind knockback: three streaks blowing right
      ctx.globalAlpha=a;ctx.fillStyle='#dff7ef';
      for(let i=0;i<3;i++)ctx.fillRect(Math.round(e.x+10+(1-a)*40+i*6),Math.round(e.y-34+i*16),24-i*4,4);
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
    ctx.fillStyle=`rgba(${B.tintC||"200,20,40"},${Math.min(.35,B.tint*.25)})`;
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

  if(B.move)drawMove(B.move);
  for(const e of B.fx)if(e.type==='sbomb'){   // Spirit Bomb: a big ki ball swells over the hero (in front of the move banner), sparkles circling it, then fades
    const a=e.t/e.max,q=1-a,R=Math.round(34*Math.min(1,q/.35)/2)*2,o=a<.3?a/.3:1;
    ctx.globalAlpha=o*.35;ctx.fillStyle=e.col;blob(e.x,e.y,R*1.4,R*1.4);ctx.globalAlpha=o;
    kiBall(e.x,e.y,R,e.col);
    for(let i=0;i<6;i++){const an=B.t*3+i*1.05,d=R+8;ctx.fillStyle=i%2?'#ffffff':e.col;ctx.fillRect(Math.round(e.x+Math.cos(an)*d-2),Math.round(e.y+Math.sin(an)*d-2),4,4)}
    ctx.globalAlpha=1;
  }
  if(B.reward)drawReward(B.reward);   // level prize card, above banners

  if(B.paused) {
    ctx.fillStyle='rgba(0,0,0,.5)';
    ctx.fillRect(0,0,CW,CH);
    text('PAUSED',CW/2,CH/2,72,'#fff','center');
    text('Click the pause button or press Space',CW/2,CH/2+56,22,'#b9aedb','center');
    const sx=CW/2-120,sy=CH/2+96;pill(sx,sy,240,60);text('SETTINGS',CW/2,sy+31,26,'#ffc93c','center');btn(sx,sy,240,60,()=>openSettings());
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
/* Status effects on a villain (step 2.5): simple pixel effects drawn by code AROUND the villain, never over
   or recolouring its sprite. Slowed: frost ring at the feet and drifting snowflakes. Frozen: an ice-block
   outline with icicles. Burning: flames at the feet and rising embers. Plus a small icon over the head. */
const ICONS={   // 7x7 pixel icons: 1 = main colour, 2 = light colour
  ice:['0010100','1012101','0122210','1221221','0122210','1012101','0010100'],
  fire:['0001000','0011000','0012100','0112210','1122211','1222221','0112210'],
  lightning:['0001110','0011100','0111000','1222210','0011100','0111000','0110000'],
  curse:['0111110','1111111','1001001','1111111','0111110','0101010','0000000'],
  armor:['0011100','0111110','1122211','1111111','1100011','1100011','0000000'],
  rage:['0001000','0012100','0122210','1112111','0012100','0012100','0012100'],
  shield:['1111111','1222221','1211121','1211121','0121210','0012100','0001000'],
};
const ICON_COL={ice:['#5fa8e8','#e6f7ff'],fire:['#e8453c','#ffe066'],lightning:['#ffb020','#fff3a0'],curse:['#8a3cc8','#e7c8ff'],armor:['#8b97a5','#e6edf3'],shield:['#4a6fa5','#cfe0f5'],rage:['#e8453c','#ffb08a']};
function pixIcon(name,x,y,px,c1,c2){
  ICONS[name].forEach((row,j)=>[...row].forEach((v,i)=>{if(v!=='0'){ctx.fillStyle=v==='1'?c1:c2;ctx.fillRect(Math.round(x+i*px),Math.round(y+j*px),px,px)}}));
}
function drawStatus(f,x,spr,bob){
  if(!(f.slow>0||f.frz>0||f.burn>0||f.stun>0||f.curse>0||f.rage>0))return;
  const b=bounds(spr),s=unitScale(f.r,f.size||1),w=(b.x1+1-b.x0)*s,feet=FOOT(f.r,x),top=unitTop(spr,f.r,x,f.size||1)+bob;
  const P=Math.max(2,Math.round(2*s)),t=B.t,ice=ELEMENTS.ice.col,fire=ELEMENTS.fire.col;
  const px=(cx,cy,c,n=1)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(cx),Math.round(cy),P*n,P*n)};
  const icons=[];
  if(f.frz>0){
    // ice block: a double outline around the villain, icicles on the top edge, a blinking glint
    const pad=5*s,L=x-w/2-pad,T=top-pad,W=w+pad*2,H=feet-top+pad;
    ctx.lineWidth=P;ctx.strokeStyle=ice;ctx.strokeRect(Math.round(L),Math.round(T),Math.round(W),Math.round(H));
    ctx.strokeStyle='rgba(255,255,255,.75)';ctx.strokeRect(Math.round(L+P*1.5),Math.round(T+P*1.5),Math.round(W-P*3),Math.round(H-P*3));
    for(let i=1;i<5;i++){const ix=L+W*i/5;px(ix,T+P,ice);px(ix,T+P*2,ice);if(i%2)px(ix,T+P*3,'#ffffff')}
    if(Math.floor(t*3)%2){px(L+W-P*3,T+P*3,'#ffffff');px(L+W-P*4,T+P*4,'#ffffff')}
    icons.push('ice');
  }else if(f.slow>0){
    // frost ring at the feet and three snowflakes drifting down beside the body
    ctx.lineWidth=P;ctx.strokeStyle='rgba(159,224,255,.85)';
    ctx.beginPath();ctx.ellipse(x,feet-P,w*.55,5*s,0,0,Math.PI*2);ctx.stroke();
    for(let i=0;i<3;i++){
      const k=(t*.6+i/3)%1,sx=x+(i-1)*w*.55+Math.sin(t*2+i*2)*3*s,sy=top+(feet-top)*k;
      px(sx-P,sy,ice);px(sx+P,sy,ice);px(sx,sy-P,ice);px(sx,sy+P,ice);px(sx,sy,'#ffffff');
    }
    icons.push('ice');
  }
  if(f.burn>0){
    // flames flickering at the feet, embers rising beside the body
    for(let i=0;i<4;i++){
      const fx_=x-w*.45+w*.3*i,h=(3+Math.round(2*Math.sin(t*14+i*1.7)+2))*P;
      ctx.fillStyle='#e8453c';ctx.fillRect(Math.round(fx_-P),Math.round(feet-h),P*3,h);
      ctx.fillStyle=fire;ctx.fillRect(Math.round(fx_),Math.round(feet-h+P),P,h-P);
      px(fx_,feet-h-P,'#ffe066');
    }
    for(let i=0;i<3;i++){const k=(t*.9+i/3)%1;px(x+(i-1)*w*.5+Math.sin(t*5+i)*4*s,feet-(feet-top)*k*1.1,k<.5?'#ffe066':fire)}
    icons.push('fire');
  }
  if(f.curse>0){
    // curse: purple wisps curling up beside the body
    for(let i=0;i<4;i++){const k=(t*.7+i/4)%1,wx=x+(i%2?1:-1)*(w*.5+Math.sin(t*4+i)*3*s),wy=feet-(feet-top)*k;
      px(wx,wy,k<.6?'#c77dff':'#8a3cc8');if(k<.4)px(wx+(i%2?P:-P),wy+P,'#e7c8ff')}
    icons.push('curse');
  }
  if(f.stun>0){
    // stun: three sparks circling over the head
    for(let i=0;i<3;i++){const a=t*7+i*2.1;px(x+Math.cos(a)*w*.35,top-6*s+Math.sin(a)*3*s,i?'#ffe066':'#ffffff')}
    icons.push('lightning');
  }
  if(f.rage>0)icons.push('rage');
  // icons over the head, left of centre so they clear the health bar text
  icons.forEach((n,i)=>{const ip=Math.max(3,Math.round(2.4*s));pixIcon(n,x-24*s+i*(8*ip+2),top-12-7*ip-(f.shd>0||f.arm>0?12:0),ip,ICON_COL[n][0],ICON_COL[n][1])});
}
function shadow(x,r,foe){
  const s=unitScale(r,foe);
  ctx.fillStyle='rgba(10,20,40,.35)';
  ctx.fillRect(x-22*s,FOOT(r,x)-4*s,44*s,7*s);
}
/* Finds the visible (non-transparent) part of a sprite so it can be centered on its tile */
const BOX=new WeakMap(),PIX=new WeakMap();   // PIX: a walking villain's pixels, read once (see walkPieces)
// the sprite's visible box in GAME pixels (a Sharp-look sprite has k real pixels per game pixel)
const SK=spr=>spr.k||1;
function bounds(spr){
  if(spr.base)return bounds(spr.base);   // a walk frame is placed by its standing picture, so it never jitters
  const k=SK(spr),full={x0:0,y0:0,x1:spr.width/k-1,y1:spr.height/k-1};
  if(!spr.width||!spr.height)return full;
  if(BOX.has(spr))return BOX.get(spr);
  let d,img;
  try{img=spr.getContext('2d').getImageData(0,0,spr.width,spr.height);d=img.data}catch(e){return full}
  let x0=spr.width,y0=spr.height,x1=-1,y1=-1;
  for(let y=0;y<spr.height;y++)for(let x=0;x<spr.width;x++)if(d[(y*spr.width+x)*4+3]>20){
    if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;
  }
  if(x1<0)return full;
  if(spr.wr)PIX.set(spr,img);   // a walking villain's pixels, kept for cutting its pieces so they're read only once
  const b={x0:x0/k,y0:y0/k,x1:(x1+1)/k-1,y1:(y1+1)/k-1};BOX.set(spr,b);return b;
}
function unitTop(spr,r,x,foe){
  const b=bounds(spr),s=unitScale(r,foe);
  return FOOT(r,x)-(b.y1+1-b.y0)*s;
}
function drawUnit(spr,r,x,bob,foe,m){
  const b=bounds(spr),s=unitScale(r,foe);
  const w=spr.width/SK(spr)*s,h=spr.height/SK(spr)*s;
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
/* Villain walk (2026-12-18). The recycled walk (CLAUDE.md): the villain's own picture is cut into pieces and
   the pieces shift in whole art pixels; nothing is redrawn, rotated, scaled or recoloured. Until the owner's
   hand-cut 5-layer pieces exist, the pieces are stand-ins cut along the leg split in js/walk-rigs.js
   (tools/build_walk_rigs.py): the body with its arms, the front leg and the back leg. A thin strip above each
   leg is tucked behind the body, so a lifted or swung leg doesn't leave a hole under the hips.
   One walk per size class (WALK_MOVES), shared by every villain of that size and by its copyright-free twin.
   Smooth by design: a piece moves one art pixel at a time (one fixed whole number of sprite pixels per step,
   so every step is the same size) and at most one step per drawn frame, so no step is ever skipped, at any
   game speed or frame rate (if the game runs faster than that, the stride gets a little shorter); the step rhythm follows the
   distance the villain really walks, so ice slows it, rage speeds it up and it stops when the villain stops;
   a pose is put together only when a piece moves, into one canvas per villain, so drawing never waits. */
// With WALK_CAD these need at most about one step per frame at 60 fps, even with rage, so the full stride shows.
const WALK_MOVES={   // in art pixels: A = how far each foot swings forward and back, L = foot lift, B = body dip
  XS:{A:3,L:2,B:1},S:{A:3,L:3,B:1},M:{A:4,L:3,B:1},L:{A:4,L:4,B:1},XL:{A:4,L:4,B:1}};
const WALK_CAD=[.5,1.5];   // walk cycles (two steps each) per second, at the villain's normal speed
const WALK_EASE=.2;        // seconds to fall into step, or to settle back into the standing pose
const WALKP=new WeakMap(); // picture -> its pieces
function walkPieces(spr){
  if(WALKP.has(spr))return WALKP.get(spr);
  const R=spr.wr;if(!R||!BOX.has(spr))return null;   // picture still loading: the normal drawing measures it first
  const b=BOX.get(spr),k=SK(spr),W=spr.width,H=spr.height;
  const X0=b.x0*k,Y0=b.y0*k,BW=(b.x1+1)*k-X0,BH=(b.y1+1)*k-Y0,m=k;   // m: one game pixel of slack round each leg
  let src=PIX.get(spr);PIX.delete(spr);
  if(!src)try{src=spr.getContext('2d').getImageData(0,0,W,H)}catch(e){return null}
  const body=new ImageData(new Uint8ClampedArray(src.data),W,H),front=new ImageData(W,H),back=new ImageData(W,H);
  const S=src.data,n=R.r.length,step=R.b/2;   // the split is written every 4 picture pixels = half an art pixel
  const cy=Math.ceil(Y0+R.c*BH-.5),band=Math.max(1,Math.round(3*R.b*BH));   // cy: first row whose centre is below the crotch
  const legs=(i0,i1)=>{   // the legs' columns over written rows i0..i1 (widest of them, so slanted edges aren't missed)
    i0=Math.max(0,Math.min(n-1,i0));i1=Math.max(i0,Math.min(n-1,i1));
    let f0=1,f1=0,b0=1,b1=0;
    for(let i=i0;i<=i1;i++){const r=R.r[i];if(r[0]<f0)f0=r[0];if(r[1]>f1)f1=r[1];if(r[2]<b0)b0=r[2];if(r[3]>b1)b1=r[3]}
    f0=X0+f0*BW;f1=X0+f1*BW;b0=X0+b0*BW;b1=X0+b1*BW;
    const mid=(f1+b0)/2;return [f0-m,Math.min(f1+m,mid),Math.max(b0-m,mid),b1+m];   // only each leg's own columns
  };
  const put=(D,y,x0,x1,cut)=>{   // copy row y's pixels x0..x1 into a leg; cut = take them out of the body
    x0=Math.max(0,Math.round(x0));x1=Math.min(W,Math.round(x1));
    for(let x=x0,i=(y*W+x0)*4;x<x1;x++,i+=4){D.data[i]=S[i];D.data[i+1]=S[i+1];D.data[i+2]=S[i+2];D.data[i+3]=S[i+3];if(cut)body.data[i+3]=0}
  };
  const top=legs(0,1);
  for(let y=Math.max(0,cy-band),end=Math.min(H,Math.ceil(Y0+BH)+1);y<end;y++){
    // a sprite row covers several picture rows: take every written row it touches, plus one either side
    const L=y<cy?top:legs(Math.floor(((y-Y0)/BH-R.c)/step)-1,Math.floor(((y+1-Y0)/BH-R.c)/step)+1),cut=y>=cy;
    put(front,y,L[0],L[1],cut);put(back,y,L[2],L[3],cut);   // above the crotch: a copy tucked behind the body
  }
  const cv=d=>{const c=document.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').putImageData(d,0,0);return c};
  // u: one step, in whole sprite pixels (one art pixel, rounded), so every step is the same size; q: art pixels per step
  const px=R.b*BH,u=Math.max(1,Math.round(px));
  const P={body:cv(body),front:cv(front),back:cv(back),u,q:px/u};
  WALKP.set(spr,P);return P;
}
function walkLeg(p,A,L,o,j){   // writes x, y into o[j], o[j+1]. First half: foot planted, sliding back under the body;
  p-=Math.floor(p);            // second half: lifts and swings forward
  if(p<.5){o[j]=-A+4*A*p;o[j+1]=0;return}
  const q=(p-.5)*2;o[j]=A*Math.cos(Math.PI*q);o[j+1]=-L*Math.sin(Math.PI*q);
}
// cycles per second come from the distance walked: one cycle covers the stride where the planted foot stays put,
// unless that makes the steps too slow or too fast, then the stride stretches and the feet glide a little
function walkStride(f,spr,R){
  const b=BOX.get(spr);if(!b)return 0;   // not measured yet (still loading)
  const M=WALK_MOVES[R.cls]||WALK_MOVES.M,art=R.b*(b.y1+1-b.y0)*unitScale(f.r,f.size);   // one art pixel on the board
  const v=f.spd*RG[f.r].w,planted=4*M.A*art;   // normal speed and the planted stride, game pixels
  return v/Math.max(WALK_CAD[0],Math.min(WALK_CAD[1],v/planted));
}
/* Frame-by-frame walk (2026-12-18, PixelLab test for Frieza Soldier; his polished walk from 2026-12-19): a villain with
   frames (spr.wf) plays them in order while it walks, one cycle per measured stride (spr.ws) or, with none, per
   FRAME_CAD of a second at its normal speed; the frame follows the distance it
   really walks, so ice slows the walk, rage speeds it up and it holds its frame when it stops or freezes. When it
   stops to attack it goes back to its standing picture. */
const FRAME_CAD=1.1;   // walk cycles per second at the villain's normal speed, for frames with no measured stride
// frames with a measured stride (spr.ws): one cycle per stride walked, so the planted foot stays put on the ground,
// unless that makes the steps too slow or too fast (WALK_CAD), then the stride stretches and the feet glide a little
function frameStride(f,spr){
  const v=f.spd*RG[f.r].w,b=spr.ws&&BOX.get(spr);
  if(!b)return v/FRAME_CAD;
  const cyc=spr.ws*(b.y1+1-b.y0)*unitScale(f.r,f.size);   // game pixels per cycle
  return v/Math.max(WALK_CAD[0],Math.min(WALK_CAD[1],v/cyc));
}
function walkTick(f,walked,dt){
  const spr=foeSpr(f),R=spr&&spr.wr;
  if(!(R||spr&&spr.wf)||f.frz>0)return;   // frozen: holds its pose
  f.wb=Math.max(0,Math.min(1,(f.wb||0)+(f.mv?dt:-dt)/WALK_EASE));
  if(walked>0){const D=spr.wf?frameStride(f,spr):walkStride(f,spr,R);if(D>0)f.wp=((f.wp||0)+walked*RG[f.r].w/D)%1}
}
const WO=[0,0,0,0,0];   // scratch pose: front x, y, back x, y, body dip
function walkFrame(f,spr){
  if(spr&&spr.wf){const n=spr.wf.length;return f.wb>.5?spr.wf[Math.floor((f.wp||0)*n)%n]:spr}   // frame-by-frame walk
  // lo: the pose drawn last frame, in steps; it carries over when the picture changes (armor off, next form, Look switch)
  let lo=f.wo;const R=spr&&spr.wr;
  const P=R&&(f.wb>0||lo&&(lo[0]|lo[1]|lo[2]|lo[3]|lo[4]))?walkPieces(spr):null;
  if(!P){if(lo)lo.fill(0);return spr}   // standing still, no walk, or the picture is still loading: drawn standing
  if(!lo)lo=f.wo=[0,0,0,0,0];
  if(!(f.frz>0||B.paused||B.over)){   // frozen or paused: holds the pose it has
    const M=WALK_MOVES[R.cls]||WALK_MOVES.M,ph=f.wp||0,e=Math.max(0,f.wb||0)*P.q;
    walkLeg(ph,M.A,M.L,WO,0);walkLeg(ph+.5,M.A,M.L,WO,2);WO[4]=M.B*(1+Math.cos(4*Math.PI*ph))/2;   // lowest with both feet down
    for(let i=0;i<5;i++){const t=Math.round(WO[i]*e);lo[i]+=Math.max(-1,Math.min(1,t-lo[i]))}   // whole steps, at most one per frame
  }
  let key=0,any=0;
  for(let i=0;i<5;i++){any|=lo[i];key=key*32+lo[i]+16}
  if(!any)return spr;
  let c=f.wc;
  if(!c||c.base!==spr){c=f.wc=document.createElement('canvas');c.width=spr.width;c.height=spr.height;c.k=spr.k;c.base=spr;c.key=-1}
  if(c.key!==key){
    const g=c.getContext('2d'),u=P.u;
    g.clearRect(0,0,c.width,c.height);
    g.drawImage(P.back,lo[2]*u,lo[3]*u);g.drawImage(P.front,lo[0]*u,lo[1]*u);g.drawImage(P.body,0,lo[4]*u);
    c.key=key;
  }
  return c;
}
/* Hero motion: idle breathing (out of sync per hero), attack recoil, and the drop-in bounce when placed. */
function drawMove(m){
  // special-move banner: a slanted strip slides in from the left, holds, slides out to the right
  const p=1-m.t/m.max,ease=q=>1-Math.pow(1-q,3);
  const off=p<.15?-(1-ease(p/.15))*CW:p>.85?ease((p-.85)/.15)*CW:0;
  const y=Math.round(CH*.26),h=118,sk=40;
  ctx.save();ctx.translate(Math.round(off),0);
  const band=(y0,hh,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-sk,y0+hh);ctx.lineTo(sk,y0);ctx.lineTo(CW+sk,y0);ctx.lineTo(CW-sk,y0+hh);ctx.closePath();ctx.fill()};
  band(y-8,h+16,m.col);band(y,h,'rgba(12,8,24,.92)');
  ctx.fillStyle='rgba(255,255,255,.16)';   // speed lines
  for(let i=0;i<6;i++){const ly=y+12+i*18,lx=((B.t*900+i*317)%(CW+400))-200;ctx.fillRect(Math.round(lx),ly,120+i*20,3)}
  const spr=SPR[m.id];
  if(spr&&spr.width){const hh=h+30,ww=Math.round(hh*spr.width/spr.height);ctx.drawImage(spr,170-Math.round(ww/2),y+h-hh+4,ww,hh)}
  outlined(m.name.toUpperCase(),CW/2+40,y+46,58,m.col);
  text(m.hero,CW/2+40,y+92,24,'#f3eefe','center');
  if(m.tag){ctx.font=F(20);const tw=ctx.measureText(UP(m.tag)).width+20,tx=CW-260;
    ctx.fillStyle=m.col;ctx.fillRect(tx,y+78,Math.round(tw),28);ctx.fillStyle='#120e1a';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(UP(m.tag),tx+tw/2,y+93);ctx.textAlign='left';ctx.textBaseline='alphabetic'}
  ctx.restore();
}
function drawReward(R){
  // the level's prize card pops out where the last villain fell and grows toward the camera
  const p=Math.min(1,R.t/1.1),e=1-Math.pow(1-p,3);
  const x=R.x+(CW/2-R.x)*e,y=R.y+(CH/2-30-R.y)*e-Math.sin(p*Math.PI)*90;
  const w=Math.round(40+170*e),h=Math.round(w*1.25);
  const gift=R.gift?SPR[R.gift]:null;
  pill(Math.round(x-w/2),Math.round(y-h/2),w,h);
  if(gift&&gift.width)ctx.drawImage(gift,Math.round(x-w*.4),Math.round(y-h*.42),Math.round(w*.8),Math.round(w*.8*gift.height/gift.width));
  else drawCash(x,y-h*.08,w*.72);
  if(p>.6)text('CLEAR!',x,y+h*.36,Math.max(12,Math.round(w*.14)),'#ffc93c','center');
  // loot pops out under the card, one line after another
  const loot=R.loot,lines=[['+'+loot.gems+' GEMS!','#7fdcff'],['+'+loot.tok+' TOKENS','#e7d6ff']];
  if(gift)lines.unshift(['NEW HERO!','#3fd0b6']);
  lines.forEach(([s,c],i)=>{const q=Math.max(0,Math.min(1,(R.t-.7-i*.22)/.25));if(q>0){ctx.globalAlpha=q;outlined(s,CW/2,y+h/2+34+i*38-(1-q)*16,30,c);ctx.globalAlpha=1}});
}
function heroMotion(h){
  const ph=h.ph||0,still=SET.lowDetail,br=still?0:Math.sin(B.t*2.6+ph);   // Low detail: no idle breathing or sway
  const m={sy:1+br*.025,sx:1-br*.015,rot:still?0:Math.sin(B.t*1.3+ph)*.02,dx:0,dy:0};
  if(h.kick>0){                                   // lean back, then snap forward
    const p=1-h.kick/.18,back=p<.35?p/.35:0,fwd=p>=.35?Math.sin((p-.35)/.65*Math.PI):0;
    m.rot+=-.1*back+.07*fwd;m.dx+=-4*back+4*fwd;m.sy*=1-.05*back;
  }
  if(h.lunge>0){                                  // melee: dash half a tile forward and back
    const p=1-h.lunge/.28,reach=h.jump!==undefined?h.jump:.5;m.dx+=Math.sin(p*Math.PI)*RG[h.r].w*reach;m.rot+=.06*Math.sin(p*Math.PI);
  }
  if(h.gone){                                     // one-shot leaving: hop up and shrink away
    const p=Math.min(1,1-h.leave/.45);m.dy-=90*p*p;m.sx*=1-.7*p;m.sy*=1-.7*p;
  }
  if(h.drop>0){                                   // fall in, then squash on landing
    const p=1-h.drop/.35;
    if(p<.55){const q=p/.55;m.dy=-70*(1-q)*(1-q)}
    else{const q=(p-.55)/.45,k=Math.sin(q*Math.PI)*(1-q*.5);m.sy*=1-.22*k;m.sx*=1+.16*k}
  }
  return m;
}

// the tiles a hero can hit from (r,c), for the range preview while placing (matches the attack code in update())
function reachTiles(id,r,c){
  const d=HEROES[id],out=[];
  const span=(c0,c1,rows=[r])=>{for(const rr of rows)if(rr>=0&&rr<ROWS)for(let cc=Math.max(0,c0);cc<=Math.min(COLS-1,c1);cc++)out.push([rr,cc])};
  if(['shoot','beam','lob'].includes(d.attack))span(c,COLS-1);            // the rest of the lane
  else if(d.attack==='brawl')span(c,Math.floor(c+.5+(d.range||1)));       // fists: range tiles ahead
  else if(d.os==='blast')span(c-1,c+1,[r-1,r,r+1]);                       // bombs: 3 x 3
  else if(d.os==='counter')span(c-1,c+1);                                 // the tiles either side
  return out;                                                             // money makers and walls: none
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
  if(boss)bossBar(boss);
  text('x'+B.speed,L.speed.x,660,23,'#3fd0b6','center');
  text('SPEED',L.speed.x,685,11,'#b9aedb','center');
  btn(...L.speed.hit,()=>{cycleSpeed()});
  L.cards.forEach(([x0,y0,x1,y1],i)=>{
    const id=TEAM()[i],w=x1-x0,h=y1-y0;
    if(id&&B.shake[id]>0){x0+=shakeX(id);x1+=shakeX(id)}
    const cx=(x0+x1)/2;
    if(!id){btn(x0,y0,w,h,()=>{});return}
    const d=HEROES[id],cd=B.cds[id]||0,ok=B.coins>=d.cost&&cd<=0,spr=SPR[id];
    if(spr&&spr.width){
      const b=bounds(spr),bw=b.x1-b.x0+1,bh=Math.round((b.y1-b.y0+1)*.62); // top 62%: head and shoulders
      const k=Math.min((w-4)/bw,(h-3)/bh),dw=bw*k,dh=bh*k;
      {const q=SK(spr);ctx.drawImage(spr,b.x0*q,b.y0*q,bw*q,bh*q,Math.round(cx-dw/2),y0+1,Math.round(dw),Math.round(dh))}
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
    const tw=Math.max(300,ctx.measureText(UP(title)).width+60);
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

  if(boss)bossBar(boss);

  // Characters and prices are drawn inside the existing card frames.
  const by=600,bh=108,sw=126,gap=0,x0=256;

  pill(12,by+17,82,bh-26);
  text('x'+B.speed,53,by+47,23,'#3fd0b6','center');
  text('SPEED',53,by+70,11,'#b9aedb','center');

  btn(12,by+17,82,bh-26,()=>{
    cycleSpeed();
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
/* Results screen (step 2.16a): stars pop in one by one, the loot counts up, a card for a new hero,
   and each hero's part in the fight as a bar (damage; money makers show the yen they made). */
function resHero(id){const d=HEROES[id];
  return `<div class="res-hero"><img src="${IMG[id]}" alt=""><div><b>NEW HERO!</b><span>${d.n} joins your team</span>
    <small>${ROLE_NAME[d.role]||d.role} · ● ${d.cost}${d.element?' · '+EL_NAME[d.element]:''}</small></div></div>`}
function resDamage(){
  const rows=B.placed.map(id=>{const d=HEROES[id],money=d.attack==='coin';
    return {id,d,money,v:money?(B.made[id]||0):(B.dmg[id]||0)}});
  if(!rows.length)return '';
  const fight=rows.filter(r=>!r.money).sort((a,b)=>b.v-a.v),cash=rows.filter(r=>r.money),top=Math.max(1,...fight.map(r=>r.v));
  const row=r=>`<div class="rd"><img src="${IMG[r.id]}" alt=""><span class="rd-n">${r.d.n}</span>
    <span class="rd-bar"><i style="--w:${r.money?100:Math.max(2,r.v/top*100)}%;background:${r.money?'#ffc93c':r.d.element?ELEMENTS[r.d.element].col:r.d.pc||'#7ff0d6'}"></i></span>
    <span class="rd-v">${r.money?'¥'+fmtNum(r.v):fmtNum(r.v)}</span></div>`;
  return `<div class="res-dmg"><div class="rd-h">Damage dealt</div>${fight.map(row).join('')}${cash.length?'<div class="rd-h">Money made</div>'+cash.map(row).join(''):''}</div>`;
}
function countUp(){
  const els=[...document.querySelectorAll('#mbody .res-loot b')],t0=performance.now()+(REDUCED?0:900);
  const step=now=>{const k=REDUCED?1:Math.min(1,Math.max(0,(now-t0)/700));
    els.forEach(e=>e.textContent=Math.round(+e.dataset.n*k));if(k<1&&document.contains(els[0]))requestAnimationFrame(step)};
  requestAnimationFrame(step);
}
function end(win) {
  if(!B||B.over)return;
  B.over=true;
  draw();
  stopMusic();playSfx(win?'win':'lose');
  if(win)window.AHVVDuels?.won();   // now and then the home screen's face-off changes

  const {w,L}=B;
  const first=win&&LG.prog[w]<L;
  const gems=win?winLoot(w,L).gems:25;   // read before progress is saved below
  const tok=win?5:1;
  let extra='',newHero=null;

  if(win&&first) {
    LG.prog[w]=L;

    if(L===LAST(w)&&WORLDS[w])
      extra=WORLDS[w].soon?WORLDS[w].n+' is coming soon!':'World '+(w+1)+' and its summon banner are unlocked!';

    const u=LEVEL(w,L).unlock;
    if(u&&!LG.own[u]) {
      LG.own[u]=1;
      if(LG.load.length<6)LG.load.push(u);
      newHero=u;
    }
  }

  // stars (step 2.3): clear, no lane guard used, no hero lost; the best result is kept
  const stars=win?1+(B.bells.every(b=>b)?1:0)+(B.lost?0:1):0,key=w+'-'+L,best=win&&stars>(LG.stars[key]||0);
  if(best)LG.stars[key]=stars;
  if(win&&first&&L<LAST(w))mapSel={w,L:L+1};
  if(win&&first&&L===LAST(w)&&WORLDS[w]&&!WORLDS[w].soon){mapW=w+1;mapSel=null}

  save.gems+=gems;
  save.tok+=tok;
  const pxp=win?PASS_XP.win:PASS_XP.loss;passXP(pxp);   // Phase UI: battle pass XP (pays only summon-side rewards)
  persist();
  cur();

  const got=[true,B.bells.every(b=>b),!B.lost];
  $('#mbody').innerHTML=`
    <h2 style="color:${win?'#3fd0b6':'#e8453c'}">${win?'Victory!':'Defeated'}</h2>
    <p class="res-sub">${win?(B.ch?'Challenge complete: '+B.ch.n+'!':'The lane holds.'):'A foe broke through to your base.'}</p>
    ${win?`<div class="res-stars3">${got.map((g,i)=>`<span class="rs ${g?'on':''}" style="--i:${i}">★</span>`).join('')}</div>
    <ul class="res-rules">${STAR_RULE.map((r,i)=>`<li class="${got[i]?'on':''}">${got[i]?'✔':'✖'} ${r}</li>`).join('')}</ul>
    ${best&&stars>1?'<p class="res-best">New best!</p>':''}`:''}
    <div class="res-loot"><span>💎 <b data-n="${gems}">0</b></span><span>🎲 <b data-n="${tok}">0</b></span><span title="Battle pass XP">${ico('xp')} <b data-n="${pxp}">0</b></span>${win&&first?'<em>First clear!</em>':''}</div>
    ${newHero?resHero(newHero):''}
    ${resDamage()}
    ${extra?`<p class="res-extra">${extra}</p>`:''}
    <div class="pull">
      <button id="mretry">${win?'Play again':'Retry'}</button>
      <button id="mback">Back to map</button>
    </div>`;
  $('#mbody').classList.remove('settings');$('#mbody').classList.add('results');
  countUp();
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
buildMenu();
menuBadges();
// the daily login opens once a day after the loading screen when a reward is waiting
if(document.getElementById('game-image-loader'))addEventListener('game-loader:done',dailyAuto,{once:true});else dailyAuto();
}
