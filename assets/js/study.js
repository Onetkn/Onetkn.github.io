/* Each chapter renders from absolute time, including on backwards scrubs.
   The player also controls the mobile layout and the enlarged view. */
(() => {
  const panel = document.querySelector('#demo');
  const player = panel.querySelector('.player');
  const canvas = panel.querySelector('#diagram');
  const ctx = canvas.getContext('2d', {alpha:false});
  if (!ctx || !window.paintStudy) return;
  const tabs = [...panel.querySelectorAll('.step')];
  const notes = [...panel.querySelectorAll('.explain')];
  const toggle = panel.querySelector('#toggle');
  const slider = panel.querySelector('#seek');
  const clock = panel.querySelector('#clock');
  const speed = panel.querySelector('#speed');
  const expand = panel.querySelector('#expand');
  const viewer = panel.querySelector('dialog');
  const zh = document.documentElement.lang === 'zh-CN';
  const narrow = window.matchMedia('(max-width: 700px)');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const duration = Number(slider.max)/10;
  const chapter = duration/tabs.length;
  const background = document.createElement('canvas');
  let mobile, W, H;
  let time = reduced.matches ? 7 : 0, playing = !reduced.matches, inView = false;
  let speedIndex = 0, lastFrame, frame, lastStep = -1;
  const rates = [1, 0.5, 0.75, 1.5];

  // Cache the stage lighting at display resolution, drawn once per layout.
  function resize() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mobile = narrow.matches;
    W = mobile ? 440 : 1000;
    H = mobile ? 500 : 460;
    const dpr = Math.min(window.devicePixelRatio || 1, 2, 1850/rect.width);
    canvas.width = background.width = Math.round(rect.width*dpr);
    canvas.height = background.height = Math.round(rect.height*dpr);
    const bg = background.getContext('2d');
    bg.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
    const wash = bg.createRadialGradient(W*.5,H*.55,0,W*.5,H*.55,W*.62);
    wash.addColorStop(0,'#14295c');
    wash.addColorStop(1,'#08132d');
    bg.fillStyle = wash;
    bg.fillRect(0,0,W,H);
    bg.fillStyle = '#b7d3ff24';
    for (let x=10; x<W; x+=23) {
      for (let y=10; y<H; y+=23) bg.fillRect(x,y,1.15,1.15);
    }
    paint();
  }

  function paint() {
    const step = Math.min(tabs.length-1, Math.floor(time/chapter));
    const progress = (time-step*chapter)/chapter;
    ctx.drawImage(background,0,0);
    ctx.save();
    ctx.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
    // Dim briefly at cuts while keeping the diagram readable when paused.
    if (!reduced.matches && playing) {
      const after = step===0 ? 1 : progress*30;
      const before = step===tabs.length-1 ? 1 : (1-progress)*30;
      ctx.globalAlpha = .65 + .35*Math.min(1,after,before);
    }
    window.paintStudy(ctx,step,progress,zh,mobile);
    ctx.restore();
    if (lastStep!==step) {
      tabs.forEach((tab,i)=>{
        tab.setAttribute('aria-pressed',String(i===step));
        notes[i].hidden=i!==step;
      });
      canvas.setAttribute('aria-label', notes[step].textContent);
      lastStep=step;
    }
    slider.value = Math.round(time*10);
    slider.style.setProperty('--elapsed', (100*time/duration)+'%');
    const display = '00:'+String(Math.floor(time)).padStart(2,'0')+' / 00:30';
    if (clock.value!==display) {
      clock.value=display;
      slider.setAttribute('aria-valuetext',display);
    }
  }
  function tick(ts) {
    if (lastFrame===undefined || ts-lastFrame>=31) {
      if(lastFrame!==undefined) time = Math.min(duration,time+(ts-lastFrame)/1000*rates[speedIndex]);
      lastFrame=ts;
      paint();
      if(time>=duration) {playing=false;sync();return;}
    }
    frame=requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    lastFrame=undefined;
    toggle.textContent=playing?toggle.dataset.pause:time>=duration?toggle.dataset.replay:toggle.dataset.play;
    toggle.dataset.playing=String(playing);
    if(playing && inView && !document.hidden) frame=requestAnimationFrame(tick);
  }
  tabs.forEach((tab,i)=>{
    tab.disabled=false;
    tab.addEventListener('click',()=>{
      time=i*chapter+(reduced.matches ? .82*chapter : 0);
      playing=!reduced.matches;
      paint();sync();
    });
  });
  toggle.addEventListener('click',()=>{
    if(time>=duration) time=0;
    playing=!playing;paint();sync();
  });
  slider.addEventListener('input',()=>{
    time=Number(slider.value)/10;
    playing=false;paint();sync();
  });
  const speedLabel = speed.title;
  function setRate(i) {
    speedIndex=i;
    speed.textContent=rates[i]+'×';
    speed.setAttribute('aria-label', speedLabel+' '+speed.textContent);
  }
  setRate(0);
  speed.addEventListener('click',()=>setRate((speedIndex+1)%rates.length));

  if (typeof viewer.showModal==='function') {
    expand.hidden=false;
    function switchSize(enlarged) {
      if (enlarged) {
        panel.style.minHeight=panel.offsetHeight+'px';
        viewer.append(player);
        viewer.showModal();
      } else {
        panel.insertBefore(player,viewer);
        panel.style.minHeight='';
      }
      expand.title=enlarged?expand.dataset.shrink:expand.dataset.expand;
      expand.setAttribute('aria-label',expand.title);
      expand.focus({preventScroll:true});
      resize();
    }
    expand.addEventListener('click',()=>viewer.open?viewer.close():switchSize(true));
    viewer.addEventListener('close',()=>switchSize(false));
    viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close();});
  }
  player.hidden=false;
  panel.querySelector('.transport').hidden=false;
  resize();
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry])=>{
    inView=entry.isIntersecting && entry.intersectionRatio>=.25;
    sync();
  },{threshold:[0,.25]}).observe(canvas);
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener('change',()=>{
    if(reduced.matches) {playing=false;sync();}
  });
  sync();
})();
