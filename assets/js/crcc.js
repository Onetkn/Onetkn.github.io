/* CRCC. Only the two balanced accuracy comparisons are measured data.
   All signals, scalp fields and embedding coordinates are illustrative. */
(() => {
  const { PI, sin, cos, sqrt, abs, floor, exp, max, min, round, hypot, atan2 } = Math, tau = PI * 2;
  const ice = '#f2f7ff', mist = '#b7c8e8', blue = '#91aaff', cyan = '#58e3ff', peach = '#ffaf7a', ink = '#09132e';
  const mix = (a,b,f) => a+(b-a)*f;
  const clamp = f => min(1,max(0,f));
  const ease = f => (f=clamp(f),f*f*(3-2*f));
  let c, mobile, zh;
  const tr = (en,cn) => zh ? cn : en;

  function text(s,x,y,size=18,color=ice,align='center',weight=400) {
    c.font=weight+' '+size+'px Arial, "PingFang SC", "Microsoft YaHei", sans-serif';
    c.textAlign=align; c.textBaseline='middle'; c.fillStyle=color;
    c.fillText(s,x,y);
  }
  function line(x,y,u,v,color,width=1) {
    c.beginPath(); c.moveTo(x,y); c.lineTo(u,v); stroke(color,width);
  }
  function stroke(color,width=1) {
    c.strokeStyle=color; c.lineWidth=width; c.stroke();
  }
  function circle(x,y,r,fill,edge,width=1,diamond=false) {
    c.beginPath();
    if (diamond) {
      r*=1.24;
      c.moveTo(x,y-r); c.lineTo(x+r,y); c.lineTo(x,y+r); c.lineTo(x-r,y); c.closePath();
    } else c.arc(x,y,r,0,tau);
    if(fill) { c.fillStyle=fill; c.fill(); }
    if(edge) stroke(edge,width);
  }
  function glow(x,y,r,color) {
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color); g.addColorStop(1,color.slice(0,7)+'00');
    c.fillStyle=g; c.fillRect(x-r,y-r,r*2,r*2);
  }

  // A low-resolution field of moving sources is interpolated onto a shaded
  // sphere. Isopotential lines follow the same field as the colour lookup.
  const palette = [[28,53,162],[6,155,240],[65,220,251],[46,126,230],[40,58,150],
                   [101,79,207],[212,100,170],[255,144,106],[255,226,137]];
  const lut = new Uint8Array(1024*3);
  for(let i=0;i<1024;i++){
    const u=i/1024*8, j=floor(u);
    for(let k=0;k<3;k++) lut[i*3+k]=mix(palette[j][k],palette[j+1][k],u-j);
  }
  const N=224, G=32, field=new Float32Array((G+1)**2), plates=[];
  const surface=new Float32Array(N*N*5);
  for(let y=0;y<N;y++) for(let x=0;x<N;x++){
    const u=(x+.5)/N*2-1,v=(y+.5)/N*2-1,z=sqrt(max(0,1-u*u-v*v));
    const a=G*(u+1)*.5,b=G*(v+1)*.5;
    const j=(y*N+x)*5;
    surface[j]=floor(b)*(G+1)+floor(a);
    surface[j+1]=a-floor(a);
    surface[j+2]=b-floor(b);
    surface[j+3]=.66+z*.37-.13*u-.14*v;
    surface[j+4]=62*exp(-((u+.32)**2+(v+.48)**2)*7)+65*exp(-z*12);
  }
  function voltage(site,t) {
    let plate=plates[site];
    if(!plate) {
      const canvas=typeof OffscreenCanvas!=='undefined' ? new OffscreenCanvas(N,N) :
        c.canvas.ownerDocument ? c.canvas.ownerDocument.createElement('canvas') : new c.canvas.constructor(N,N);
      canvas.width=canvas.height=N;
      const ctx=canvas.getContext('2d');
      plate=plates[site]={canvas,ctx,frame:ctx.createImageData(N,N)};
    }
    const a=t*.98+site*2.7;
    const sources=[
      [-.33+.25*sin(a),-.4+.22*cos(a*1.6),.95+.13*sin(3*a),4.3],
      [.41+.24*cos(a),.31+.25*sin(1.3*a),-.94+.16*cos(3*a),4.8],
      [-.46+.15*cos(1.9*a),.49+.15*cos(1.4*a),.62*cos(a*.8),6.5],
      [.46+.16*sin(a*1.6),-.55+.29*sin(a),-.68*cos(a*.7),5],
      [.32*sin(a*1.3),.25*cos(2*a),.48*sin(2.5*a),10]
    ];
    field.fill(0);
    for(const [x,y,amp,falloff] of sources) {
      for(let j=0,k=0;j<=G;j++) {
        const f=amp*exp(-falloff*(j*2/G-1-y)**2);
        for(let i=0;i<=G;i++) field[k++]+=f*exp(-falloff*(i*2/G-1-x)**2);
      }
    }
    const d=plate.frame.data;
    for(let i=0,j=0;i<d.length;i+=4,j+=5) {
      const k=surface[j], x=surface[j+1], y=surface[j+2], below=k+G+1;
      const f=mix(mix(field[k],field[k+1],x),mix(field[below],field[below+1],x),y);
      const n=floor(clamp(.5+.47*f)*1023)*3, z=f*5.7+6.5;
      const highlight=surface[j+4]+max(0,1-abs(z-round(z))*14)*54;
      const light=surface[j+3];
      d[i]=lut[n]*light+highlight; d[i+1]=lut[n+1]*light+highlight; d[i+2]=lut[n+2]*light+highlight; d[i+3]=255;
    }
    plate.ctx.putImageData(plate.frame,0,0);
    return plate.canvas;
  }
  const electrodes=[];
  [3,5,7,9,7,5,3].forEach((count,row)=>{
    const y=(row-3)*.255, span=sqrt(.82-y*y)*(.76+count*.025);
    for(let i=0;i<count;i++) electrodes.push([span*(2*i/(count-1)-1),y]);
  });
  function scalp(x,y,r,site,t) {
    const img=voltage(site,t);
    c.save(); c.translate(x,y); c.scale(r/100,r/100);
    glow(0,0,154,'#336de680');
    circle(0,0,110,null,'#99c5ff30',1);
    // Anatomical landmarks orient the top view with the nose facing up.
    c.beginPath();
    c.moveTo(-14,-98); c.quadraticCurveTo(-3,-119,0,-118); c.quadraticCurveTo(3,-119,14,-98);
    for(const sign of [-1,1]) {
      c.moveTo(98*sign,-19); c.bezierCurveTo(116*sign,-26,111*sign,5,107*sign,15);
      c.quadraticCurveTo(105*sign,23,98*sign,18);
    }
    stroke('#c1dcff',2.2);
    c.save(); circle(0,0,100); c.clip();
    c.drawImage(img,-100,-100,200,200);
    c.restore(); circle(0,0,100,null,'#d7eaff',2);
    for(const [u,v] of electrodes) {
      const pulse=clamp(cos(5*t-4*u+v*6+site)*3-2);
      circle(100*u,100*v,2.95+pulse,'#0d1941de','#f3f9ffdc',1.25);
      if(pulse) circle(100*u,100*v,1.9*pulse,ice);
    }
    c.restore();
  }

  // Slow waves, bursts and fine high-frequency components scroll at one
  // shared rate. A moving cursor samples the same instant across channels.
  function traces(x,y,w,h,site,t) {
    const rows=mobile?5:7, spacing=h/rows;
    const sweep=.5+.38*sin(1.55*t-.65+site*.8), scan=x+sweep*w;
    const names=['Fp1','F3','C3','Cz','C4','P4','O2'];
    for(let i=0;i<=12;i++) line(x+w*i/12,y-h*.51,x+w*i/12,y+h*.51,i%3?'#adc5ff0b':'#adc5ff22');
    const fade=c.createLinearGradient(x,0,x+w,0);
    fade.addColorStop(0,'#91aaff88'); fade.addColorStop(sweep-.09,'#85caff');
    fade.addColorStop(sweep,'#ffffff'); fade.addColorStop(sweep+.09,'#9cc9ff');
    fade.addColorStop(1,'#91aaff77');
    const beam=c.createLinearGradient(scan-32,0,scan+10,0);
    beam.addColorStop(0,'#73bcff00'); beam.addColorStop(.76,'#73bcff36'); beam.addColorStop(1,'#73bcff00');
    c.fillStyle=beam; c.fillRect(scan-32,y-h*.53,42,h*1.06);
    line(scan,y-h*.53,scan,y+h*.53,'#98eaffaa',1.2);
    for(let i=0;i<rows;i++) {
      const base=y+spacing*(i-(rows-1)/2), phase=site*5+i*1.71;
      line(x,base,x+w,base,'#adc5ff20');
      if(!mobile) text(names[i],x-12,base,16.5,mist,'right');
      c.beginPath();
      let v;
      for(let j=0;j<=w*1.5;j++){
        const u=j/(w*1.5), a=u*5+t*1.45+phase;
        const b=sin(a*8.6+sin(a*6.2))*.41+sin(a*18+phase)*.31+sin(a*37.2)*.21
          +sin(a*59+1.6*cos(a*6))*.22+cos(a*86.8)*.16+sin(a*117.5)*.11;
        const yy=base+spacing*.43*(b*(.82+.32*sin(a*3+phase))+.36*sin(a*3.2));
        c.lineTo(x+w*u,yy);
        if(j===round(sweep*w*1.5)) v=yy;
      }
      stroke(fade,mobile?1.18:1.42); circle(scan,v,2.05,ice);
    }
  }

  // Paired point sets share a low-discrepancy layout. The second projection
  // exchanges site and diagnosis so individual samples keep their identities.
  const samples=[];
  for(let site=0;site<2;site++) for(let group=0;group<2;group++) for(let i=0;i<20;i++) {
    samples.push({site,group,i,color:group?peach:cyan});
  }
  function polar(i,offset,time) {
    const theta=i*2.39996+offset*1.3+.045*sin(time*.95+i*.6), radius=sqrt((i+.5)/40);
    return [radius*cos(theta)+.02*sin(time+i),radius*sin(theta)+.024*cos(.8*time+i)];
  }
  function particle(x,y,r,color,site) {
    circle(x,y,r+1.1,'#101937da',null,1,site);
    circle(x,y,r,color,null,1,site);
    circle(x-r*.16,y-r*.25,r*.46,'#ffffff4d',null,1,site);
  }
  function halo(x,y,rx,ry,angle,t,color,alpha=1) {
    c.save(); c.translate(x,y); c.rotate(angle); c.scale(rx,ry); c.globalAlpha*=alpha;
    glow(0,0,1.58,color+'45');
    for(let k=0;k<4;k++) {
      c.beginPath();
      for(let j=0;j<=100;j++){
        const a=tau*j/100;
        const r=(.74+.145*k)*(1+.045*cos(3*a+t*.5)+.043*sin(4*a+t*.8)+.033*cos(2*a-t));
        c.lineTo(r*cos(a),r*sin(a));
      }
      c.closePath(); stroke(color+['24','42','65','24'][k],.01);
    }
    c.restore();
  }
  function legend(y) {
    const names=[tr('Site A','中心 A'),tr('Site B','中心 B'),tr('Control','健康对照'),tr('MDD','抑郁障碍')];
    const x=mobile?[22,116,213,322]:[224,380,550,720];
    for(let i=0;i<4;i++) {
      if(i<2) circle(x[i],y,6.1,null,ice,1.9,i);
      else particle(x[i],y,6.8,i===2?cyan:peach,0);
      text(names[i],x[i]+15,y,mobile?17:18,ice,'left');
    }
  }
  function recording(t) {
    if(!mobile) {
      text(tr('Scalp potential','头皮电位'),132,34,19,ice,'center',600);
      text(tr('EEG traces','脑电波形'),400,34,19,ice,'center',600);
      text(tr('Feature space','特征空间'),785,34,19,ice,'center',600);
    }
    for(let s=0;s<2;s++) {
      const x=mobile?110+s*220:131, y=mobile?110:142+s*179;
      const cx=mobile?x:785, cy=mobile?374:y;
      const rx=mobile?78:133, ry=mobile?48:62, tilt=(s?1:-1)*.093;
      if(mobile) {
        circle(x-38,24,5.4,null,ice,1.8,s);
        text(tr('Site ','中心 ')+(s?'B':'A'),x+8,24,18,ice,'center',600);
      } else {
        circle(29,y,6,null,ice,1.8,s);
        text(s?'B':'A',29,y+24,18,mist);
      }
      scalp(x,y,mobile?58:71,s,t);
      traces(mobile?x-86:278,mobile?240:y,mobile?172:258,mobile?96:138,s,t);
      halo(cx,cy,rx,ry,tilt,t+s,blue);
      // Narrow paths link channel stacks to their site-specific projections.
      for(let j=-4;j<=4;j++) {
        const particlePhase=(.48*t+(j+4)*.381+s*.1)%1;
        c.beginPath();
        for(let k=0;k<=40;k++) {
          const u=k/40, offset=j*(1-.82*sin(PI*u));
          const px=mobile?cx+offset*19:540+u*137;
          const py=mobile?296+u*39:cy+offset*14-6*sin(PI*u);
          c.lineTo(px,py);
        }
        stroke('#98caff36',1.08);
        const u=particlePhase, offset=j*(1-.82*sin(PI*u));
        const px=mobile?cx+offset*19:540+u*137;
        const py=mobile?296+u*39:cy+offset*14-6*sin(PI*u);
        circle(px,py,1.95*sin(PI*u),'#c5e0ff');
      }
      c.save(); c.translate(cx,cy); c.rotate(tilt);
      for(const q of samples) if(q.site===s) {
        const [u,v]=polar(q.i*2+q.group,s,t);
        particle(rx*u,ry*v,(mobile?3.7:5.1)+.52*cos(t*1.9+q.i),q.color,s);
      }
      c.restore();
    }
    if(mobile) {
      for(let x=110;x<440;x+=220) for(let j=-3;j<=3;j++) line(x+j*10,161-j*j,x+j*23,187,'#8fc3ff36',1);
      legend(471);
    } else legend(431);
  }

  function link(a,b,positive,t) {
    const dx=b[0]-a[0],dy=b[1]-a[1], length=hypot(dx,dy);
    const color=positive?cyan:peach;
    c.save(); c.translate(...a); c.rotate(atan2(dy,dx));
    const r=mobile?13:18;
    line(r,0,length-r,0,'#09132ee0',7);
    if(!positive) c.setLineDash([6,5]);
    line(r,0,length-r,0,color,2.1);
    c.setLineDash([]);
    for(const dir of [-1,1]) {
      const f=(t*.85+.28)%1;
      const pos=dir*(length/2-r)*(positive?1-f:f);
      const x=length/2+pos, d=(positive?-1:1)*dir;
      c.globalAlpha=sin(PI*f);
      line(x-6*d,-5,x,0,ice,2.3); line(x-6*d,5,x,0,ice,2.3);
    }
    c.restore();
  }
  function pairs(t) {
    const progress=ease((t-1.6)/6.1), w=mobile?440:1000, y=mobile?231:204;
    const rx=mobile?77:157, ry=mobile?102:105;
    const center=i=>w*(.27+i*.46);
    const size=mobile?4.6:6.25;
    const anchor=[w*.304,y], match=[mix(w*.658,w*.378,progress),y-ry*.63],
          other=[mix(w*.378,w*.658,progress),y+ry*.63];
    const focus=[anchor,match,other];
    // Two passing streams bend in opposite directions, so a moving point's
    // old neighbours and its destination stay legible through the crossover.
    function position(q,k) {
      const [a,b]=polar(q.i*2+q.group,q.site,t+10);
      const [u,v]=polar(q.i*2+q.site,q.group,t+10);
      const j=ease((k-1.25-(q.i%6)*.24)/5.7);
      const turn=(q.group-q.site)*sin(PI*j);
      return [mix(center(q.site)+rx*(a+.11*b),center(q.group)+rx*(u-.12*v),j),
              y+ry*(mix(b,v,j)+turn*(.52+.08*cos(q.i)))];
    }
    for(let i=0;i<2;i++) {
      const color=i?peach:cyan;
      const phase=ease((t-3.85)/1.55);
      halo(center(i),y,rx,ry,.12*(2*i-1),t+i,blue,1-phase);
      halo(center(i),y,rx,ry,.12*(2*i-1),t+i,color,phase);
      const label=phase<.5 ? tr('Site ','中心 ')+(i?'B':'A') : i?tr('MDD','抑郁障碍'):tr('Control','健康对照');
      c.save(); c.globalAlpha=1-.7*sin(PI*phase)**12;
      text(label,center(i),mobile?75:33,20,phase<.5?ice:color,'center',600);
      c.restore();
    }
    for(const q of samples) {
      if(!q.i&&!(q.site&&q.group)) continue;
      const [x,z]=position(q,t);
      c.save();
      const near=min(...focus.map(([a,b])=>hypot(x-a,z-b)));
      c.globalAlpha=(.52+.32*sin(q.i*17)**2)*ease((near-13)/18);
      if(q.group!==q.site&&t>1&&t<9) {
        const [u,v]=position(q,t-.48);
        if(hypot(x-u,z-v)>3) {
          const g=c.createLinearGradient(x,z,u,v);
          g.addColorStop(0,q.color+'cc'); g.addColorStop(1,q.color+'00');
          line(x,z,u,v,g,size*.92);
        }
      }
      particle(x,z,size+.68*cos(q.i+t),q.color,q.site);
      c.restore();
    }
    link(anchor,match,true,t); link(anchor,other,false,t);
    focus.forEach(([x,z],i)=>{
      const color=i===2?peach:cyan, r=mobile?9:12;
      glow(x,z,r*3.1,color+'9c');
      circle(x,z,r*1.52,ink,ice,1.8);
      particle(x,z,r,color,i===1);
    });
    // The pair keys repeat the actual endpoint shapes and line styles.
    for(let i=0;i<2;i++) {
      const x=mobile?31:(i?545:115), z=mobile?407+i*37:377, color=i?peach:cyan;
      if(i) c.setLineDash([5,4]);
      line(x,z,x+61,z,color,2.1); c.setLineDash([]);
      particle(x,z,6.6,cyan,0); particle(x+61,z,6.6,color,!i);
      text(i?tr('Different labels · push apart','异标签，同中心，拉远')
            :tr('Same label · pull closer','同标签，跨中心，拉近'),x+84,z,mobile?17.5:19,color,'left',600);
    }
    legend(mobile?29:429);
  }

  function result(t) {
    const x=mobile?83:164, y=mobile?81:194;
    const l=mobile?34:355, r=mobile?404:940, axis=mobile?446:394;
    const scale=v=>mix(l,r,(v-55)/35);
    const width=r-l;
    const head=mobile?57:108;
    scalp(x,y,head,0,t*.53+.4);
    if(mobile) {
      text(tr('Balanced accuracy','平衡准确率'),288,62,21,ice,'center',600);
      text(tr('Site 1 · eyes open','中心 1 · 睁眼'),288,96,18,mist);
    } else {
      text(tr('Site 1 · eyes open','中心 1 · 睁眼'),x,352,21,ice,'center',600);
      text(tr('Held out during training','训练时留出的中心'),x,385,18,mist);
      text(tr('Balanced accuracy','平衡准确率'),l,48,23,ice,'left',600);
    }
    const keyY=mobile?167:48, keyX=mobile?38:617, key2=mobile?202:756;
    line(keyX,keyY-9,keyX,keyY+9,mist,3.3);
    circle(key2,keyY,6.4,ice);
    text(tr('Baseline','无跨中心采样'),keyX+14,keyY,17.5,mist,'left');
    text(tr('Cross-site sampling','有跨中心采样'),key2+15,keyY,17.5,ice,'left');
    for(let value=55;value<=90;value+=5) {
      const x=scale(value);
      c.setLineDash([3,5]); line(x,mobile?207:99,x,axis,'#c7deff32'); c.setLineDash([]);
      line(x,axis,x,axis+5,'#c7deff8c',1.2);
      text(value+'%',x,axis+25,mobile?16:17,mist);
    }
    line(l,axis,r,axis,'#c7deff8c');
    for(let i=0;i<2;i++) {
      const color=i?cyan:peach, row=mobile?259+128*i:166+149*i;
      const base=i?60.4:84.7, value=i?64.5:83.2, delta=i?'+4.1':'−1.5';
      const a=scale(base), b=scale(value);
      const f=ease((t-.36-i*1.9)/2.23);
      const end=mix(a,b,f), anchor=i?r:l;
      const align=i?'right':'left';
      const emphasis=.5+.5*cos(t*2.7-i*1.3);
      text(i?tr('Zero-shot','零样本'):tr('Within-site','中心内'),anchor,row-42,mobile?18:20,ice,align,600);
      text(delta+tr(' pp',' 个百分点'),anchor,row-10,mobile?21:25,color,align,600);
      const start=i?l:l+width*.29, stop=i?r-width*.29:r;
      const grad=c.createLinearGradient(start,0,stop,0);
      grad.addColorStop(0,i?'#adc5ff66':'#adc5ff00'); grad.addColorStop(1,i?'#adc5ff00':'#adc5ff66');
      line(start,row,stop,row,grad,2);
      // Both measured endpoints are fixed. Only the connecting sweep moves.
      line(a,row,b,row,color+'69',4);
      line(a,row,end,row,color,5.2);
      glow(end,row,24+9*emphasis,color+'78');
      line(a,row-15,a,row+15,mist,3.3);
      circle(b,row,7,color,ink,1.6);
      text(base.toFixed(1)+'%',a,row-32,19,mist);
      text(value.toFixed(1)+'%',b,row+34,mobile?20:22,color,'center',600);
      line(b,row+11,b,row+18,color,1.4);
    }
  }

  window.paintStudy=function(ctx,step,p,cn,compact) {
    c=ctx; mobile=compact; zh=cn;
    c.lineCap='round'; c.lineJoin='round';
    [recording,pairs,result][step](p*10);
  };
})();
