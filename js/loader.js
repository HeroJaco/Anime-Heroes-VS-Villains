(()=>{
  const root=document.getElementById('game-image-loader');
  if(!root) return;
  const fill=root.querySelector('.loader-fill');
  const prompt=root.querySelector('.loader-prompt');
  const start=performance.now();
  let fontsReady=false, pageReady=document.readyState==='complete';
  let target=.04, shown=.04, ready=false, finished=false, raf=0, last=start;
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(()=>{fontsReady=true;},()=>{fontsReady=true;});
  if(!pageReady) window.addEventListener('load',()=>{pageReady=true;},{once:true});
  const reduced=window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function tick(now){
    if(finished) return;
    const elapsed=(now-start)/1000;
    target=Math.min(1,.08+(fontsReady?.34:0)+(pageReady?.43:0)+Math.min(.15,elapsed/1.8*.15));
    const dt=Math.min(.08,(now-last)/1000); last=now;
    shown += (target-shown)*Math.min(1,dt*5);
    if(target>=.999) shown=1;
    fill.style.width=(shown*100).toFixed(1)+'%';
    if(shown>=.999 && elapsed>=1.8){
      ready=true; root.classList.add('ready'); root.setAttribute('aria-label','Ready. Click or press any key to start.');
      cancelAnimationFrame(raf); clearInterval(timer); return;
    }
    cancelAnimationFrame(raf); raf=requestAnimationFrame(tick); // only one frame loop at a time
  }
  // Animation frames pause in background tabs; this timer keeps loading moving anyway.
  const timer=setInterval(()=>tick(performance.now()),100);
  // Touch screens have no keyboard: say "tap".
  if(window.matchMedia && matchMedia('(hover:none) and (pointer:coarse)').matches) prompt.textContent='TAP TO START';
  function begin(){
    if(!ready || finished) return;
    finished=true; root.classList.add('is-fading');
    window.removeEventListener('keydown',onKey,true);
    root.removeEventListener('click',begin);
    setTimeout(()=>{root.remove(); window.dispatchEvent(new Event('game-loader:done'));},700);
  }
  function onKey(e){
    if(!ready) return;
    if(['Tab','Shift','Control','Alt','Meta'].includes(e.key)) return;
    e.preventDefault(); begin();
  }
  root.addEventListener('click',begin);
  window.addEventListener('keydown',onKey,true);
  raf=requestAnimationFrame(tick);
})();
