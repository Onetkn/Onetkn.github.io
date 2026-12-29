/* Fail2Learn · The programs and predictions in chapters 1–2 are illustrative.
   The final chapter uses the three-seed main-test results in stage2/REPORT.md. */
(() => {
  const ink='#eef6ff', cyan='#51e3ff', warm='#ffaf78', lavender='#a6afff',
        muted='#b9cdf2', paper='#0b1939', grid='#b5cffc39', faint='#a4c4fa22';
  const {min,max,sin,PI}=Math;
  const clip=x=>max(0,min(1,x));
  const ease=x=>(x=clip(x),x*x*(3-2*x));
  const mix=(a,b,t)=>a+(b-a)*t;
  const alpha=(col,k)=>col+Math.round(255*clip(k)).toString(16).padStart(2,'0');
  const inputs=[2,1,3,5,4];
  const traces=[false,true].map(inclusive=>{
    const a=[10];
    for(const x of inputs) a.push(a[a.length-1]+((inclusive?x<=3:x<3)?x:-x));
    return a;
  });
  let c,p,zh,m;
  const tr=(en,cn)=>zh?cn:en;
  function text(s,x,y,size,color=ink,weight=400,align='center',mono=false) {
    const face=mono?'Consolas,"Liberation Mono",Menlo,monospace':'Arial,"PingFang SC","Microsoft YaHei",sans-serif';
    c.font=weight+' '+size+'px '+face;
    c.textAlign=align; c.textBaseline='middle'; c.fillStyle=color;
    c.fillText(s,x,y);
  }
  function finish(fill,col,w=1){
    if(fill){c.fillStyle=fill;c.fill();}
    if(col){c.lineWidth=w;c.strokeStyle=col;c.stroke();}
  }
  function line(x,y,a,b,col,w=1,dash=[]){
    c.beginPath(); c.moveTo(x,y); c.lineTo(a,b); c.setLineDash(dash);
    finish(null,col,w); c.setLineDash([]);
  }
  function circle(x,y,r,fill,col,w){
    c.beginPath(); c.arc(x,y,r,0,PI*2); finish(fill,col,w);
  }
  function rect(x,y,w,h,fill) {c.fillStyle=fill;c.fillRect(x,y,w,h);}
  function grad(x,y,a,b,...colors){
    const g=c.createLinearGradient(x,y,a,b);
    colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));
    return g;
  }
  function glow(x,y,r,col,a){
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,alpha(col,a));g.addColorStop(.4,alpha(col,a*.4));g.addColorStop(1,col+'00');
    rect(x-r,y-r,2*r,2*r,g);
  }
  function dot(x,y,r,col,diamond=false) {
    c.save(); c.translate(x,y);
    if(diamond) {
      c.rotate(PI/4);const d=r*.86;
      rect(-d-1,-d-1,2*d+2,2*d+2,paper);rect(-d,-d,2*d,2*d,col);
    }else circle(0,0,r,col,paper,1.5);
    circle(-.15*r,-.24*r,r*.37,ink+'a0');
    c.restore();
  }

  // A single code diff, two executions. Slow down at the equality test.
  function programs(){
    const times=[.035,.188,.345,.599,.75,.91];
    let i=0;
    while(i<5&&p>=times[i+1]) i++;
    const t=i===5?1:clip((p-times[i])/(times[i+1]-times[i]));
    const move=ease((t-.35)/.56);
    const cursor=i===5?5:i+move;
    const active=min(i,4), x=inputs[active];
    const split=active===2;
    const head=m?22:43, left=m?18:30,right=m?418:412;
    const top=m?55:99, dy=m?24:42, size=m?18.8:21.5, start=m?75:91;
    const y=n=>top+n*dy;
    const cell=size*.60;
    const a=warm,b=cyan,kw='#dfacff',nums='#ffda91';
    const focus=p<times[0]?0:(i===5?7:t<.16?1:t<.40?2:t<.77?4:7);
    text(tr('Python · two versions of line 3','Python · 第 3 行的两种写法'),left,head,m?18:20,ink,700,'left');
    text(p<times[0]?'s = 10':i===5?tr('5 steps','5 轮结束'):'x = '+x,right,head,m?18:22,split?nums:muted,600,'right');
    line(left,head+(m?17:28),right,head+(m?17:28),grid);
    line(start-14,y(0)-dy*.42,start-14,y(7)+dy*.42,grid);
    for(let n=0;n<8;n++){
      const cond=n===2||n===3,col=n===2?a:b;
      const reading=focus===2?cond:focus===4?((x<=3&&n===4)||(x>=3&&n===6)):focus===n;
      const tint=cond?col:reading?ink:muted;
      const highlight=cond?(reading ? .23 : .105):reading ? .093 : 0;
      if(highlight){
        const yy=y(n)-dy*.47;
        rect(left,yy,right-left,.94*dy,grad(left,0,right,0,alpha(tint,highlight),alpha(tint,highlight*.5),tint+'00'));
        rect(left,yy,reading?3:1.6,.94*dy,alpha(tint,reading ? .95 : .53));
      }
      if(cond)dot(start-2,y(n),m?6.7:8,col,n===3);
      text(n<2?n+1:cond?3:n,left+(m?21:23),y(n),m?15:17,cond?col:reading?ink:'#95abd3');
      if(n>1)line(start+1.5*cell,y(n)-dy*.5,start+1.5*cell,y(n)+dy*.5,grid);
      if(n===4||n===6)line(start+5.5*cell,y(n)-dy*.47,start+5.5*cell,y(n)+dy*.47,grid);
    }
    function code(row,offset,...tokens) {
      let x=start+offset*cell;
      for(const token of tokens){
        const [s,color,weight]=typeof token==='string'?[token,ink]:token;
        text(s,x,y(row),size,color,weight||400,'left',true);
        x+=cell*s.length;
      }
    }
    code(0,0,'s ',['= ',lavender],['10',nums]);
    code(1,0,['for ',kw],'x ',['in ',kw],'[');
    for(let k=0;k<5;k++){
      const pos=10+k*3,xx=start+cell*(pos+.5),yy=y(1);
      const lit=k===active&&i<5&&p>=times[0];
      if(lit){
        glow(xx,yy,dy*.85,nums,.35);
        line(xx-.57*cell,yy+size*.51,xx+.57*cell,yy+size*.51,nums,2.4);
      }
      code(1,pos,[String(inputs[k]),lit?ink:nums,lit?700:400],k===4?']':',');
    }
    for(let k=0;k<2;k++){
      const color=k?b:a, op=k?'<=':'<',n=k+2, l=start+9*cell;
      rect(l-3,y(n)-size*.56,cell*op.length+6,size*1.12,color+'2a');
      code(n,4,['if ',kw],'x ',[op,color,700],[' 3',nums],':');
      const result=k?x<=3:x<3;
      if(p>=times[0]&&i<5)text(result?'True':'False',right-2,y(n),m?16:19,color,600,'right',true);
    }
    code(4,8,'s ',['+= ',cyan],'x');
    code(5,4,['else',kw],':');
    code(6,8,'s ',['-= ',warm],'x');
    code(7,4,['print',cyan],'(s)');
    if(!m)line(439,40,439,419,grid);

    const row=m?263:head;
    text(tr('Running total','累加值')+'  s',m?18:466,row,m?18:22,ink,700,'left');
    for(let k=0;k<2;k++){
      const x=m?206+k*111:722+k*132,col=k?b:a;
      line(x-11,row,x+11,row,col,2.5);
      dot(x,row,6,col,k);
      text(k?'x <= 3':'x < 3',x+18,row,m?17:19,col,600,'left',true);
    }
    const l=m?51:513,r=m?399:940,base=m?448:379, per=m?8.2:16.5;
    const X=j=>mix(l,r,j/5),Y=v=>base-per*v;
    const band=m?23:34;
    const strength=split ? .15 : .06;
    rect(X(3)-band,Y(18),band*2,base-Y(18),grad(0,Y(18),0,base,alpha(nums,strength),nums+'03'));
    for(let j=0;j<=5;j++){
      const xx=X(j), flag=j===3;
      line(xx,Y(18),xx,base,flag?nums+'76':grid,1,[3,5]);
      text(j?'x='+inputs[j-1]:tr('Start','初值'),xx,base+(m?25:31),m?16:18,flag?nums:muted,flag?700:400);
    }
    for(let v=0;v<=15;v+=5){
      line(l-6,Y(v),r+9,Y(v),v?grid:muted+'a0');
      text(v,l-13,Y(v),m?14:16,muted,400,'right');
    }
    // A widening ribbon is the exact numerical gap between the two runs.
    c.save();c.beginPath();c.rect(l-10,Y(19),X(cursor)-l+10,base-Y(19));c.clip();
    c.beginPath();c.moveTo(X(2),Y(13));
    for(let j=3;j<=5;j++)c.lineTo(X(j),Y(traces[1][j]));
    for(let j=5;j>=2;j--)c.lineTo(X(j),Y(traces[0][j]));
    c.closePath();
    finish(grad(X(2),Y(13),X(5),Y(4),cyan+'3e',lavender+'28',warm+'28'));
    c.restore();
    for(let k=0;k<2;k++){
      const values=traces[k],col=k?b:a;
      for(let j=k?3:1;j<=5;j++){
        const color=j<=2?ink:col;
        const x1=X(j-1),x2=X(j),y1=Y(values[j-1]),y2=Y(values[j]);
        const q=clip(cursor-j+1);
        line(x1,y1,x2,y2,alpha(color,.35),1.85,[4,5]);
        if(q>0) {
          line(x1,y1,mix(x1,x2,q),mix(y1,y2,q),alpha(color,.13),8);
          line(x1,y1,mix(x1,x2,q),mix(y1,y2,q),color,3.2);
        }
        if(q>0&&q<1){
          const xx=mix(x1,x2,q),yy=mix(y1,y2,q);
          glow(xx,yy,23,color,.73);circle(xx,yy,4.2,ink);
        }
      }
      for(let j=k?3:0;j<=5;j++){
        const color=j<=2?ink:col,xx=X(j),yy=Y(values[j]);
        const reveal=ease((cursor-j+.20)*5);
        const pulse=clip(1-Math.abs(cursor-j)*2.3);
        if(pulse)glow(xx,yy,30+5*sin(37*p),color,.6*pulse);
        if(j>0&&cursor<j-.2) circle(xx,yy,4.8,paper,alpha(color,.6),1.45);
        else dot(xx,yy,(m?5.7:7)+1.5*pulse,color,j>2&&k===1);
        const off=j===5?(m?14:19):0;
        const dir=j<3||k?-1:1;
        text(values[j],xx+off,yy+(off?0:dir*(m?18:23)),m?17:21,alpha(color,j===0?1:.64+.36*reveal),700,off?'left':'center');
      }
    }
    if(!m){
      const t=ease((p-.39)/.12);
      for(const k of [0,1]){
        const cy=Y(13)+(k?-1:1)*56;
        text(k?'+3':'−3',X(2)+32,cy,20,alpha(k?b:a,.43+.57*t),700);
      }
    }
  }

  function mark(x,y,ok,col,r){
    if(ok){
      line(x-r,y-.05*r,x-.23*r,y+.7*r,col,2.4);
      line(x-.23*r,y+.7*r,x+r,y-.74*r,col,2.4);
    }else{
      const k=r*.74;
      line(x-k,y-k,x+k,y+k,col,2.4);line(x-k,y+k,x+k,y-k,col,2.4);
    }
  }

  // State agreement (node outlines) and increment agreement (edges)
  // are intentionally evaluated independently, always against the strict run.
  function feedback(){
    const runs=[traces[0],[10,12,13,16,11,7],[10,12,13,16,5,2]];
    const times=[.14,.23,.32,.45,.65,.87];
    const l=m?72:164,r=m?349:790, reward=m?403:914;
    const X=i=>mix(l,r,i/5), Y=k=>(m?146:150)+k*(m?105:98);
    const radius=m?16.8:23;
    const head=m?24:40;
    const mode=p<times[0]?0:p<times[3]?1:p<times[4]?2:3;
    text('x < 3',m?18:39,head,m?20:25,warm,700,'left',true);
    for(const k of [0,1]){
      const x=m?118+k*159:274+k*262;
      mark(x,head,!k,k?warm:cyan,7);
      text(k?tr('Wrong change','增量错误'):tr('Right change','增量正确'),x+16,head,m?16.5:20,k?warm:cyan,600,'left');
    }
    const cut=m?49:72;
    line(m?16:37,cut,m?424:963,cut,grid);
    const keyY=m?73:98;
    line((r+reward)/2+1,cut,(r+reward)/2+1,Y(2)+radius+7,grid);
    if(m){
      text(tr('Final','末值'),reward,keyY-7,15,muted);
      text(tr('reward','奖励'),reward,keyY+11,15,muted);
    }else{
      text(tr('Final reward','末值奖励'),reward,head,20,ink,700);
    }
    for(let i=0;i<6;i++) {
      const col=i===3?'#ffda91':muted;
      text(i?'x='+inputs[i-1]:tr('Start','初值'),X(i),keyY,m?15:18,col,i===3?700:400);
      line(X(i),keyY+17,X(i),Y(2)+radius+7,grid,1,[3,5]);
    }
    const active=times.filter(t=>p>=t).length;
    if(active>0&&active<6) {
      const xx=X(active-.5),width=(r-l)/5-radius*1.1;
      rect(xx-width/2,keyY+13,width,Y(2)-keyY+10,grad(0,keyY,0,Y(2)+20,ink+'00',ink+'14',ink+'14',ink+'00'));
    }
    for(let k=0;k<3;k++){
      const values=runs[k],y=Y(k);
      const label=k===1?'A':'B';
      text(k===0?tr(m?'True':'Execution','真值'):m?label:tr('Sample ','采样 ')+label,m?28:40,y,m?17:20,k?ink:muted,600,m?'center':'left');
      for(let j=1;j<=5;j++){
        const d=values[j]-values[j-1];
        const ok=d===runs[0][j]-runs[0][j-1];
        const color=k===0?muted:ok?cyan:warm;
        const t=clip((p-times[j-1])/(times[j]-times[j-1])),u=ease(t*1.5);
        const intensity=k ? .48+.52*u : 1;
        const from=X(j-1),to=X(j),mid=(from+to)/2;
        const h=m?19:22;
        // A quadratic arc rises h units at its midpoint.
        function arc(col,w){
          c.beginPath();c.moveTo(from,y);c.quadraticCurveTo(mid,y-2*h,to,y);finish(null,col,w);
        }
        arc(alpha(color,.11*intensity),m?6:9);
        arc(alpha(color,.93*intensity),k?2.45:1.75);
        const at=m ? .752 : .81;
        c.save();
        c.translate(mix(from,to,at),y-4*h*at*(1-at));
        c.rotate(Math.atan2(4*h*(2*at-1),to-from));
        for(const s of [-1,1])line(m?-6:-9,s*(m?3.5:5),0,0,alpha(color,intensity),1.85);
        c.restore();
        if(t>0&&t<.67){
          const x=mix(from,to,u),a=y-4*h*u*(1-u);
          glow(x,a,20,color,.72);circle(x,a,4,ink);
        }
        text((d>0?'+':'−')+Math.abs(d),mid,y-h-(m?15:18),m?16.5:20,alpha(color,.7+.3*intensity),700);
        if(k){
          const z=k===2&&j===4||k===1&&j===5;
          if(z&&u>.6)glow(mid,y+2,23,color,.4*u);
          mark(mid,y+2,ok,alpha(color,intensity),m?6:7);
        }
      }
      for(let i=0;i<=5;i++){
        const x=X(i),ok=values[i]===runs[0][i],color=ok?ink:warm;
        const hot=(mode===0&&i===5)||(mode===2&&k===2&&i===4)||(mode===3&&k===1&&i===5);
        if(hot) {
          glow(x,y,radius*2.35,color,.54+.14*sin(26*p));
          circle(x,y,radius+4,null,color+'89',1.25);
        }
        const shade=grad(x,y-radius,x,y+radius,ok?'#28447a':'#543542',paper);
        circle(x,y,radius,shade,ok?ink+'92':warm,ok?1.4:2);
        text(values[i],x,y,m?17.5:22,color,700);
      }
      if(k) {
        line(r+radius+7,y,reward-(m?18:25),y,warm+'88',1.4,[3,5]);
        if(mode===0)glow(reward,y,33,warm,.45);
        text(0,reward,y,m?25:30,warm,700);
      }else if(!m){
        line(reward-8,y,reward+8,y,muted,1.6);
      }
    }
    const note=[
      [tr('Both miss the target of 1','两个末值都不等于 1'),tr('Both receive zero final reward.','两条轨迹的末值奖励都为零。')],
      [tr('Compare consecutive totals','逐步比较相邻两项之差'),tr('Both add 3 where the program subtracts 3.','程序应减 3，两条轨迹却都加了 3。')],
      [tr('B subtracts 11 instead of 5','B 减了 11，应减 5'),tr('The total returns to 5 by mistake.','这一步算错了，累加值却回到了真值 5。')],
      [tr('A subtracts 4 correctly','A 正确地减了 4'),tr('The earlier error leaves 7 instead of 1.','之前的误差仍在，末值为 7，真值为 1。')]
    ][mode];
    const divider=m?397:390;
    line(m?16:37,divider,m?424:963,divider,grid);
    const primary=mode===2||mode===0?warm:cyan;
    text(note[0],m?220:458,m?430:424,m?19:21,primary,700,m?'center':'right');
    if(!m)line(480,413,480,435,grid,2);
    text(note[1],m?220:501,m?464:424,m?17:19,ink,400,m?'center':'left');
  }

  // Two different axis ranges, the same 1,200 pairs per seed.
  // Leave the observations in place while the highlight travels towards them.
  function results(){
    const methods=[
      [tr('Terminal GRPO','末值奖励 GRPO'),'R1',warm,6.50,43.58],
      [tr('Continued SFT','继续 SFT'),'S1',lavender,13.64,51.92],
      [tr('Local transition','局部转移奖励'),'R6',cyan,13.67,57.53]
    ];
    const low=m?17:37,high=m?423:963,top=m?27:38;
    text(tr('1,200 program pairs','1,200 对程序'),low,top,m?18:23,ink,700,'left');
    text(tr('Mean of 3 seeds','3 个种子均值'),high,top,m?17:20,muted,400,'right');
    line(low,top+(m?22:29),high,top+(m?22:29),grid);
    const y=k=>170+83*k;
    if(!m){
      line(608,91,608,400,grid);
      for(let k=0;k<3;k++){
        const [name,id,color]=methods[k],row=y(k);
        // Trace motifs indicate which part of the output the method uses.
        const pts=[0,-14,1,-7];
        for(let i=0;i<4;i++){
          const x=low+16*i,yy=row+pts[i],active=k!==0||i===3;
          if(i)line(x-16,row+pts[i-1],x,yy,k===2?color:muted+'a4',k===2?2.3:1.55);
          if(active)glow(x,yy,12,color,.34);
          circle(x,yy,active?4.1:3.3,k===1||i===3?color:paper,active?color:muted,1.3);
          if(k===2&&i)line(x-12,row+13,x-4,row+13,color,2);
        }
        text(name,106,row-10,20,ink,700,'left');
        text(id,106,row+16,16,color,600,'left',true);
      }
    }
    for(let j=0;j<2;j++){
      const left=m?156:(j?636:278),right=m?341:(j?863:502),valueX=m?422:(j?964:593);
      const header=m?77+j*213:103;
      const title=j?tr('Both boundary changes correct','两侧边界增量都正确'):tr('Both final values correct','两侧末值都正确');
      text(title,m?220:(left+valueX)/2,header,m?19:21,ink,700);
      const row=k=>m?header+42+41*k:y(k);
      const axis=row(2)+(m?28:51);
      const maxValue=j?60:16;
      const sx=v=>left+(right-left)*v/maxValue;
      const interval=j?15:4;
      for(let v=0;v<=maxValue;v+=interval){
        const x=sx(v);
        line(x,row(0)-(m?18:26),x,axis,v===0?muted+'82':grid,1,v?[2,5]:[]);
        line(x,axis,x,axis+5,muted);
        text(v+'%',x,axis+(m?19:24),m?14.5:16,muted);
      }
      line(left,axis,right,axis,muted+'92');
      for(let k=0;k<3;k++){
        const [name,,color]=methods[k],yy=row(k),v=methods[k][j+3],end=sx(v);
        const t=clip((p-.31*j-.12*k)/.29),q=ease(t),scan=mix(left,end,q);
        const w=m?11:18;
        if(m)text(name,low,yy,16.3,ink,600,'left');
        rect(left,yy-w/2,right-left,w,faint);
        rect(left,yy-w/2,end-left,w,grad(left,yy,end,yy,color+'4b',color+'95'));
        if(q>0){
          rect(left,yy-w/2,scan-left,w,grad(left,yy,scan,yy,color+'38',color+'aa'));
          line(left,yy-w/2,scan,yy-w/2,color+'ca',1);
        }
        for(let v=interval/4;v<maxValue;v+=interval/4){
          const x=sx(v);
          line(x,yy-w/2,x,yy+w/2,paper+'60',1);
        }
        if(q>0&&q<1){
          glow(scan,yy,24,ink,.56);
          line(scan,yy-w*.56,scan,yy+w*.56,ink,2.1);
        }
        const pulse=sin(t*PI);
        glow(end,yy,(m?19:25)+pulse*8,color,.32+.24*q);
        line(end,yy-w*.8,end,yy+w*.8,color,2.6);
        circle(end,yy,m?3:4,ink);
        text(v.toFixed(2)+'%',valueX,yy,m?17:21,color,700,'right');
      }
    }
  }

  window.paintStudy=function(ctx,step,time,chinese,compact){
    c=ctx;p=clip(time);zh=chinese;m=compact;
    c.lineJoin=c.lineCap='round';
    [programs,feedback,results][step]();
  };
})();
