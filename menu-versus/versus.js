/* Home screen only. Plain script so the same relative paths work from disk and a hosted subdirectory. */
(() => {
  'use strict';
  const ROOT = 'menu-versus/';
  // Each face-off comes from one show and always switches as a whole: never mix the fighters (owner, 2026-12-23).
  const PAIRS = [['goku', 'frieza'], ['yuno', 'zenon'], ['ace', 'akainu']];
  const LEAVES_PER_SWITCH = 5;     // every 5th click that leaves the home page (Daily and Settings open on top of it, so they don't count)
  const WIN_SWITCH_CHANCE = .3;    // after a level is won
  const LOOP_MS = 4000;            // every fighter's loop lasts 4 seconds
  const SHEETS = {ace: 4};         // picture sheets of 25 frames each: Ace has 4 (25 frames a second), the others 2 (12.5 a second)
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const query = new URLSearchParams(location.search).get('duel');
  const preview = PAIRS.findIndex(pair => pair[0] === query);
  let pair = preview >= 0 ? preview : Math.floor(Math.random()*PAIRS.length);   // a random face-off each time the game loads

  // The 1672 × 941 artwork scales as a unit with the game's menu stage.
  const bounds = {
    play: [551,472,570,188], modes: [423,789,268,82],
    summon: [701,767,270,105], heroes: [981,789,268,82],
    daily: [26,810,100,114], pass: [136,810,100,114], settings: [1528,810,106,114]
  };
  const box = ([x,y,w,h]) =>
    'left:'+x/16.72+'%;top:'+y/9.41+'%;width:'+w/16.72+'%;height:'+h/9.41+'%';
  const img = (file, cls = '') => '<img class="'+cls+'" alt="" draggable="false" src="'+ROOT+file+'">';
  const ui = file => img('ui/'+file+'.png');
  function button(id, label, isTile) {
    const cls = isTile ? 'menu-tile'+(id==='settings' ? ' set-btn' : '') : 'menu-sign';
    const hook = id==='settings' ? '' : (isTile ? ' data-go="' : ' data-mode="')+id+'"';
    const art = id==='summon'
      ? ui('summon-frame')+img('ui/summon-text.png','vs-word')
      : ui(id==='modes' ? 'game-modes' : id);
    return '<button type="button" class="'+cls+'"'+hook+' style="'+box(bounds[id])+'" aria-label="'+label+'">'+art+'</button>';
  }
  function actor(name, side) {
    const f = 'fighters/'+name+'-';
    return '<div class="vs-slot" aria-hidden="true" style="'+box([side*1096,88,576,704])+'">'+
      img(f+'shadow.png','vs-shadow')+img(f+'still.png','vs-still')+
      '<canvas width="288" height="352" hidden></canvas></div>';
  }
  function home(signs, tiles) {
    return '<div class="vs-home"><div class="vs-logo" role="img" aria-label="Anime Heroes vs. Villains" style="'+
      box([567,40,537,387])+'">'+ui('logo')+'</div>'+
      '<div class="vs-cast" data-pair="'+pair+'">'+PAIRS[pair].map(actor).join('')+'</div>'+
      '<div class="vs-hud vs-gems" style="'+box([20,19,208,60])+'">'+ui('gems-frame')+img('ui/gem.png','vs-icon')+
      '<span class="vs-num" id="mGems"></span></div>'+
      '<div class="vs-hud vs-coins" style="'+box([233,19,177,60])+'">'+ui('coins-frame')+img('ui/coin.png','vs-icon')+
      '<span class="vs-num" id="mToks"></span></div>'+
      '<div class="vs-next" style="'+box([698,665,277,55])+'">'+ui('more-levels-soon-frame')+'<span id="menuNext"></span></div>'+
      signs.map(s => button(s.id,s.label,false)).join('')+
      tiles.map(t => button(t.go || 'settings',t.label,true)).join('')+'</div>';
  }
  function amounts(gems,tokens) {
    for (const [id,value,max,label] of [['mGems',gems,7,'Gems'],['mToks',tokens,5,'Tokens']]) {
      const el = document.getElementById(id);
      const text = String(value);
      el.textContent = text;
      el.setAttribute('aria-label',label+' '+text);
      el.style.setProperty('--digits-fit',Math.min(1,max/Math.max(1,text.length)));
    }
  }

  // A single clock draws both fighters. Keep at most the active pair of atlases.
  let active = false, low = false, leaves = 0, due = false;   // due: show the other pair on the next return home
  let timer = 0, epoch = 0, cache = null;
  const image = src => new Promise((resolve,reject) => {
    const el = new Image();
    el.onload = () => el.naturalWidth===1440 && el.naturalHeight===1760 ? resolve(el) : reject(new Error(src));
    el.onerror = () => reject(new Error(src));
    el.src = ROOT+'fighters/'+src;
  });
  function stop() {
    clearTimeout(timer);
    timer = 0;
    epoch++;
  }
  function update() {
    stop();
    const cast = document.querySelector('#menuStage .vs-cast');
    if (!active || !cast || document.hidden) return;
    if (Number(cast.dataset.pair)!==pair) {
      cast.innerHTML = PAIRS[pair].map(actor).join('');
      cast.dataset.pair = String(pair);
    }
    const canvases = [...cast.querySelectorAll('canvas')];
    const stills = [...cast.querySelectorAll('.vs-still')];
    const display = animated => {
      canvases.forEach(el => { el.hidden = !animated; });
      stills.forEach(el => { el.hidden = animated; });
    };
    if (low || reduce.matches) {
      display(false);
      cache = null;
      return;
    }
    const key = epoch;
    if (!cache || cache.pair!==pair) {
      const ready = Promise.all(PAIRS[pair].map(name => Promise.all(
        Array.from({length: SHEETS[name] || 2}, (_, n) => image(name+'-'+(n+1)+'.webp')))));
      cache = {pair, ready};
    }
    cache.ready.then(pages => {
      if (key!==epoch || !cast.isConnected) return;
      const contexts = canvases.map(el => el.getContext('2d'));
      if (contexts.some(ctx => !ctx)) { display(false); return; }
      const steps = pages.map(sheets => LOOP_MS/(25*sheets.length));   // how long each fighter's frames stay up: 40 or 80 ms
      const tick = Math.min(...steps);
      const shown = pages.map(() => -1);
      const start = performance.now();
      function draw() {
        if (key!==epoch || !cast.isConnected) return;
        const elapsed = performance.now()-start;
        contexts.forEach((ctx, i) => {
          const frame = Math.floor(elapsed/steps[i])%(25*pages[i].length);
          if (frame===shown[i]) return;
          shown[i] = frame;
          ctx.imageSmoothingEnabled = false;
          ctx.clearRect(0,0,288,352);
          ctx.drawImage(pages[i][Math.floor(frame/25)],
            (frame%5)*288,Math.floor(frame%25/5)*352,288,352,0,0,288,352);
        });
        timer = setTimeout(draw, Math.ceil(tick - elapsed%tick));
      }
      draw();
      display(true);
    }).catch(err => {
      if (key!==epoch) return;
      cache = null;
      display(false);
      console.warn('Using the still menu sprites.',err);
    });
  }
  function leave() {
    if (active && ++leaves >= LEAVES_PER_SWITCH) { leaves = 0; due = true; }
    active = false;
    stop();
  }
  function sync(isHome,lowDetail) {
    low = !!lowDetail;
    if (!isHome) return leave();
    active = true;
    if (due) {   // one switch per return, even when the clicks and a win both asked for it
      due = false;
      pair = (pair+1)%PAIRS.length;
      cache = null;
    }
    update();
  }
  document.addEventListener('visibilitychange',update);
  if (reduce.addEventListener) reduce.addEventListener('change',update);
  else reduce.addListener(update);
  window.AHVVDuels = {
    home, amounts, sync, leave,
    won() { if (Math.random() < WIN_SWITCH_CHANCE) due = true; }
  };
})();
