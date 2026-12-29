// Publication-grade interactive visualizations for ISE 5406 Lecture 7.
// All controls remain mounted across updates (in-place DOM patching only).
(() => {
  'use strict';
  window.iseFigures = window.iseFigures || {};

  // -------------------------------------------------------------------------
  // 1. Quadratic Lower Bound: Regularized Logistic Loss vs. w^4
  // -------------------------------------------------------------------------
  const scState = { mode: 0, w0: 0.40, lam: 0.50 };

  function buildScParts(mode, w0, lam) {
    const P = window.isePlot, C = P.C;
    const W = 560, H = 280;
    const padL = 50, padR = 16, padT = 16, padB = 38;
    const xmin = mode === 0 ? -2.2 : -1.55;
    const xmax = mode === 0 ? 2.6 : 1.55;
    const ymin = -0.35, ymax = 3.6;
    const X = P.scale(xmin, xmax, padL, W - padR);
    const Y = P.scale(ymin, ymax, H - padB, padT);

    const w0c = P.clamp(w0, xmin + 0.25, xmax - 0.25);
    const fn = mode === 0 ? (w => Math.log(1 + Math.exp(-w)) + 0.5 * lam * w * w) : (w => w ** 4);
    const df = mode === 0 ? (w => -1 / (1 + Math.exp(w)) + lam * w) : (w => 4 * w ** 3);
    const d2f = mode === 0 ? (w => { const s = 1 / (1 + Math.exp(-w)); return s * (1 - s) + lam; }) : (w => 12 * w * w);

    // For mode 0: true global mu = lam; for mode 1: test candidate parabola with curvature lam (fails near 0!)
    const muTest = lam;
    const f0 = fn(w0c), g0 = df(w0c);
    const tanFn = w => f0 + g0 * (w - w0c);
    const quadFn = w => f0 + g0 * (w - w0c) + 0.5 * muTest * (w - w0c) * (w - w0c);

    // Check globally on [xmin, xmax] whether quadFn(w) <= fn(w)
    let minGap = Infinity;
    for (let i = 0; i <= 200; i++) {
      const t = xmin + ((xmax - xmin) * i) / 200;
      const gap = fn(t) - quadFn(t);
      if (gap < minGap) minGap = gap;
    }
    const valid = minGap >= -1e-4;

    const defs = P.arrowDef('l07-sa', C.axis) +
      `<clipPath id="l07-sc"><rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4"/></clipPath>`;

    let body = `<rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4" fill="#fbfcfc" stroke="#dde5e6" stroke-width="1"/>`;
    body += P.axes({
      xScale: X, yScale: Y, xDomain: [xmin, xmax], yDomain: [ymin, ymax],
      xTicks: mode === 0 ? [-2, -1, 0, 1, 2] : [-1.5, -1, -0.5, 0, 0.5, 1, 1.5],
      yTicks: [0, 1, 2, 3],
      xLabel: 'Point w', yLabel: 'Value',
      xTickFmt: v => P.fmt(v, mode === 0 ? 0 : 1), yTickFmt: v => P.fmt(v, 0),
      arrowId: 'l07-sa', zeroAxes: true
    });

    body += '<g clip-path="url(#l07-sc)">';
    body += `<line x1="${X(xmin).toFixed(1)}" y1="${Y(tanFn(xmin)).toFixed(1)}" x2="${X(xmax).toFixed(1)}" y2="${Y(tanFn(xmax)).toFixed(1)}" stroke="${C.slate}" stroke-opacity="0.55" stroke-width="1.4" stroke-dasharray="3 3"/>`;
    body += `<path d="${P.curvePath(quadFn, xmin, xmax, 140, X, Y, [ymin - 0.5, ymax + 0.8])}" fill="none" stroke="${valid ? C.teal : C.red}" stroke-width="2.3" stroke-dasharray="5 3"/>`;
    body += `<path d="${P.curvePath(fn, xmin, xmax, 160, X, Y, [ymin - 0.5, ymax + 0.8])}" fill="none" stroke="${C.maroon}" stroke-width="2.9"/>`;
    body += `<circle cx="${X(w0c).toFixed(1)}" cy="${Y(f0).toFixed(1)}" r="5.8" fill="${C.orange}" stroke="#fff" stroke-width="1.9"/>`;
    body += '</g>';

    const kpiInner = [
      { label: 'Local f″(w₀)', value: P.fmt(d2f(w0c), 2), tone: 'blue' },
      { label: 'Test μ', value: P.fmt(muTest, 2), tone: 'maroon' },
      { label: 'Global μ*', value: mode === 0 ? P.fmt(lam, 2) : '0 (Not strong)', tone: mode === 0 && lam > 0 ? 'ok' : 'warn' },
      { label: 'Bound Holds?', value: valid ? 'Global LB ✓' : 'Violated ✗', tone: valid ? 'ok' : 'warn' }
    ].map(it => `<div class="pk-kpi" data-tone="${it.tone}"><span class="pk-kpi-label">${it.label}</span><span class="pk-kpi-val">${it.value}</span></div>`).join('');

    return {
      svg: P.svgFrame(W, H, `Quadratic lower bound check for ${mode === 0 ? 'regularized logistic loss' : 'w^4'} at w0=${P.fmt(w0c, 2)}.`, body, defs),
      kpiInner,
      outW0: `w₀ = ${P.fmt(w0c, 2)}`,
      outLam: mode === 0 ? `λ = μ = ${P.fmt(lam, 2)}` : `Test μ = ${P.fmt(lam, 2)}`,
      lamLabel: mode === 0 ? 'Penalty λ (= μ)' : 'Candidate μ',
      activeModes: [mode === 0, mode === 1]
    };
  }

  function renderSc(paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildScParts(scState.mode, scState.w0, scState.lam);
    const controls = P.controlsHTML({
      paper,
      sliders: [
        { name: 'w0', label: 'Anchor w₀', min: -1.3, max: 1.3, step: 0.02, value: scState.w0, display: parts.outW0 },
        { name: 'lam', label: parts.lamLabel, min: 0.0, max: 1.0, step: 0.02, value: scState.lam, display: parts.outLam }
      ],
      presets: [
        { label: 'Logistic + ½λw²', active: parts.activeModes[0] },
        { label: 'w⁴ (μ = 0)', active: parts.activeModes[1] }
      ]
    });
    return `<div class="pk-card" data-fig="strong-convexity-bowl">
      <div class="pk-header">
        <span class="pk-title">Quadratic Lower Bound · f(w₀) + f′(w₀)(w − w₀) + ½μ(w − w₀)²</span>
        ${P.legendHTML([
          { kind: 'line', color: C.maroon, label: 'f(w)' },
          { kind: 'dash', color: C.teal, label: 'Valid μ-bowl' },
          { kind: 'dash', color: C.red, label: 'Violated bowl' }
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

  function updateSc(el, syncInputs) {
    const parts = buildScParts(scState.mode, scState.w0, scState.lam);
    const svg = el.querySelector('[data-slot="svg"]');
    const kpis = el.querySelector('[data-slot="kpis"]');
    if (svg) svg.innerHTML = parts.svg;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    const o1 = el.querySelector('[data-out="w0"]'), o2 = el.querySelector('[data-out="lam"]');
    if (o1) o1.textContent = parts.outW0;
    if (o2) o2.textContent = parts.outLam;
    const lbls = el.querySelectorAll('.pk-slider-label');
    if (lbls[1]) lbls[1].textContent = parts.lamLabel;
    if (syncInputs) {
      const i1 = el.querySelector('input[data-param="w0"]'), i2 = el.querySelector('input[data-param="lam"]');
      if (i1) i1.value = String(scState.w0);
      if (i2) i2.value = String(scState.lam);
    }
    el.querySelectorAll('[data-preset]').forEach((b, i) => b.setAttribute('aria-pressed', parts.activeModes[i] ? 'true' : 'false'));
  }

  // -------------------------------------------------------------------------
  // 2. Linked Dual View: 2D Stationary Surface <-> 1D Directional Slice
  // -------------------------------------------------------------------------
  const surfModes = [
    {
      name: 'Strict Min',
      formula: 'w₁² + 3w₂²',
      fn: (x, y) => x * x + 3 * y * y,
      eigs: '2, 6 (> 0)',
      verdict: 'Strict Local Min ✓',
      tone: 'ok'
    },
    {
      name: 'Strict Saddle',
      formula: 'w₁² − w₂²',
      fn: (x, y) => x * x - y * y,
      eigs: '2, −2 (Indef)',
      verdict: 'Strict Saddle ✗',
      tone: 'warn'
    },
    {
      name: 'Flat Min',
      formula: 'w₁⁴ + w₂⁴',
      fn: (x, y) => x ** 4 + y ** 4,
      eigs: '0, 0 (SONC)',
      verdict: 'Flat Local Min ✓',
      tone: 'teal'
    },
    {
      name: 'Degen. Saddle',
      formula: 'w₁² − w₂⁴',
      fn: (x, y) => x * x - y ** 4,
      eigs: '2, 0 (SONC!)',
      verdict: 'Degen. Saddle ✗',
      tone: 'warn'
    }
  ];
  const surfState = { mode: 3, phi: 90 };

  function buildSurfParts(modeIdx, phi) {
    const P = window.isePlot, C = P.C;
    const M = surfModes[modeIdx];
    const rad = (phi * Math.PI) / 180;
    const dx = Math.cos(rad), dy = Math.sin(rad);

    // Left pane: 2D direction wheel & sign map
    const WL = 430, HL = 206;
    // Inner box 366 x 154 -> x span 3.80 (-1.9..1.9), y span 1.60 (-0.8..0.8) => exact 1:1 (96.3 px/unit)!
    const XL = P.scale(-1.9, 1.9, 50, WL - 14);
    const YL = P.scale(-0.8, 0.8, HL - 38, 14);
    const defsL = P.arrowDef('l07-cl', C.axis) + `<clipPath id="l07-ccl"><rect x="50" y="14" width="${WL - 64}" height="${HL - 52}"/></clipPath>`;
    let svgL = `<rect x="50" y="14" width="${WL - 64}" height="${HL - 52}" fill="#ffffff"/>`;
    svgL += P.axes({
      xScale: XL, yScale: YL, xDomain: [-1.9, 1.9], yDomain: [-0.8, 0.8],
      xTicks: [-1, 0, 1], yTicks: [-0.5, 0, 0.5],
      xLabel: 'w₁', yLabel: 'w₂',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 1),
      arrowId: 'l07-cl', zeroAxes: true
    });
    svgL += '<g clip-path="url(#l07-ccl)">';
    // Polar sign sectors showing where f(r cos th, r sin th) > 0 (teal) vs < 0 (red) at r = 0.65
    const rRing = 0.65, N = 96;
    for (let i = 0; i < N; i++) {
      const a0 = (2 * Math.PI * i) / N, a1 = (2 * Math.PI * (i + 1)) / N;
      const am = 0.5 * (a0 + a1);
      const val = M.fn(rRing * Math.cos(am), rRing * Math.sin(am));
      const col = val >= 0 ? C.teal : C.red;
      const pts = [
        `${XL(0).toFixed(1)},${YL(0).toFixed(1)}`,
        `${XL(rRing * Math.cos(a0)).toFixed(1)},${YL(rRing * Math.sin(a0)).toFixed(1)}`,
        `${XL(rRing * Math.cos(a1)).toFixed(1)},${YL(rRing * Math.sin(a1)).toFixed(1)}`
      ].join(' ');
      svgL += `<polygon points="${pts}" fill="${col}" fill-opacity="0.18"/>`;
    }
    svgL += `<line x1="${XL(-1.4 * dx).toFixed(1)}" y1="${YL(-1.4 * dy).toFixed(1)}" x2="${XL(1.4 * dx).toFixed(1)}" y2="${YL(1.4 * dy).toFixed(1)}" stroke="${C.orangeDeep}" stroke-width="2.6"/>`;
    svgL += `<circle cx="${XL(0).toFixed(1)}" cy="${YL(0).toFixed(1)}" r="5.0" fill="${C.maroon}" stroke="#fff" stroke-width="1.6"/>`;
    svgL += '</g>';

    // Right pane: 1D slice g(t) = f(t cos phi, t sin phi)
    const WR = 430, HR = 206;
    const XR = P.scale(-1.25, 1.25, 50, WR - 14);
    const YR = P.scale(-1.6, 2.2, HR - 38, 14);
    const defsR = P.arrowDef('l07-cr', C.axis) + `<clipPath id="l07-ccr"><rect x="50" y="14" width="${WR - 64}" height="${HR - 52}"/></clipPath>`;
    const sliceFn = t => M.fn(t * dx, t * dy);
    const endVal = sliceFn(0.8);
    let svgR = `<rect x="50" y="14" width="${WR - 64}" height="${HR - 52}" fill="#ffffff"/>`;
    svgR += P.axes({
      xScale: XR, yScale: YR, xDomain: [-1.25, 1.25], yDomain: [-1.6, 2.2],
      xTicks: [-1, -0.5, 0, 0.5, 1], yTicks: [-1, 0, 1, 2],
      xLabel: 'Step t', yLabel: 'Slice g(t)',
      xTickFmt: v => P.fmt(v, 1), yTickFmt: v => P.fmt(v, 0),
      arrowId: 'l07-cr', zeroAxes: true
    });
    svgR += '<g clip-path="url(#l07-ccr)">';
    svgR += `<path d="${P.curvePath(sliceFn, -1.25, 1.25, 140, XR, YR, [-2.0, 2.8])}" fill="none" stroke="${endVal >= -1e-6 ? C.maroon : C.red}" stroke-width="2.8"/>`;
    svgR += `<circle cx="${XR(0).toFixed(1)}" cy="${YR(0).toFixed(1)}" r="5.2" fill="${C.orange}" stroke="#fff" stroke-width="1.7"/>`;
    svgR += '</g>';

    const kpiInner = [
      { label: 'Surface f(w)', value: M.formula, tone: 'maroon' },
      { label: 'Hessian eigs', value: M.eigs, tone: 'blue' },
      { label: 'g(0.8) on slice', value: P.signed(endVal, 2), tone: endVal >= 0 ? 'ok' : 'warn' },
      { label: 'Verdict at (0,0)', value: M.verdict, tone: M.tone }
    ].map(it => `<div class="pk-kpi" data-tone="${it.tone}"><span class="pk-kpi-label">${it.label}</span><span class="pk-kpi-val">${it.value}</span></div>`).join('');

    return {
      svgL: P.svgFrame(WL, HL, `Sign regions of ${M.formula} near origin with slice at ${P.fmt(phi, 0)} degrees.`, svgL, defsL),
      svgR: P.svgFrame(WR, HR, `1D slice g(t) along angle ${P.fmt(phi, 0)} degrees.`, svgR, defsR),
      subL: `φ = ${P.fmt(phi, 0)}°`,
      subR: `g(t) = f(t cos φ, t sin φ)`,
      kpiInner,
      outPhi: `φ = ${P.fmt(phi, 0)}°`,
      activeModes: surfModes.map((_, i) => i === modeIdx)
    };
  }

  function renderSurf(paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildSurfParts(surfState.mode, surfState.phi);
    const controls = P.controlsHTML({
      paper,
      sliders: [{ name: 'phi', label: 'Slice angle φ', min: 0, max: 180, step: 1, value: surfState.phi, display: parts.outPhi }],
      presets: surfModes.map((m, i) => ({ label: m.name, active: parts.activeModes[i] }))
    });
    const dock = paper
      ? `<div class="pk-kpis pk-kpis-row" data-slot="kpis">${parts.kpiInner}</div>`
      : `<div class="pk-dock">${controls}<div class="pk-kpis" data-slot="kpis">${parts.kpiInner}</div></div>`;
    return `<div class="pk-card" data-fig="stationary-classifier">
      <div class="pk-header">
        <span class="pk-title">Stationary Point Diagnostics · 2D Sign Neighborhood ↔ 1D Slice</span>
        ${P.legendHTML([
          { kind: 'band', color: 'rgba(9,108,112,0.22)', label: 'f > 0 (ascent)' },
          { kind: 'band', color: 'rgba(181,43,59,0.22)', label: 'f < 0 (descent)' },
          { kind: 'line', color: C.orangeDeep, label: 'Slice direction' }
        ])}
      </div>
      <div class="pk-dual">
        <div class="pk-pane">
          <div class="pk-pane-title"><span>Neighborhood Sign Map</span><span class="pk-pane-sub" data-slot="subL">${parts.subL}</span></div>
          <div class="pk-stage" data-slot="svgL">${parts.svgL}</div>
        </div>
        <div class="pk-pane">
          <div class="pk-pane-title"><span>1D Directional Profile</span><span class="pk-pane-sub">${parts.subR}</span></div>
          <div class="pk-stage" data-slot="svgR">${parts.svgR}</div>
        </div>
      </div>
      ${dock}
    </div>`;
  }

  function updateSurf(el) {
    const parts = buildSurfParts(surfState.mode, surfState.phi);
    const sL = el.querySelector('[data-slot="svgL"]'), sR = el.querySelector('[data-slot="svgR"]');
    const subL = el.querySelector('[data-slot="subL"]'), kpis = el.querySelector('[data-slot="kpis"]');
    const out = el.querySelector('[data-out="phi"]');
    if (sL) sL.innerHTML = parts.svgL;
    if (sR) sR.innerHTML = parts.svgR;
    if (subL) subL.textContent = parts.subL;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    if (out) out.textContent = parts.outPhi;
    el.querySelectorAll('[data-preset]').forEach((b, i) => b.setAttribute('aria-pressed', parts.activeModes[i] ? 'true' : 'false'));
  }

  // -------------------------------------------------------------------------
  // 3. 2D Double-Well Stationary Landscape Probe
  //    f(w1, w2) = 0.25*w1^4 - 0.5*w1^2 + 0.5*w2^2
  // -------------------------------------------------------------------------
  const dwPresets = [
    { w1: -1.0, w2: 0.0 },
    { w1: 0.0, w2: 0.0 },
    { w1: 1.0, w2: 0.0 },
    { w1: 0.45, w2: 0.65 }
  ];
  const dwState = { w1: 0.45, w2: 0.65 };

  function buildDwParts(w1, w2) {
    const P = window.isePlot, C = P.C;
    // Exact 1:1 plot box 494 x 226 -> x span 4.10 (-2.05..2.05), y span 1.88 (-0.94..0.94)
    const W = 560, H = 280;
    const padL = 50, padR = 16, padT = 16, padB = 38;
    const xmin = -2.05, xmax = 2.05, ymin = -0.94, ymax = 0.94;
    const X = P.scale(xmin, xmax, padL, W - padR);
    const Y = P.scale(ymin, ymax, H - padB, padT);

    const fVal = 0.25 * w1 ** 4 - 0.5 * w1 * w1 + 0.5 * w2 * w2;
    const g1 = w1 ** 3 - w1, g2 = w2;
    const gNorm = Math.hypot(g1, g2);
    const l1 = 3 * w1 * w1 - 1, l2 = 1.0;

    const defs = P.arrowDef('l07-da', C.axis) + P.arrowDef('l07-do', C.orangeDeep) +
      `<clipPath id="l07-dc"><rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4"/></clipPath>`;

    let body = `<rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4" fill="#fbfcfc" stroke="#dde5e6" stroke-width="1"/>`;
    body += P.axes({
      xScale: X, yScale: Y, xDomain: [xmin, xmax], yDomain: [ymin, ymax],
      xTicks: [-2, -1, 0, 1, 2], yTicks: [-0.5, 0, 0.5],
      xLabel: 'w₁', yLabel: 'w₂',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 1),
      arrowId: 'l07-da', zeroAxes: true
    });

    body += '<g clip-path="url(#l07-dc)">';
    // Exact closed-form contour branches: w2 = ±sqrt(2*(c - 0.25*w1^4 + 0.5*w1^2))
    for (const lv of [-0.21, -0.14, -0.05, 0.0, 0.14, 0.36]) {
      // Sample intervals where inside >= 0
      const segs = [[]];
      for (let i = 0; i <= 180; i++) {
        const x = xmin + ((xmax - xmin) * i) / 180;
        const rhs = 2 * (lv - (0.25 * x ** 4 - 0.5 * x * x));
        if (rhs >= 0) {
          segs[segs.length - 1].push([x, Math.sqrt(rhs)]);
        } else if (segs[segs.length - 1].length) {
          segs.push([]);
        }
      }
      const stroke = Math.abs(lv) < 1e-4 ? C.orangeDeep : C.maroon;
      const op = Math.abs(lv) < 1e-4 ? 0.65 : 0.48;
      for (const s of segs) {
        if (s.length < 2) continue;
        const upper = s.map(([x, y]) => `${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join(' ');
        const lower = s.map(([x, y]) => `${X(x).toFixed(1)},${Y(-y).toFixed(1)}`).join(' ');
        body += `<polyline points="${upper}" fill="none" stroke="${stroke}" stroke-opacity="${op}" stroke-width="1.45"/>`;
        body += `<polyline points="${lower}" fill="none" stroke="${stroke}" stroke-opacity="${op}" stroke-width="1.45"/>`;
      }
    }

    // Key stationary markers
    body += `<circle cx="${X(-1).toFixed(1)}" cy="${Y(0).toFixed(1)}" r="4.8" fill="${C.teal}" stroke="#fff" stroke-width="1.6"/>`;
    body += `<circle cx="${X(1).toFixed(1)}" cy="${Y(0).toFixed(1)}" r="4.8" fill="${C.teal}" stroke="#fff" stroke-width="1.6"/>`;
    body += `<circle cx="${X(0).toFixed(1)}" cy="${Y(0).toFixed(1)}" r="4.8" fill="${C.red}" stroke="#fff" stroke-width="1.6"/>`;
    body += `<text x="${X(-1).toFixed(1)}" y="${(Y(0) + 18).toFixed(1)}" fill="${C.teal}" font-size="10.5" font-weight="680" text-anchor="middle">Min (−1, 0)</text>`;
    body += `<text x="${X(1).toFixed(1)}" y="${(Y(0) + 18).toFixed(1)}" fill="${C.teal}" font-size="10.5" font-weight="680" text-anchor="middle">Min (1, 0)</text>`;
    body += `<text x="${X(0).toFixed(1)}" y="${(Y(0) - 10).toFixed(1)}" fill="${C.red}" font-size="10.5" font-weight="680" text-anchor="middle">Saddle</text>`;

    // Negative gradient arrow from probe (capped visually for clarity)
    if (gNorm > 0.03) {
      const sc = Math.min(0.55, 0.42 * gNorm) / gNorm;
      body += `<line x1="${X(w1).toFixed(1)}" y1="${Y(w2).toFixed(1)}" x2="${X(w1 - sc * g1).toFixed(1)}" y2="${Y(w2 - sc * g2).toFixed(1)}" stroke="${C.orangeDeep}" stroke-width="2.4" marker-end="url(#l07-do)"/>`;
    }
    body += `<circle cx="${X(w1).toFixed(1)}" cy="${Y(w2).toFixed(1)}" r="6.4" fill="${C.orange}" stroke="#fff" stroke-width="1.9"/>`;
    body += '</g>';

    const isStat = gNorm < 0.04;
    const status = !isStat ? 'Non-stationary' : l1 > 0.1 ? 'Strict Global Min ✓' : 'Strict Saddle ✗';
    const sTone = !isStat ? 'blue' : l1 > 0.1 ? 'ok' : 'warn';

    const kpiInner = [
      { label: 'f(w)', value: P.signed(fVal, 3), tone: 'maroon' },
      { label: '‖∇f(w)‖₂', value: P.fmt(gNorm, 2), tone: isStat ? 'ok' : 'orange' },
      { label: 'Hessian eigs', value: `${P.fmt(l1, 2)}, ${P.fmt(l2, 1)}`, tone: l1 > 0 ? 'teal' : 'warn' },
      { label: 'Point Type', value: status, tone: sTone }
    ].map(it => `<div class="pk-kpi" data-tone="${it.tone}"><span class="pk-kpi-label">${it.label}</span><span class="pk-kpi-val">${it.value}</span></div>`).join('');

    return {
      svg: P.svgFrame(W, H, `2D double-well contours with probe at (${P.fmt(w1, 2)}, ${P.fmt(w2, 2)}).`, body, defs),
      kpiInner,
      outW1: `w₁ = ${P.fmt(w1, 2)}`,
      outW2: `w₂ = ${P.fmt(w2, 2)}`,
      activePresets: dwPresets.map(pr => Math.abs(w1 - pr.w1) < 0.05 && Math.abs(w2 - pr.w2) < 0.05)
    };
  }

  function renderDw(paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildDwParts(dwState.w1, dwState.w2);
    const controls = P.controlsHTML({
      paper,
      sliders: [
        { name: 'w1', label: 'Coordinate w₁', min: -1.6, max: 1.6, step: 0.02, value: dwState.w1, display: parts.outW1 },
        { name: 'w2', label: 'Coordinate w₂', min: -0.85, max: 0.85, step: 0.02, value: dwState.w2, display: parts.outW2 }
      ],
      presets: [
        { label: '(−1, 0) Min', active: parts.activePresets[0] },
        { label: '(0, 0) Saddle', active: parts.activePresets[1] },
        { label: '(1, 0) Min', active: parts.activePresets[2] },
        { label: 'Probe', active: parts.activePresets[3] }
      ]
    });
    return `<div class="pk-card" data-fig="double-well-2d">
      <div class="pk-header">
        <span class="pk-title">Double-Well · f(w) = ¼w₁⁴ − ½w₁² + ½w₂²</span>
        ${P.legendHTML([
          { kind: 'line', color: C.maroon, label: 'Contours' },
          { kind: 'line', color: C.orangeDeep, label: '−∇f(w)' },
          { kind: 'dot', color: C.teal, label: 'Global mins' }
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

  function updateDw(el, syncInputs) {
    const parts = buildDwParts(dwState.w1, dwState.w2);
    const svg = el.querySelector('[data-slot="svg"]');
    const kpis = el.querySelector('[data-slot="kpis"]');
    if (svg) svg.innerHTML = parts.svg;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    const o1 = el.querySelector('[data-out="w1"]'), o2 = el.querySelector('[data-out="w2"]');
    if (o1) o1.textContent = parts.outW1;
    if (o2) o2.textContent = parts.outW2;
    if (syncInputs) {
      const i1 = el.querySelector('input[data-param="w1"]'), i2 = el.querySelector('input[data-param="w2"]');
      if (i1) i1.value = String(dwState.w1);
      if (i2) i2.value = String(dwState.w2);
    }
    el.querySelectorAll('[data-preset]').forEach((b, i) => b.setAttribute('aria-pressed', parts.activePresets[i] ? 'true' : 'false'));
  }

  function html(p, paper = false) {
    switch (p.figure) {
      case 'strong-convexity-bowl': return renderSc(paper);
      case 'stationary-classifier': return renderSurf(paper);
      case 'double-well-2d': return renderDw(paper);
      default: return '';
    }
  }

  function mount(el, p) {
    if (p.figure === 'strong-convexity-bowl') {
      el.querySelectorAll('input[data-param]').forEach(inp => {
        inp.oninput = () => { scState[inp.dataset.param] = inp.valueAsNumber; updateSc(el, false); };
      });
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => {
          scState.mode = Number(btn.dataset.preset);
          scState.w0 = scState.mode === 0 ? 0.40 : 0.0;
          scState.lam = scState.mode === 0 ? 0.50 : 0.60;
          updateSc(el, true);
        };
      });
    } else if (p.figure === 'stationary-classifier') {
      const inp = el.querySelector('input[data-param="phi"]');
      if (inp) inp.oninput = () => { surfState.phi = inp.valueAsNumber; updateSurf(el); };
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => { surfState.mode = Number(btn.dataset.preset); updateSurf(el); };
      });
    } else if (p.figure === 'double-well-2d') {
      el.querySelectorAll('input[data-param]').forEach(inp => {
        inp.oninput = () => { dwState[inp.dataset.param] = inp.valueAsNumber; updateDw(el, false); };
      });
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => { Object.assign(dwState, dwPresets[Number(btn.dataset.preset)]); updateDw(el, true); };
      });
    }
  }

  window.iseFigures['07'] = { html, mount };
})();
