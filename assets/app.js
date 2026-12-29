// Generalized ISE 5406 slide application built over the ISE 5405 native runtime.
// Dynamic visualizations run in lightweight JavaScript (no Pyodide kernel).
(async () => {
  'use strict';
  await MathJax.startup.promise;
  Object.assign(MathJax.startup.document.options, {
    enableSpeech: false,
    enableBraille: false,
    enableEnrichment: false,
    enableExplorer: false
  });

  const $ = (s, el = document) => el.querySelector(s);
  const id = 'ise5406-' + course.number;
  const figures = (window.iseFigures && window.iseFigures[course.number]) || null;

  function typeset(el) {
    if (!el || !window.MathJax || !MathJax.typesetPromise) return;
    MathJax.typesetClear([el]);
    MathJax.typesetPromise([el]).catch(() => {});
  }

  // Clickable quick quizzes with MathJax support in choices and feedback.
  const attempts = new Map();
  function quizHTML(p, paper) {
    const q = p.quiz;
    if (paper) {
      return p.body +
        `<ol type="A">${q.choices.map(t => `<li>${t}</li>`).join('')}</ol>` +
        `<div class="solution"><p><strong>Answer ${'ABC'[q.correct]}.</strong> ${q.rationale}</p></div>`;
    }
    return p.body +
      `<div class="quick-quiz" role="group" aria-label="Choose one answer">
        <div class="quiz-options">${q.choices.map((t, i) => `
          <button type="button" class="quiz-option">
            <span class="quiz-letter">${'ABC'[i]}</span>
            <span class="quiz-choice-text">${t}</span>
            <span class="quiz-mark"></span>
          </button>`).join('')}
        </div>
        <div class="quiz-review">
          <div class="quiz-feedback" role="status" aria-live="polite" aria-atomic="true"></div>
          <button class="quiz-retry" type="button" hidden>Try again</button>
        </div>
      </div>`;
  }

  function bindQuiz(root, p) {
    const q = p.quiz;
    const buttons = [...root.querySelectorAll('.quiz-option')];
    const feedback = $('.quiz-feedback', root);
    const retry = $('.quiz-retry', root);

    function show(selected) {
      const answered = selected !== undefined;
      buttons.forEach((b, i) => {
        const mark = $('.quiz-mark', b);
        b.disabled = answered;
        mark.textContent = '';
        delete b.dataset.correct;
        if (answered && i === q.correct) {
          b.dataset.correct = 'true';
          mark.textContent = '✓ Correct';
        } else if (answered && i === selected) {
          b.dataset.correct = 'false';
          mark.textContent = '× Your choice';
        }
      });
      retry.hidden = !answered;
      if (!answered) {
        feedback.innerHTML = 'Select an answer to check your reasoning.';
        return;
      }
      const right = selected === q.correct;
      const prefix = right ? '<strong>Correct.</strong> ' : `${q.feedback[selected]} `;
      feedback.innerHTML = prefix + q.rationale;
      typeset(feedback);
    }

    buttons.forEach((b, i) => {
      b.onclick = () => {
        attempts.set(p.id, i);
        show(i);
        retry.focus({ preventScroll: true });
        if (matchMedia('(max-width:760px)').matches) {
          feedback.parentElement.scrollIntoView({ block: 'nearest' });
        }
      };
    });

    retry.onclick = () => {
      attempts.delete(p.id);
      show();
      buttons[0].focus({ preventScroll: true });
      if (matchMedia('(max-width:760px)').matches) {
        root.closest('.ns-stage-area')?.scrollTo(0, 0);
      }
    };

    show(attempts.get(p.id));
  }

  function figureBlock(p, paper) {
    if (!p.figure || !figures) return '';
    return `<div class="viz">${figures.html(p, paper)}</div>`;
  }

  function content(p, paper) {
    switch (p.layout) {
      case 'title':
        return `<div class="title-card">${p.body}</div>`;
      case 'cover':
        return `<div class="cover-grid"><div class="cover-copy">${p.body}</div><div class="cover-visual">${figureBlock(p, paper)}</div></div>`;
      case 'quiz':
        return quizHTML(p, paper);
      case 'hero':
      case 'visual':
        return `<div class="hero"><div>${p.body}</div>${figureBlock(p, paper)}</div>`;
      case 'wide-visual':
        return (p.body ? `<div class="wide-lead">${p.body}</div>` : '') + figureBlock(p, paper) + (p.bottom || '');
      case 'pair':
        return p.body + `<div class="split"><div>${p.left || ''}</div><div>${p.right || ''}</div></div>` + (p.bottom || '');
      default:
        return p.body + (p.bottom || '');
    }
  }

  function mount(ctx, p) {
    const root = ctx.slideElement;
    if (matchMedia('(max-width:760px)').matches) {
      root.closest('.ns-stage-area')?.scrollTo(0, 0);
    }
    if (p.layout === 'quiz') bindQuiz(root, p);
    const viz = $('.viz', root);
    if (viz && figures && figures.mount) {
      figures.mount(viz, p);
    }
  }

  const slides = lecture.map(p => ({
    title: p.title,
    id: p.id,
    eyebrow: p.section || '',
    className: 'course-slide layout-' + p.layout + (p.compact ? ' size-compact' : ''),
    get html() { return content(p, false); },
    get printHtml() { return content(p, true); },
    onMount: ctx => mount(ctx, p)
  }));

  const meta = {
    id,
    course: 'ISE 5406',
    title: course.number + '  /  ' + course.title,
    homeUrl: '../../index.html',
    homeLabel: '← Course Home',
    pdfLabel: course.filename ? 'Download .ipynb' : 'Syllabus (PDF)',
    pdfUrl: course.filename ? course.filename : '../../syllabus.pdf'
  };

  const view = mountNativeDeck('#native-deck', { id, metadata: meta, slides }, { whiteboards: 3 });

  const downloadLink = $('[data-role="pdf-link"]');
  if (downloadLink && course.filename) {
    downloadLink.download = course.filename;
  }

  // Typed per-slide instructor/student notes (saved locally in browser profile).
  const links = $('.ns-document-links');
  const notesKey = id + '-notes';
  let notes = {};
  try { notes = JSON.parse(localStorage.getItem(notesKey) || '{}'); } catch {}

  const memo = document.createElement('button');
  memo.className = 'ns-link-button';
  memo.textContent = 'Notes';
  links.prepend(memo);

  const dlg = document.createElement('dialog');
  dlg.id = 'note-dialog';
  dlg.innerHTML = '<form method="dialog"><h2></h2><textarea aria-label="Lecture notes" rows="6" maxlength="800" placeholder="Add a personal note to this slide…"></textarea><p>Saved in this browser and included in Print / Handout.</p><button class="ns-control ns-control-primary">Done</button></form>';
  view.root.append(dlg);
  dlg.onkeydown = e => e.stopPropagation();

  memo.onclick = () => {
    view.setAnnotationMode('none');
    const key = view.currentAnnotationKey();
    const input = $('textarea', dlg);
    input.value = notes[key] || '';
    $('h2', dlg).textContent = 'Notes · ' + (view.viewMode === 'whiteboard' ? 'Whiteboard ' + view.whiteboardIndex : view.currentSlide.title);
    input.oninput = () => {
      notes[key] = input.value;
      try { localStorage.setItem(notesKey, JSON.stringify(notes)); }
      catch { $('p', dlg).textContent = 'Browser storage unavailable. Use Print to save a PDF.'; }
    };
    dlg.showModal();
    input.focus();
  };

  function inkSVG(strokes) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'ns-print-annotation');
    svg.setAttribute('viewBox', '0 0 1600 900');
    svg.setAttribute('preserveAspectRatio', 'none');
    for (const stroke of strokes) {
      if (!stroke.points.length) continue;
      const line = document.createElementNS(ns, 'polyline');
      const pts = stroke.points.map(pt => [pt.x * 1600, pt.y * 900].join(','));
      if (pts.length === 1) pts.push((stroke.points[0].x * 1600 + .1) + ',' + stroke.points[0].y * 900);
      line.setAttribute('points', pts.join(' '));
      line.setAttribute('stroke-width', 1600 * stroke.width);
      line.setAttribute('stroke', /^#[0-9a-f]{3,8}$/i.test(stroke.color) ? stroke.color : '#153d63');
      line.setAttribute('stroke-linejoin', 'round');
      line.setAttribute('stroke-linecap', 'round');
      line.setAttribute('fill', 'none');
      svg.append(line);
    }
    return svg;
  }

  view.refreshPrintAnnotations = function () {
    const pages = this.elements.printDeck;
    pages.querySelectorAll('.supplement,.ns-print-annotation').forEach(p => p.remove());
    const printSlides = [...pages.querySelectorAll('.ns-print-slide')];
    const appendPage = () => {
      const page = document.createElement('article');
      page.className = 'ns-print-slide ns-slide supplement';
      pages.append(page);
      return page;
    };
    function addInk(el, key, label) {
      const strokes = view.annotationStore.strokes(key);
      if (strokes.length) (el || appendPage()).append(inkSVG(strokes));
      if (notes[key]?.trim()) {
        const page = appendPage();
        const title = document.createElement('h2');
        title.textContent = label;
        const note = document.createElement('p');
        note.textContent = notes[key];
        page.append(title, note);
      }
    }
    slides.forEach((p, i) => {
      const page = printSlides[i];
      if (!page) return;
      addInk(page, 'slide-' + p.id, p.title);
    });
    for (let i = 1; i <= 3; i++) addInk(null, 'whiteboard-' + i, 'Whiteboard ' + i);
  };
  view.refreshPrintAnnotations();
})();
