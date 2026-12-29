/* Metric-BolT. All signals, vectors and matches below are illustrative. */
(() => {
  const {sin, cos, PI, sqrt, abs, max, min, floor, acos} = Math;
  const tau = 2*PI;
  const ink='#eef6ff', ice='#58e3ff', warm='#ffaf7a', iris='#91aaff', muted='#b5c8ed', bg='#09132e';
  const unit=x=>max(0,min(1,x)), smooth=x=>(x=unit(x),x*x*(3-2*x));
  const mix=(a,b,u)=>a+(b-a)*u;
  const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i));
  const alpha=(color,v)=>color+Math.round(unit(v)*255).toString(16).padStart(2,'0');
  const hash=n=>{const x=sin(n*123.45+12.3)*438.92; return x-floor(x)};
  const polar=(x,y,r,a)=>[x+r*cos(a),y+r*sin(a)];
  let c, p, mobile, zh;
  const tr=(en,cn)=>zh?cn:en;
  function text(s,x,y,size=18,color=ink,weight=400,align='center') {
    c.font=weight+' '+size+'px Arial,"PingFang SC","Microsoft YaHei",sans-serif';
    c.textAlign=align; c.textBaseline='middle'; c.fillStyle=color;
    c.fillText(s,x,y);
  }
  function stroke(col,w=1) { c.lineWidth=w; c.strokeStyle=col; c.stroke(); }
  function fill(color) { c.fillStyle=color; c.fill(); }
  function line(x,y,a,b,col,w) { c.beginPath(); c.moveTo(x,y); c.lineTo(a,b); stroke(col,w); }
  function circle(x,y,r,col,outline,w) {
    c.beginPath();c.arc(x,y,r,0,tau);
    if(col)fill(col);
    if(outline)stroke(outline,w);
  }
  function halo(x,y,r,col,v) {
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,alpha(col,v));g.addColorStop(.4,alpha(col,v*.38));g.addColorStop(1,alpha(col,0));
    c.fillStyle=g; c.fillRect(x-r,y-r,2*r,2*r);
  }
  function bead(x,y,r,col) {
    halo(x,y,r*5,col,.55);circle(x,y,r,col);circle(x-r*.16,y-r*.16,r*.52,ink);
  }
  function rect(x,y,w,h,col) { c.fillStyle=col;c.fillRect(x,y,w,h); }
  function path(pts,col,width) {
    c.beginPath();c.moveTo(...pts[0]);
    for(let i=1;i<pts.length;i++)c.lineTo(...pts[i]);
    stroke(col,width);
  }
  function cable(x,y,a,b,col,width,t,vertical=false) {
    const mx=(x+a)/2, my=(y+b)/2;
    c.beginPath();c.moveTo(x,y);
    if(vertical)c.bezierCurveTo(x,my,a,my,a,b);
    else c.bezierCurveTo(mx,y,mx,b,a,b);
    stroke(alpha(col,.38),width);
    if(t==null)return;
    const u=t-floor(t), v=smooth(u), h=.5*(u**3+1-(1-u)**3);
    const pt=[mix(x,a,vertical?v:h),mix(y,b,vertical?h:v)];
    circle(...pt,width*1.7,alpha(col,.96*sin(u*PI)));
  }

  // Sulci and outer contour in a superior view. Draw once at high resolution.
  const contour=[
    [2,-101,14,-129,35,-125],[47,-126,54,-118,59,-111],
    [72,-109,78,-97,80,-88],[91,-84,97,-68,96,-59],
    [108,-47,107,-35,106,-26],[114,-11,110,1,108,8],
    [113,24,108,37,105,43],[106,57,99,68,95,73],
    [95,85,84,97,77,99],[73,114,60,117,54,118],
    [42,129,20,129,13,121],[4,117,3,111,4,91],
    [7,57,2,40,4,24],[7,0,1,-29,4,-47],[5,-68,1,-81,4,-96]
  ];
  const folds=[
    [6,-83,21,-88,16,-111,32,-113,47,-116,45,-98,61,-102],
    [14,-98,39,-98,28,-65,53,-76,66,-81,72,-75,80,-88],
    [40,-89,51,-88,59,-102,69,-92],[6,-62,21,-56,31,-81,17,-80],
    [10,-41,18,-50,37,-44,34,-63,32,-73,25,-61,27,-58],
    [46,-71,47,-58,64,-74,75,-66,87,-58,70,-54,96,-59],
    [41,-54,54,-65,48,-37,68,-46,80,-53,93,-40,86,-32],
    [5,-33,21,-28,36,-47,42,-39,49,-29,34,-25,54,-16,64,-12,75,-23,76,-35],
    [17,-8,9,-25,30,-26,34,-13,40,-2,49,-9,58,2,68,13,83,-8,87,-17,93,-28,100,-18,106,-26],
    [58,-35,58,-24,67,-27,64,-33],[9,14,20,6,31,20,41,12,56,-1,30,-3,31,-8],
    [108,8,90,-7,77,14,75,27,73,39,58,29,60,18],
    [81,37,92,37,83,10,101,17],[4,24,16,24,19,29,34,27,47,25,48,14,51,28,58,46,74,39,80,54],
    [14,40,23,34,37,39,39,48,40,60,56,60,58,48],
    [105,43,86,40,91,67,74,68,63,69,67,57,69,56],
    [5,60,11,45,29,47,20,60,13,76,45,64,40,78,37,91,21,75,15,87],
    [53,68,50,80,64,85,73,80,81,75,86,77,86,84],
    [4,91,15,101,36,81,40,99,44,114,28,121,22,106],
    [77,99,65,108,48,102,56,94,63,87,72,93,66,95],
    [37,126,56,119,41,108,57,112]
  ];
  function cortex() {
    c.lineJoin='round';c.lineCap='round';
    for(const side of [-1,1]) {
      c.save();c.scale(side,1);
      const outline=()=>{c.beginPath();c.moveTo(4,-96);for(const q of contour)c.bezierCurveTo(...q);c.closePath();};
      outline();
      const f=c.createRadialGradient(57,-29,5,50,3,139);
      f.addColorStop(0,'#1b397b');f.addColorStop(.68,'#112a63');f.addColorStop(1,'#476db2');
      fill(f);stroke('#87ccff',1.45);c.clip();
      const gyri=()=> {
        c.beginPath();
        folds.forEach((q,j)=>{
          const dy=i=>side>0?sin(j*3.1+i*.7)*3.1:0;
          c.moveTo(q[0],q[1]+dy(0));
          for(let i=2;i<q.length;i+=6)c.bezierCurveTo(q[i],q[i+1]+dy(i),q[i+2],q[i+3]+dy(i+2),q[i+4],q[i+5]+dy(i+4));
        });
      };
      for(let j=12;j>=1;j-=2) {
        gyri();stroke(j<7?'#050d2d53':'#96c4ff15',j);
      }
      gyri();stroke('#8bdfff9c',.68);
      outline();stroke('#a0dcff47',7);stroke('#a0dcff60',3);
      c.restore();
    }
    // Projected cortical surface, sampled with a golden-angle spiral.
    c.beginPath();
    for(let i=0;i<2300;i++) {
      const t=2.39996*i,r=sqrt(i/2300),x=108*r*cos(t),y=124*r*sin(t);
      if(abs(x)<6)continue;
      c.moveTo(x,y);c.arc(x,y,.23+.48*hash(i),0,tau);
    }
    fill('#beebff88');
  }
  // Pre-render the cortical ridges and dense time-series strokes. The
  // fallback keeps the diagram usable in simple non-browser canvas hosts.
  const plates=new Map();
  function plate(id,x,y,w,h,paint,scale=2) {
    if(!plates.has(id)) {
      let surface;
      if(typeof OffscreenCanvas!=='undefined')surface=new OffscreenCanvas(w*scale,h*scale);
      else if(typeof document!=='undefined'&&document.createElement){
        surface=document.createElement('canvas');
        surface.width=w*scale;surface.height=h*scale;
      }
      if(!surface||!surface.getContext)return paint();
      const ctx=c;
      c=surface.getContext('2d');c.scale(scale,scale);c.translate(-x,-y);
      c.lineJoin='round';c.lineCap='round';paint();c=ctx;
      plates.set(id,surface.transferToImageBitmap?surface.transferToImageBitmap():surface);
    }
    c.drawImage(plates.get(id),x,y,w,h);
  }
  function tissue() { plate('cortex',-112,-130,224,260,cortex,2.5); }
  const network=seq(82,i=>{
    const a=2.4*i,r=.94*sqrt((i+.7)/82);
    const x=r*cos(a)*102;
    return [x+(x<0?-5:5),r*sin(a)*124];
  });
  const links=[];
  network.forEach(([x,y],i)=>{
    for(let j=0;j<i;j++){
      const [a,b]=network[j],d=Math.hypot(a-x,b-y);
      if(d<40||hash(i*82+j)<.013)links.push([i,j,d]);
    }
  });
  function brain(x,y,scale,phase,variant=0,compact=false) {
    c.save();c.translate(x,y);c.scale(scale,scale);
    halo(0,2,177,'#376eff',.55);tissue();
    for(const [i,j,d] of links) {
      const color=hash(i+variant*9)>.75?ice:iris;
      if(d<42)line(...network[i],...network[j],alpha(color,compact ? .42:.37),compact?1.6:.85);
      else {
        const [u,v]=network[i], [a,b]=network[j], h=sin(i*4.4+variant)*33;
        const mx=(u+a)/2+h, my=(v+b)/2-h;
        c.beginPath();c.moveTo(u,v);c.quadraticCurveTo(mx,my,a,b);
        stroke(alpha(color,.53),compact?1.7:1.04);
        const t=(phase*3+hash(i+j))%1;
        circle(mix(u,a,t)+h*2*t*(1-t),mix(v,b,t)-h*2*t*(1-t),compact?2.45:1.54,ink);
      }
    }
    network.forEach(([a,b],i)=>{
      const u=.5+.5*cos(phase*26+.038*b+hash(i+variant)*8);
      const color=hash(i+variant)>.79?warm:ice;
      if(i%4===0)bead(a,b,(1.9+u*1.45)*(compact?1.54:1),color);
      else circle(a,b,(1.03+u*.88)*(compact?1.5:1),alpha(ink,.52+.48*u));
    });
    c.restore();
  }

  // Encode the components of a vector as a radial band around its scan.
  function fingerprint(x,y,r,values,phase,color=ice,variant=0) {
    halo(x,y,1.26*r,color,.19);
    for(let k=0;k<4;k++)circle(x,y,r*(.65+k*.12),null,alpha(iris,.26),.8);
    const n=values.length;
    for(let i=0;i<n;i++) {
      const angle=i*tau/n-PI/2, level=values[i];
      const light=.5+.5*cos(angle-phase*tau*2);
      const col=level>.75?warm:level>.46?color:iris;
      line(...polar(x,y,.69*r,angle),...polar(x,y,r*(.74+.25*level),angle),alpha(col,.6+.4*light),max(1.7,3.8*r/n));
      circle(...polar(x,y,r*1.055,angle),i%4===0?1.4:.75,alpha(col,.75));
    }
    for(let i=0;i<2;i++) {
      const a=phase*tau*(i?1.4:-1.6)+i*PI;
      c.beginPath();c.arc(x,y,r*(i ? .63:1.09),a,a+(i?1.62:.77));stroke(i?iris:color,1.7);
      bead(...polar(x,y,r*(i ? .63:1.09),a+(i?1.62:.77)),2,color);
    }
    brain(x,y,r*.00445,phase,variant,true);
  }
  const signals=seq(6,i=>seq(375,j=>{
    const f=j/375;
    return .35*sin(29*f+i*7.5)+.28*cos(54*f+4*i)+.23*sin(113*f+2*i)+.18*cos(f*197+i*9.5)+.11*sin(f*370+i*6)+.11*(hash(j*6+i)-.5);
  }));
  // A small dot-product attention example. Nine time samples in each
  // window feed one CLS output. The widths of the strands show the weights.
  const windows=seq(6,i=>{
    const samples=seq(9,j=>signals.map(row=>row[Math.round(374*(i+j/4)/7)]));
    const logits=samples.map(v=>Math.exp(v.reduce((s,a,k)=>s+a*cos(2.4*k),0)));
    const denom=logits.reduce((a,b)=>a+b);
    const weights=logits.map(a=>a/denom);
    const pooled=seq(6,k=>samples.reduce((s,v,t)=>s+weights[t]*v[k],0));
    const vector=seq(96,j=>unit(.1+.8*hash(j*2.7)+.45*pooled.reduce((s,v,k)=>s+v*cos(j*3.1+k*1.8),0)));
    return {weights,vector};
  });
  function encoding() {
    const m=mobile;
    const bx=m?91:157, by=m?149:226, scale=m ? .668:1.13;
    const left=m?201:343, right=m?412:659, top=m?63:85, bottom=m?231:246;
    const stride=(right-left)/7, rowH=(bottom-top)/6;
    const fx=m?324:850, fy=m?367:226, radius=m?78:109;
    const clsX=m?37:left+stride, clsY=m?316:323, pitch=m?28:stride;
    const stage=p*6.7, k=min(5,floor(stage)), u=unit(stage-k);
    const cursor=left+stride*(k+(k?1:0)+(k?1:2)*smooth(u));
    const focus=left+stride*(k-(k?1-smooth(u*5):0));
    const col=[ice,iris,warm,ice,iris,ice];
    text(tr(m?'fMRI':'Resting-state fMRI','静息态 fMRI'),bx,m?28:39,20,ink,600);
    text(tr('Overlapping windows','重叠时间窗'),(left+right)/2,m?28:39,20,ink,600);
    if(!m)text(tr('Scan fingerprint','脑功能指纹'),fx,39,20,ink,600);
    brain(bx,by,scale,p);
    const sites=[[41,-92],[79,-55],[57,-21],[85,13],[37,48],[55,84]];
    const gw=2*stride;
    for(let i=0;i<8;i++) {
      const x=left+stride*i;
      line(x,top,x,bottom,'#728fc855');
    }
    const shade=c.createLinearGradient(focus,0,focus+gw,0);
    shade.addColorStop(0,'#58e3ff31');shade.addColorStop(.5,'#58e3ff0a');shade.addColorStop(1,'#58e3ff36');
    rect(focus,top-5,gw,bottom-top+10,shade);
    c.strokeStyle=ice;c.lineWidth=1.5;c.strokeRect(focus,top-5,gw,bottom-top+10);
    plate(m?'signals-narrow':'signals-wide',left-3,top-5,right-left+6,bottom-top+10,()=>{
      signals.forEach((trace,i)=>{
        const yy=top+rowH*(i+.5);
        const points=trace.map((q,j)=>[mix(left,right,j/374),yy+q*rowH*.49]);
        path(points,alpha(col[i],.17),4);path(points,col[i],1.46);
      });
    });
    for(let i=0;i<6;i++) {
      const [a,b]=sites[i],x=bx+scale*a,y=by+scale*b;
      const yy=top+rowH*(i+.5),trace=signals[i],amp=rowH*.49;
      cable(x,y,left,yy+trace[0]*amp,col[i],1.6,p*8+i*.34);
      circle(x,y,7+2*sin(31*p+i),bg,col[i],1.25);bead(x,y,3.8,col[i]);
      const now=Math.round((cursor-left)*374/(right-left));
      bead(cursor,yy+trace[now]*amp,2.65,col[i]);
    }
    line(cursor,top-5,cursor,bottom+5,'#edffff96',1.25);
    for(let i=0;i<6;i++) {
      const x=clsX+i*pitch, center=left+(i+1)*stride;
      const isOn=i===k, color=isOn?ice:iris;
      const y=bottom+12+9*(i%2);
      const shade=alpha(color,i<=k ? .9:.46);
      path([[center-stride,y-4],[center-stride,y],[center+stride,y],[center+stride,y-4]],shade,isOn?2:1.1);
      const exit=m?[fx-radius-10,fy+(i-2.5)*7]:[fx-radius*.85,fy+radius*.69-i*7];
      if(m) {
        const a=x+8;
        cable(a,clsY+i*18+13,...exit,color,1.3,stage-i*.4);
      } else {
        const y0=clsY+8+(5-i)*9.1;
        cable(x,y0,...exit,color,1.4,stage-i*.4);
      }
      if(isOn) {
        windows[i].weights.forEach((v,j)=>{
          cable(center+stride*(j/4-1),y,x,clsY-5,ice,.61+v*5,stage*1.6+j*.11,true);
        });
      }else cable(center,y,x,clsY-5,color,1.1,stage*1.6+i*.13,true);
      if(isOn)bead(x,clsY-5,2.4,ice);
    }
    for(let i=0;i<6;i++) {
      const x=clsX+i*pitch, w=m?17:24,dy=m?5.05:4.15;
      const on=i?smooth((stage-i)*3):1;
      rect(x-w/2-2,clsY-2,w+4,dy*(m?24:16)+3,bg);
      for(let j=0;j<(m?24:16);j++){
        const val=windows[i].vector[j], color=val>.75?warm:val>.46?ice:iris;
        rect(x-w/2,clsY+j*dy,w,dy-1,alpha(color,(.31+.69*val)*(.57+.43*on)));
      }
    }
    const mean=seq(96,j=>{
      const sums=windows.reduce(([a,b],v,i)=>{
        const weight=i===0?1:smooth((stage-i-.1)*2.1);
        return [a+weight*v.vector[j],b+weight];
      },[0,0]);
      return sums[0]/sums[1];
    });
    fingerprint(fx,fy,radius,mean,p);
    text(tr('219 regions','219 个脑区'),bx,m?254:418,18,muted);
    text(tr('CLS vectors','CLS 向量'),clsX+pitch*2.5,m?472:418,18,muted);
    text(m?tr('Mean fingerprint','平均后的指纹'):tr('Mean of CLS vectors','CLS 向量均值'),fx,m?472:418,18,muted);
  }

  // Three unit vectors, all in the screen plane. Their dot products with
  // the anchor equal 1 − distance, including between training keyframes.
  function sphere(x,y,r,positive,negative) {
    const turn=p*1.1, tilt=.37+.15*sin(tau*p);
    halo(x,y,r*1.4,'#4164ff',.46);
    const g=c.createRadialGradient(x+r*.27,y-r*.39,r*.04,x,y,r);
    g.addColorStop(0,'#2c53a16f');g.addColorStop(.82,'#11255487');g.addColorStop(1,'#3353899c');
    circle(x,y,r,g,'#91c5ffb3',1.45);
    const project=(a,b)=>{
      const xx=cos(a+turn)*cos(b),zz=sin(a+turn)*cos(b),yy=sin(b);
      return [x+r*xx,y+r*(yy*cos(tilt)-zz*sin(tilt)),zz*cos(tilt)+yy*sin(tilt)];
    };
    function wire(pts){
      for(const front of [true,false]){
        c.beginPath();let start=true;
        for(const [u,v,z] of pts) {
          if((z>=0)!==front)start=true;
          else { if(start)c.moveTo(u,v);else c.lineTo(u,v);start=false; }
        }
        stroke(front?'#9cc9ff50':'#a9c8ff16',.85);
      }
    }
    for(let i=0;i<18;i++)wire(seq(42,j=>project(i*tau/18,PI*(j/41-.5))));
    for(let i=1;i<12;i++)wire(seq(81,j=>project(tau*j/80,PI*(i/12-.5))));
    c.beginPath();
    for(let i=0;i<470;i++){
      const [u,v,z]=project(i*2.4,Math.asin(2*i/470-1));
      if(z<0)continue;
      c.moveTo(u,v);c.arc(u,v,.7+hash(i)*.67,0,tau);
    }
    fill('#b4cfff9f');
    const base=-PI/2;
    const sizes=mobile?11:15;
    for(const [a,col,tag] of [[-acos(1-negative),warm,'−'],[acos(1-positive),ice,'+'],[0,ink,'A']]) {
      const b=base+a;
      const [u,v]=polar(x,y,r,b);
      if(a) {
        c.beginPath();c.moveTo(x,y);c.arc(x,y,r,base,b,a<0);c.closePath();fill(alpha(col,.11));
        c.beginPath();c.arc(x,y,r,base,b,a<0);stroke(col,3);
        c.beginPath();c.arc(x,y,r*(a>0 ? .5:.35),base,b,a<0);stroke(col,2.1);
        for(let i=1;i<12;i++) {
          const t=i/12;
          line(...polar(x,y,r+6,base+a*t),...polar(x,y,r+9,base+a*t),alpha(col,.76),1.25);
        }
      }
      line(x,y,u,v,alpha(col,.15),7);line(x,y,u,v,col,2.1);
      const q=(p*4+.24)%1;
      bead(...polar(x,y,r*q,b),2.1,col);
      halo(u,v,sizes*3.25,col,.73);
      circle(u,v,sizes+5,null,alpha(col,.58),1.2);
      circle(u,v,sizes,col,bg,1.4);text(tag,u,v,tag==='A'?17:20,bg,700);
    }
    bead(x,y,4.2,ink);
    text(tr('A   Anchor scan','A   锚点扫描'),x,y+r*.54,18,ink,600);
  }
  function triplet() {
    const m=mobile,t=smooth((p-.065)/.83);
    // Keep displayed distances and loss arithmetically consistent.
    const pos=(35-Math.round(25*t))/100, neg=(60+Math.round(35*t))/100;
    const gap=neg-pos,loss=max(0,.70-gap);
    sphere(m?220:222,m?120:225,m?91:157,.35-.25*t,.60+.35*t);
    const x=m?30:464,w=m?380:480,mid=x+w/2;
    const top=m?263:111, dy=m?64:85;
    text(tr('Cosine distance from A','与锚点的余弦距离'),mid,m?238:39,m?18:20,ink,600);
    const axis=top+dy+(m?34:50);
    for(let i=0;i<=10;i++) {
      const l=x+i*w/10;
      line(l,top+(m?20:25),l,axis,'#99c1ff25');
      line(l,axis-4,l,axis+5,'#adc8ffab',1.2);
      if(i%2===0)text((i/10).toFixed(1),l,axis+19,16,muted);
    }
    line(x,axis,x+w,axis,'#abc8fa9c',1.2);
    for(const [j,col,name,v] of [[0,ice,tr('+   Same person','+   同一个人'),pos],[1,warm,tr('−   Other person','−   另一个人'),neg]]) {
      const y=top+j*dy, end=x+w*(j ? .60+.35*t:.35-.25*t);
      const bar=y+(m?14:20);
      text(name,x,y-(m?2:6),18,col,600,'left');
      text(v.toFixed(2),x+w,y-(m?2:6),20,col,600,'right');
      line(x,bar,x+w,bar,'#253968',8);
      line(x,bar,end,bar,col,7);
      const glint=(4*p+.3)%1;
      line(mix(x,end,.8*glint),bar,mix(x,end,glint),bar,alpha(ink,.55*sin(glint*PI)),4);
      bead(end,bar,5.25,col);
      c.setLineDash([3,5]);line(end,top+dy+(m?23:29),end,axis,col,1.5);c.setLineDash([]);
    }
    const a=x+w*(.35-.25*t),b=x+w*(.60+.35*t),y=axis+39;
    const done=loss<.00001, mood=done?ice:warm;
    path([[a,y-5],[a,y],[b,y],[b,y-5]],mood,1.8);
    text(tr('Gap ','距离差 ')+gap.toFixed(2)+(done?' ≥ ':' < ')+tr('margin ','间隔 ')+'0.70',mid,y+21,18,mood);
    const eq=m?468:392;
    text('L = max(0, '+pos.toFixed(2)+' − '+neg.toFixed(2)+' + 0.70)',mid,eq-14,m?18:21,muted);
    text(tr('Loss  ','损失  ')+loss.toFixed(2),mid,eq+16,m?21:25,done?ice:ink,600);
  }
  // Distances and winners use the very same vectors as the two glyphs.
  const norm=a=>Math.hypot(...a);
  const distance=(a,b)=>1-a.reduce((s,v,i)=>s+v*b[i],0)/(norm(a)*norm(b));
  const refs=seq(6,i=>seq(96,j=>hash(i*96+j)-.24));
  const queries=[2,4,0,5,1,4].map((j,i)=>refs[j].map((v,h)=>v+(.36+.05*i)*(hash(960+i*96+h)-.5)));
  const distances=queries.map(a=>refs.map(b=>distance(a,b)));
  const winner=distances.map(row=>row.indexOf(min(...row)));
  function retrieval() {
    const m=mobile,n=min(p*6.28,5.99),k=floor(n),u=n-k,j=winner[k];
    const left=m?68:90,top=m?63:85,w=m?56:64,h=m?38:49;
    const y=top+(k+.5)*h, x=left+(j+.5)*w;
    const queryX=m?93:620, refX=m?347:875, cy=m?382:215, r=m?60:89;
    const mid=(queryX+refX)/2;
    const qName=tr('Query ','查询 ')+(k+1),refName=tr('Reference ','参照 ')+(j+1);
    const val=distances[k][j].toFixed(2);
    text(tr('Cosine distance','余弦距离'),left+3*w,m?18:32,19,ink,600);
    for(let i=0;i<6;i++) {
      const rowY=top+(i+.5)*h;
      const colX=left+(i+.5)*w;
      text('R'+(i+1),colX,top-18,17,i===j?ice:muted,i===j?700:400);
      text('Q'+(i+1),left-24,rowY,17,i===k?warm:muted,i===k?700:400);
      for(let a=0;a<6;a++) {
        const col=left+(a+.5)*w,d=distances[i][a];
        const high=d<.28;
        const light=unit((1-d)/.96);
        const color=high?'rgb('+[57+80*light,50+178*light,114+141*light].map(Math.round)+')':
          'rgb('+[12+78*light,28+105*light,68+172*light].map(Math.round)+')';
        rect(col-w/2+2,rowY-h/2+2,w-4,h-4,color);
        text(d.toFixed(2),col,rowY,m?16:18,high?bg:ink,high?600:400);
      }
    }
    const slide=left+6*w*smooth(u/.86);
    rect(slide-4,y-h/2,4,h,'#ffb58945');
    c.lineWidth=1.6;c.strokeStyle=warm;c.strokeRect(left,y-h/2,w*6,h);
    c.strokeStyle=ice;c.lineWidth=1.3;c.strokeRect(x-w/2,top,w,h*6);
    halo(x,y,36,ice,.24+.19*sin(6.28*u));
    c.lineWidth=2.2;c.strokeStyle=ink;c.strokeRect(x-w/2+1,y-h/2+1,w-2,h-2);
    if(m){
      // Route both leads around the labels and matrix.
      for(const [a,b,col] of [[left+6*w+8,refX,ice],[left-49,queryX,warm]]) {
        const y0=top+6*h+4;
        line(a,y,a,y0,alpha(col,.55),1.3);
        bead(a,y,2.1,col);
        cable(a,y0,b,cy-r-5,col,1.6,u,true);
      }
    }else{
      cable(left+6*w+4,y,queryX-r-5,cy,warm,2.1,u);
      const lg=c.createLinearGradient(left,0,left+6*w,0);
      lg.addColorStop(0,'#83deff');lg.addColorStop(.4,'#486fbc');lg.addColorStop(1,'#142250');
      rect(left,top+6*h+21,w*6,7,lg);
      text(tr('Near','近'),left,top+6*h+46,17,muted,400,'left');
      text(tr('Far','远'),left+6*w,top+6*h+46,17,muted,400,'right');
    }
    const rad=r*1.04;
    for(let i=-2;i<=2;i++) {
      const offset=i*r*.23;
      const edge=sqrt(rad*rad-offset*offset);
      cable(queryX+edge,cy+offset,refX-edge,cy+offset,i===0?ice:iris,1.5,u*2+i*.42);
    }
    const toBand=v=>v.map(q=>unit(q+.24));
    fingerprint(queryX,cy,r,toBand(queries[k]),p,warm,j+1);
    fingerprint(refX,cy,r,toBand(refs[j]),p,ice,j+1);
    text(qName,queryX,m?473:77,19,warm,600);
    text(refName,refX,m?473:77,19,ice,600);
    if(m) {
      text(tr('Nearest','最近邻'),mid,cy-43,17,muted);
      text(val,mid,cy+44,21,ink,600);
    } else {
      text(tr('Nearest match','最近邻匹配'),mid,358,20,muted);
      text('d = '+val,mid,398,28,ink,600);
    }
  }

  window.paintStudy=(ctx,step,progress,cn,narrow)=>{
    c=ctx;p=unit(progress);zh=cn;mobile=narrow;
    c.lineCap='round';c.lineJoin='round';
    [encoding,triplet,retrieval][step]();
  };
})();
