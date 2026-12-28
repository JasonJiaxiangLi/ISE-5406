// Lecture 1. Each slide keeps its own examples, even when figures share a model.
(() => {
  const saved = new Map();
  const ink = '#182428', slate = '#435158', berry = '#861f41', sea = '#096c70', gold = '#e87722';
  const grid = '#d8dfe0';
  const fmt = (n, places = 2) => String(+n.toFixed(places)).replace('-', '−');
  const text = (x, y, label, size = 17, color = slate, align = 'middle', weight = 510) =>
    `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="${align}" style="font-weight:${weight}">${label}</text>`;
  const line = (a, b, c, d, color = grid, width = 1.2, dash = '') =>
    `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${color}" stroke-width="${width}" stroke-dasharray="${dash || 'none'}"/>`;
  const point = (x, y, r, fill, stroke = 'white', sw = 2) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const dot = (x, y) => point(x, y, 8, gold, ink, 1.8);
  const svg = (height, label, content) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 ${height}" role="img" aria-label="${label}">${content}</svg>`;
  function parameters(p) {
    if (p.figure === 'routes') {
      const [g,x] = {'optimal-route':[0,4], congestion:[1,4], threshold:[.5,4]}[p.id] || [1,3];
      return [['g','Congestion γ',0,2,.1,g], ['x','Flow x₁',0,4,.05,x]];
    }
    if (p.figure === 'logistic') return [['w','Weight w',-1,6,.1,p.id === 'flat-loss' ? 5 : 1]];
    if (p.figure === 'local') return [['x','Position x',-1.5,1.5,.001,.974]];
    return [['x','Position x',3,4,.001,3.5]];
  }
  function defaults(p) {
    return Object.fromEntries(parameters(p).map(([key,,,,,v]) => [key,v]));
  }

  // A route's width represents flow. Keep zero-flow routes visible as dashed arcs.
  function network({x}, cost) {
    const y = 150;
    const route = (upper, flow, color, number) => {
      const sign = upper ? -1 : 1, middle = y + sign * 98;
      const path = `M45,150 C112,${y + sign * 131} 368,${y + sign * 131} 435,150`;
      const width = 6.6 * flow;
      let s = `<path d="${path}" fill="none" stroke="${color}" stroke-width="${flow ? width : 2.5}" stroke-linecap="round" stroke-dasharray="${flow ? 'none' : '6 8'}"/>`;
      if (flow) {
        const arrow = width < 10 ? 7 : Math.min(8, width*.32);
        s += `<path d="M224,${middle-arrow} l${arrow},${arrow} -${arrow},${arrow} M239,${middle-arrow} l${arrow},${arrow} -${arrow},${arrow}" stroke="${width >= 10 ? 'white' : color}" fill="none" stroke-width="${width >= 10 ? 2.5 : 3.2}" stroke-linecap="round" stroke-linejoin="round"/>`;
      }
      s += text(240, upper ? 22 : 291, `Route ${number}    ·    x${upper ? '₁' : '₂'} = ${fmt(flow)}`, 21, color, 'middle', 665);
      return s;
    };
    let marks = route(true,x,berry,1) + route(false,4-x,sea,2);
    for (const [cx, letter] of [[45,'A'],[435,'B']]) {
      marks += point(cx,y,30,ink,'white',4) + text(cx,y+8,letter,24,'white','middle',690);
    }
    marks += text(240,116,'Total cost',17,slate) + text(240,165,fmt(cost,4),44,ink,'middle',660)
      + text(240,196,'4 units from A to B',17,slate);
    return svg(300, `Flow from A to B. Route 1 carries ${fmt(x)} and route 2 carries ${fmt(4-x)}. Cost ${fmt(cost,4)}.`, marks);
  }

  function curve(X, Y, lo, hi, f, color) {
    let d = '';
    for (let i=0; i<=240; i++) {
      const x = lo + (hi-lo)*i/240;
      d += (i ? 'L' : 'M') + X(x).toFixed(2) + ',' + Y(f(x)).toFixed(2);
    }
    return `<path d="${d}" stroke="${color}" stroke-width="3.8" stroke-linecap="round" fill="none"/>`;
  }

  function plot({lo,hi,bottom,top,xt,yt,axis,heading,info,f,x,footer,local}) {
    const a=48, b=457, t=51, u=footer ? 219 : 250;
    const X = v => a+(v-lo)*(b-a)/(hi-lo);
    const Y = v => u-(v-bottom)*(u-t)/(top-bottom);
    const px=X(x), py=Y(f(x));
    let s = text(8,25,heading,20,ink,'start',660)+text(470,25,info,19,berry,'end',665);
    for (const y of yt) {
      s += line(a,Y(y),b,Y(y),y===0 ? '#849295' : grid) + text(a-12,Y(y)+5,fmt(y),15,slate,'end');
    }
    for (const v of xt) {
      s += line(X(v),t,X(v),u,v === 0 ? '#849295' : grid,1) + text(X(v),u+22,fmt(v),16);
    }
    s += line(a,u,b,u,'#849295') + text((a+b)/2,u+46,axis,17,slate,'middle',590);
    if (local) s += line(a,py,b,py,sea,1.6,'5 5');
    s += curve(X,Y,lo,hi,f,berry)+line(px,py,px,u,ink,1.6,'4 4');
    if (local) {
      for (const v of [-1.0241203,.97399435]) s += point(X(v),Y(f(v)),6,'white',sea,3);
    }
    s += dot(px,py);
    if (footer) s += text(240,297,footer,18,sea,'middle',640);
    return svg(307,`${heading}. ${axis} equals ${fmt(x,3)}. ${info}. ${footer || ''}`,s);
  }
  function routes({x,g},p) {
    const f = v => v + 3*(4-v) + g*(v**2+(4-v)**2)/2;
    if (p.layout === 'hero') return network({x},f(x));
    const loCost = g > .5 ? f(2 + 1/g) : f(4);
    const bottom = Math.max(0,2*Math.floor((loCost-.6)/2));
    const top = 2*Math.ceil(f(0)/2);
    const yt = Array.from({length:1+(top-bottom)/2},(_,i)=> bottom+2*i);
    const freight = x + 3*(4-x);
    const delta = f(x)-f(4);
    const footer = p.id === 'threshold'
      ? `Cost change from (4, 0)    ${delta > 1e-10 ? '+' : ''}${fmt(delta,4)}`
      : `Freight ${fmt(freight)}    +    Delay ${fmt(f(x)-freight,4)}`;
    return plot({lo:0,hi:4,bottom,top,xt:[0,1,2,3,4],yt,axis:'Flow on route 1, x₁',
      heading:'Total cost', info:`x₂ = ${fmt(4-x)}     ·     Cost ${fmt(f(x),4)}`,f,x,footer});
  }
  function logistic({w},p) {
    const f = v => Math.log1p(Math.exp(-v));
    const footer = p.id === 'flat-loss' ? `Loss to one decimal place    ${f(w).toFixed(1)}`
      : w===0 ? 'Both scores tie at zero' : w>0 ? '2 of 2 correct   ·   100% accuracy' : '0 of 2 correct   ·   0% accuracy';
    return plot({lo:-1,hi:6,bottom:0,top:1.4,xt:[-1,0,1,2,3,4,5,6],yt:[0,.4,.8,1.2],
      axis:'Weight w', heading:'Mean logistic loss', info:`Loss ${f(w).toFixed(4)}`,f,x:w,footer});
  }
  function local({x}) {
    const f = v => (v*v-1)**2+.2*v;
    return plot({lo:-1.5,hi:1.5,bottom:-.4,top:2,xt:[-1.5,-1,-.5,0,.5,1,1.5],yt:[0,.5,1,1.5,2],
      axis:'Position x',heading:'Two valleys', info:`f(x) = ${fmt(f(x),4)}`,f,x,local:true});
  }
  function interval({x}) {
    const Y = v => 221-(v-9)*163/7;
    const endpoint = x===3 || x===4;
    const pane = (a,open) => {
      const X = v => a+(v-3)*163;
      const color = open ? berry : sea;
      const center = a+81.5;
      let s=text(center,25,open?'Open  (3, 4)':'Closed  [3, 4]',20,color,'middle',675);
      for (const v of [9,12,16]) {
        s += line(a,Y(v),a+163,Y(v)) + text(a-13,Y(v)+5,v,15,slate,'end');
      }
      for (const v of [3,3.5,4]) {
        s += line(X(v),Y(9),X(v),Y(16))+text(X(v),247,v,16);
      }
      s += curve(X,Y,3,4,v=>v*v,color);
      s += line(X(x),Y(x*x),X(x),Y(9),ink,1.6,'4 4');
      for (const v of [3,4]) s += point(X(v),Y(v*v),6.4,open ? 'white' : color,color,3.2);
      if (!open || !endpoint) s += dot(X(x),Y(x*x));
      const note = open && endpoint ? 'Outside domain' : `x² = ${fmt(x*x,6)}`;
      return s + text(center,287,note,18,open && endpoint ? berry : ink,'middle',625);
    };
    return svg(305,`At x = ${fmt(x,3)}, x squared is ${fmt(x*x,6)}. ${endpoint ? 'Only the closed interval includes this point.' : 'Both intervals include this point.'}`,pane(45,false)+pane(289,true));
  }
  function draw(p,state) {
    switch (p.figure) {
      case 'routes': return routes(state,p);
      case 'logistic': return logistic(state,p);
      case 'local': return local(state);
      case 'interval': return interval(state);
      default: return '';
    }
  }
  function html(p,paper=false) {
    const state = saved.get(p.id) || defaults(p);
    const controls = parameters(p).map(([key,label,min,max,step]) => {
      const value = state[key];
      const input = paper ? '' : `<input type="range" data-l1="${key}" aria-label="${label}" min="${min}" max="${max}" step="${step}" value="${value}">`;
      return `<label><span>${label}</span><span class="l1-value">${fmt(value,3)}</span>${input}</label>`;
    }).join('');
    return `<div class="l1-figure"><div class="l1-plot" aria-live="polite" aria-atomic="true">${draw(p,state)}</div><div class="l1-controls">${controls}</div></div>`;
  }
  function mount(el,p) {
    const state = saved.get(p.id) || defaults(p);
    const plot = el.querySelector('.l1-plot');
    for (const input of el.querySelectorAll('input[data-l1]')) {
      const key = input.dataset.l1;
      input.oninput = () => {
        state[key] = input.valueAsNumber;
        saved.set(p.id,state);
        input.previousElementSibling.textContent = fmt(state[key],3);
        plot.innerHTML = draw(p,state);
      };
    }
  }
  window.lectureOne = {html,mount};
})();
