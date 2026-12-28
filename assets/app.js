// Custom lesson content. The slide frame, keyboard shortcuts and ink are the ISE 5405 runtime.
(async () => {
'use strict';
await MathJax.startup.promise;
Object.assign(MathJax.startup.document.options,{
  enableSpeech:false,enableBraille:false,enableEnrichment:false,enableExplorer:false
});
const $ = (s,el=document) => el.querySelector(s);
const encode = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const isGD=course.number==='09', id='ise5406-'+course.number;
const figures=isGD?window.lectureNine:window.lectureOne;
const cell = lecture.find(p=>p.layout==='lab');
const key = id+'-cell-v1';
const base = () => ({src:cell.code, committed:cell.code, trace:cell.sample||[], step:isGD?6:28,kappa:10,
  text:cell.stdout||'Run the code to generate a trace.', status:cell.sample?'Notebook output':'Ready'});
let state = base(), running=false, invalid=false;
try {
  const saved=JSON.parse(localStorage.getItem(key));
  if(saved && saved.original===cell.code && Array.isArray(saved.trace)) state=saved;
} catch {}
function save() {
  try {localStorage.setItem(key, JSON.stringify({...state,original:cell.code}))}
  catch { $('#native-deck').dataset.unsaved='true' }
}

function labPlot(){
 const t=state.trace,k=state.step;
 if(!t.length)return '<p>Run the Python cell to display its result.</p>';
 if(isGD)return figures.contours(t,k,state.kappa,true);
 let xmin=Math.min(...t.map(a=>a[0])),xmax=Math.max(...t.map(a=>a[0]));
 const cmin=Math.min(...t.map(a=>a[1])), cmax=Math.max(...t.map(a=>a[1]));
 const X=x=>46+(x-xmin)/(xmax-xmin||1)*360;
 const Y=c=>194-(c-cmin)/(cmax-cmin||1)*139;
 let g='<text x="11" y="22" fill="#1d363b" font-weight="700">Total cost</text>';
 const [flow,cost]=t[k];
 g+=`<text x="417" y="22" fill="#861f41" text-anchor="end">x₁ = ${flow.toFixed(2)} · cost = ${cost.toFixed(3)}</text>`;
 for(const n of [0,1,2,3,4]){
   const x=xmin+(xmax-xmin)*n/4;
   g+=`<text x="${X(x)}" y="214" font-size="14" text-anchor="middle">${+x.toFixed(2)}</text>`;
 }
 for(const n of [0,1,2]){
   const y=cmin+(cmax-cmin)*n/2;
   g+=`<path d="M46 ${Y(y)}H406" stroke="#d5dddb"/><text x="39" y="${Y(y)+5}" text-anchor="end" font-size="14">${+y.toFixed(2)}</text>`;
 }
 const pts=t.map(([x,y])=>X(x)+','+Y(y)).join(' ');
 g+=`<polyline points="${pts}" stroke="#096c70" stroke-width="2.8" fill="none"/>
 <path d="M${X(flow)} 42V194" stroke="#861f41" stroke-dasharray="4 4"/>
 <circle cx="${X(flow)}" cy="${Y(cost)}" r="6.5" fill="#861f41" stroke="white" stroke-width="2"/>`;
 return `<svg role="img" viewBox="0 0 430 222" aria-label="Route 1 flow ${flow.toFixed(2)}. Cost ${cost.toFixed(3)}.">${g}</svg>`;
}
function graphHTML(compact, paper) {
 const n=Math.max(0,state.trace.length-1),k=Math.min(n,state.step);
 const controls=paper?'':`<button data-inc="-1" aria-label="Previous point">−</button>
 <input type="range" aria-label="Select a point" min="0" max="${n}" value="${k}">
 <button data-inc="1" aria-label="Next point">+</button>`;
 return `<div class="figure ${compact?'compact':''}"><div class="panes">${compact?labPlot():labPlot()+figures.losses(state.trace,k,state.kappa)}</div>
 <div class="rangebar"><output>${isGD?'Update':'Sample'} ${k} / ${n}</output>${controls}</div></div>`;
}
function highlighted(code){
  const escaped = encode(code);
  return escaped.replace(/(#.*$|f?".*?"|'.*?'|\b(?:from|import|def|for|in|return|if|as|else|while|break|class|True|False|None)\b|\b(?:print|exp|range|len|max|min|float)\b|\b\d+(?:\.\d+)?\b)/gm, token=>{
    const style = /^#/.test(token)?'comment':/^f?["']/.test(token)?'str':/^\d/.test(token)?'num':/^(print|exp|range|len|max|min|float)$/.test(token)?'func':'kw';
    return '<span class="'+style+'">'+token+'</span>';
  });
}
function labHTML(paper) {
  const code = paper?state.committed:state.src;
  return `<div class="lab">
    <div class="notebook">
      <div class="cell-head"><span>Python 3</span>${paper?'':`<button class="restore">Reset</button><button class="run" title="Shift + Enter">▶ Run</button>`}</div>
      <div class="editor"><pre aria-hidden="true">${highlighted(code)}\n</pre>${paper?'':`<textarea aria-label="Python code" autocapitalize="off" autocomplete="off" spellcheck="false" wrap="off">${encode(code)}</textarea>`}</div>
    </div>
    <div class="lab-right">${graphHTML(true,paper)}
      <div class="console"><div class="status-line" role="status">${encode(state.status)}</div><pre class="stdout">${encode(state.text)}</pre></div>
    </div>
  </div>`;
}

function content(p,paper) {
  const figure=()=>`<div class="viz">${figures.html(p,paper)}</div>`;
  switch(p.layout) {
    case 'visual':case 'hero':return `<div class="hero"><div>${p.body}</div>${figure()}</div>`;
    case 'pair':return p.body+`<div class="split"><div>${p.left}</div><div>${p.right}</div></div>`+p.bottom;
    case 'lab':return p.body+labHTML(paper);
    case 'replay':return p.body+(p.id==='l09-compare'?graphHTML(false,paper):figure())+p.bottom;
    default:return p.body;
  }
}
function redraw(el){
  const fig=$('.figure',el);
  if(!fig||state.trace.length<2)return;
  $('.panes',fig).innerHTML=labPlot()+(fig.classList.contains('compact')?'':figures.losses(state.trace,state.step,state.kappa));
  $('output',fig).textContent=`${isGD?'Update':'Sample'} ${state.step} / ${state.trace.length-1}`;
  const range=$('input',fig);
  if (range) {
    range.max=state.trace.length-1;
    range.value=state.step;
    $('[data-inc="-1"]',fig).disabled=state.step===0;
    $('[data-inc="1"]',fig).disabled=state.step===state.trace.length-1;
  }
}
function labStatus(){
  const el=$('.ns-slide-surface .lab');
  if(!el)return;
  $('.run',el).textContent=running?'■ Stop':'▶ Run';
  $('.restore',el).disabled=running;
  const dirty=state.src!==state.committed;
  $('.status-line',el).textContent=running?'Running Python…':invalid?'Error · last plot retained':dirty?'Edited · run to update':state.status;
  $('.stdout',el).textContent=state.text;
  $('.console',el).classList.toggle('problem',invalid);
  $('.stdout',el).scrollTop=invalid?$('.stdout',el).scrollHeight:0;
}
async function runCell(){
  if (running){ lecturePython.stop(); return; }
  const source=state.src;
  running=true;invalid=false;labStatus();
  try {
    const res=await lecturePython.run(source);
    if (res.value && (res.value.length<2 || res.value.length>5000))
      throw Error('Use 2 to 5,000 pairs in trace.');
    state.committed=source;
    if(res.value){
      state.trace=res.value;
      if(isGD)state.kappa=res.kappa||10;
      state.step=Math.min(state.step,state.trace.length-1);
      state.status='Executed · Python 3';
    } else {
      state.status='Executed · previous plot retained';
    }
    state.text=(res.stdout+res.stderr).trimEnd().slice(-10000)||'Cell completed without printed output.';
    save();
  }catch(error) {
    invalid=true;
    state.text=String(error.message).slice(-6000);
  }finally{
    running=false;
    labStatus();
    redraw($('.ns-slide-surface'));
    view.printReady=view.preparePrintDeck();
  }
}
function mount(ctx,p){
  const root=ctx.slideElement;
  if($('.viz',root))figures.mount($('.viz',root),p);
  const range=$('.rangebar input',root);
  if(range){
    const set=v=>{state.step=Math.max(0,Math.min(v,state.trace.length-1));save();redraw(root);};
    range.oninput=()=>set(+range.value);
    root.querySelectorAll('[data-inc]').forEach(b=>b.onclick=()=>set(state.step+Number(b.dataset.inc)));
    redraw(root);
  }
  const editor=$('.editor textarea',root);
  if(!editor)return;
  const highlight=$('.editor pre',root);
  const sync=()=>{highlight.scrollTop=editor.scrollTop;highlight.scrollLeft=editor.scrollLeft};
  editor.onscroll=sync;
  editor.oninput=()=>{
    state.src=editor.value;highlight.innerHTML=highlighted(editor.value)+'\n';sync();
    invalid=false;labStatus();save();
  };
  editor.onkeydown=e=>{
    e.stopPropagation();
    if(e.key==='Enter' && (e.shiftKey||e.metaKey||e.ctrlKey)){e.preventDefault();runCell()}
    if(e.key==='Escape')editor.blur();
    if(e.key==='Tab'&&!e.shiftKey){
      e.preventDefault();editor.setRangeText('    ',editor.selectionStart,editor.selectionEnd,'end');editor.oninput();
    }
  };
  $('.run',root).onclick=runCell;
  $('.restore',root).onclick=()=>{
    state=base();invalid=false;editor.value=state.src;editor.oninput();redraw(root);
    view.printReady=view.preparePrintDeck();
  };
  labStatus();
}
const slides=lecture.map(p=>({
  title:p.title,id:p.id,eyebrow:p.section,className:'course-slide layout-'+p.layout+(p.small?' size-small':''),
  get html(){return content(p,false)},get printHtml(){return content(p,true)},onMount:ctx=>mount(ctx,p)
}));

const view=mountNativeDeck('#native-deck',{id,metadata:{id,course:'ISE 5406',title:course.number+'  /  '+course.title,
  homeUrl:'../../index.html',homeLabel:'← Lectures',pdfLabel:'Download .ipynb',pdfUrl:course.filename},slides},{whiteboards:3});
const links=$('.ns-document-links');
const codeButton=document.createElement('button');
codeButton.className='ns-link-button python-link';
codeButton.textContent='Python cell';
links.prepend(codeButton);
codeButton.onclick=()=>{
  view.setAnnotationMode('none');
  view.goTo(cell.id);
  $('.ns-slide-surface textarea').focus({preventScroll:true});
};
const download=$('[data-role="pdf-link"]');

download.download=course.filename;
download.onclick=async event=>{
 if(state.src===cell.code||location.protocol==='file:')return;
 event.preventDefault();
 try{
    const result=await fetch(course.filename);
    if(!result.ok)throw new Error('Notebook unavailable');
    const studentCopy=await result.json();
    const target=studentCopy.cells.find(c=>c.id===cell.cellId);
    target.source=[state.src];
    const a=document.createElement('a');
    const data=new Blob([JSON.stringify(studentCopy,null,1)],{type:'application/x-ipynb+json'});
    a.href=URL.createObjectURL(data);a.download=course.filename;a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),2000);
 }catch{view.announce('Download failed. Retry or use the original notebook on the course homepage.')}
};
const notesKey=id+'-notes';
let notes={};
try{ notes=JSON.parse(localStorage.getItem(notesKey)||'{}'); }catch{}
const memo=document.createElement('button');
memo.className='ns-link-button';memo.textContent='Notes';
links.prepend(memo);
memo.onclick=()=>{
  view.setAnnotationMode('none');
  const key=view.currentAnnotationKey();
  const dlg=$('#note-dialog');
  const input=$('textarea',dlg);
  input.value=notes[key]||'';
  $('h2',dlg).textContent='Notes · '+(view.viewMode==='whiteboard'?'Whiteboard '+view.whiteboardIndex:view.currentSlide.title);
  input.oninput=()=>{
    notes[key]=input.value;
    try{localStorage.setItem(notesKey,JSON.stringify(notes))}catch{$('p',dlg).textContent='Storage unavailable. Save a PDF before leaving.'}
  };
  dlg.showModal();input.focus();
};
const dlg=document.createElement('dialog');
dlg.id='note-dialog';
dlg.innerHTML='<form method="dialog"><h2></h2><textarea aria-label="Lecture notes" rows="6" maxlength="600" placeholder="Add a comment to this slide…"></textarea><p>Saved in this browser. Included in the handout.</p><button class="ns-control ns-control-primary">Done</button></form>';
view.root.append(dlg);
dlg.onkeydown=e=>e.stopPropagation();
function inkSVG(strokes) {
  const ns='http://www.w3.org/2000/svg';
  const svg=document.createElementNS(ns,'svg');
  svg.setAttribute('class','ns-print-annotation');
  svg.setAttribute('viewBox','0 0 1600 900');
  svg.setAttribute('preserveAspectRatio','none');
  for (const stroke of strokes){
    if(!stroke.points.length)continue;
    const line=document.createElementNS(ns,'polyline');
    const pts=stroke.points.map(p=>[p.x*1600,p.y*900].join(','));
    if(pts.length===1)pts.push((stroke.points[0].x*1600+.1)+','+stroke.points[0].y*900);
    line.setAttribute('points',pts.join(' '));line.setAttribute('stroke-width',1600*stroke.width);
    line.setAttribute('stroke',/^#[0-9a-f]{3,8}$/i.test(stroke.color)?stroke.color:'#153d63');
    line.setAttribute('stroke-linejoin','round');line.setAttribute('stroke-linecap','round');line.setAttribute('fill','none');
    svg.append(line);
  }
  return svg;
}
// Print annotated whiteboards and typed notes as full pages. Never execute code for a handout.
view.refreshPrintAnnotations=function(){
 const pages=this.elements.printDeck;
 pages.querySelectorAll('.supplement,.ns-print-annotation').forEach(p=>p.remove());
 const print=[...pages.querySelectorAll('.ns-print-slide')];
 const appendPage=()=>{
   const page=document.createElement('article');
   page.className='ns-print-slide ns-slide supplement';pages.append(page);return page;
 };
 function addInk(el,key,label){
   const strokes=view.annotationStore.strokes(key);
   if(strokes.length)(el||appendPage()).append(inkSVG(strokes));
   if(notes[key]?.trim()){
     const page=appendPage();
     const title=document.createElement('h2');title.textContent=label;
     const note=document.createElement('p');note.textContent=notes[key];page.append(title,note);
   }
 }
 slides.forEach((p,i)=>{
   const page=print[i];if(!page)return;
   if ($('.figure',page)) redraw(page);
   addInk(page,'slide-'+p.id,p.title);
 });
 for(let i=1;i<=3;i++) addInk(null,'whiteboard-'+i,'Whiteboard '+i);
};
view.refreshPrintAnnotations();
})();
