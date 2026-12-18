/* Studio intro (2026-12-17): the owner's intro video (assets/intro.mp4, 3 s with sound) plays before the
   loading screen, full screen on black, then fades into it.
   Browsers only allow sound after a click, tap or key, so it first tries to play with sound; when that is
   blocked it shows "Click or press any key" on black and plays on the first input. Any input while it plays
   skips it. A missing or broken video skips straight to the loading screen.
   Volume follows Settings > Audio > Master. The game's music waits until it is over (window.INTRO_ON).
   Load this before loader.js: its key handler must run first so a skip key does not also start the game. */
(()=>{
  const root=document.getElementById('game-intro');
  if(!root) return;
  const v=root.querySelector('video'), prompt=root.querySelector('.intro-prompt');
  window.INTRO_ON=true;
  let state='wait', playAt=0, guard=0;
  let vol=1;
  try{const s=JSON.parse(localStorage.getItem('ahvv-settings')||'{}');if(s.masterOn===0)vol=0;else if(s.masterVol!=null)vol=Math.max(0,Math.min(1,s.masterVol/100));}catch(e){}
  if(window.matchMedia && matchMedia('(hover:none) and (pointer:coarse)').matches){
    prompt.textContent='TAP TO START';root.querySelector('.intro-skip').textContent='TAP TO SKIP';
  }

  function finish(){
    if(state==='done') return;
    state='done'; clearTimeout(guard);
    root.classList.add('is-fading');
    window.removeEventListener('keydown',onKey,true);
    root.removeEventListener('click',onInput);
    try{v.pause();}catch(e){}
    window.INTRO_ON=false;
    window.dispatchEvent(new Event('game-intro:done'));
    setTimeout(()=>root.remove(),600);
  }
  function started(){
    if(state==='done') return;
    state='play'; playAt=performance.now();
    root.classList.add('playing'); root.classList.remove('ask');
    clearTimeout(guard); guard=setTimeout(finish,9000);   // never get stuck on a video that stalls
  }
  function play(withInput){
    v.volume=vol; v.muted=vol===0;
    const p=v.play();
    if(!p){started();return;}
    p.then(started,()=>{
      if(state==='done') return;
      if(withInput){v.muted=true;v.play().then(started,finish);}   // sound refused even after a tap: play silent
      else{state='wait';root.classList.add('ask');}                // no input yet: ask for one
    });
  }
  function onInput(){
    if(state==='wait'){state='starting';play(true);}
    else if(state==='play' && performance.now()-playAt>250) finish();
  }
  function onKey(e){
    if(state==='done') return;
    if(['Tab','Shift','Control','Alt','Meta'].includes(e.key)) return;
    e.preventDefault(); e.stopImmediatePropagation();   // keep the key away from the loading screen and the game
    if(!e.repeat) onInput();
  }
  v.addEventListener('ended',finish);
  v.addEventListener('error',finish);
  root.addEventListener('click',onInput);
  window.addEventListener('keydown',onKey,true);
  state='starting'; play(false);
})();
