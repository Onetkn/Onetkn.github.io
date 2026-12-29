/* Each chapter is a pure function of the timeline so seeking also works backwards. */
(() => {
  const panel = document.querySelector('#demo');
  const canvas = panel.querySelector('#diagram');
  const ctx = canvas.getContext('2d');
  const tabs = [...panel.querySelectorAll('.step')];
  const notes = [...panel.querySelectorAll('.explain')];
  const bar = panel.querySelector('.transport');
  const toggle = panel.querySelector('#toggle');
  const slider = panel.querySelector('#seek');
  const clock = panel.querySelector('#clock');
  const zh = document.documentElement.lang === 'zh-CN';
  const tr = (en,cn) => zh ? cn : en;
  const {sin,cos,PI} = Math;
  const white='#f4f3e9', muted='#b0bdb8', dim='#566461', green='#a9e3ca', gold='#efb18a', field='#161e1e';
  const mono = 'ui-monospace, Menlo, Consolas, monospace';
  const sans = 'Arial, "PingFang SC", "Microsoft YaHei", sans-serif';
  const clamp = x => Math.max(0, Math.min(1,x));
  const ease = x => { x=clamp(x); return x*x*(3-2*x); };
  const lerp = (a,b,f) => a+(b-a)*f;
  let W, H, compact;

  function label(text,x,y,size=17,color=white,align='center',face=sans,limit=W) {
    if (compact) size=Math.max(16.5,size);
    ctx.fillStyle=color; ctx.font=size+'px '+face; ctx.textAlign=align; ctx.textBaseline='middle';
    const room=align==='center'?2*Math.min(x-6,W-x-6):align==='right'?x-6:W-x-6;
    ctx.fillText(text,x,y,Math.min(limit,room));
  }
  function line(x,y,a,b,color=dim,width=1,dash=[]) {
    ctx.beginPath(); ctx.strokeStyle=color;ctx.lineWidth=width;ctx.setLineDash(dash);
    ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.stroke();ctx.setLineDash([]);
  }
  function rect(x,y,w,h,fill) {ctx.fillStyle=fill;ctx.fillRect(x,y,w,h);}
  function dot(x,y,r,fill,outline,diamond=false) {
    ctx.beginPath();
    if (diamond) {
      ctx.moveTo(x,y-r*1.25); ctx.lineTo(x+r*1.25,y);ctx.lineTo(x,y+r*1.25);ctx.lineTo(x-r*1.25,y);ctx.closePath();
    } else ctx.arc(x,y,r,0,PI*2);
    ctx.fillStyle=fill;ctx.fill();
    if(outline){ctx.strokeStyle=outline;ctx.lineWidth=1.6;ctx.stroke();}
  }
  function title(text) {label(text,W/2,H*.115,compact?18:19,muted,'center',sans,W*.93);}
  function measure(p,names,values,comparison,ticks,fmt) {
    const x=compact?W*.32:W*.28, w=compact?W*.46:W*.48;
    const barTop=H*(names.length===2 ? .41 : .335);
    names.forEach((name,i)=>{
      const y=barTop+i*H*(names.length===2 ? .31 : .21), value=values[i];
      const f=clamp((p-.11*i)/.63),end=x+w*value;
      label(name,x-16,y,compact?17:18,white,'right',sans,x-25);
      rect(x,y-4,w,8,'#354541');rect(x,y-4,w*value*ease(f),8,green);
      line(x+w*comparison[i],y-12,x+w*comparison[i],y+12,gold,2.4);
      if(f>.75) dot(end,y,6,green);
      label(fmt(value),x+w+15,y,18,green,'left',mono);
    });
    label(ticks,W*.5,H*.91,compact?15:16,muted,'center',sans,W*.94);
  }

  function bus(p) {
    title(tr('Regular service · random arrivals','准点发车 · 乘客随机到站'));
    const l=.095*W, width=.81*W, now=20*clamp(p*1.23);
    [10,5].forEach((delay,i)=>{
      const y=H*(i?.72:.36), color=i?green:white;
      label(delay+tr(' min headway',' 分钟一班'),l,y-37,17,color,'left');
      label(tr('Mean wait ','平均等待 ')+delay/2+tr(' min',' 分钟'),l+width,y-37,17,color,'right');
      line(l,y,l+width,y,dim,1.4);
      for(let j=0;j<=20;j++){
        const x=l+width*j/20;
        if(j%delay) {line(x,y-3,x,y+3,dim);continue;}
        dot(x,y,5.6,j<=now?color:field,color);
        label(String(j).padStart(2,'0'),x,y+23,15,muted,'center',mono);
      }
      const x=l+width*now/20;
      const next=l+width*Math.min(20,delay*Math.ceil(now/delay))/20;
      rect(x,y-9,next-x,18,i?'#a9e3ca30':'#f4f3e926');
      line(x,y-11,x,y+11,gold,2.4);
    });
    label(tr('Minutes since the first bus','距首班车发车的分钟数'),W/2,H*.932,15,muted);
  }
  function causal(p) {
    title(tr('Which links does the explanation support?','这段解释支持哪些因果关系？'));
    const x=[.155*W,.5*W,.845*W],y=H*.49;
    const names=[tr('Headway','发车间隔'),tr('Mean wait','平均等待'),tr('Car traffic','道路车流')];
    const numbers=['10 → 5','5 → 2.5',tr('−50% ?','减半？')];
    for(let i=0;i<2;i++){
      const a=x[i]+31,b=x[i+1]-31,q=ease((p-i*.36)*3.4),color=i?gold:green;
      line(a,y,b,y,dim,1,[3,5]);
      line(a,y,lerp(a,b,q),y,color,1.8,i?[6,5]:[]);
      if(q>.85) {
        line(b-7,y-5,b,y,color,1.8);line(b-7,y+5,b,y,color,1.8);
        label(i?'×':'✓',(a+b)/2,y-18,23,color);
      }
      if(q>.04&&q<.96) dot(lerp(a,b,q),y,4,color);
    }
    names.forEach((name,i)=>{
      const color=i===2?gold:green;
      dot(x[i],y,28,field,color);
      label('ABC'[i],x[i],y,25,color,'center','Georgia,serif');
      label(name,x[i],y-55,18,white);label(numbers[i],x[i],y+53,18,color,'center',mono);
    });
    label(tr('Missing link: how many drivers switch to buses?','缺失的机制：多少驾车者会改乘公交？'),W/2,H*.9,17,gold,'center',sans,W*.93);
  }
  function agreement(p) {
    title(tr('Agreement with human scores · Pearson r','与人工评分的一致性 · Pearson r'));
    measure(p,[tr('Process','过程分'),tr('Rubric','量表分'),tr('Overall','综合分')],
      [.812,.875,.833],[.918,.921,.937],tr('Bars: PRISM vs. human     |     Ticks: human vs. human','横条为人机相关性，短竖线为人工评审间相关性'),v=>v.toFixed(3));
  }

  function clusters(p,training) {
    const m=training?ease((p-.12)/.74):0;
    title(training?tr('Cross-site positives · same-site negatives','跨中心正样本 · 同中心负样本'):tr('Site information in the embedding','表征中携带的中心信息'));
    const y=H*.535, spread=Math.min(.135*W,98);
    const points=[];
    for (let site=0;site<2;site++) {
      for (let group=0;group<2;group++) {
        for(let i=0;i<24;i++) {
          const phase=i*2.4+site+group*.7+sin(PI*p)*.09;
          const radius=Math.sqrt(i/24);
          const u=lerp(site,group,m);
          const x=W*(.275+.45*u)+cos(phase)*spread*radius;
          const yy=y+sin(phase)*H*.175*radius+lerp(group-.5,site-.5,m)*H*.10;
          const color=group?gold:green;
          points.push({site,group,i,x,y:yy,color});
        }
      }
    }
    [0,1].forEach(i=>{
      const name=(m<.5?[tr('Site A','中心 A'),tr('Site B','中心 B')]:[tr('Control','健康对照组'),tr('MDD','抑郁障碍组')])[i];
      label(name,W*(.275+.45*i),H*.238,17,white);
    });
    if(training) {
      const [a,b,c]=[points[0],points[48],points[24]];
      line(a.x,a.y,b.x,b.y,green,1.7);
      line(a.x,a.y,c.x,c.y,gold,1.7,[5,4]);
    }
    for(const t of points) {
      ctx.globalAlpha=t.i ? .65 : 1;
      dot(t.x,t.y,t.i?4.7:7,t.color,t.i?null:field,t.site===1);
    }
    ctx.globalAlpha=1;
    const keys=[tr('Site A','中心 A'),tr('Site B','中心 B'),tr('Control','健康对照'),tr('MDD','抑郁障碍')];
    keys.forEach((v,i)=>{
      const x=W*(.095+i*.225);
      dot(x,H*.9,5,i<2?field:(i===2?green:gold),i<2?muted:null,i===1);
      label(v,x+13,H*.9,16,white,'left');
    });
  }
  function ablation(p) {
    title(tr('Site 1 · eyes open · balanced accuracy','中心 1 · 睁眼 · 平衡准确率'));
    measure(p,[tr('Within-site','中心内'),tr('Zero-shot','零样本')],[.832,.645],[.847,.604],
      tr('Ticks: 84.7% and 60.4% without cross-site sampling','短竖线为不做跨中心采样的对照组（84.7%、60.4%）'),v=>(v*100).toFixed(1)+'%');
  }

  function windows(p) {
    title(tr('Overlapping windows → CLS tokens → mean','重叠时间窗 → CLS 向量 → 均值'));
    const left=.08*W,width=.84*W, y=H*.53;
    const t=clamp(p*1.28)*5;
    for(let i=0;i<6;i++) {
      const x=left+i*width/7, k=clamp(t-i+1);
      ctx.globalAlpha=.07+k*.08; rect(x,H*.27,width*2/7,H*.39,green);ctx.globalAlpha=1;
      line(x,H*.27,x,H*.66,dim,1,[4,3]);
      const mid=x+width/7;
      line(mid,H*.67,mid,H*.78,k>0?green:dim);
      for(let j=0;j<7;j++){
        const h=7+12*(.5+.5*sin(i*1.4+j*.79));
        rect(mid-16+5*j,H*.81-h/2,3,h,k>0?green:dim);
      }
    }
    const start=left+t*width/7;
    ctx.strokeStyle=green;ctx.lineWidth=1.6;ctx.strokeRect(start,H*.265,width*2/7,H*.4);
    for(let i=0;i<5;i++){
      ctx.strokeStyle=white;ctx.lineWidth=1.05;ctx.beginPath();
      for(let j=0;j<=550;j++){
        const x=j/550;
        const dy=sin(x*42+i*2.71)+.55*cos(x*76+i*1.4)+.48*sin(x*112+i*.69);
        ctx.lineTo(left+x*width,y+H*((i-2)*.072-.07+dy*.019));
      }
      ctx.stroke();
    }
    label(tr('One fingerprint per scan','每次扫描得到一个指纹向量'),W/2,H*.93,16,muted);
  }
  function triplet(p) {
    title(tr('Cosine distance from the anchor','与锚点的余弦距离'));
    const u=ease((p-.09)/.78), d1=.35-.25*u,d2=.60+.35*u;
    const l=.12*W,w=.76*W,y=.52*H;
    const x=l+w*d1,z=l+w*d2;
    line(l,y,l+w,y,muted,1);
    for(let i=0;i<=10;i++) line(l+w*i/10,y-4,l+w*i/10,y+4,muted);
    line(x,y,z,y,green,2);
    dot(l,y,5,white);
    label('0',l,y+21,15,muted,'center',mono);
    dot(x,y,7,green); dot(z,y,7,gold);
    line(x,y-10,x,y-34,green);line(z,y+10,z,y+34,gold);
    label(tr('Same person','同一人')+'  '+d1.toFixed(2),x,y-50,17,green);
    label(tr('Other person','其他人')+'  '+d2.toFixed(2),Math.min(z,W-94),y+50,17,gold);
    label('L = max(0, '+d1.toFixed(2)+' − '+d2.toFixed(2)+' + 0.70) = '+Math.max(0,d1-d2+.7).toFixed(2),W/2,H*.884,18,white,'center',mono,W*.94);
  }
  function retrieve(p) {
    title(tr('Nearest neighbor for each query','为每份查询选择最近的参照'));
    const step=Math.min(H*.109,W*.058), size=step*.88,left=W*.34-3*step,top=H*.22;
    const row=Math.min(5,Math.floor(p*6.4)),order=[2,4,0,5,1,3];
    for(let i=0;i<6;i++){
      for(let j=0;j<6;j++){
        const winner=order[i]===j;
        ctx.globalAlpha=winner ? .95 : .1+.22*(.5+.5*cos(i*4+j*7.7));
        rect(left+j*step,top+i*step,size,size,green);ctx.globalAlpha=1;
        if(i===row&&winner) {
          ctx.strokeStyle=white;ctx.lineWidth=2;
          ctx.strokeRect(left+j*step-2,top+i*step-2,size+4,size+4);
        }
      }
    }
    const y=top+row*step+size/2;
    line(left-13,y,left-3,y,gold,2.8);
    label('Q'+(row+1),left-18,y,16,gold,'right',mono);
    label(tr('Query','查询')+'  '+(row+1),W*.765,H*.35,19,white);
    label('↓',W*.765,H*.49,30,muted);
    label(tr('Reference','参照')+'  '+(order[row]+1),W*.765,H*.63,21,green);
    label(tr('Simulated distance matrix · 6 × 6','模拟距离矩阵 · 6 × 6'),W/2,H*.932,16,muted);
  }
  const scenes = {
    'whatifbench':[bus,causal,agreement],
    'crcc':[p=>clusters(p,false),p=>clusters(p,true),ablation],
    'metric-bolt':[windows,triplet,retrieve]
  }[panel.dataset.study];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const duration = 24;
  let time = reduced.matches ? 7 : 0, playing = !reduced.matches, inView = false;
  let lastFrame, frame, lastStep = -1;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const scale = Math.min(window.devicePixelRatio || 1, 2.5);
    canvas.width = Math.round(rect.width*scale);
    canvas.height = Math.round(rect.height*scale);
    W = Math.max(490,Math.min(990,rect.width*1.14));
    H = W*(rect.height/rect.width);
    compact = W<650;
    ctx.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
    paint();
  }
  function paint() {
    const step = Math.min(2, Math.floor(time/8));
    const progress = (time-step*8)/8;
    rect(0,0,W,H,field);
    ctx.save(); scenes[step](progress);ctx.restore();
    if (lastStep!==step) {
      tabs.forEach((tab,i)=>{
        tab.setAttribute('aria-pressed',String(i===step));
        notes[i].hidden=i!==step;
      });
      canvas.setAttribute('aria-label', notes[step].textContent);
      lastStep=step;
    }
    const now = Math.floor(time);
    slider.value = Math.round(10*time);
    slider.style.setProperty('--elapsed', (100*time/duration)+'%');
    const display = '00:'+String(now).padStart(2,'0')+' / 00:24';
    if (clock.value!==display) {
      clock.value=display;
      slider.setAttribute('aria-valuetext',display);
    }
  }
  function tick(ts) {
    if(lastFrame!==undefined) time = Math.min(duration,time+(ts-lastFrame)/1000);
    lastFrame=ts;
    paint();
    if(time>=duration) {playing=false;sync();return;}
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
      time=i*8+(reduced.matches?7.4:0);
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
  bar.hidden=false;
  resize();
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry])=>{
    inView=entry.isIntersecting;sync();
  },{ threshold:.15 }).observe(canvas);
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener('change',()=>{
    if(reduced.matches) {playing=false;sync();}
  });
  sync();
})();
