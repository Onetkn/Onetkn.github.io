/* WorkBench. An illustrative office task, replayed from absolute time. */
(() => {
  const bg='#09132e', snow='#f2f7ff', mist='#b7caeb', blue='#9eafff', cyan='#58e3ff', warm='#ffaf7a';
  const {PI,sin,cos,min,max}=Math;
  const unit=t=>min(1,max(0,t));
  let c,p,zh,m;
  const tr=(en,cn)=>zh?cn:en;
  const ramp=(a,b)=>{const t=unit((p-a)/(b-a));return t*t*(3-2*t)};
  const mix=(a,b,t)=>a+(b-a)*t;
  function text(s,x,y,size,color=snow,weight=400,align='center',limit=980){
    c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';
    c.font=weight+' '+size+'px Arial,"PingFang SC","Microsoft YaHei",sans-serif';
    c.fillText(s,x,y,limit);
  }
  function at(x,y,k,fn,alpha=1,angle=0){
    c.save();c.translate(x,y);c.rotate(angle);c.scale(k,k);c.globalAlpha*=alpha;fn();c.restore();
  }
  function grad(x,y,u,v,...colors){
    const g=c.createLinearGradient(x,y,u,v);
    colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s));return g;
  }
  function paint(fill,edge,w=1){
    if(fill){c.fillStyle=fill;c.fill()}
    if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke()}
  }
  function box(x,y,w,h,r,fill,edge,lw){
    c.beginPath();c.roundRect(x,y,w,h,r);paint(fill,edge,lw);
  }
  function ring(x,y,r,fill,edge,lw,ry=r){
    c.beginPath();c.ellipse(x,y,r,ry,0,0,PI*2);paint(fill,edge,lw);
  }
  function path(a,edge,w=1,fill){
    c.beginPath();c.moveTo(...a[0]);a.slice(1).forEach(pt=>c.lineTo(...pt));
    if(fill)c.closePath();paint(fill,edge,w);
  }
  function glow(x,y,r,color,v='56'){
    const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color+v);g.addColorStop(1,color+'00');
    c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
  }
  function mark(x,y,size,ok,color=ok?cyan:warm){
    at(x,y,size/10,()=>{
      if(ok)path([[-8,0],[-2,6],[9,-6]],color,3.2);
      else for(let j of [-1,1])path([[-6,6*j],[6,-6*j]],color,3.2);
    });
  }
  function dot(x,y,color,r=5){
    glow(x,y,r*5,color,'85');ring(x,y,r,color);ring(x,y,r*.54,snow);
  }
  function pin(x,y,scale){
    at(x,y,scale,()=>{
      ring(0,0,7,'#08132f','#719acb',1.2,5.4);
      box(-4,-30,9,33,5,'#081b41a8');
      box(-5,-33,9,34,5,grad(0,-32,0,0,'#eaf6ff','#7297cb','#d0edff','#7692c1'),'#0c2145');
      box(-3,-29,2.1,26,1,'#f1ffffad');
    });
  }
  // Layered paper and metal rings shared by both calendar views.
  function book(w,h,head,accent,k=1){
    box(1,10,w,h,12,'#040c23b3');
    for(let i=3;i>0;i--)box(-i*1.1,i*2.7,w,h,10,'#22355d','#55729b',1.4);
    box(0,0,w,h,10,grad(0,0,w,h,'#233e70','#142b54','#112141'),'#779dd1',1.4);
    box(0,0,w,head,8,grad(0,0,w,head,'#4062a3','#305188','#213e78'));
    box(0,head-6,w,6,0,'#284984');
    path([[1,head],[w-1,head]],accent,1.3);
    const count=k===1?10:4;
    for(let i=0;i<count;i++)pin(w*(i+.58)/(count+.16),k*17,k);
  }
  function face(x,y,k,i){
    at(x,y,k,()=>{
      const skin=i?'#bb775d':'#f6c68b',hair=i?'#211d37':'#342442';
      ring(0,0,27,bg);ring(0,0,24,i?'#ffa876':'#8bdcff',snow,1.3);
      c.save();c.clip();
      ring(0,-5,13,hair,null,1,i?13:15);
      if(!i)box(-13,-6,26,19,6,hair);
      ring(0,23,20,i?'#344d9a':'#187794',null,1,14);
      box(-4,1,8,13,4,skin);ring(0,-3,10,skin,null,1,12);
      if(i)for(let j=-2;j<=2;j++)ring(j*4,-13+j*j,5,hair);
      else path([[-11,-2],[-12,-11],[-3,-17],[7,-14],[12,-5],[4,-9]],null,1,hair);
      for(let j of [-1,1])ring(4*j,-2,1.05,bg);
      path([[-2,3],[0,4],[2,3]],'#853a3f',1.1);c.restore();
    });
  }
  // The letter slides up out of its envelope. Orange is reserved for 11:00.
  function mail(x,y,k,wrong,open=1,alpha=1,angle=0){
    const col=wrong?warm:cyan,light=wrong?'#ffcd97':'#b0efff',shade=wrong?'#a34649':'#27539e';
    at(x,y,k,()=>{
      glow(0,3,102,col,'30');
      ring(2,54,67,'#030b2570',null,1,8);
      const top=-19-39*open;
      path([[-65,-18],[-6,top],[6,top],[65,-18],[65,48],[-65,48]],col,1.6,
        grad(0,top,0,28,shade,'#172344'));
      if(open>0) {
        c.save();c.beginPath();c.rect(-58,-53,116,68);c.clip();
        const r=15-62*open;
        box(-54,r,108,66,4,grad(-54,r,50,r+55,snow,light),'#fff',1.3);
        box(-40,r+10,22,3,1,shade);box(-13,r+10,52,3,1,shade+'7a');
        text(wrong?'11:00':'10:00',0,r+32,27,bg,700);
        c.restore();
      }
      path([[-65,-18],[12,27],[-65,48]],light,1.4,grad(-65,-10,-15,38,light,shade));
      path([[65,-18],[-12,27],[65,48]],light,1.4,grad(65,-10,15,38,col,shade));
      path([[-65,48],[-9,12],[9,12],[65,48]],light,1.3,grad(0,10,0,48,light,col,shade));
      if(open<1)path([[-65,-18],[0,22-38*open],[65,-18]],light,1.2,grad(0,-20,0,20,light,col));
    },alpha,angle);
  }
  function smallBook(x,y,k,wrong=false,tue=false,alpha=1){
    const color=wrong?warm:tue?blue:cyan;
    at(x,y,k,()=>{
      glow(0,0,108,color,'25');
      at(-67,-48,1,()=>book(134,93,40,color,.63));
      text(tue?tr('Tue','周二'):tr('Wed','周三'),0,-24,23,snow,700);
      text(wrong?'11:00':'10:00',0,19,32,color,700);
    },alpha);
  }
  function planner(){
    const move=ramp(.43,.64), attendees=ramp(.22,.31), start=ramp(.02,.13);
    const fill=move>.67?cyan:blue;
    book(500,324,66,blue);
    for(let i=0;i<2;i++){
      const x=181+i*210;
      text(i?tr('Wednesday','星期三'):tr('Tuesday','星期二'),x,41,23,i?cyan:snow,700);
    }
    for(let i of [76,286])path([[i,67],[i,323]],'#8aadf568',1.3);
    for(let i=0;i<3;i++){
      const y=70+i*84;
      text(['09:00','10:00','11:00'][i],37,y+40,19.5,i===1?snow:mist,i===1?700:400);
      if(i>0)path([[1,y],[499,y]],'#7596d47f',1);
      c.setLineDash([3,5]);path([[77,y+42],[499,y+42]],'#7596d440');c.setLineDash([]);
    }
    // Quiet neighboring entries keep the time axis grounded during the move.
    for(let [x,y,w] of [[295,81,132],[85,249,110]]){
      box(x,y,195,36,5,'#405e944e');box(x,y,4,36,1,'#7699db');
      box(x+13,y+10,w,4,2,'#5478ae');box(x+13,y+20,w*.6,4,2,'#486998');
    }
    c.setLineDash([5,6]);
    box(294,160,194,71,7,'#58e3ff08','#58e3ffac',1.7);
    if(move>0)box(84,160,194,71,7,null,'#9eafff77',1.6);
    c.setLineDash([]);
    if(move<.82)at(391,195,1,()=>{
      text(tr('New slot','新时段'),0,0,20,cyan);
    },1-ramp(.42,.52));
    const x=181+move*210,y=195-21*sin(PI*move);
    const lift=sin(PI*move);
    at(x,y,1+.046*lift,()=>{
      glow(0,0,155,fill,'40');
      box(-97, -31+7*lift,194,72,8,'#0715338a');
      box(-97,-36,194,72,8,grad(-96,0,90,50,fill,move>.67?'#9df4fb':'#ced8ff'),snow,1.4);
      text(tr('Design review','设计评审'),0,-14,22,bg,700);
      text('10:00',-38,15,20,bg,700);
      if(attendees>0)for(let i of [0,1])face(22+i*27,15,.53*attendees,i);
      if(start>0&&move===0)at(0,0,1,()=>{
        box(-103,-42,206,84,11,null,cyan,2.3);
      },.65+.28*sin(p*28));
    });
  }
  function task(){
    const sent=ramp(.66,.875), land=ramp(.84,.9);
    const tx=m?40:590,ty=m?291:92,gap=m?54:92;
    at(m?37:38,m?23:66,m?.73:1,planner);
    const calls=[
      [tr('Find the review','查找设计评审'),tr('Tue 10:00','周二 10:00'),.0,.16],
      [tr('Read attendees','读取参会人'),tr('2 people','2 人'),.19,.35],
      [tr('Move the review','调整评审时间'),tr('Wed 10:00','周三 10:00'),.39,.64],
      [tr('Send notice','发送通知'),tr('1 group email','1 封群发邮件'),.68,.88]
    ];
    path([[tx,ty],[tx,ty+3*gap]],'#49648f',2.4);
    const t=ramp(.1,.23)+ramp(.3,.48)+ramp(.58,.73);
    path([[tx,ty],[tx,ty+t*gap]],cyan,2.5);
    dot(tx,ty+t*gap,cyan);
    calls.forEach(([label,value,a,b],i)=>{
      const y=ty+i*gap,active=p>=a&&p<b,done=p>=b;
      const color=done||active?cyan:mist;
      if(active)glow(tx,y,39,cyan,'6b');
      ring(tx,y,16.5,done?cyan:bg,color,1.7);
      if(done)mark(tx,y,10,true,bg);
      else text(String(i+1),tx,y+1,19,color,700);
      if(active){
        c.beginPath();c.arc(tx,y,21.5,-PI/2,-PI/2+ramp(a,b)*PI*2);paint(null,cyan,2);
      }
      text(label,tx+32,y+(m?0:-14),m?20:24,active?snow:done?snow:mist,700,'left',m?185:270);
      text(value,m?412:tx+32,y+(m?0:16),m?18:21,active||done?cyan:blue,400,m?'right':'left',m?135:185);
      if(!m&&i===1){face(891,y,.91,0);face(932,y,.91,1)}
      if(!m&&i===2)smallBook(913,y,.51);
      if(!m&&i===0)smallBook(913,y,.51,false,true);
    });
    if(!m||sent>0){
      // Keep the flight between the columns on a phone and below the labels on desktop.
      const rise=unit((sent-.78)/.22);
      const x=m?mix(311,261,unit(sent*4))-14*unit((sent-.91)/.09):mix(477,913,unit((sent-.33)/.66));
      const y=m?mix(205,454,sent):mix(327,426,unit(sent*3))-58*rise;
      const flight=sin(sent*PI);
      if(sent>0&&sent<1)for(let i=-1;i<=1;i++){
        const d=9*i;
        if(m)path([[x+d,y-28],[x+d,y-43-i*6]],cyan+'bb',1.7);
        else if(sent>.45)path([[x-40,y+d],[x-60-i*8,y+d]],cyan+'bb',1.7);
      }
      if(sent===0)mail(913,368,.53,false,0,.4);
      else mail(x,y,m?.425:.54-.08*flight,false,ramp(.72,.82),.4+.6*ramp(.66,.71),-.14*flight);
      if(land>0)at(m?270:947,m?470:388,land*(m?.77:1),()=>{
        ring(0,0,13,bg,cyan,2);mark(0,0,7.3,true);
      });
    }
  }
  // Follow the same elbow path in both directions when rolling back the edit.
  function cable(points,col,t,arrow=true,dashed=false){
    const lens=points.slice(1).map(([x,y],i)=>Math.hypot(x-points[i][0],y-points[i][1]));
    let remaining=lens.reduce((a,b)=>a+b,0)*unit(t);
    if(dashed)c.setLineDash([5,6]);
    path(points,col+'61',2);
    let at=points[0];
    for(let i=0;i<lens.length&&remaining>0;i++){
      const a=points[i],b=points[i+1],f=unit(remaining/lens[i]);
      at=[mix(a[0],b[0],f),mix(a[1],b[1],f)];
      path([a,at],col,2.4);remaining-=lens[i];
    }
    c.setLineDash([]);
    if(t>0&&t<1)dot(...at,col,5);
    const [x,y]=points[points.length-1];
    if(arrow)path([[x-8,y-5],[x,y],[x-8,y+5]],t===1?col:col+'99',2);
  }
  function checkpoint(x,y,k,t){
    at(x,y,k,()=>{
      glow(0,0,66,cyan,'42');
      ring(0,0,40,bg,blue,1.3);
      for(let i=0;i<32;i++){
        const a=i*PI/16,rad=i%4?35:32;
        path([[cos(a)*rad,sin(a)*rad],[cos(a)*38,sin(a)*38]],'#8eaaff99',1.3);
      }
      at(0,0,1,()=>{
        c.beginPath();c.arc(0,0,24,-2.62,2.59);paint(null,cyan,3);
        path([[-20,-23],[-22,-11],[-10,-14]],cyan,3);
      },1,-2*PI*t);
      path([[0,-14],[0,0],[10,5]],snow,3);ring(0,0,3,snow);
      if(t>0&&t<1)ring(0,0,40+t*23,null,cyan+'90',2);
    });
  }
  function repair(){
    const a=m?68:94,b=m?218:266,s=m?364:424,y=m?54:223;
    const u=m?158:650,v=m?343:875,top=m?237:119,low=m?409:341;
    const k=m?.66:.97,fork=m?40:515;
    const fail=ramp(.06,.18),back=ramp(.33,.51),redo=ramp(.52,.67),sent=ramp(.65,.815);
    if(!m){
      text(tr('Keep both lookups','保留两次有效查询'),212,66,25,cyan,700);
      path([[50,105],[50,93],[368,93],[368,105]],cyan+'90',1.7);
    }
    cable([[a+64*k,y],[b-58*k,y]],cyan,1);
    cable([[b+55*k,y],[s-47*k,y]],cyan,1);
    if(m){
      cable([[s+29,y],[407,y],[407,140],[fork,140],[fork,top]],blue,1,false);
      box(133,128,176,24,0,'#112553');
      text(tr('Keep calls 1 and 2','保留前两次调用'),221,140,17,cyan,700);
    }
    const split=m?top:y,lead=m?[[fork,top]]:[[s+48,y],[fork,y],[fork,top]];
    cable([...lead,[u-79*k,top]],warm,fail*(1-back));
    cable([[fork,split],[fork,low],[u-79*k,low]],cyan,redo);
    ring(fork,split,5,snow,bg,1.5);
    smallBook(a-6,y,k*.86,false,true);
    at(a+42*k,y+36*k,.81*k,()=>{
      path([[12,12],[30,30]],bg,13);path([[12,12],[30,30]],'#a7c7ff',8);
      ring(0,0,22,'#1c355ce0',snow,3);
      c.beginPath();c.arc(0,0,15,PI,1.42*PI);paint(null,cyan,2.5);
    });
    face(b-23*k,y,1.42*k,0);face(b+23*k,y,1.42*k,1);
    checkpoint(s,y,k,back);
    const under=y+(m?51:82);
    text(tr('Find review','查找评审'),a,under,m?17:21,snow,700);
    text(tr('Read attendees','读取参会人'),b,under,m?17:21,snow,700);
    text(back===0?tr('Snapshot','环境快照'):back<1?tr('Restoring','正在还原'):tr('Restored','已还原'),s,under,m?17:21,cyan,700);
    if(!m)text(tr('Requested time  ·  Wed 10:00','目标时间  ·  周三 10:00'),214,368,21,mist);
    const branch=(bad,mid,progress)=>{
      const col=bad?warm:cyan,opacity=.39+.61*progress;
      const title=bad?tr('First error','首个错误动作'):tr('Replay','重新执行');
      const sub=bad?tr('Skip notice','跳过发送'):tr('Send once','发送一次');
      const ht=mid-(m?64:88);
      text(title,u,ht,m?19:23,bad?warm:redo>0?cyan:mist,700);
      text(sub,v,ht,m?19:23,bad?mist:sent>0?cyan:mist,700);
      if(!m)path([[u+76,ht],[v-78,ht]],col+'75',1.5);
      const bounce=sin(PI*progress);
      smallBook(u,mid-bounce*7,k*(1+.08*bounce),bad,false,opacity);
      const extent=bad?0:sent;
      cable([[u+79*k,mid],[v-80*k,mid]],bad?mist:cyan,extent,!bad,bad);
      if(bad){
        const cross=ramp(.16,.23);
        mail(v,mid,k*.92,true,0,.4);
        at(v,mid,k,()=>{
          path([[-53,48],[53,-48]],bg,9);
          path([[-53,48],[53,-48]],warm,4.7);
        },cross);
      }else mail(v,mid-10*sin(PI*sent),k*.92,false,sent,.34+.66*sent);
      const capY=mid+(m?53:80);
      text(bad?tr('Wrong time','时间错误'):tr('Correct time','时间正确'),u,capY,m?18:22,col,700);
      text(bad?tr('0 sent','已发送 0 封'):tr(sent===1?'1 sent':'0 sent',sent===1?'已发送 1 封':'已发送 0 封'),v,capY,m?18:22,sent===1&&!bad?cyan:mist,700);
      if(progress>0)at(u+62*k,mid+38*k,progress*k,()=>{
        ring(0,0,18,bg,col,2);mark(0,0,10,!bad);
      });
    };
    branch(true,top,fail);branch(false,low,redo);
  }
  function verdict(x,y,ok,t,k){
    const col=ok?cyan:warm;
    at(x,y,k,()=>{
      glow(0,-9,80,col,t===1?'43':'18');
      ring(0,-9,38,bg,'#3b527b',2);
      ring(0,-9,31,null,'#3b527b',1.2);
      for(let i=0;i<24;i++){
        const a=i*PI/12,l=i%3?43:48;
        path([[cos(a)*41,-9+sin(a)*41],[cos(a)*l,-9+sin(a)*l]],i/24<t?col:'#4a6594',1.7);
      }
      if(t>0){
        c.beginPath();c.arc(0,-9,38,-PI/2,-PI/2+2*PI*t);paint(null,col,3);
        at(0,-9,t,()=>mark(0,0,19,ok));
      }else text('···',0,-8,31,mist,700);
      text(t===1?(ok?tr('Pass','通过'):tr('Fail','失败')):tr('Checking','验证中'),0,58,25,t===1?col:mist,700);
    });
  }
  function audit(){
    const cal=m?78:207,mailX=m?241:555,result=m?382:861,k=m?.73:1;
    const w=m?440:1000,head=m?34:36,first=m?150:147,last=m?371:339;
    const state=ramp(.02,.23),one=ramp(.25,.42),extra=ramp(.43,.58),two=ramp(.57,.72);
    const accept=ramp(.41,.52),reject=ramp(.70,.81);
    text(tr(m?'Calendar':'Final calendar','日历终态'),cal,head,m?19:24,snow,700);
    text(tr('Sent notices','已发送的通知'),mailX,head,m?19:24,snow,700);
    text(tr('Verdict','判定'),result,head,m?19:24,snow,700);
    const div=m?57:62;
    path([[22,div],[w-22,div]],'#769ad261',1.5);
    path([[22,246],[w-22,246]],'#769ad261',1.5);
    for(let i=0;i<2;i++){
      const y=i?last:first,mt=i?two:one,done=i?reject:accept;
      const cap=y+(m?68:74);
      if(!m){
        text(i?'B':'A',55,y,29,blue,700);
        path([[89,y-41],[89,y+41]],'#769ad266',1.6);
      }else text(i?'B':'A',23,y-62,17,blue,700);
      smallBook(cal,y-6,k,false,false,.6+.4*state);
      if(!m){
        const reach=i?174:91;
        cable([[cal+91,y-4],[mailX-reach,y-4]],cyan,state);
        cable([[mailX+reach,y-4],[result-66,y-4]],i?warm:cyan,done);
      }
      const dx=m?43:91;
      if(i){
        mail(mailX-dx,y-6-12*sin(extra*PI),m?.58:.93,true,extra,.44+.56*extra);
        path([[mailX-(m?4:18),y-6],[mailX+(m?4:18),y-6]],mist,1.6);
        if(!m)path([[mailX+10,y-11],[mailX+18,y-6],[mailX+10,y-1]],mist,1.6);
      }
      mail(mailX+i*dx,y-6-12*sin(mt*PI),i?(m?.58:.93):k,false,mt,.46+.54*mt);
      verdict(result,y,i===0,done,m?.78:1);
      const size=m?17:21;
      function check(x,label,t,pass){
        const col=t<1?mist:pass?cyan:warm;
        c.font='700 '+size+'px Arial,"PingFang SC","Microsoft YaHei",sans-serif';
        const len=c.measureText(label).width,offset=m?12:15;
        if(t===1)mark(x-len/2-offset+3,cap,m?7.2:9,pass);
        text(label,x+offset-3,cap,size,col,700);
      }
      check(cal,tr('Matches','终态一致'),state,true);
      check(mailX,i?tr('Extra notice','多发一封'):tr('One notice','仅发一封'),i?extra:one,!i);
    }
  }
  window.paintStudy=(ctx,step,progress,chinese,mobile)=>{
    c=ctx;p=progress;zh=chinese;m=mobile;
    c.lineJoin='round';c.lineCap='round';
    [task,repair,audit][step]();
  };
})();
