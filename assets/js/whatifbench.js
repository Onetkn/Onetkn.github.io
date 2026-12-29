/* WhatIfBench • the timetable, the claims in a sample answer, and Table 5. */
(() => {
  const ink='#0b1634', snow='#f2f7ff', mist='#afc2e0', blue='#9eafff', cyan='#58e3ff', warm='#ffaf7a';
  const slate='#415d91', pale='#9fb5df', dark='#182a55', side='#233f78', top='#5575ad';
  const pi=Math.PI, {sin,cos}=Math;
  const clip=x=>Math.min(1,Math.max(0,x));
  const ease=x=>clip(x)**2*(3-2*clip(x));
  const frac=x=>x-Math.floor(x);
  let c, p, zh, mobile;
  const tr=(en,cn)=>zh?cn:en;
  function words(value,x,y,size,color=snow,align='center',bold=false,limit=900){
    c.fillStyle=color;
    c.font=(bold?'bold ':'')+size+'px Arial,"PingFang SC","Microsoft YaHei",sans-serif';
    c.textAlign=align;
    c.textBaseline='middle';
    c.fillText(value,x,y,limit);
  }
  function line(a,b,color,w=1,dash=[]){
    c.beginPath(); c.moveTo(...a); c.lineTo(...b);
    c.strokeStyle=color; c.lineWidth=w; c.setLineDash(dash); c.stroke(); c.setLineDash([]);
  }
  function shape(pts,fill,edge,width=.75){
    c.beginPath(); c.moveTo(...pts[0]);
    for(let i=1;i<pts.length;i++)c.lineTo(...pts[i]);
    c.closePath();
    if(fill){c.fillStyle=fill;c.fill();}
    if(edge){c.strokeStyle=edge;c.lineWidth=width;c.stroke();}
  }
  function oval(x,y,r,fill,edge,w=1,ry=r){
    c.beginPath(); c.ellipse(x,y,r,ry,0,0,2*pi);
    if(fill){c.fillStyle=fill;c.fill();}
    if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke();}
  }
  function glow(x,y,r,color,strength='56'){
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color+strength);g.addColorStop(1,color+'00');
    c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
  }
  function gradient(a,b,...stops){
    const g=c.createLinearGradient(...a,...b);
    stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g;
  }
  function at(x,y,k,fn){
    c.save(); c.translate(x,y); c.scale(k,k); fn(); c.restore();
  }

  // Parallel projection. u runs along the street, v across it, z points up.
  const pt=(u,v,z=0)=>[u-.68*v,.36*u+.61*v-z];
  function tile(u,v,z,w,d,fill,stroke,lw){
    shape([pt(u,v,z),pt(u+w,v,z),pt(u+w,v+d,z),pt(u,v+d,z)],fill,stroke,lw);
  }
  function front(u,v,z,w,h,fill){
    shape([pt(u,v,z),pt(u+w,v,z),pt(u+w,v,z+h),pt(u,v,z+h)],fill);
  }
  function end(u,v,z,d,h,fill){
    shape([pt(u,v,z),pt(u,v+d,z),pt(u,v+d,z+h),pt(u,v,z+h)],fill);
  }
  function block(u,v,z,w,d,h,roof,wall,flank,edge){
    front(u,v+d,z,w,h,wall);end(u+w,v,z,d,h,flank);
    tile(u,v,z+h,w,d,roof,edge);
  }
  function tree(u,v,h=47){
    const [x,y]=pt(u,v),r=h*.31;
    oval(x-4,y,r,ink+'72',null,0,r*.39);
    line([x,y],[x,y-h*.66],'#142041',3.3);
    line([x+.7,y],[x+.7,y-h*.66],'#8c7895',1);
    const cy=y-h*.66;
    const ring=(radius,yy)=>Array.from({length:7},(_,i)=>[x+radius*cos(i*.898),cy+yy+radius*.38*sin(i*.898)]);
    const crown=ring(r,2),tip=ring(r*.69,-r*.78),base=ring(r*.65,r*.79);
    for(let i=0;i<4;i++){
      shape([base[i],base[i+1],crown[i+1],crown[i]],['#13627b','#16516f','#183e62','#193554'][i]);
      shape([tip[i],tip[i+1],crown[i+1],crown[i]],['#2e9ca4','#268d99','#20728d','#195576'][i]);
    }
    shape(tip,'#4fc3bc');
  }
  function lamp(u,v,height=51){
    const [x,y]=pt(u,v);
    block(u-2,v-2,0,4,4,5,slate,dark,side);
    line([x,y-3],[x,y-height],pale,2.2);
    line([x,y-height],pt(u,v+13,height+5),pale,2);
    block(u-2,v+9,height+3,4,11,2,snow,'#ffecbe',warm);
    glow(...pt(u,v+15,height+2),23,'#ffd9a1','6c');
  }
  function person(u,v,tint,walk=0,size=1){
    const [x,y]=pt(u,v);
    at(x,y,size,()=>{
      oval(-1,0,5,ink+'a0',null,0,1.75);
      line([-1,-8],[-1.6-walk,0],ink,2.5);
      line([1,-8],[1.6+walk,-.1],'#293968',2.45);
      line([0,-13],[0,-7],tint,5.9);
      line([-2,-12],[-3+walk,-7],tint,1.9);
      line([2,-12],[3-walk,-7],tint,1.9);
      oval(0,-17,2.8,'#ffc397');
      oval(-.45,-18.45,3.05,'#1b1935',null,0,2.3);
    });
  }
  function building(u,v,w,d,h,variant){
    const glass=variant===1,frontColor=glass?'#224978':'#263d72',flank=glass?'#316495':'#35558e';
    block(u,v,1,w,d,h,top,frontColor,flank);
    block(u,v,h,w,d,2,'#7695c8',slate,top,'#b3cdeb');
    tile(u+3,v+3,h+2.2,w-6,d-6,'#486999');
    block(u+w*.48,v+8,h+2,w*.36,d*.45,8,'#8da7d3','#344f7b','#587bb5');
    for(let i=0;i<4;i++)tile(u+w*.53+i*4,v+11,h+10.3,2,d*.31,side);
    block(u+9,v+d-23,h+2,15,12,4,'#86a1d2',side,top);
    if(variant===2){
      line(pt(u+16,v+20,h),pt(u+16,v+20,h+30),pale,1.6);
      oval(...pt(u+16,v+20,h+30),1.7,warm);
    }
    for(let j=0;j*15+37<h;j++){
      const z=h-14-j*15;
      for(let i=0;i*11+11<w;i++){
        const light=sin(i*21+j*81+variant);
        front(u+4+11*i,v+d,z,glass?9:7,9,light>.76?'#ffcd94':light<-.61?'#6aacdf':'#122d5a');
        front(u+4+11*i,v+d,z+8,glass?9:7,1.5,'#0e2242');
      }
      for(let i=0;i*11+12<d;i++){
        const light=cos(i*86-j*44+variant);
        end(u+w,v+4+11*i,z,glass?9:7,9,light>.93?'#fabe90':light<-.53?'#7dbce6':'#1a3866');
      }
      if(glass)front(u,v+d,z-2,w,1.2,'#5d87b9');
    }
    front(u,v+d,2,w,20,'#142d52');
    end(u+w,v,2,d,20,'#1a3159');
    for(let i=0;i*14+13<w;i++)front(u+3+14*i,v+d,4,11,15,glass?'#5596b8':'#d6a786');
    for(let i=0;i*13+11<d;i++)end(u+w,v+2+13*i,4,10,15,'#618bba');
    block(u-1,v+d-1,20,w+2,8,2.8,glass?'#7eb7ed':'#ffb77d',glass?'#457ab8':'#cd755d',slate);
    if(!glass)for(let i=0;i<w-3;i+=9)tile(u+i,v+d-1,22.9,4,8,'#ffe7c0');
  }
  function shelter(u,v,tint){
    block(u-26,v-6,1,53,14,2,'#718fbb',dark,slate);
    front(u-24,v-5,3,48,30,'#274f83c9');
    for(let i=-23;i<=23;i+=23)line(pt(u+i,v-5,3),pt(u+i,v-5,33),pale,2);
    block(u-17,v-3,6,26,6,2,warm,'#945970','#ec9c78');
    block(u-28,v-8,32,56,17,3,'#acc8e6',tint,slate);
    tile(u-25,v-6,35.2,50,12,'#386298');
    for(let i=-15;i<=15;i+=10)tile(u+i,v-6,35.4,1,12,top);
    const [x,y]=pt(u+35,v+2);
    line([x,y],[x,y-34],ink,3);line([x+1,y],[x+1,y-34],pale,1.15);
    oval(x,y-34,7,tint,ink,1.3);
    c.fillStyle=ink;c.fillRect(x-4,y-36.5,8,5.8);
    c.fillStyle=snow;c.fillRect(x-3,y-35.5,6,2);
    oval(x-2.5,y-30.5,1.1,ink); oval(x+2.5,y-30.5,1.1,ink);
  }

  function bus(u,v,i,door=0,travel=u){
    const tint=i?cyan:blue, paint=i?'#118cbe':'#505cce', light=i?'#b8f4ff':'#d4dfff';
    const a=u-48,b=v-15;
    tile(a-4,b+2,0,101,33,'#040c23a0');
    block(a+1,b+1,3,94,29,6,ink,'#0d1533','#11203e');
    block(a,b,6,96,30,31,light,paint,tint);
    front(a,b+30,9,96,27,tint);
    front(a,b+30,13,96,22,light);
    front(a,b+30,16,96,18,'#142c55');
    end(a+96,b,15,30,19,'#101e38');
    for(let j=0;j<8;j++){
      const shade=j%3===0?'#365e8d':'#284879';
      front(a+2+j*11.7,b+30,18,10,13,shade);
      front(a+2+j*11.7,b+30,29,10,2,'#7aa7d3');
      if(j%3!==1){
        oval(...pt(a+7+j*11.7,b+30,23),2.3,'#132648');
        front(a+4+j*11.7,b+30,18,6,4,'#132648');
      }
    }
    for(let x of [36,78]){
      front(a+x,b+30,6,12,28,'#0f203f');
      for(let s=0;s<2;s++)front(a+x+1+s*(5.2+door*1.6),b+30,9,4.6-door*1.6,22,'#476994');
      if(door>0)front(a+x+6-door*2,b+30,7,door*4,24,'#fee4a7');
    }
    for(let x of [16,66]){
      const [cx,cy]=pt(a+x,b+30,6);
      oval(cx,cy,6.8,ink,null,0,7.8);
      oval(cx+1,cy,3.8,'#94aecb',null,0,4.4);
      oval(cx+1,cy,2,'#2d486e');
      const spin=travel/6;
      oval(cx+1+2.9*cos(spin),cy+3*sin(spin),.75,snow);
    }
    end(a+96,b+2,17,26,11,'#385d84');
    end(a+96,b+4,18,5,10,'#618db1');
    end(a+96,b+7,30,16,2.4,'#ffca7b');
    end(a+96,b+10,7,10,2.5,ink);
    for(let d of [1,24]){
      end(a+96,b+d,10,5,3,snow);
      glow(...pt(a+96,b+d+2,11),10,'#d7f6ff','9b');
    }
    front(a,b+30,10,2,4,'#ff8065');
    block(a+1,b+.6,36,94,28.8,3,light,tint,snow,snow);
    block(a+12,b+6,39,33,18,3,'#fcfcff','#83a3cd','#a7bbdc');
    for(let j=0;j<6;j++)tile(a+15+j*4.8,b+8,42.2,2,14,'#688eb9');
    block(a+60,b+8,39,15,13,2,snow,top,pale);
  }
  function backdrop(){
    glow(175,4,246,'#346ade','54');
    block(0,-100,-17,370,250,15,'#344e83','#132753','#1f3a70','#6289c5');
    block(0,-100,-3,370,250,3,'#657eac','#324e83','#486fa2');
    tile(0,0,0,370,115,'#172a51');
    for(let i=0;i<2;i++){
      tile(0,i*57+3,0,370,52,i?'#21537b':'#35477f');
      for(let j=0;j<2;j++)tile(0,3+j*51+57*i,0,370,1,i?cyan:blue);
      tile(137,i?111:2,0,92,3,warm);
      for(let j=0;j<8;j++)tile(27,i*57+4+j*6.4,0,19,3.3,'#d3e2f5af');
      const b=pt(293,i*57+29);
      at(...b,1,()=>{
        c.transform(1,.36,-.68,.61,0,0);
        shape([[-14,-2],[0,-2],[0,-6],[13,0],[0,6],[0,2],[-14,2]],'#dbe7fd88');
      });
    }
    for(let u=0;u<370;u+=19){
      tile(u,57,0,10,1.6,'#b8d7f7');
      line(pt(u,115),pt(u,150),'#47648c',.75);
    }
    for(let i=0;i<5;i++)tile(7,119+i*6,0,15,3,'#526e97');
    building(9,-88,75,60,91,0); tree(95,-33,54);
    building(110,-94,72,48,141,1);
    building(193,-79,74,45,75,2);
    tree(280,-72,55); tree(291,-44,45);
    building(302,-91,59,61,107,1);
    for(let u of [14,70,111,270,350])tree(u,-12,39+u%16);
    shelter(169,-12,blue);
    lamp(54,-6);lamp(320,-6);
  }
  // Rasterize the static street once where possible. Exact same paths on other canvases.
  let city;
  function street(){
    if(!city && typeof OffscreenCanvas!=='undefined'){
      city=new OffscreenCanvas(1200,920);
      const screen=c;c=city.getContext('2d');
      c.scale(2,2);c.translate(130,178);backdrop();
      c=screen;
    }
    if(city)c.drawImage(city,-130,-178,600,460);
    else backdrop();
    const t=p*20;
    function riders(i){
      const f=frac(t/(i?5:10)),v=i?125:-5;
      for(let j=0;j<(i?4:7);j++){
        let q=f-[.028,.24,.47,.77,.13,.56,.67][j];
        if(q<0)continue;
        const walk=ease(q*6),board=ease((f-.91)*12);
        c.save();c.globalAlpha=walk*(1-board);
        person(194-j*8+(1-walk)*(j%2?-44:45)+board*(j*8+9),v+(i?-1:1)*board*9,[warm,snow,'#f493a3',cyan,'#fecb61'][j%5],sin(65*q)*(1-walk)*1.6);
        c.restore();
      }
    }
    riders(0);
    for(let i=0;i<2;i++){
      const cycle=t/(i?5:10);
      const spacing=i?141:282;
      // Slow the bus smoothly on approach to the stop.
      const offset=spacing*(cycle-.83*sin(cycle*2*pi)/(2*pi));
      for(let j=-5;j<=1;j++){
        const u=185+j*spacing+offset;
        const alpha=ease((u-5)/42)*ease((365-u)/42);
        if(alpha<=0)continue;
        const v=27+57*i;
        // Taper vehicles into and out of the model at the two cut edges.
        at(...pt(u,v),alpha,()=>bus(0,0,i,ease(1-Math.abs(u-185)/10),u));
      }
    }
    shelter(152,135,cyan);
    riders(1);
    person(321-t*4.5,141,'#ff9b87',sin(t*3)*1.4);
    person(57+t*2.7,125,snow,cos(t*2.4)*1.6);
    tree(19,135,51);tree(103,140,41);tree(337,132,58);tree(356,139,44);
    lamp(68,139);lamp(275,137);
  }
  function intervention(){
    const m=mobile,left=m?40:607,right=m?413:953,width=right-left;
    at(m?117:123,m?114:180,m?0.602:1,street);
    if(!m)words(tr('Time until the next bus','到站后需等待的时间'),left-25,46,24,snow,'left',true);
    for(let i=0;i<2;i++){
      const hue=i?cyan:blue, h=i?5:10, n=20/h;
      const y=m?338+i*98:218+i*166;
      const scale=m?5.4:10, peak=h*scale, titleY=y-scale*10-(m?15:23);
      const mean=y-peak/2;
      words(tr('Every '+h+' min',h+' 分钟一班'),left-18,titleY,m?18:20,hue,'left',true);
      const wait=tr('Avg. wait '+h/2+' min','平均等 '+h/2+' 分钟');
      words(wait,right,titleY,m?18:20,snow,'right',true);
      const key=right-c.measureText(wait).width-11;
      line([key-(m?20:25),titleY],[key,titleY],snow,1.8,[4,4]);
      const area=gradient([0,y-peak],[0,y],hue+'93',hue+'09');
      for(let j=0;j<=4;j++){
        const x=left+j*width/4;
        line([x,y-10*scale],[x,y],'#8db6ff3c',1);
        if(i)words(String(5*j),x,y+(m?19:20),m?16:17,mist);
      }
      for(let j=0;j<=2;j++){
        const yy=y-5*j*scale;
        line([left,yy],[right,yy],j?'#8db6ff31':'#829fd2',1);
        words(String(5*j),left-10,yy,16,mist,'right');
      }
      for(let j=0;j<n;j++){
        const x=left+j*width/n, next=x+width/n;
        shape([[x,y],[x,y-peak],[next,y]],area);
        line([x,y-peak],[next,y],hue,2.7);
        line([x,y],[x,y-peak],hue+'b1',1.3,[2,4]);
        oval(next,y,3.8,hue);
      }
      line([left,mean],[right,mean],snow+'d2',1.45,[4,5]);
      const x=left+width*p, point=(p===1)?y:y-peak*(1-frac(n*p));
      line([x,y-10*scale],[x,y],warm,1.5);
      glow(x,point,20,hue,'87');oval(x,point,5.6,snow,hue,2.4);
    }
    words(tr('Arrival time (min)','乘客到站时刻（分钟）'),(left+right)/2,m?481:434,m?17:18,mist);
  }

  function car(u,v,paint,roof){
    const a=u-34,b=v-14;
    tile(a-2,b+1,0,71,29,'#040c2399');
    block(a,b,4,68,28,12,roof,paint,paint);
    front(a,b+28,6,68,1.3,slate);
    const cabin=[pt(a+6,b+1,16),pt(a+15,b+4,27),pt(a+42,b+4,27),pt(a+56,b+1,16)];
    shape([cabin[2],pt(a+42,b+24,27),pt(a+56,b+27,16),cabin[3]],'#42729b',roof,1.1);
    shape([pt(a+6,b+27,16),pt(a+15,b+24,27),pt(a+42,b+24,27),pt(a+56,b+27,16)],'#152a55',paint,1.5);
    line(pt(a+28,b+24,27),pt(a+28,b+27,16),roof,2.4);
    tile(a+15,b+4,27,27,20,roof);
    for(let x of [13,54]){
      const [cx,cy]=pt(a+x,b+28,6);
      oval(cx,cy,6,ink,null,0,7);
      oval(cx+1,cy,3,pale);
    }
    end(a+68,b+9,7,10,5,ink);
    for(let i of [1,21]){
      end(a+68,b+i,10,6,3,snow);
      glow(...pt(a+68,b+i+3,11),14,'#ffe7bb','b0');
    }
    front(a,b+28,10,3,4,'#ff8366');
  }
  function miniature(i){
    const color=[blue,cyan,warm][i];
    glow(0,-11,110,color,'25');
    block(-67,-46,-12,134,92,11,slate,dark,side);
    block(-67,-46,-1,134,92,1.5,'#5274a6',color,color,color);
    if(i===0){
      tile(-67,-18,1,134,56,'#24416d');
      for(let j=0;j<7;j++)tile(-66+20*j,32,1,12,1.8,pale);
      tile(-67,-17,1,134,1.2,blue);
      tree(-44,-33,54);tree(-24,-27,36);
      lamp(42,-30,56);
      const position=16*(ease((p-.57)/.43)-ease((.32-p)/.32));
      bus(position,7,1,ease((p-.29)*12)*ease((.58-p)*12));
    }else if(i===1){
      tile(-67,22,1,134,24,'#1c355e');tile(-66,22,1,132,2,warm);
      tree(-49,-29,51);
      at(...pt(-11,-17),1.25,()=>shelter(0,0,cyan));
      person(-46+21*p,10,warm,sin(23*p)*1.3,1.38);
      person(-5,9,cyan,0,1.45);person(11,10,snow,0,1.28);
      const [x,y]=pt(48,0,50);
      line([x,y],[x,y+50],dark,4.5);line([x+1,y],[x+1,y+50],pale,2.5);
      oval(x+2,y,23,dark);
      oval(x,y,21,ink,cyan,2.5);
      for(let k=0;k<12;k++)oval(x+16.5*cos(k*pi/6),y+16.5*sin(k*pi/6),k%3?0.8:1.55,mist);
      line([x,y],[x-8,y+3],snow,2.5);
      line([x,y],[x+13*sin(2*pi*p),y-13*cos(2*pi*p)],warm,2.5);
      oval(x,y,2.5,snow);
    }else{
      tile(-67,-40,1,134,80,'#203459');
      for(let j=0;j<7;j++)tile(-67+20*j,-1,1,12,2,pale);
      lamp(35,-43,49);
      car(-30+24*ease((p-.29)/.68),-21,'#cb6657','#ffb77d');
      car(4+26*ease((p-.1)/.79),20,'#5771d9','#bed5ff');
    }
  }
  function verdict(x,y,ok,q,r=15){
    const color=ok?cyan:warm;
    const ring=clip((p-(ok?0.14:.53))/.24);
    if(ring>0&&ring<1){
      c.save();c.globalAlpha=.6*sin(ring*pi);
      oval(x,y,r+17*ring,null,color,1.8-1.2*ring);
      c.restore();
    }
    glow(x,y,36,color,'35');
    oval(x,y,r,ink,q===1?color:slate,1.9);
    if(q>0&&q<1){
      c.beginPath();c.arc(x,y,r,-pi/2,2*pi*q-pi/2);
      c.strokeStyle=color;c.lineWidth=2;c.stroke();
    }
    c.save();c.globalAlpha=.52+.48*ease(q*2);
    const point=(u,v)=>[x+u*r,y+v*r];
    if(ok){
      line(point(-.45,0),point(-.12,.32),color,2.5);
      line(point(-.12,.32),point(.5,-.35),color,2.5);
    }else{
      line(point(-.35,-.35),point(.35,.35),color,2.4);
      line(point(-.35,.35),point(.35,-.35),color,2.4);
    }
    c.restore();
  }
  function audit(){
    const m=mobile;
    const nodes=[
      [tr('Bus interval','发车间隔'),tr('10 → 5 min','10 → 5 分钟')],
      [tr('Average wait','平均等待'),tr('5 → 2.5 min','5 → 2.5 分钟')],
      [tr('Car traffic','道路车流'),tr('Down 50%?','减半？')]
    ];
    const checks=[
      [tr('Supported','有依据'),tr('Mean wait is half the interval.','平均等待时间是发车间隔的一半。')],
      [tr('Missing evidence','缺少依据'),tr('How many drivers switch to buses?','有多少驾车者会改乘公交？')]
    ];
    if(!m)words(tr('Which claims follow from the schedule?','从发车间隔能推出哪些结论？'),500,45,24,snow,'center',true);
    nodes.forEach(([name,detail],i)=>{
      const x=m?87:139+i*361,y=m?76+i*173:172,color=[blue,cyan,warm][i];
      const active=i?ease((p-.1-.39*(i-1))/.25):1;
      at(x,y,m?0.72:1.065,()=>miniature(i));
      const a=m?'left':'center';
      words(name,m?194:x,m?y-15:y+92,m?19:21,snow,a);
      words(detail,m?194:x,m?y+16:y+126,m?23:25,color,a,true);
      if(active>0&&active<1){
        c.save();c.globalAlpha=sin(active*pi);
        glow(x,y,105,color,'43');
        c.restore();
      }
    });
    checks.forEach(([name,reason],i)=>{
      const color=i?warm:cyan, q=ease((p-.39*i+.02)/.32);
      const x=m?87:319.5+361*i,y=m?159+i*173:167;
      const half=m?26:67, dash=i?[6,7]:[];
      const span=v=>m?[x,y+v]:[x+v,y];
      line(span(-half),span(half),slate,2,dash);
      line(span(-half),span((q*2-1)*half),color,2.65,dash);
      if(q>0&&q<1)oval(...span((q*2-1)*half),4.5,snow);
      const tip=span(half), arrow=q>.91?color:slate;
      for(let s of [-1,1])line(tip,m?[x+s*6,y+half-8]:[x+half-9,y+s*6],arrow,2.5);
      if(!m){
        line([x,y+18],[x,346],gradient([x,y+18],[x,346],color+'67',color+'09'),1.25,[2,6]);
        if(q===1)oval(...span(-half+frac(p*4)*(i?half:2*half)),3.7,snow);
        const down=ease((p-.14-i*.39)/.17);
        if(down>0&&down<1){
          const yy=y+18+(328-y)*down;
          glow(x,yy,17,color,'61');
          oval(x,yy,3.3,color);
        }
      }
      verdict(x,y,!i,q,m?12:16);
      const tx=m?124:x,ty=m?y-11:362,align=m?'left':'center';
      words(name,tx,ty,m?18:21,color,align,true);
      words(reason,tx,ty+(m?24:32),m?17:18.5,q>.6?snow:mist,align,false,m?302:338);
    });
  }
  // Benchmark results are independent of the street example above.
  // The final correlation is measured after scoring, not averaged from the others.
  function symbol(index){
    if(index===0){
      const pts=[[-19,8],[-1,-10],[18,8]];
      for(let j=0;j<2;j++)line(pts[j],pts[j+1],blue,2.4);
      for(const xy of pts)oval(...xy,5.6,ink,cyan,2.4);
    }else if(index===1){
      for(const y of [-13,0,13]){
        line([-18,y-1],[-14,y+3],cyan,2.5);
        line([-14,y+3],[-8,y-4],cyan,2.5);
        line([0,y],[18,y],blue,2.5);
      }
    }else{
      for(let i=0;i<2;i++){
        c.beginPath();c.arc(i?1:-1,0,16,-pi/2,pi/2,!i);
        c.strokeStyle=i?cyan:blue;c.lineWidth=7;c.stroke();
      }
    }
  }
  function agreement(){
    const m=mobile,left=m?36:376,right=m?404:940,axis=m?439:391;
    const project=r=>left+(right-left)*(r-.75)/.25;
    const rows=[
      [tr('Process (PM)','过程分（PM）'),tr('Causal support','因果关联的依据'),.812,.918],
      [tr('Rubric (RM)','量表分（RM）'),tr('Criteria covered','评分标准的覆盖程度'),.875,.921],
      [tr('Final score','综合分'),tr('50% PM + 50% RM','50% PM + 50% RM'),.833,.937]
    ];
    const ky=m?69:49, k1=m?34:529, k2=m?240:770;
    words(tr('Agreement with raters · Pearson r','与人工评分的一致性 · Pearson r'),m?220:49,m?30:ky,m?21:23,snow,m?'center':'left',true);
    oval(k1,ky,6.3,cyan);
    words(tr('PRISM vs. human','PRISM 与人工评分'),k1+16,ky,m?17:18,cyan,'left');
    line([k2,ky-10],[k2,ky+10],warm,3.8);
    words(tr('Human vs. human','人工评审之间'),k2+15,ky,m?17:18,warm,'left');
    line([m?28:49,m?94:85],[m?412:946,m?94:85],'#acc7ff42');
    for(let i=0;i<=5;i++){
      const v=.75+i*.05,x=project(v);
      if(!m) {
        for(let j=0;j<=3;j++) {
          const y=144+j*95;
          line([x,j?y-78:103],[x,j===3?axis:y-17],'#b0c9ff36',1,[3,5]);
        }
      }
      line([x,axis],[x,axis+5],mist);
      words(v.toFixed(2),x,axis+25,m?16:17,mist);
    }
    line([left,axis],[right,axis],mist,1.1);
    rows.forEach(([name,meaning,r1,r2],i)=>{
      const y=m?161+i*111:144+i*95, x1=project(r1),x2=project(r2),center=(x1+x2)/2;
      const t=clip((p-.27*i)/.34), q=ease(t*1.35), pulse=sin(pi*t);
      if(m){
        words(name,28,y-40,18,snow,'left',true);
        words(meaning,410,y-40,17,mist,'right');
        for(let j=0;j<6;j++){
          const x=project(.75+j*.05);
          if(x<x1-70||x>x2+66||x>x1&&x<x2)
            line([x,y-13],[x,y+13],'#b0c9ff32',1.2);
        }
      }else{
        at(71,y,1,()=>symbol(i));
        words(name,122,y-13,21,snow,'left',true);
        words(meaning,122,y+15,18,mist,'left');
      }
      const h=m?10:14;
      const before=x1-(m?71:82),after=x2+(m?68:79);
      if(before>left)line([left,y],[before,y],'#4c6993',1.4);
      if(after<right)line([after,y],[right,y],'#4c6993',1.4);
      line([x1,y],[x2,y],gradient([x1,y],[x2,y],cyan+'64',blue+'33',warm+'66'),h);
      const end=x1+(x2-x1)*q;
      line([x1,y],[end,y],gradient([x1,y],[x2,y],cyan,blue,warm),3.2);
      if(q>0&&q<1){
        glow(end,y,22,snow,'6f');
        oval(end,y,3.8,snow);
      }
      glow(x1,y,22+10*pulse,cyan,'59');
      glow(x2,y,18+10*pulse,warm,'40');
      oval(x1,y,7.7,cyan,ink,1.7);
      oval(x1-1.6,y-2,2,snow);
      line([x2,y-13],[x2,y+13],warm,4.2);
      words(r1.toFixed(3),x1-16,y,m?18:21,cyan,'right',true);
      words(r2.toFixed(3),x2+13,y,m?18:21,warm,'left',true);
      // Mark the measured gap below each pair; no interpolation of the published r values.
      const yy=y+(m?26:29),gap=r2-r1,half=m?44:49;
      if(x2-x1>2*half+7){
        for(const [x,dir] of [[x1,-1],[x2,1]]){
          line([x,yy-6],[x,yy],slate,1.4);
          line([x,yy],[center+dir*half,yy],slate,1.4);
        }
      }
      words(tr('Gap ','相差 ')+gap.toFixed(3),center,yy,m?16:17,q>.75?snow:mist);
    });
  }
  window.paintStudy=function(ctx,step,progress,chinese,compact){
    c=ctx; p=clip(progress); zh=chinese; mobile=compact;
    c.lineJoin='round'; c.lineCap='round';
    [intervention,audit,agreement][step]();
  };
})();
