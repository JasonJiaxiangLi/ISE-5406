// Publication-grade interactive visualizations for ISE 5406 Lecture 4.
// All controls remain mounted across updates (in-place DOM patching only).
(() => {
  'use strict';
  window.iseFigures = window.iseFigures || {};

  // -------------------------------------------------------------------------
  // 1. Chord Inequality & Epigraph Explorer
  // -------------------------------------------------------------------------
  const chordModes = [
    {
      name: 'w² (Strict)',
      convex: true,
      fn: w => w * w,
      xDom: [-2.2, 2.2], yDom: [-0.2, 4.8],
      w1: -1.4, w2: 1.7
    },
    {
      name: '|w| (Convex)',
      convex: true,
      fn: w => Math.abs(w),
      xDom: [-2.2, 2.2], yDom: [-0.2, 2.6],
      w1: -1.5, w2: 1.8
    },
    {
      name: 'log(1+e⁻ʷ)',
      convex: true,
      fn: w => Math.log(1 + Math.exp(-w)),
      xDom: [-2.2, 2.8], yDom: [-0.1, 2.8],
      w1: -1.5, w2: 2.0
    },
    {
      name: 'Quartic (Nonconvex)',
      convex: false,
      fn: w => 0.25 * w ** 4 - (w ** 3) / 3 - w * w + 3,
      xDom: [-2.1, 2.7], yDom: [0.0, 5.2],
      w1: -1.2, w2: 1.7
    }
  ];
  const chordState = { mode: 0, lam: 0.45 };

  function buildChordParts(modeIdx, lam) {
    const P = window.isePlot, C = P.C;
    const M = chordModes[modeIdx];
    const W = 560, H = 280;
    const padL = 50, padR = 16, padT = 16, padB = 38;
    const X = P.scale(M.xDom[0], M.xDom[1], padL, W - padR);
    const Y = P.scale(M.yDom[0], M.yDom[1], H - padB, padT);

    const f1 = M.fn(M.w1), f2 = M.fn(M.w2);
    const wl = (1 - lam) * M.w1 + lam * M.w2;
    const fl = M.fn(wl);
    const chordY = (1 - lam) * f1 + lam * f2;
    const gap = chordY - fl;
    const holds = gap >= -1e-6;

    const defs = P.arrowDef('l04-ca', C.axis) +
      `<clipPath id="l04-cc"><rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4"/></clipPath>`;

    let body = `<rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4" fill="#fbfcfc" stroke="#dde5e6" stroke-width="1"/>`;
    body += P.axes({
      xScale: X, yScale: Y, xDomain: M.xDom, yDomain: M.yDom,
      xTicks: [-2, -1, 0, 1, 2], yTicks: M.yDom[1] > 3.5 ? [0, 1, 2, 3, 4] : [0, 0.5, 1, 1.5, 2, 2.5],
      xLabel: 'Decision w', yLabel: 'Height t / f(w)',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, M.yDom[1] > 3.5 ? 0 : 1),
      arrowId: 'l04-ca', zeroAxes: true
    });

    body += '<g clip-path="url(#l04-cc)">';
    // Shaded epigraph above curve
    body += `<path d="${P.areaPath(M.fn, M.xDom[0], M.xDom[1], M.yDom[1] + 0.3, 140, X, Y)}" fill="${M.convex ? C.teal : C.orange}" fill-opacity="0.13"/>`;
    body += `<path d="${P.curvePath(M.fn, M.xDom[0], M.xDom[1], 160, X, Y, [M.yDom[0] - 0.5, M.yDom[1] + 0.6])}" fill="none" stroke="${C.maroon}" stroke-width="2.8"/>`;

    // Secant chord & vertical gap
    body += `<line x1="${X(M.w1).toFixed(1)}" y1="${Y(f1).toFixed(1)}" x2="${X(M.w2).toFixed(1)}" y2="${Y(f2).toFixed(1)}" stroke="${holds ? C.orangeDeep : C.red}" stroke-width="2.2" stroke-dasharray="5 3"/>`;
    body += `<line x1="${X(wl).toFixed(1)}" y1="${Y(fl).toFixed(1)}" x2="${X(wl).toFixed(1)}" y2="${Y(chordY).toFixed(1)}" stroke="${holds ? C.teal : C.red}" stroke-width="2.6"/>`;

    body += `<circle cx="${X(M.w1).toFixed(1)}" cy="${Y(f1).toFixed(1)}" r="4.8" fill="${C.maroon}" stroke="#fff" stroke-width="1.6"/>`;
    body += `<circle cx="${X(M.w2).toFixed(1)}" cy="${Y(f2).toFixed(1)}" r="4.8" fill="${C.maroon}" stroke="#fff" stroke-width="1.6"/>`;
    body += `<circle cx="${X(wl).toFixed(1)}" cy="${Y(chordY).toFixed(1)}" r="5.2" fill="${holds ? C.orange : C.red}" stroke="#fff" stroke-width="1.7"/>`;
    body += `<circle cx="${X(wl).toFixed(1)}" cy="${Y(fl).toFixed(1)}" r="5.8" fill="${holds ? C.teal : C.red}" stroke="#fff" stroke-width="1.9"/>`;
    body += '</g>';

    const kpiInner = [
      { label: 'f(w(λ))', value: P.fmt(fl, 3), tone: 'maroon' },
      { label: 'Chord height', value: P.fmt(chordY, 3), tone: 'orange' },
      { label: 'Chord − f(w)', value: P.signed(gap, 3), tone: holds ? 'ok' : 'warn' },
      { label: 'Chord Test', value: holds ? 'Inside epi ✓' : 'Violated ✗', tone: holds ? 'ok' : 'warn' }
    ].map(it => `<div class="pk-kpi" data-tone="${it.tone}"><span class="pk-kpi-label">${it.label}</span><span class="pk-kpi-val">${it.value}</span></div>`).join('');

    return {
      svg: P.svgFrame(W, H, `Epigraph and secant chord for ${M.name} at lambda=${P.fmt(lam, 2)}.`, body, defs),
      kpiInner,
      outLam: `λ = ${P.fmt(lam, 2)}`,
      activeModes: chordModes.map((_, i) => i === modeIdx)
    };
  }

  function renderChord(paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildChordParts(chordState.mode, chordState.lam);
    const controls = P.controlsHTML({
      paper,
      sliders: [{ name: 'lam', label: 'Convex weight λ', min: 0, max: 1, step: 0.01, value: chordState.lam, display: parts.outLam }],
      presets: chordModes.map((m, i) => ({ label: m.name, active: parts.activeModes[i] }))
    });
    return `<div class="pk-card" data-fig="chord-epigraph">
      <div class="pk-header">
        <span class="pk-title">Epigraph epi(f) &amp; Jensen Chord Inequality</span>
        ${P.legendHTML([
          { kind: 'line', color: C.maroon, label: 'Graph f(w)' },
          { kind: 'band', color: 'rgba(9,108,112,0.18)', label: 'epi(f)' },
          { kind: 'dash', color: C.orangeDeep, label: 'Secant chord' }
        ])}
      </div>
      <div class="pk-side-wide">
        <div class="pk-stage" data-slot="svg">${parts.svg}</div>
        <div class="pk-sidebar">
          <div class="pk-kpis" data-slot="kpis">${parts.kpiInner}</div>
          ${controls}
        </div>
      </div>
    </div>`;
  }

  function updateChord(el) {
    const parts = buildChordParts(chordState.mode, chordState.lam);
    const svg = el.querySelector('[data-slot="svg"]');
    const kpis = el.querySelector('[data-slot="kpis"]');
    const out = el.querySelector('[data-out="lam"]');
    if (svg) svg.innerHTML = parts.svg;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    if (out) out.textContent = parts.outLam;
    el.querySelectorAll('[data-preset]').forEach((b, i) => b.setAttribute('aria-pressed', parts.activeModes[i] ? 'true' : 'false'));
  }

  // -------------------------------------------------------------------------
  // 2. Logistic Regression: Non-Separable vs. Separable + L2 Regularization
  // -------------------------------------------------------------------------
  const logState = { mode: 1, lam: 0.0, w: 2.2 };

  function evalLogistic(mode, lam, w) {
    const base = mode === 0
      ? 0.5 * Math.log(1 + Math.exp(-w)) + 0.5 * Math.log(1 + Math.exp(2 * w))
      : Math.log(1 + Math.exp(-w));
    return base + 0.5 * lam * w * w;
  }

  function gradLogistic(mode, lam, w) {
    const baseG = mode === 0
      ? -0.5 / (1 + Math.exp(w)) + 1 / (1 + Math.exp(-2 * w))
      : -1 / (1 + Math.exp(w));
    return baseG + lam * w;
  }

  function findLogisticOpt(mode, lam) {
    if (mode === 1 && lam < 1e-4) return { attained: false, wStar: Infinity, fStar: 0 };
    // Bisection on strictly increasing derivative gradLogistic
    let lo = -12, hi = 12;
    for (let i = 0; i < 55; i++) {
      const mid = 0.5 * (lo + hi);
      if (gradLogistic(mode, lam, mid) < 0) lo = mid; else hi = mid;
    }
    const wStar = 0.5 * (lo + hi);
    return { attained: true, wStar, fStar: evalLogistic(mode, lam, wStar) };
  }

  function buildLogParts(mode, lam, w) {
    const P = window.isePlot, C = P.C;
    const W = 560, H = 280;
    const padL = 52, padR = 16, padT = 16, padB = 38;
    const xmin = -2.6, xmax = 5.6, ymin = -0.08, ymax = 2.9;
    const X = P.scale(xmin, xmax, padL, W - padR);
    const Y = P.scale(ymin, ymax, H - padB, padT);

    const fn = t => evalLogistic(mode, lam, t);
    const opt = findLogisticOpt(mode, lam);
    const fw = fn(w), gw = gradLogistic(mode, lam, w);

    const defs = P.arrowDef('l04-la', C.axis) +
      `<clipPath id="l04-lc"><rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4"/></clipPath>`;

    let body = `<rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4" fill="#fbfcfc" stroke="#dde5e6" stroke-width="1"/>`;
    body += P.axes({
      xScale: X, yScale: Y, xDomain: [xmin, xmax], yDomain: [ymin, ymax],
      xTicks: [-2, -1, 0, 1, 2, 3, 4, 5], yTicks: [0, 0.5, 1, 1.5, 2, 2.5],
      xLabel: 'Weight w', yLabel: 'Loss L(w)',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 1),
      arrowId: 'l04-la', zeroAxes: true
    });

    body += '<g clip-path="url(#l04-lc)">';
    if (mode === 1 && lam > 1e-4) {
      // Show unregularized ghost curve for reference
      body += `<path d="${P.curvePath(t => evalLogistic(1, 0, t), xmin, xmax, 140, X, Y, [ymin, ymax + 0.5])}" fill="none" stroke="${C.slate}" stroke-opacity="0.45" stroke-width="1.6" stroke-dasharray="5 4"/>`;
    }
    body += `<path d="${P.curvePath(fn, xmin, xmax, 160, X, Y, [ymin, ymax + 0.5])}" fill="none" stroke="${C.maroon}" stroke-width="2.9"/>`;

    if (opt.attained && opt.wStar >= xmin && opt.wStar <= xmax) {
      body += `<line x1="${X(opt.wStar).toFixed(1)}" y1="${Y(opt.fStar).toFixed(1)}" x2="${X(opt.wStar).toFixed(1)}" y2="${H - padB}" stroke="${C.teal}" stroke-width="1.3" stroke-dasharray="3 3"/>`;
      body += `<circle cx="${X(opt.wStar).toFixed(1)}" cy="${Y(opt.fStar).toFixed(1)}" r="5.5" fill="${C.teal}" stroke="#fff" stroke-width="1.8"/>`;
      const lx = P.clamp(X(opt.wStar) + 10, padL + 50, W - padR - 68);
      body += `<text x="${lx.toFixed(1)}" y="${P.clamp(Y(opt.fStar) - 10, padT + 14, H - padB - 14).toFixed(1)}" fill="${C.teal}" font-size="11" font-weight="680">w* = ${P.fmt(opt.wStar, 2)}</text>`;
    } else if (!opt.attained) {
      body += `<line x1="${padL}" y1="${Y(0).toFixed(1)}" x2="${W - padR}" y2="${Y(0).toFixed(1)}" stroke="${C.red}" stroke-width="1.3" stroke-dasharray="4 3"/>`;
      body += `<text x="${(W - padR - 8).toFixed(1)}" y="${(Y(0) - 8).toFixed(1)}" fill="${C.red}" font-size="11" font-weight="680" text-anchor="end">inf = 0 as w → +∞</text>`;
    }

    if (fw <= ymax) {
      body += `<circle cx="${X(w).toFixed(1)}" cy="${Y(fw).toFixed(1)}" r="6.2" fill="${C.orange}" stroke="#fff" stroke-width="1.9"/>`;
    }
    body += '</g>';

    const kpiInner = [
      { label: 'L(w)', value: P.fmt(fw, 3), tone: 'maroon' },
      { label: 'Slope L′(w)', value: P.signed(gw, 3), tone: 'blue' },
      { label: 'Minimizer w*', value: opt.attained ? P.fmt(opt.wStar, 2) : '+∞ (None)', tone: opt.attained ? 'ok' : 'warn' },
      { label: 'Status', value: opt.attained ? 'Attained ✓' : 'Unattained ✗', tone: opt.attained ? 'ok' : 'warn' }
    ].map(it => `<div class="pk-kpi" data-tone="${it.tone}"><span class="pk-kpi-label">${it.label}</span><span class="pk-kpi-val">${it.value}</span></div>`).join('');

    return {
      svg: P.svgFrame(W, H, `Logistic loss curve with lambda=${P.fmt(lam, 2)} and probe w=${P.fmt(w, 2)}.`, body, defs),
      kpiInner,
      outLam: `λ = ${P.fmt(lam, 2)}`,
      outW: `w = ${P.fmt(w, 2)}`,
      activeModes: [mode === 0, mode === 1 && lam < 0.01, mode === 1 && lam >= 0.01]
    };
  }

  function renderLog(paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildLogParts(logState.mode, logState.lam, logState.w);
    const controls = P.controlsHTML({
      paper,
      sliders: [
        { name: 'lam', label: 'ℓ₂ penalty λ', min: 0, max: 0.40, step: 0.01, value: logState.lam, display: parts.outLam },
        { name: 'w', label: 'Probe w', min: -2.2, max: 5.2, step: 0.02, value: logState.w, display: parts.outW }
      ],
      presets: [
        { label: 'Case A (Non-Sep)', active: parts.activeModes[0] },
        { label: 'Case B (λ=0)', active: parts.activeModes[1] },
        { label: 'Case B (λ=0.10)', active: parts.activeModes[2] }
      ]
    });
    return `<div class="pk-card" data-fig="logistic-attainment">
      <div class="pk-header">
        <span class="pk-title">1D Binary Logistic Loss + ½λw²</span>
        ${P.legendHTML([
          { kind: 'line', color: C.maroon, label: 'L(w) + ½λw²' },
          { kind: 'dot', color: C.teal, label: 'Unique w*' },
          { kind: 'dot', color: C.orange, label: 'Probe w' }
        ])}
      </div>
      <div class="pk-side-wide">
        <div class="pk-stage" data-slot="svg">${parts.svg}</div>
        <div class="pk-sidebar">
          <div class="pk-kpis" data-slot="kpis">${parts.kpiInner}</div>
          ${controls}
        </div>
      </div>
    </div>`;
  }

  function updateLog(el, syncInputs) {
    const parts = buildLogParts(logState.mode, logState.lam, logState.w);
    const svg = el.querySelector('[data-slot="svg"]');
    const kpis = el.querySelector('[data-slot="kpis"]');
    if (svg) svg.innerHTML = parts.svg;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    const o1 = el.querySelector('[data-out="lam"]'), o2 = el.querySelector('[data-out="w"]');
    if (o1) o1.textContent = parts.outLam;
    if (o2) o2.textContent = parts.outW;
    if (syncInputs) {
      const i1 = el.querySelector('input[data-param="lam"]'), i2 = el.querySelector('input[data-param="w"]');
      if (i1) i1.value = String(logState.lam);
      if (i2) i2.value = String(logState.w);
    }
    el.querySelectorAll('[data-preset]').forEach((b, i) => b.setAttribute('aria-pressed', parts.activeModes[i] ? 'true' : 'false'));
  }

  // -------------------------------------------------------------------------
  // 3. Minimizer-Set Taxonomy (visual layout)
  // -------------------------------------------------------------------------
  const argModes = [
    { name: 'Flat Convex', fn: w => Math.max(0, Math.abs(w) - 1), desc: '[−1, 1] (∞)', opt: 'Interval [−1, 1]', yMax: 2.2 },
    { name: 'Strict + Coercive', fn: w => 0.5 * w * w, desc: '{0} (Unique)', opt: 'Unique {0}', yMax: 3.4 },
    { name: 'Strict, Unattained', fn: w => Math.exp(-w), desc: '∅ (Empty)', opt: 'Empty ∅', yMax: 4.2 }
  ];
  const argState = { mode: 0, cut: 0.60 };

  function buildArgParts(modeIdx, cut) {
    const P = window.isePlot, C = P.C;
    const M = argModes[modeIdx];
    const W = 360, H = 296;
    const padL = 46, padR = 16, padT = 16, padB = 38;
    const xmin = -2.6, xmax = 2.6, ymin = -0.15, ymax = M.yMax;
    const X = P.scale(xmin, xmax, padL, W - padR);
    const Y = P.scale(ymin, ymax, H - padB, padT);

    // Sublevel interval on [xmin, xmax]
    let sLo = xmin, sHi = xmax;
    if (modeIdx === 0) { sLo = Math.max(xmin, -(1 + cut)); sHi = Math.min(xmax, 1 + cut); }
    else if (modeIdx === 1) { const r = Math.sqrt(2 * Math.max(0, cut)); sLo = Math.max(xmin, -r); sHi = Math.min(xmax, r); }
    else { sLo = cut > 1e-4 ? Math.max(xmin, -Math.log(cut)) : xmax; sHi = xmax; }

    const defs = P.arrowDef('l04-aa', C.axis) +
      `<clipPath id="l04-ac"><rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4"/></clipPath>`;

    let body = `<rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4" fill="#fbfcfc" stroke="#dde5e6" stroke-width="1"/>`;
    body += P.axes({
      xScale: X, yScale: Y, xDomain: [xmin, xmax], yDomain: [ymin, ymax],
      xTicks: [-2, -1, 0, 1, 2], yTicks: [0, 1, 2, 3].filter(v => v <= ymax),
      xLabel: 'w', yLabel: 'f(w)',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 0),
      arrowId: 'l04-aa', zeroAxes: true
    });

    body += '<g clip-path="url(#l04-ac)">';
    if (sHi > sLo) {
      body += `<rect x="${X(sLo).toFixed(1)}" y="${padT}" width="${(X(sHi) - X(sLo)).toFixed(1)}" height="${H - padT - padB}" fill="${C.teal}" fill-opacity="0.14"/>`;
    }
    body += `<line x1="${padL}" y1="${Y(cut).toFixed(1)}" x2="${W - padR}" y2="${Y(cut).toFixed(1)}" stroke="${C.orangeDeep}" stroke-width="1.5" stroke-dasharray="4 3"/>`;
    body += `<path d="${P.curvePath(M.fn, xmin, xmax, 160, X, Y, [ymin, ymax + 0.5])}" fill="none" stroke="${C.maroon}" stroke-width="2.8"/>`;

    if (modeIdx === 0) {
      body += `<line x1="${X(-1).toFixed(1)}" y1="${Y(0).toFixed(1)}" x2="${X(1).toFixed(1)}" y2="${Y(0).toFixed(1)}" stroke="${C.teal}" stroke-width="5.2" stroke-linecap="round"/>`;
    } else if (modeIdx === 1) {
      body += `<circle cx="${X(0).toFixed(1)}" cy="${Y(0).toFixed(1)}" r="5.6" fill="${C.teal}" stroke="#fff" stroke-width="1.8"/>`;
    }
    body += '</g>';

    const subText = modeIdx === 2
      ? (cut > 1e-4 ? `[${P.fmt(-Math.log(cut), 2)}, ∞)` : '∅')
      : `[${P.fmt(sLo, 2)}, ${P.fmt(sHi, 2)}]`;

    const kpiInner = [
      ['Regime', M.name, 'blue'],
      ['Level c', P.fmt(cut, 2), 'orange'],
      ['Sublevel S', subText, 'teal'],
      ['argmin f', M.opt, modeIdx === 2 ? 'warn' : 'ok']
    ].map(([l, v, t]) => `<div class="pk-kpi" data-tone="${t}"><span class="pk-kpi-label">${l}</span><span class="pk-kpi-val">${v}</span></div>`).join('');

    return {
      svg: P.svgFrame(W, H, `Convex function regime ${M.name} with level cut c=${P.fmt(cut, 2)}.`, body, defs),
      kpiInner,
      outCut: `c = ${P.fmt(cut, 2)}`,
      activeModes: argModes.map((_, i) => i === modeIdx)
    };
  }

  function renderArg(paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildArgParts(argState.mode, argState.cut);
    const controls = P.controlsHTML({
      paper,
      sliders: [{ name: 'cut', label: 'Level cut c', min: 0.0, max: 1.8, step: 0.02, value: argState.cut, display: parts.outCut }],
      presets: [
        { label: 'Flat', active: parts.activeModes[0] },
        { label: 'Unique', active: parts.activeModes[1] },
        { label: 'Empty', active: parts.activeModes[2] }
      ]
    });
    return `<div class="pk-card" data-fig="argmin-geometry">
      <div class="pk-header">
        <span class="pk-title">Sublevel Sets {w : f(w) ≤ c} → argmin f</span>
        ${P.legendHTML([
          { kind: 'line', color: C.maroon, label: 'f(w)' },
          { kind: 'band', color: 'rgba(9,108,112,0.18)', label: 'Sublevel' }
        ])}
      </div>
      <div class="pk-side">
        <div class="pk-stage" data-slot="svg">${parts.svg}</div>
        <div class="pk-sidebar">
          <div class="pk-kpis pk-kpis-col" data-slot="kpis">${parts.kpiInner}</div>
          ${controls}
        </div>
      </div>
    </div>`;
  }

  function updateArg(el) {
    const parts = buildArgParts(argState.mode, argState.cut);
    const svg = el.querySelector('[data-slot="svg"]');
    const kpis = el.querySelector('[data-slot="kpis"]');
    const out = el.querySelector('[data-out="cut"]');
    if (svg) svg.innerHTML = parts.svg;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    if (out) out.textContent = parts.outCut;
    el.querySelectorAll('[data-preset]').forEach((b, i) => b.setAttribute('aria-pressed', parts.activeModes[i] ? 'true' : 'false'));
  }

  function html(p, paper = false) {
    switch (p.figure) {
      case 'chord-epigraph': return renderChord(paper);
      case 'logistic-attainment': return renderLog(paper);
      case 'argmin-geometry': return renderArg(paper);
      default: return '';
    }
  }

  function mount(el, p) {
    if (p.figure === 'chord-epigraph') {
      const inp = el.querySelector('input[data-param="lam"]');
      if (inp) inp.oninput = () => { chordState.lam = inp.valueAsNumber; updateChord(el); };
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => { chordState.mode = Number(btn.dataset.preset); updateChord(el); };
      });
    } else if (p.figure === 'logistic-attainment') {
      el.querySelectorAll('input[data-param]').forEach(inp => {
        inp.oninput = () => { logState[inp.dataset.param] = inp.valueAsNumber; updateLog(el, false); };
      });
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => {
          const idx = Number(btn.dataset.preset);
          if (idx === 0) { logState.mode = 0; logState.lam = 0.0; logState.w = -0.42; }
          else if (idx === 1) { logState.mode = 1; logState.lam = 0.0; logState.w = 2.5; }
          else { logState.mode = 1; logState.lam = 0.10; logState.w = 1.98; }
          updateLog(el, true);
        };
      });
    } else if (p.figure === 'argmin-geometry') {
      const inp = el.querySelector('input[data-param="cut"]');
      if (inp) inp.oninput = () => { argState.cut = inp.valueAsNumber; updateArg(el); };
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => { argState.mode = Number(btn.dataset.preset); updateArg(el); };
      });
    }
  }

  window.iseFigures['04'] = { html, mount };
})();
