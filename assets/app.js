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
const base = () => ({src:cell.code, committed:cell.code, trace:cell.sample||[], step:isGD?6:1,kappa:10,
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
 const [prediction, actual]=t[k];
 const y=i=>84+59*i;
 const trip=t.length===3?'ABC'[k]:String(k+1);
 let g=`<text x="13" y="20" font-size="17" fill="#1d363b">Trip ${trip} · minutes</text>
 <text x="417" y="20" font-size="16" text-anchor="end" font-weight="650" fill="#861f41">Error² = ${((prediction-actual)**2).toFixed(2)}</text>`;
 const low=Math.min(0,...t.flat()),high=Math.max(1,...t.flat());
 const pos=v=>53+334*(v-low)/(high-low);
 for(let j=0;j<=4;j++){
   const v=low+(high-low)*j/4;
   g+=`<path d="M${pos(v)} 47V173" stroke="#d5dddb"/><text x="${pos(v)}" y="196" font-size="14" text-anchor="middle">${+v.toFixed(2)}</text>`;
 }
 [prediction,actual].forEach((v,i)=>{
   const tint=i?'#096c70':'#861f41', name=i?'Observed':'Predicted';
   const a=pos(0),b=pos(v);
   g+=`<text x="53" y="${y(i)-13}" font-size="15" font-weight="650" fill="${tint}">${name} · ${+v.toFixed(3)}</text>
   <rect x="${Math.min(a,b)}" y="${y(i)-4}" width="${Math.abs(a-b)}" height="19" rx="3" fill="${tint}"/>`;
 });
 return `<svg role="img" viewBox="0 0 430 205" aria-label="Trip ${trip}. Prediction ${prediction.toFixed(2)} minutes. Observed ${actual.toFixed(2)} minutes.">${g}</svg>`;
}
function progressLabel(k,n){
 return isGD?`Update ${k} / ${n}`:`Trip ${k+1} / ${n+1}`;
}
function graphHTML(compact, paper) {
 const n=Math.max(0,state.trace.length-1),k=Math.min(n,state.step);
 const controls=paper?'':`<button data-inc="-1" aria-label="Previous point">−</button>
 <input type="range" aria-label="Select a point" min="0" max="${n}" value="${k}">
 <button data-inc="1" aria-label="Next point">+</button>`;
 return `<div class="figure ${compact?'compact':''}"><div class="panes">${compact?labPlot():labPlot()+figures.losses(state.trace,k,state.kappa)}</div>
 <div class="rangebar"><output>${progressLabel(k,n)}</output>${controls}</div></div>`;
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

// One question per slide. Typed notes and pen marks have their own storage.
// Quiz choices live only in this tab and the handout always shows the reasoning.
const attempts=new Map();
function quizHTML(p,paper) {
 const q=p.quiz;
 if(paper) return p.body+`<ol type="A">${q.choices.map(t=>'<li>'+encode(t)+'</li>').join('')}</ol>
    <div class="solution"><p><strong>Answer ${'ABC'[q.correct]}.</strong> ${encode(q.rationale)}</p></div>`;
 return p.body+`<div class="quick-quiz" role="group" aria-label="Choose one answer">
   <div class="quiz-options">${q.choices.map((t,i)=>`
   <button type="button" class="quiz-option"><span class="quiz-letter">${'ABC'[i]}</span>
      <span>${encode(t)}</span><span class="quiz-mark"></span></button>`).join('')}</div>
   <div class="quiz-review"><div class="quiz-feedback" role="status" aria-live="polite" aria-atomic="true"></div>
   <button class="quiz-retry" type="button" hidden>Try again</button></div>
   </div>`;
}
function bindQuiz(root,p) {
 const q=p.quiz,buttons=[...root.querySelectorAll('.quiz-option')];
 const feedback=$('.quiz-feedback',root),retry=$('.quiz-retry',root);
 function show(selected){
   const answered=selected!==undefined;
   buttons.forEach((b,i)=>{
     const mark=$('.quiz-mark',b);
     b.disabled=answered;
     mark.textContent='';
     delete b.dataset.correct;
     if(answered && i===q.correct){
       b.dataset.correct='true';
       mark.textContent='✓ Correct';
     }else if(answered && i===selected){
       b.dataset.correct='false';
       mark.textContent='× Your choice';
     }
   });
   retry.hidden=!answered;
   if(!answered){feedback.textContent='Select an answer to check your reasoning.';return;}
   const right=selected===q.correct;
   feedback.textContent=(right?'Correct. ':q.feedback[selected]+' ')+q.rationale;
 }
 buttons.forEach((b,i)=>b.onclick=()=>{
   attempts.set(p.id,i);
   show(i);
   retry.focus({preventScroll:true});
   if(matchMedia('(max-width:760px)').matches)feedback.parentElement.scrollIntoView({block:'nearest'});
 });
 retry.onclick=()=>{
   attempts.delete(p.id);show();buttons[0].focus({preventScroll:true});
   if(matchMedia('(max-width:760px)').matches)root.closest('.ns-stage-area')?.scrollTo(0,0);
 };
 show(attempts.get(p.id));
}

function content(p,paper) {
  const figure=()=>`<div class="viz">${figures.html(p,paper)}</div>`;
  switch(p.layout) {
    case 'quiz':return quizHTML(p,paper);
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
  $('output',fig).textContent=progressLabel(state.step,state.trace.length-1);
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
  if(!isGD && matchMedia('(max-width:760px)').matches)root.closest('.ns-stage-area')?.scrollTo(0,0);
  if(p.layout==='quiz')bindQuiz(root,p);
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
if(!isGD)view.root.classList.add('course-regression');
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
