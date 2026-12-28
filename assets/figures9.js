// Interactive illustrations for gradient descent. Coordinates refer to iterates, not screen pixels.
window.lectureNine=(()=>{
const wine='#861f41', teal='#096c70', brass='#b54d12', ink='#20333c', grey='#52646c', rule='#d4dddf';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const txt=(x,y,t,c=ink,size=15,anchor='start',bold=520)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="${anchor}" font-weight="${bold}">${t}</text>`;
const svg=(g,desc,h=288)=>`<svg viewBox="0 0 460 ${h}" role="img" aria-label="${desc}">${g}</svg>`;
const line=(d,c=rule,w=1,dash='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linejoin="round" ${dash?'stroke-dasharray="'+dash+'"':''}/>`;
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#fffefc" stroke-width="1.3"/>`;
const poly=(pts,c,w=3,dash='')=>line(pts.map(([x,y],j)=>(j?'L':'M')+x.toFixed(2)+' '+y.toFixed(2)).join(' '),c,w,dash);
const fmt=(v,s=2)=>Math.abs(v)>=1e4||(Math.abs(v)<.01&&v!==0)?v.toExponential(1):v.toFixed(s);
const range=n=>Array.from({length:n},(_,i)=>i);
function series({x=4,y=2,eta=.15,kappa=10},n=40){
  const out=[[x,y]];
  for(let k=1;k<=n;k++)out.push([x*=1-eta,y*=1-eta*kappa]);
  return out;
}
function contours(trace,k,K,short=false) {
  const h=short?224:279;
  const top=37, bottom=h-23, cx=230, cy=(top+bottom)/2;
  const points=trace.slice(0,k+1), [x,y]=points.at(-1);
  const extent=Math.max(2.4,...points.flatMap(([a,b])=>[Math.abs(b)*1.15,Math.abs(a)*.57]));
  const S=(bottom-top)/(2*extent), X=u=>cx+u*S,Y=v=>cy-v*S;
  const rx=2*extent;
  let g=txt(8,19,'Parameter path',ink,18,'start',680)+txt(450,19,'('+fmt(x)+', '+fmt(y)+')',wine,17,'end',680);
  g+=`<svg x="12" y="${top}" width="436" height="${bottom-top}" overflow="hidden"><g transform="translate(${cx-12} ${cy-top})">`;
  for (const z of [2.4,1.82,1.45,1.13,.88,.66,.47,.31,.17,.08]){
    const r=rx*z*S;
    g+=`<ellipse rx="${r}" ry="${r/Math.sqrt(K)}" fill="#dbede9" fill-opacity=".21" stroke="#89b3b1" stroke-width="1.1"/>`;
  }
  g+='</g></svg>';
  g+=line('M12 '+cy+'H448M230 '+top+'V'+bottom,'#6f8b90',1.2);
  g+=txt(448,cy-6,'x',grey,16,'end')+txt(cx-9,top+13,'y',grey,16,'end');
  g+=poly(points.map(([u,v])=>[X(u),Y(v)]),wine,2.7);
  for(const [u,v] of points.slice(0,Math.min(18,k)))g+=dot(X(u),Y(v),3.3,wine);
  g+=dot(X(x),Y(y),6.2,brass)+dot(cx,cy,3,teal);
  g+=txt(12,h-3,'κ = '+fmt(K,1).replace(/\.0$/,''),grey,14)+txt(448,h-3,'Update '+k,grey,14,'end');
  return svg(g,'Update '+k+' lands at '+fmt(x)+', '+fmt(y)+'.',h);
}
function graph(top,bottom,min,max,x0,x1,width=460){
 const left=59,right=width-19;
 const X=x=>left+(x-x0)/(x1-x0)*(right-left);
 const Y=y=>bottom-(y-min)/(max-min)*(bottom-top);
 function axes(xs,ys,ylab=x=>String(+x.toFixed(2))){
   let m='';
   ys.forEach(v=>{m+=line('M'+left+' '+Y(v)+'H'+right)+txt(left-7,Y(v)+5,ylab(v),grey,14,'end')});
   m+=line('M'+left+' '+top+'V'+bottom+'H'+right,grey,1.4);
   xs.forEach(v=>m+=txt(X(v),bottom+19,String(v),grey,14,'middle'));
   return m;
 }
 return {X,Y,axes};
}
function losses(trace,k,K,full=false) {
 const values=trace.map(([x,y])=>(x*x+K*y*y)/2),n=trace.length-1;
 const logs=values.map(v=>Math.max(-12,Math.log10(v||1e-12)));
 let a=Math.floor(Math.min(...logs)), b=Math.ceil(Math.max(...logs)); if(a===b)b++;
 const {X,Y,axes}=graph(44,234,a,b,0,n);
 const ticks=Array.from(new Set(range(4).map(i=>Math.round(a+i*(b-a)/3))));
 let g=txt(7,20,'Loss · log scale',ink,18,'start',680)+txt(451,20,'f = '+fmt(values[k],3),teal,18,'end',700);
 g+=axes([...new Set(range(5).map(i=>Math.round(n*i/4)))],ticks,v=>v===0?'1':v===1?'10':'1e'+v);
 const last=full?n:k;
 g+=line('M'+X(k)+' 38V234',grey,1.3,'5 4')+poly(logs.slice(0,last+1).map((v,i)=>[X(i),Y(v)]),teal,3);
 g+=dot(X(k),Y(logs[k]),5.6,wine);
 g+=txt(248,277,'Update',grey,15,'middle');
 if(Math.min(...logs)===-12)g+=txt(455,277,'Floor 10⁻¹²',grey,13,'end');
 return svg(g,'Loss at step '+k+' is '+fmt(values[k],4),279);
}
function rates(k){
 const {X,Y,axes}=graph(62,243,-2,0,1,40);
 let g=axes([1,10,20,30,40],[0,-1,-2],v=>10**v)+txt(250,282,'K',grey,16,'middle');
 g+=line('M'+X(k)+' 53V243',grey,1,'4 4');
 const series=[['1/√K',wine,t=>1/Math.sqrt(t),''],['1/K',teal,t=>1/t,'7 4'],['0.9ᴷ',brass,t=>.9**t,'3 3']];
 series.forEach(([s,c,f,dash],i)=>{
  const a=24+i*150;
  g+=txt(a,20,s,c,17,'start',670)+txt(a,41,fmt(f(k),3),c,16);
  g+=poly(range(40).map(i=>[X(i+1),Y(Math.log10(f(i+1)))]),c,3,dash);
  g+=dot(X(k),Y(Math.log10(f(k))),5,c);
 });
 return svg(g,'Three normalized bounds at K = '+k);
}
function upper(t,L){
 const f=x=>Math.log1p(Math.exp(-x)), q=x=>Math.log(2)-x/2+L*x*x/2;
 const {X,Y,axes}=graph(46,241,-.6,3,-1.5,4.5);
 let g=txt(10,22,'Loss  '+fmt(f(t)),teal,17,'start',660)+txt(450,22,'Model  '+fmt(q(t)),wine,17,'end',660);
 g+=axes([-1,0,1,2,3,4],[0,1,2,3]);
 g+=line('M'+X(t)+' 42V241',grey,1,'4 3')+line('M'+X(0)+' 46V241',rule,1);
 for(const [fn,color,dash] of [[q,wine,'6 3'],[f,teal,'']]){
    g+=poly(range(121).map(i=>-1.5+i/20).filter(x=>fn(x)<3&&fn(x)>-.6).map(x=>[X(x),Y(fn(x))]),color,3,dash);
    g+=dot(X(t),Y(clamp(fn(t),-.6,3)),5,color);
 }
 return svg(g+txt(454,259,'t',grey,16,'end')+txt(243,283,L>=.25?'Global upper bound':'Curvature too small at zero',grey,14,'middle'),'Quadratic model and logistic loss');
}
function scaled(a){
 const A=10**a, K=10/(A*A);
 let g=contours([[4,2*A]],0,K);
 return g.replace('Parameter path','Scaled coordinates').replace('Update 0','y scaled by '+fmt(A));
}
const states=new Map();
const defaults={k:6,eta:.15,kappa:10,x:4,y:2,L:.25,t:2,K:12,a:.5};
function get(p){if(!states.has(p.id))states.set(p.id,{...defaults,eta:p.figure==='steps' ? .20 : .15});return states.get(p.id)}
function controls(p){
 const k=['k','Update',0,40,1],eta=['eta','Step η',.01,.25,.01];
 switch(p.figure){
  case 'upper':return [['t','Position t',-1.5,4,.05],['L','Curvature',.20,.34,.01]];
  case 'steps':return [eta,k];
  case 'rate':return [['K','Iterations K',1,40,1]];
  case 'scale':return [['a','Scale factor',0,.5,.01]];
  case 'gd':return [k,eta,['kappa','Condition κ',1,20,1],['x','Initial x',-5,5,.5],['y','Initial y',-3,3,.5]];
  default:return [k];
 }
}
function image(p,v){
 if(p.figure==='upper')return upper(v.t,v.L);
 if(p.figure==='rate')return rates(v.K);
 if(p.figure==='scale')return scaled(v.a);
 const path=series(p.figure==='gd'?v:{eta:p.figure==='steps'?v.eta:.15});
 if(p.figure==='steps')return losses(path,v.k,10,true);
 return contours(path,v.k,v.kappa)+(p.figure==='gd'?losses(path,v.k,v.kappa):'');
}
function value(v,key){return key==='a'?fmt(10**v.a):key==='L'||key==='eta'||key==='t'?fmt(v[key]):v[key]}
function html(p,paper){
 const v=get(p);
 return `<div class="f9"><div class="f9pic">${image(p,v)}</div><div class="f9bar">`+controls(p).map(([key,name,min,max,step])=>
    `<label>${name} <output>${value(v,key)}</output>${paper?'':`<input type="range" aria-label="${name}" data-v="${key}" min="${min}" max="${max}" step="${step}" value="${v[key]}">`}</label>`).join('')+'</div></div>';
}
function mount(el,p){
 const v=get(p);
 for(const item of el.querySelectorAll('[data-v]'))item.oninput=()=>{
   const key=item.dataset.v;v[key]=Number(item.value);
   item.previousElementSibling.textContent=value(v,key);
   el.querySelector('.f9pic').innerHTML=image(p,v);
 };
}
return {html,mount,contours,losses};
})();
