// Publication-grade interactive visualizations for ISE 5406 Lecture 2.
// All controls stay mounted across updates (in-place DOM patching only).
(() => {
  'use strict';
  window.iseFigures = window.iseFigures || {};

  // -------------------------------------------------------------------------
  // 1. Convexity Segment Test (exact 1:1 geometry inside 560x280)
  // -------------------------------------------------------------------------
  const blendModes = [
    {
      name: 'ℓ₂ Disk',
      convex: true,
      w1: [-0.82, 0.50],
      w2: [0.85, -0.35],
      inside: (x, y) => x * x + y * y <= 1.0001,
      shape: (X, Y, C) => {
        const rx = X(1) - X(0), ry = Y(0) - Y(1);
        return `<ellipse cx="${X(0).toFixed(1)}" cy="${Y(0).toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="${C.teal}" fill-opacity="0.16" stroke="${C.teal}" stroke-width="2.3"/>`;
      }
    },
    {
      name: 'ℓ₁ Diamond',
      convex: true,
      w1: [-0.60, 0.35],
      w2: [0.50, -0.45],
      inside: (x, y) => Math.abs(x) + Math.abs(y) <= 1.0001,
      shape: (X, Y, C) => {
        const pts = [[1, 0], [0, 1], [-1, 0], [0, -1]].map(([a, b]) => `${X(a).toFixed(1)},${Y(b).toFixed(1)}`).join(' ');
        return `<polygon points="${pts}" fill="${C.teal}" fill-opacity="0.16" stroke="${C.teal}" stroke-width="2.3"/>`;
      }
    },
    {
      name: 'ℓ₁/₂ Star',
      convex: false,
      w1: [0.88, 0.0],
      w2: [0.0, 0.88],
      inside: (x, y) => Math.pow(Math.sqrt(Math.abs(x)) + Math.sqrt(Math.abs(y)), 2) <= 1.0001,
      shape: (X, Y, C) => {
        const pts = [];
        for (let i = 0; i <= 160; i++) {
          const th = (2 * Math.PI * i) / 160;
          const r = 1 / Math.pow(Math.sqrt(Math.abs(Math.cos(th))) + Math.sqrt(Math.abs(Math.sin(th))), 2);
          pts.push(`${X(r * Math.cos(th)).toFixed(1)},${Y(r * Math.sin(th)).toFixed(1)}`);
        }
        return `<polygon points="${pts.join(' ')}" fill="${C.orange}" fill-opacity="0.18" stroke="${C.orangeDeep}" stroke-width="2.2"/>`;
      }
    },
    {
      name: 'Annulus',
      convex: false,
      w1: [-0.85, 0.18],
      w2: [0.85, 0.18],
      inside: (x, y) => { const r2 = x * x + y * y; return r2 <= 1.0001 && r2 >= 0.2499; },
      shape: (X, Y, C) => {
        const rx1 = X(1) - X(0), ry1 = Y(0) - Y(1);
        const rx0 = X(0.5) - X(0), ry0 = Y(0) - Y(0.5);
        return `<ellipse cx="${X(0).toFixed(1)}" cy="${Y(0).toFixed(1)}" rx="${rx1.toFixed(1)}" ry="${ry1.toFixed(1)}" fill="${C.orange}" fill-opacity="0.18" stroke="${C.orangeDeep}" stroke-width="2.2"/>` +
          `<ellipse cx="${X(0).toFixed(1)}" cy="${Y(0).toFixed(1)}" rx="${rx0.toFixed(1)}" ry="${ry0.toFixed(1)}" fill="#fbfcfc" stroke="${C.orangeDeep}" stroke-width="1.8" stroke-dasharray="4 3"/>`;
      }
    }
  ];
  const blendState = { mode: 0, lam: 0.50 };

  function buildBlendParts(modeIdx, lam) {
    const P = window.isePlot, C = P.C;
    const M = blendModes[modeIdx];
    // 494 x 226 inner plot box -> x span 5.04, y span 2.30 -> exact 1:1 (98.0 px/unit)
    const W = 560, H = 280;
    const padL = 50, padR = 16, padT = 16, padB = 38;
    const xmin = -2.52, xmax = 2.52, ymin = -1.15, ymax = 1.15;
    const X = P.scale(xmin, xmax, padL, W - padR);
    const Y = P.scale(ymin, ymax, H - padB, padT);

    const x = (1 - lam) * M.w1[0] + lam * M.w2[0];
    const y = (1 - lam) * M.w1[1] + lam * M.w2[1];
    const ok = M.inside(x, y);

    const defs = P.arrowDef('l02-ba', C.axis) +
      `<clipPath id="l02-bc"><rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4"/></clipPath>`;

    let body = `<rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4" fill="#fbfcfc" stroke="#dde5e6" stroke-width="1"/>`;
    body += P.axes({
      xScale: X, yScale: Y, xDomain: [xmin, xmax], yDomain: [ymin, ymax],
      xTicks: [-2, -1, 0, 1, 2], yTicks: [-1, 0, 1],
      xLabel: 'Coordinate w₁', yLabel: 'Coordinate w₂',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 0),
      arrowId: 'l02-ba', zeroAxes: true
    });

    body += '<g clip-path="url(#l02-bc)">';
    body += M.shape(X, Y, C);
    body += `<line x1="${X(M.w1[0]).toFixed(1)}" y1="${Y(M.w1[1]).toFixed(1)}" x2="${X(M.w2[0]).toFixed(1)}" y2="${Y(M.w2[1]).toFixed(1)}" stroke="${M.convex ? C.maroon : C.red}" stroke-width="2.4" ${M.convex ? '' : 'stroke-dasharray="5 3"'}/>`;
    body += `<circle cx="${X(M.w1[0]).toFixed(1)}" cy="${Y(M.w1[1]).toFixed(1)}" r="5.2" fill="${C.maroon}" stroke="#fff" stroke-width="1.6"/>`;
    body += `<circle cx="${X(M.w2[0]).toFixed(1)}" cy="${Y(M.w2[1]).toFixed(1)}" r="5.2" fill="${C.maroon}" stroke="#fff" stroke-width="1.6"/>`;
    body += `<text x="${(X(M.w1[0]) - 10).toFixed(1)}" y="${(Y(M.w1[1]) + 15).toFixed(1)}" fill="${C.maroon}" font-size="11.5" font-weight="680" text-anchor="end">w₁</text>`;
    body += `<text x="${(X(M.w2[0]) + 10).toFixed(1)}" y="${(Y(M.w2[1]) + 15).toFixed(1)}" fill="${C.maroon}" font-size="11.5" font-weight="680" text-anchor="start">w₂</text>`;

    body += `<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="6.8" fill="${ok ? C.teal : C.red}" stroke="#fff" stroke-width="2"/>`;
    body += `<text x="${(W - padR - 10).toFixed(1)}" y="${(padT + 15).toFixed(1)}" fill="${ok ? C.teal : C.red}" font-size="11.5" font-weight="700" text-anchor="end">w(${P.fmt(lam, 2)}) ${ok ? '∈ S' : '∉ S'}</text>`;
    body += '</g>';

    const kpiInner = [
      { label: 'Set S', value: M.name, tone: M.convex ? 'teal' : 'orange' },
      { label: 'Point w(λ)', value: `(${P.fmt(x, 2)}, ${P.fmt(y, 2)})`, tone: 'blue' },
      { label: 'Membership', value: ok ? 'Inside S ✓' : 'Outside S ✗', tone: ok ? 'ok' : 'warn' },
      { label: 'Set Verdict', value: M.convex ? 'Convex ✓' : 'Nonconvex ✗', tone: M.convex ? 'ok' : 'warn' }
    ].map(it => `<div class="pk-kpi" data-tone="${it.tone}"><span class="pk-kpi-label">${it.label}</span><span class="pk-kpi-val">${it.value}</span></div>`).join('');

    return {
      svg: P.svgFrame(W, H, `${M.name} showing segment between w1 and w2 with convex combination w(lambda) at lambda=${P.fmt(lam, 2)}.`, body, defs),
      kpiInner,
      outLam: `λ = ${P.fmt(lam, 2)}`,
      activeModes: blendModes.map((_, i) => i === modeIdx)
    };
  }

  function renderBlend(paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildBlendParts(blendState.mode, blendState.lam);
    const controls = P.controlsHTML({
      paper,
      sliders: [{ name: 'lam', label: 'Blend λ ∈ [0, 1]', min: 0, max: 1, step: 0.01, value: blendState.lam, display: parts.outLam }],
      presets: blendModes.map((m, i) => ({ label: m.name, active: parts.activeModes[i] }))
    });
    return `<div class="pk-card" data-fig="convex-blend">
      <div class="pk-header">
        <span class="pk-title">Segment Membership · w(λ) = (1 − λ)w₁ + λw₂</span>
        ${P.legendHTML([
          { kind: 'band', color: 'rgba(9,108,112,0.20)', label: 'Convex S' },
          { kind: 'band', color: 'rgba(232,119,34,0.24)', label: 'Nonconvex S' },
          { kind: 'dot', color: C.teal, label: 'w(λ) ∈ S' },
          { kind: 'dot', color: C.red, label: 'w(λ) ∉ S' }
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

  function updateBlend(el) {
    const parts = buildBlendParts(blendState.mode, blendState.lam);
    const svg = el.querySelector('[data-slot="svg"]');
    const kpis = el.querySelector('[data-slot="kpis"]');
    const out = el.querySelector('[data-out="lam"]');
    if (svg) svg.innerHTML = parts.svg;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    if (out) out.textContent = parts.outLam;
    el.querySelectorAll('[data-preset]').forEach((btn, i) => {
      btn.setAttribute('aria-pressed', parts.activeModes[i] ? 'true' : 'false');
    });
  }

  // -------------------------------------------------------------------------
  // 2. Attainment Explorer (4 canonical 1D cases)
  // -------------------------------------------------------------------------
  const attCases = [
    {
      label: '[0, 2] Compact',
      formula: '(w − 2)² + 1 on [0, 2]',
      fn: w => (w - 2) * (w - 2) + 1,
      xDom: [-0.2, 2.4], yDom: [0, 5.4],
      domLo: 0, domHi: 2, openRight: false,
      infVal: 1.0, attained: true, optW: 2.0,
      wMin: 0, wMax: 2.0, wInit: 0.8
    },
    {
      label: '[0, 2) Open End',
      formula: '(w − 2)² + 1 on [0, 2)',
      fn: w => (w - 2) * (w - 2) + 1,
      xDom: [-0.2, 2.4], yDom: [0, 5.4],
      domLo: 0, domHi: 2, openRight: true,
      infVal: 1.0, attained: false, optW: null,
      wMin: 0, wMax: 1.98, wInit: 1.65
    },
    {
      label: 'ℝ Unbounded',
      formula: 'log(1 + e⁻ʷ) on ℝ',
      fn: w => Math.log(1 + Math.exp(-w)),
      xDom: [-2.0, 6.2], yDom: [-0.1, 2.6],
      domLo: -2.0, domHi: 6.2, openRight: false,
      infVal: 0.0, attained: false, optW: null,
      wMin: -1.6, wMax: 5.8, wInit: 2.5
    },
    {
      label: 'ℝ Coercive',
      formula: 'log(1 + e⁻ʷ) + 0.05w²',
      fn: w => Math.log(1 + Math.exp(-w)) + 0.05 * w * w,
      xDom: [-2.0, 6.2], yDom: [-0.1, 2.6],
      domLo: -2.0, domHi: 6.2, openRight: false,
      infVal: 0.3712, attained: true, optW: 1.976,
      wMin: -1.6, wMax: 5.8, wInit: 1.98
    }
  ];
  const attState = { idx: 1, w: 1.65 };

  function buildAttParts(idx, w) {
    const P = window.isePlot, C = P.C;
    const cs = attCases[idx];
    const wc = P.clamp(w, cs.wMin, cs.wMax);
    const W = 560, H = 280;
    const padL = 52, padR = 18, padT = 16, padB = 38;
    const X = P.scale(cs.xDom[0], cs.xDom[1], padL, W - padR);
    const Y = P.scale(cs.yDom[0], cs.yDom[1], H - padB, padT);

    const defs = P.arrowDef('l02-aa', C.axis) +
      `<clipPath id="l02-ac"><rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4"/></clipPath>`;

    let body = `<rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4" fill="#fbfcfc" stroke="#dde5e6" stroke-width="1"/>`;
    const xTicks = idx < 2 ? [0, 0.5, 1, 1.5, 2] : [-2, 0, 2, 4, 6];
    const yTicks = idx < 2 ? [0, 1, 2, 3, 4, 5] : [0, 0.5, 1, 1.5, 2, 2.5];
    body += P.axes({
      xScale: X, yScale: Y, xDomain: cs.xDom, yDomain: cs.yDom,
      xTicks, yTicks, xLabel: 'Decision w', yLabel: 'Objective f(w)',
      xTickFmt: v => P.fmt(v, idx < 2 ? 1 : 0), yTickFmt: v => P.fmt(v, idx < 2 ? 0 : 1),
      arrowId: 'l02-aa'
    });

    body += '<g clip-path="url(#l02-ac)">';
    // Infimum line
    body += `<line x1="${padL}" y1="${Y(cs.infVal).toFixed(1)}" x2="${W - padR}" y2="${Y(cs.infVal).toFixed(1)}" stroke="${C.teal}" stroke-width="1.4" stroke-dasharray="5 3"/>`;
    body += `<text x="${(W - padR - 8).toFixed(1)}" y="${(Y(cs.infVal) - 6).toFixed(1)}" fill="${C.teal}" font-size="11" font-weight="680" text-anchor="end">inf = ${P.fmt(cs.infVal, idx === 3 ? 2 : 0)}</text>`;

    // Curve
    const hiPlot = cs.openRight ? cs.domHi - 0.015 : cs.domHi;
    body += `<path d="${P.curvePath(cs.fn, cs.domLo, hiPlot, 140, X, Y)}" fill="none" stroke="${C.maroon}" stroke-width="2.9" stroke-linecap="round"/>`;

    // Endpoint / optimum markers
    if (idx < 2) {
      body += `<circle cx="${X(0).toFixed(1)}" cy="${Y(cs.fn(0)).toFixed(1)}" r="4.5" fill="${C.maroon}" stroke="#fff" stroke-width="1.5"/>`;
      if (cs.openRight) {
        body += `<circle cx="${X(2).toFixed(1)}" cy="${Y(1).toFixed(1)}" r="6.2" fill="#fff" stroke="${C.red}" stroke-width="2.4"/>`;
        body += `<text x="${(X(2) - 10).toFixed(1)}" y="${(Y(1) - 12).toFixed(1)}" fill="${C.red}" font-size="11" font-weight="680" text-anchor="end">Hole (2 ∉ S)</text>`;
      } else {
        body += `<circle cx="${X(2).toFixed(1)}" cy="${Y(1).toFixed(1)}" r="5.4" fill="${C.teal}" stroke="#fff" stroke-width="1.7"/>`;
      }
    } else if (cs.optW !== null) {
      body += `<circle cx="${X(cs.optW).toFixed(1)}" cy="${Y(cs.fn(cs.optW)).toFixed(1)}" r="5.2" fill="${C.teal}" stroke="#fff" stroke-width="1.7"/>`;
      body += `<text x="${(X(cs.optW) + 10).toFixed(1)}" y="${(Y(cs.fn(cs.optW)) - 10).toFixed(1)}" fill="${C.teal}" font-size="11" font-weight="680">min w* ≈ 1.98</text>`;
    }

    const fv = cs.fn(wc);
    body += `<line x1="${X(wc).toFixed(1)}" y1="${Y(fv).toFixed(1)}" x2="${X(wc).toFixed(1)}" y2="${H - padB}" stroke="${C.slate}" stroke-width="1.2" stroke-dasharray="3 3"/>`;
    body += `<circle cx="${X(wc).toFixed(1)}" cy="${Y(fv).toFixed(1)}" r="6.4" fill="${C.orange}" stroke="#fff" stroke-width="2"/>`;
    body += '</g>';

    const gap = Math.max(0, fv - cs.infVal);
    const kpiInner = [
      { label: 'Probe w', value: P.fmt(wc, 2), tone: 'maroon' },
      { label: 'f(w)', value: P.fmt(fv, 3), tone: 'blue' },
      { label: 'Gap f(w) − inf', value: P.fmt(gap, 3), tone: gap < 0.01 ? 'ok' : 'orange' },
      { label: 'Attainment', value: cs.attained ? 'Attained ✓' : 'Unattained ✗', tone: cs.attained ? 'ok' : 'warn' }
    ].map(it => `<div class="pk-kpi" data-tone="${it.tone}"><span class="pk-kpi-label">${it.label}</span><span class="pk-kpi-val">${it.value}</span></div>`).join('');

    return {
      svg: P.svgFrame(W, H, `Objective ${cs.formula} evaluated at w = ${P.fmt(wc, 2)}.`, body, defs),
      kpiInner,
      outW: `w = ${P.fmt(wc, 2)}`,
      title: cs.formula,
      wMin: cs.wMin, wMax: cs.wMax, wVal: wc,
      activeCases: attCases.map((_, i) => i === idx)
    };
  }

  function renderAtt(paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildAttParts(attState.idx, attState.w);
    const controls = P.controlsHTML({
      paper,
      sliders: [{ name: 'w', label: 'Probe point w ∈ S', min: parts.wMin, max: parts.wMax, step: 0.01, value: parts.wVal, display: parts.outW }],
      presets: attCases.map((c, i) => ({ label: c.label, active: parts.activeCases[i] }))
    });
    return `<div class="pk-card" data-fig="attainment-explorer">
      <div class="pk-header">
        <span class="pk-title" data-slot="title">${parts.title}</span>
        ${P.legendHTML([
          { kind: 'line', color: C.maroon, label: 'f(w)' },
          { kind: 'dash', color: C.teal, label: 'inf f' },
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

  function updateAtt(el, syncSliderRange) {
    const parts = buildAttParts(attState.idx, attState.w);
    const svg = el.querySelector('[data-slot="svg"]');
    const kpis = el.querySelector('[data-slot="kpis"]');
    const title = el.querySelector('[data-slot="title"]');
    const out = el.querySelector('[data-out="w"]');
    if (svg) svg.innerHTML = parts.svg;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    if (title) title.textContent = parts.title;
    if (out) out.textContent = parts.outW;
    if (syncSliderRange) {
      const inp = el.querySelector('input[data-param="w"]');
      if (inp) {
        inp.min = String(parts.wMin);
        inp.max = String(parts.wMax);
        inp.value = String(parts.wVal);
      }
    }
    el.querySelectorAll('[data-preset]').forEach((btn, i) => {
      btn.setAttribute('aria-pressed', parts.activeCases[i] ? 'true' : 'false');
    });
  }

  // -------------------------------------------------------------------------
  // 3. Coercive Sublevel Reduction (visual layout, plot left + sidebar right)
  // -------------------------------------------------------------------------
  const coerPresets = [0.0, 0.05, 0.15, 0.40];
  const coerState = { lam: 0.10 };

  function buildCoerParts(lam) {
    const P = window.isePlot, C = P.C;
    const W = 370, H = 296;
    const padL = 52, padR = 16, padT = 16, padB = 38;
    const xmin = -1.8, xmax = 6.5, ymin = -0.05, ymax = 2.4;
    const X = P.scale(xmin, xmax, padL, W - padR);
    const Y = P.scale(ymin, ymax, H - padB, padT);
    const fn = w => Math.log(1 + Math.exp(-w)) + 0.5 * lam * w * w;
    const c0 = Math.log(2);

    // Find sublevel upper bound & minimizer numerically
    let bRight = xmax, minW = xmax, minF = fn(xmax);
    let compact = lam > 1e-4;
    if (compact) {
      // Bisection for fn(b) = c0 on [0.01, 40]
      let lo = 0.01, hi = 40;
      for (let i = 0; i < 40; i++) {
        const mid = 0.5 * (lo + hi);
        if (fn(mid) <= c0) lo = mid; else hi = mid;
      }
      bRight = lo;
      // Golden section for minimizer on [0, bRight]
      let a = 0, b = bRight, gr = (Math.sqrt(5) - 1) / 2;
      for (let i = 0; i < 50; i++) {
        const c = b - gr * (b - a), d = a + gr * (b - a);
        if (fn(c) < fn(d)) b = d; else a = c;
      }
      minW = 0.5 * (a + b);
      minF = fn(minW);
    }

    const defs = P.arrowDef('l02-ca', C.axis) +
      `<clipPath id="l02-cc"><rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4"/></clipPath>`;

    let body = `<rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4" fill="#fbfcfc" stroke="#dde5e6" stroke-width="1"/>`;
    body += P.axes({
      xScale: X, yScale: Y, xDomain: [xmin, xmax], yDomain: [ymin, ymax],
      xTicks: [-1, 0, 2, 4, 6], yTicks: [0, 0.5, 1, 1.5, 2],
      xLabel: 'Weight w', yLabel: 'Loss f(w)',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 1),
      arrowId: 'l02-ca', zeroAxes: true
    });

    body += '<g clip-path="url(#l02-cc)">';
    const shadeHi = Math.min(xmax, bRight);
    body += `<rect x="${X(0).toFixed(1)}" y="${padT}" width="${Math.max(0, X(shadeHi) - X(0)).toFixed(1)}" height="${H - padT - padB}" fill="${compact ? C.teal : C.orange}" fill-opacity="0.14"/>`;
    body += `<line x1="${padL}" y1="${Y(c0).toFixed(1)}" x2="${W - padR}" y2="${Y(c0).toFixed(1)}" stroke="${C.slate}" stroke-width="1.35" stroke-dasharray="4 3"/>`;
    body += `<text x="${(padL + 6).toFixed(1)}" y="${(Y(c0) - 6).toFixed(1)}" fill="${C.slate}" font-size="10.5" font-weight="650">c = ln 2</text>`;
    body += `<path d="${P.curvePath(fn, xmin, xmax, 160, X, Y, [ymin, ymax + 0.5])}" fill="none" stroke="${C.maroon}" stroke-width="2.8"/>`;

    if (compact) {
      if (bRight <= xmax) {
        body += `<line x1="${X(bRight).toFixed(1)}" y1="${padT}" x2="${X(bRight).toFixed(1)}" y2="${H - padB}" stroke="${C.teal}" stroke-width="1.4" stroke-dasharray="4 3"/>`;
      }
      if (minW <= xmax) {
        body += `<circle cx="${X(minW).toFixed(1)}" cy="${Y(minF).toFixed(1)}" r="5.8" fill="${C.teal}" stroke="#fff" stroke-width="1.9"/>`;
      }
    }
    body += '</g>';

    const kpiInner = [
      ['Penalty λ', P.fmt(lam, 2), 'maroon'],
      ['Sublevel K', compact ? `[0, ${P.fmt(bRight, 2)}]` : '[0, ∞)', compact ? 'ok' : 'warn'],
      ['Minimizer w*', compact ? P.fmt(minW, 2) : 'None (+∞)', compact ? 'ok' : 'warn'],
      ['Min Value', compact ? P.fmt(minF, 3) : 'inf = 0', compact ? 'teal' : 'orange']
    ].map(([l, v, t]) => `<div class="pk-kpi" data-tone="${t}"><span class="pk-kpi-label">${l}</span><span class="pk-kpi-val">${v}</span></div>`).join('');

    return {
      svg: P.svgFrame(W, H, `Regularized logistic loss with lambda=${P.fmt(lam, 2)} and shaded sublevel set.`, body, defs),
      kpiInner,
      outLam: `λ = ${P.fmt(lam, 2)}`,
      activePresets: coerPresets.map(v => Math.abs(lam - v) < 0.008)
    };
  }

  function renderCoer(paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildCoerParts(coerState.lam);
    const controls = P.controlsHTML({
      paper,
      sliders: [{ name: 'lam', label: 'Regularization λ', min: 0, max: 0.50, step: 0.01, value: coerState.lam, display: parts.outLam }],
      presets: [
        { label: '0.00', active: parts.activePresets[0] },
        { label: '0.05', active: parts.activePresets[1] },
        { label: '0.15', active: parts.activePresets[2] },
        { label: '0.40', active: parts.activePresets[3] }
      ]
    });
    return `<div class="pk-card" data-fig="coercive-sublevel">
      <div class="pk-header">
        <span class="pk-title">Sublevel Set K = {w : f(w) ≤ ln 2}</span>
        ${P.legendHTML([
          { kind: 'line', color: C.maroon, label: 'f(w)' },
          { kind: 'band', color: 'rgba(9,108,112,0.18)', label: 'Compact K' }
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

  function updateCoer(el, syncInputs) {
    const parts = buildCoerParts(coerState.lam);
    const svg = el.querySelector('[data-slot="svg"]');
    const kpis = el.querySelector('[data-slot="kpis"]');
    const out = el.querySelector('[data-out="lam"]');
    if (svg) svg.innerHTML = parts.svg;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    if (out) out.textContent = parts.outLam;
    if (syncInputs) {
      const inp = el.querySelector('input[data-param="lam"]');
      if (inp) inp.value = String(coerState.lam);
    }
    el.querySelectorAll('[data-preset]').forEach((btn, i) => {
      btn.setAttribute('aria-pressed', parts.activePresets[i] ? 'true' : 'false');
    });
  }

  function html(p, paper = false) {
    switch (p.figure) {
      case 'convex-blend': return renderBlend(paper);
      case 'attainment-explorer': return renderAtt(paper);
      case 'coercive-sublevel': return renderCoer(paper);
      default: return '';
    }
  }

  function mount(el, p) {
    if (p.figure === 'convex-blend') {
      const inp = el.querySelector('input[data-param="lam"]');
      if (inp) inp.oninput = () => { blendState.lam = inp.valueAsNumber; updateBlend(el); };
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => { blendState.mode = Number(btn.dataset.preset); updateBlend(el); };
      });
    } else if (p.figure === 'attainment-explorer') {
      const inp = el.querySelector('input[data-param="w"]');
      if (inp) inp.oninput = () => { attState.w = inp.valueAsNumber; updateAtt(el, false); };
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => {
          attState.idx = Number(btn.dataset.preset);
          attState.w = attCases[attState.idx].wInit;
          updateAtt(el, true);
        };
      });
    } else if (p.figure === 'coercive-sublevel') {
      const inp = el.querySelector('input[data-param="lam"]');
      if (inp) inp.oninput = () => { coerState.lam = inp.valueAsNumber; updateCoer(el, false); };
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => { coerState.lam = coerPresets[Number(btn.dataset.preset)]; updateCoer(el, true); };
      });
    }
  }

  window.iseFigures['02'] = { html, mount };
})();
