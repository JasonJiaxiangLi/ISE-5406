// Lecture 1 · Three observations and a line through the origin.
(() => {
  'use strict';
  const saved = new Map();
  const trips = [[1,2,'A'],[2,3,'B'],[2,5,'C']];
  const start = {intro:2, fit:2, loss:1.5, gap:1};
  const ink='#182428', slate='#435158', berry='#861f41', teal='#096c70', orange='#e87722';
  const fmt = (v,n=2) => String(+v.toFixed(n)).replace('-', '−');
  const signed = v => (v>0?'+':'')+fmt(v);
  const errors = w => trips.map(([x,y]) => x*w-y);
  const mse = w => errors(w).reduce((sum,r) => sum+r*r,0)/trips.length;
  const units = w => `${fmt(w)} ${w===1 ? 'minute' : 'minutes'} per mile`;
  const text = (x,y,s,sz=17,fill=slate,anchor='middle',weight=510,cls='') =>
    `<text class="${cls}" x="${x}" y="${y}" fill="${fill}" font-size="${sz}" text-anchor="${anchor}" style="font-weight:${weight}">${s}</text>`;
  const line = (x1,y1,x2,y2,stroke='#d8e0e1',width=1.2,dashes='none',cls='') =>
    `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${width}" stroke-dasharray="${dashes}"/>`;
  const circle = (x,y,r,fill,stroke='white',width=2,cls='') =>
    `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const svg = (height,label,marks) =>
    `<svg role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 ${height}">${marks}</svg>`;

  function axes(X,Y,xt,yt,xmax,ymax,label) {
    let s='';
    for (const y of yt) {
      s += line(X(0),Y(y),X(xmax),Y(y)) + text(X(0)-12,Y(y)+5,y,16,slate,'end');
    }
    for (const x of xt) {
      s += line(X(x),Y(ymax),X(x),Y(0)) + text(X(x),Y(0)+22,x,16);
    }
    s += line(X(0),Y(ymax),X(0),Y(0),slate,1.45) + line(X(0),Y(0),X(xmax),Y(0),slate,1.45);
    return s + text((X(0)+X(xmax))/2,Y(0)+46,label,17,slate,'middle',570);
  }

  function fit(w,intro) {
    const X = x => intro ? 45+x*170 : 35+x*108;
    const Y = y => intro ? 282-39*y : 225-28*y;
    const residuals = errors(w);
    let s = text(8,21,'Time (min)',18,ink,'start',660);
    s += circle(153,15,7,teal) + text(167,21,'Observed',16,slate,'start',560);
    s += line(267,15,297,15,berry,4) + text(307,21,intro?'Model at 2 min/mile':'Predicted time',16,slate,'start',560);
    s += axes(X,Y,[0,1,2],[0,1,2,3,4,5,6],intro?2.16:2.27,6,'Distance (miles)');
    // Draw the two errors at distance 2 slightly apart so they remain visible
    // even if both measured times lie on the same side of the line.
    if (!intro) {
      trips.forEach(([x,y],i) => {
        const offset=[0,-6,6][i], a=X(x)+offset;
        s += line(a,Y(y),a,Y(w*x),'#b6520e',3.6,'5 2','l1-residual');
        s += line(a,Y(w*x),X(x),Y(w*x),'#b6520e',2.6);
      });
    }
    s += line(X(0),Y(0),X(2),Y(2*w),berry,4.4,'none','l1-line');
    s += line(X(2)-13,Y(2*w),X(2)+13,Y(2*w),berry,3);
    s += line(X(1)-8,Y(w),X(1)+8,Y(w),berry,3);
    for (const [x,y,letter] of trips) {
      s += circle(X(x),Y(y),intro?8.5:11.7,teal,'white',2,'l1-observed');
      if (intro) {
        const right=x===2;
        s += text(X(x)+(right?19:-17),Y(y)+(right?6:-9),`(${x}, ${y})`,18,teal,right?'start':'end',650);
      } else {
        s += text(X(x),Y(y)+5,letter,14.5,'white','middle',730);
      }
    }
    const label = 'Observed trips in miles and minutes are A (1, 2), B (2, 3) and C (2, 5). A rate of '
      +units(w)+` predicts ${fmt(w)} and ${fmt(2*w)} minutes at one and two miles.`;
    if (intro) {
      s += text(X(2)+19,Y(4)+6,'4 min',17,berry,'start',630);
      return svg(336,label,s);
    }
    s += line(300,44,300,263,'#c9d6d6');
    s += text(320,54,'Error (min)',17,ink,'start',660);
    residuals.forEach((v,i) => {
      const y=89+i*34;
      s += text(320,y,trips[i][2],17,teal,'start',670);
      s += text(467,y,signed(v),19,ink,'end',590,'l1-error');
    });
    s += line(320,176,467,176,'#c9d6d6');
    s += text(320,204,'MSE (min²)',17,ink,'start',660);
    s += text(320,241,mse(w).toFixed(3),28,berry,'start',690,'l1-mse');
    return svg(279,label+` The prediction errors in minutes are ${residuals.map(signed).join(', ')}. Mean squared error ${mse(w).toFixed(3)} square minutes.`,s);
  }

  function loss(w,gap) {
    const X = x => 43+x*138, Y = y => 225-13.6*y;
    let s = text(7,22,'Mean squared error (min²)',18,ink,'start',660)
      + text(466,22,`F(w) = ${mse(w).toFixed(3)}`,19,berry,'end',680,'l1-mse');
    const a=X(1), b=X(1.5), top=Y(13);
    if (gap) {
      s += `<rect x="${a}" y="${top}" width="${b-a}" height="${Y(0)-top}" fill="#fce9d9"/>`;
    }
    s += axes(X,Y,[0,.5,1,1.5,2,2.5,3],[0,3,6,9,12],3,13,'Rate w (min/mile)');
    if (gap) {
      for (const x of [a,b]) s += line(x,top,x,Y(0),'#aa510e',1.4,'4 4');
      s += text((a+b)/2,80,'Gap',17,'#8e420e','middle',680);
    }
    // Quadratic Bézier control point from the tangent at the start of each piece.
    for (const [lo,hi] of gap ? [[0,1],[1.5,3]] : [[0,3]]) {
      const mid=(lo+hi)/2, control=mse(lo)+6*(lo-2)*(mid-lo);
      s += `<path class="l1-curve" d="M${X(lo)},${Y(mse(lo))} Q${X(mid)},${Y(control)} ${X(hi)},${Y(mse(hi))}" fill="none" stroke="${berry}" stroke-width="4.2" stroke-linecap="round"/>`;
    }
    if (gap) {
      for (const x of [0,1,1.5,3]) s += circle(X(x),Y(mse(x)),5.1,berry,berry,1);
      s += circle(X(2),Y(mse(2)),6.4,teal,ink,1.4);
    }
    s += line(X(w),Y(mse(w)),X(w),Y(0),ink,1.7,'4 4');
    s += circle(X(w),Y(mse(w)),8.2,orange,ink,1.8,'l1-current');
    const domain = gap
      ? 'Rates from 0 to 1 and 1.5 to 3 are allowed, including their endpoints. The error at 1 is 3.667 and at 2 is 0.667.'
      : 'The curve shows rates from 0 to 3 and reaches its minimum at 2.';
    return svg(279,`${domain} At ${units(w)} the mean squared error is ${mse(w).toFixed(3)} square minutes.`,s);
  }

  function draw(name,w) {
    return name==='intro'||name==='fit' ? fit(w,name==='intro') : loss(w,name==='gap');
  }
  function html(p,paper=false) {
    const name=p.figure, w=saved.get(p.id) ?? start[name];
    const label = name==='gap' ? 'Rate w (min/mile), skipping the gap from 1 to 1.5' : 'Rate w (min/mile)';
    const input = paper ? '' : `<input type="range" data-l1="w" min="0" max="3" step="0.05" value="${w}" aria-label="${label}" aria-valuetext="${units(w)}">`;
    const controls = name==='intro' ? '' : `<div class="l1-controls"><label><span>Rate w (min/mile)</span><span class="l1-value">${fmt(w)}</span>${input}</label></div>`;
    return `<div class="l1-figure" data-model="${name}"><div class="l1-plot" aria-live="polite" aria-atomic="true">${draw(name,w)}</div>${controls}</div>`;
  }
  function mount(el,p) {
    const input=el.querySelector('input[data-l1="w"]');
    if (!input) return;
    let dragging=false;
    input.onpointerdown=()=>{dragging=true;};
    input.onpointerup=input.onpointercancel=input.onkeydown=()=>{dragging=false;};
    const plot=el.querySelector('.l1-plot'), value=el.querySelector('.l1-value');
    input.oninput = () => {
      let w=input.valueAsNumber;
      if (p.figure==='gap' && w>1 && w<1.5) {
        const last=saved.get(p.id) ?? start.gap;
        // One key stroke crosses the exclusion. A pointer drag snaps to the closer endpoint.
        const fromLeft=last<=1;
        w = dragging ? (w<1.25 ? 1 : 1.5) : (fromLeft ? 1.5 : 1);
        input.value=w;
      }
      saved.set(p.id,w);
      input.setAttribute('aria-valuetext',units(w));
      value.textContent=fmt(w);
      plot.innerHTML=draw(p.figure,w);
    };
  }
  window.lectureOne = {html,mount};
})();
