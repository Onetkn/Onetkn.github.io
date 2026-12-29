/* A sampled tube around a trefoil. Project its moving normal frame onto the page. */
(() => {
  const { cos, sin, PI } = Math;
  const tau = 2 * PI;
  function project([x,y,z]) {
    const a = -.46, b = .18, d = .1;
    const v = y*cos(a)-z*sin(a), w = y*sin(a)+z*cos(a), u = x*cos(b)+w*sin(b);
    return [u*cos(d)-v*sin(d), u*sin(d)+v*cos(d), w*cos(b)-x*sin(b)];
  }
  const norm = a => a.map(x => x / Math.hypot(...a));
  const cross = ([x,y,z],[u,v,w]) => [y*w-z*v, z*u-x*w, x*v-y*u];
  const curve = t => [sin(t)+2*sin(2*t), cos(t)-2*cos(2*t), -1.09*sin(3*t)];

  function knot(canvas) {
    const W = canvas.width, H = canvas.height, ctx = canvas.getContext('2d');
    const dots = [];
    let left = Infinity, right = -Infinity, top = Infinity, bottom = -Infinity;
    for (let i=0; i<430; i++) {
      const t = i*tau/430, p = curve(t);
      const tangent = norm(curve(t+.0001).map((x,j)=>x-p[j]));
      const m = norm(cross(tangent,[0,0,1])), n = cross(tangent,m);
      for (let j=0; j<76; j++) {
        const u = j*tau/76+2*t;
        const radius = .64*(1+.072*cos(3*u-3*t));
        const v = project(p.map((x,k)=>x+radius*(m[k]*cos(u)+n[k]*sin(u))));
        left=Math.min(left,v[0]); right=Math.max(right,v[0]);
        top=Math.min(top,v[1]); bottom=Math.max(bottom,v[1]);
        dots.push(v);
      }
    }
    const scale = Math.min(.97*W/(right-left),.97*H/(bottom-top));
    ctx.fillStyle = '#16201e';
    for (const [x,y,z] of dots) {
      ctx.globalAlpha=Math.max(.15,Math.min(.95,.47+z*.185));
      ctx.beginPath();
      ctx.arc((x-(left+right)/2)*scale+W/2,(y-(top+bottom)/2)*scale+H/2,(.55+z*.058)*W/420,0,tau);
      ctx.fill();
    }
  }

  /* Small diagrammatic vignettes for causal graphs, EEG and feature similarity. */
  function drawing(canvas) {
    const ctx = canvas.getContext('2d');
    ctx.scale(2.5,2.5);
    ctx.strokeStyle = ctx.fillStyle = '#1a2623';
    if (canvas.dataset.drawing === 'whatifbench') {
      const layers = [[[9,60]],[[42,39],[39,83]],[[80,15],[73,45],[82,73],[75,105]],
                      [[117,29],[119,53],[115,90]],[[148,49],[143,81]],[[172,66]]];
      layers.forEach((layer,i)=>{
        if (!i) return;
        layer.forEach(([x,y],j)=>{
          layers[i-1].forEach(([a,b],k)=>{
            if (Math.abs(b-y)>57) return;
            ctx.globalAlpha = j === k ? .9 : .45;
            ctx.lineWidth = j === k ? 1 : .65;
            ctx.beginPath(); ctx.moveTo(a,b);ctx.bezierCurveTo((a+x)/2,b,(a+x)/2,y,x,y);ctx.stroke();
          });
        });
      });
      ctx.globalAlpha = 1;
      layers.flat().forEach(([x,y],i)=>{
        ctx.beginPath(); ctx.arc(x,y,[0,1,3,7,10,12].includes(i)?3.5:2.6,0,tau);
        ctx.fillStyle = [0,1,3,7,10,12].includes(i)?'#152d29':'#fafaf7';
        ctx.fill();ctx.stroke();
      });
    } else if (canvas.dataset.drawing === 'crcc') {
      for (let row=0; row<8; row++) {
        ctx.beginPath(); ctx.lineWidth=.85;
        for (let x=2;x<178;x+=.5) {
          const y = sin(.29*x+row*.36)+.7*cos(.6*x+row)+.48*sin(x*1.7+row);
          const z = 2+6*Math.exp(-(((x-76-row*3)/18)**2));
          ctx.lineTo(x,14+row*13+y*z);
        }
        ctx.stroke();
      }
    } else {
      for(let i=0;i<42;i++) {
        ctx.globalAlpha = .12+.72*(i/41);ctx.lineWidth=.8;
        ctx.beginPath();
        for(let j=0;j<=126;j++){
          const x=j/21-3,y=i/7-3;
          const z=34*Math.exp(-(.62*(x-y*.58)**2+.95*(y+.45)**2))+26*Math.exp(-((x+1.6)**2+(y-1)**2));
          ctx.lineTo(90+18*x+10*y,72-5*x+9*y-z);
        }
        ctx.stroke();
      }
    }
  }
  knot(document.querySelector('.form'));
  document.querySelectorAll('canvas[data-drawing]').forEach(drawing);
})();
