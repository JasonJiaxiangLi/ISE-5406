// Publication-grade interactive visualizations for ISE 5406 Lecture 6.
// All controls remain mounted across updates (in-place DOM patching only).
(() => {
  'use strict';
  window.iseFigures = window.iseFigures || {};

  // -------------------------------------------------------------------------
  // 1. Subgradient Supporting-Line Explorer
  // -------------------------------------------------------------------------
  const sgModes = [
    {
      name: '|w|',
      fn: w => Math.abs(w),
      subRange: w => (w < -0.02 ? [-1, -1] : w > 0.02 ? [1, 1] : [-1, 1]),
      xDom: [-2.2, 2.2], yDom: [-0.8, 2.6],
      w0Init: 0.0, gInit: 0.4
    },
    {
      name: 'Hinge max(0,1−w)',
      fn: w => Math.max(0, 1 - w),
      subRange: w => (w < 0.98 ? [-1, -1] : w > 1.02 ? [0, 0] : [-1, 0]),
      xDom: [-1.4, 2.8], yDom: [-0.8, 2.6],
      w0Init: 1.0, gInit: -0.5
    },
    {
      name: '1D LASSO (z=1)',
      fn: w => 0.5 * (w - 1) * (w - 1) + Math.abs(w),
      subRange: w => (w < -0.02 ? [w - 2, w - 2] : w > 0.02 ? [w, w] : [-2, 0]),
      xDom: [-1.8, 2.4], yDom: [-0.6, 3.6],
      w0Init: 0.0, gInit: 0.0
    }
  ];
  const sgState = { mode: 1, w0: 1.0, g: -0.5 };

  function buildSgParts(modeIdx, w0, g) {
    const P = window.isePlot, C = P.C;
    const M = sgModes[modeIdx];
    const w0c = P.clamp(w0, M.xDom[0] + 0.25, M.xDom[1] - 0.25);
    const [lo, hi] = M.subRange(w0c);
    const valid = g >= lo - 0.015 && g <= hi + 0.015;

    const W = 560, H = 280;
    const padL = 50, padR = 16, padT = 16, padB = 38;
    const X = P.scale(M.xDom[0], M.xDom[1], padL, W - padR);
    const Y = P.scale(M.yDom[0], M.yDom[1], H - padB, padT);

    const f0 = M.fn(w0c);
    const lineFn = w => f0 + g * (w - w0c);

    const defs = P.arrowDef('l06-sa', C.axis) +
      `<clipPath id="l06-sc"><rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4"/></clipPath>`;

    let body = `<rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4" fill="#fbfcfc" stroke="#dde5e6" stroke-width="1"/>`;
    body += P.axes({
      xScale: X, yScale: Y, xDomain: M.xDom, yDomain: M.yDom,
      xTicks: [-2, -1, 0, 1, 2].filter(v => v >= M.xDom[0] && v <= M.xDom[1]),
      yTicks: [0, 1, 2, 3].filter(v => v <= M.yDom[1]),
      xLabel: 'Point w', yLabel: 'Value',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 0),
      arrowId: 'l06-sa', zeroAxes: true
    });

    body += '<g clip-path="url(#l06-sc)">';
    // Shade epigraph lightly
    body += `<path d="${P.areaPath(M.fn, M.xDom[0], M.xDom[1], M.yDom[1] + 0.4, 140, X, Y)}" fill="${C.teal}" fill-opacity="0.11"/>`;
    // Show boundary rays of subdifferential fan if interval has width > 0
    if (hi - lo > 0.05) {
      const fLo = w => f0 + lo * (w - w0c);
      const fHi = w => f0 + hi * (w - w0c);
      body += `<line x1="${X(M.xDom[0]).toFixed(1)}" y1="${Y(fLo(M.xDom[0])).toFixed(1)}" x2="${X(M.xDom[1]).toFixed(1)}" y2="${Y(fLo(M.xDom[1])).toFixed(1)}" stroke="${C.teal}" stroke-opacity="0.4" stroke-width="1.3" stroke-dasharray="3 3"/>`;
      body += `<line x1="${X(M.xDom[0]).toFixed(1)}" y1="${Y(fHi(M.xDom[0])).toFixed(1)}" x2="${X(M.xDom[1]).toFixed(1)}" y2="${Y(fHi(M.xDom[1])).toFixed(1)}" stroke="${C.teal}" stroke-opacity="0.4" stroke-width="1.3" stroke-dasharray="3 3"/>`;
    }
    body += `<path d="${P.curvePath(M.fn, M.xDom[0], M.xDom[1], 180, X, Y, [M.yDom[0] - 1, M.yDom[1] + 1])}" fill="none" stroke="${C.maroon}" stroke-width="2.9"/>`;
    body += `<line x1="${X(M.xDom[0]).toFixed(1)}" y1="${Y(lineFn(M.xDom[0])).toFixed(1)}" x2="${X(M.xDom[1]).toFixed(1)}" y2="${Y(lineFn(M.xDom[1])).toFixed(1)}" stroke="${valid ? C.teal : C.red}" stroke-width="2.4" ${valid ? '' : 'stroke-dasharray="5 3"'}/>`;
    body += `<circle cx="${X(w0c).toFixed(1)}" cy="${Y(f0).toFixed(1)}" r="6.0" fill="${C.orange}" stroke="#fff" stroke-width="1.9"/>`;
    body += '</g>';

    const subText = Math.abs(hi - lo) < 0.01 ? `{${P.fmt(lo, 2)}}` : `[${P.fmt(lo, 1)}, ${P.fmt(hi, 1)}]`;
    const kpiInner = [
      { label: 'Anchor w₀', value: P.fmt(w0c, 2), tone: 'maroon' },
      { label: 'Slope g', value: P.signed(g, 2), tone: 'blue' },
      { label: '∂f(w₀)', value: subText, tone: 'teal' },
      { label: 'g ∈ ∂f(w₀)?', value: valid ? 'Valid ✓' : 'Crosses f ✗', tone: valid ? 'ok' : 'warn' }
    ].map(it => `<div class="pk-kpi" data-tone="${it.tone}"><span class="pk-kpi-label">${it.label}</span><span class="pk-kpi-val">${it.value}</span></div>`).join('');

    return {
      svg: P.svgFrame(W, H, `Supporting line test for ${M.name} at w0=${P.fmt(w0c, 2)} with slope g=${P.fmt(g, 2)}.`, body, defs),
      kpiInner,
      outW0: `w₀ = ${P.fmt(w0c, 2)}`,
      outG: `g = ${P.signed(g, 2)}`,
      activeModes: sgModes.map((_, i) => i === modeIdx)
    };
  }

  function renderSg(paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildSgParts(sgState.mode, sgState.w0, sgState.g);
    const controls = P.controlsHTML({
      paper,
      sliders: [
        { name: 'w0', label: 'Anchor w₀', min: -1.4, max: 2.2, step: 0.05, value: sgState.w0, display: parts.outW0 },
        { name: 'g', label: 'Candidate slope g', min: -2.2, max: 2.0, step: 0.05, value: sgState.g, display: parts.outG }
      ],
      presets: sgModes.map((m, i) => ({ label: m.name, active: parts.activeModes[i] }))
    });
    return `<div class="pk-card" data-fig="subgradient-fan">
      <div class="pk-header">
        <span class="pk-title">Global Underestimator · f(w) ≥ f(w₀) + g(w − w₀)</span>
        ${P.legendHTML([
          { kind: 'line', color: C.maroon, label: 'f(w)' },
          { kind: 'line', color: C.teal, label: 'Valid g ∈ ∂f(w₀)' },
          { kind: 'dash', color: C.red, label: 'Invalid slope' }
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

  function updateSg(el, syncInputs) {
    const parts = buildSgParts(sgState.mode, sgState.w0, sgState.g);
    const svg = el.querySelector('[data-slot="svg"]');
    const kpis = el.querySelector('[data-slot="kpis"]');
    if (svg) svg.innerHTML = parts.svg;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    const o1 = el.querySelector('[data-out="w0"]'), o2 = el.querySelector('[data-out="g"]');
    if (o1) o1.textContent = parts.outW0;
    if (o2) o2.textContent = parts.outG;
    if (syncInputs) {
      const i1 = el.querySelector('input[data-param="w0"]'), i2 = el.querySelector('input[data-param="g"]');
      if (i1) i1.value = String(sgState.w0);
      if (i2) i2.value = String(sgState.g);
    }
    el.querySelectorAll('[data-preset]').forEach((b, i) => b.setAttribute('aria-pressed', parts.activeModes[i] ? 'true' : 'false'));
  }

  // -------------------------------------------------------------------------
  // 2. Linked Dual View: 1D LASSO Objective <-> Soft-Thresholding Map
  // -------------------------------------------------------------------------
  const stPresets = [
    { z: 2.2, lam: 1.0 },
    { z: 0.65, lam: 1.0 },
    { z: -1.8, lam: 1.0 }
  ];
  const stState = { z: 2.2, lam: 1.0 };
  const softT = (z, lam) => Math.sign(z) * Math.max(Math.abs(z) - lam, 0);

  function buildStParts(z, lam) {
    const P = window.isePlot, C = P.C;
    const ws = softT(z, lam);
    const fn = w => 0.5 * (w - z) * (w - z) + lam * Math.abs(w);
    const fStar = fn(ws);
    const isZero = Math.abs(ws) < 1e-6;

    // Left pane: objective f(w)
    const WL = 430, HL = 206;
    const XL = P.scale(-3.2, 3.2, 50, WL - 14);
    const YL = P.scale(-0.2, 7.2, HL - 38, 14);
    const defsL = P.arrowDef('l06-tl', C.axis) + `<clipPath id="l06-tcl"><rect x="50" y="14" width="${WL - 64}" height="${HL - 52}"/></clipPath>`;
    let svgL = `<rect x="50" y="14" width="${WL - 64}" height="${HL - 52}" fill="#ffffff"/>`;
    svgL += P.axes({
      xScale: XL, yScale: YL, xDomain: [-3.2, 3.2], yDomain: [-0.2, 7.2],
      xTicks: [-3, -2, -1, 0, 1, 2, 3], yTicks: [0, 2, 4, 6],
      xLabel: 'Weight w', yLabel: 'LASSO f(w)',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 0),
      arrowId: 'l06-tl', zeroAxes: true
    });
    svgL += '<g clip-path="url(#l06-tcl)">';
    svgL += `<path d="${P.curvePath(w => 0.5 * (w - z) * (w - z), -3.2, 3.2, 100, XL, YL, [-1, 8])}" fill="none" stroke="${C.slate}" stroke-opacity="0.38" stroke-width="1.5" stroke-dasharray="4 3"/>`;
    svgL += `<path d="${P.curvePath(fn, -3.2, 3.2, 140, XL, YL, [-1, 8])}" fill="none" stroke="${C.maroon}" stroke-width="2.7"/>`;
    svgL += `<line x1="${XL(ws).toFixed(1)}" y1="${YL(fStar).toFixed(1)}" x2="${XL(ws).toFixed(1)}" y2="${YL(0).toFixed(1)}" stroke="${C.teal}" stroke-width="1.3" stroke-dasharray="3 3"/>`;
    svgL += `<circle cx="${XL(ws).toFixed(1)}" cy="${YL(fStar).toFixed(1)}" r="6.0" fill="${C.teal}" stroke="#fff" stroke-width="1.9"/>`;
    svgL += '</g>';

    // Right pane: Soft-thresholding map S_lam(z)
    const WR = 430, HR = 206;
    const XR = P.scale(-3.2, 3.2, 50, WR - 14);
    const YR = P.scale(-3.2, 3.2, HR - 38, 14);
    const defsR = P.arrowDef('l06-tr', C.axis) + `<clipPath id="l06-tcr"><rect x="50" y="14" width="${WR - 64}" height="${HR - 52}"/></clipPath>`;
    let svgR = `<rect x="50" y="14" width="${WR - 64}" height="${HR - 52}" fill="#ffffff"/>`;
    svgR += P.axes({
      xScale: XR, yScale: YR, xDomain: [-3.2, 3.2], yDomain: [-3.2, 3.2],
      xTicks: [-3, -2, -1, 0, 1, 2, 3], yTicks: [-2, 0, 2],
      xLabel: 'Signal z', yLabel: 'Solution w*',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 0),
      arrowId: 'l06-tr', zeroAxes: true
    });
    svgR += '<g clip-path="url(#l06-tcr)">';
    svgR += `<rect x="${XR(-lam).toFixed(1)}" y="14" width="${(XR(lam) - XR(-lam)).toFixed(1)}" height="${HR - 52}" fill="${C.teal}" fill-opacity="0.13"/>`;
    svgR += `<line x1="${XR(-3.2).toFixed(1)}" y1="${YR(-3.2).toFixed(1)}" x2="${XR(3.2).toFixed(1)}" y2="${YR(3.2).toFixed(1)}" stroke="${C.slate}" stroke-opacity="0.4" stroke-width="1.4" stroke-dasharray="4 3"/>`;
    svgR += `<polyline points="${XR(-3.2).toFixed(1)},${YR(-3.2 + lam).toFixed(1)} ${XR(-lam).toFixed(1)},${YR(0).toFixed(1)} ${XR(lam).toFixed(1)},${YR(0).toFixed(1)} ${XR(3.2).toFixed(1)},${YR(3.2 - lam).toFixed(1)}" fill="none" stroke="${C.maroon}" stroke-width="2.7"/>`;
    svgR += `<circle cx="${XR(z).toFixed(1)}" cy="${YR(ws).toFixed(1)}" r="6.2" fill="${C.orange}" stroke="#fff" stroke-width="1.9"/>`;
    svgR += '</g>';

    const kpiInner = [
      { label: 'Signal z', value: P.signed(z, 2), tone: 'blue' },
      { label: 'Penalty λ', value: P.fmt(lam, 2), tone: 'maroon' },
      { label: 'Exact w* = S(z)', value: P.signed(ws, 2), tone: isZero ? 'ok' : 'teal' },
      { label: 'Sparsity', value: isZero ? 'Sparse (w*=0) ✓' : 'Nonzero', tone: isZero ? 'ok' : 'orange' }
    ].map(it => `<div class="pk-kpi" data-tone="${it.tone}"><span class="pk-kpi-label">${it.label}</span><span class="pk-kpi-val">${it.value}</span></div>`).join('');

    return {
      svgL: P.svgFrame(WL, HL, `1D LASSO objective with z=${P.fmt(z, 2)}, lambda=${P.fmt(lam, 2)}, minimizer w*=${P.fmt(ws, 2)}.`, svgL, defsL),
      svgR: P.svgFrame(WR, HR, `Soft-thresholding operator showing deadzone [-${P.fmt(lam, 2)}, ${P.fmt(lam, 2)}].`, svgR, defsR),
      kpiInner,
      outZ: `z = ${P.signed(z, 2)}`,
      outLam: `λ = ${P.fmt(lam, 2)}`,
      activePresets: stPresets.map(pr => Math.abs(z - pr.z) < 0.06 && Math.abs(lam - pr.lam) < 0.06)
    };
  }

  function renderSt(paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildStParts(stState.z, stState.lam);
    const controls = P.controlsHTML({
      paper,
      sliders: [
        { name: 'z', label: 'Signal z', min: -2.8, max: 2.8, step: 0.05, value: stState.z, display: parts.outZ },
        { name: 'lam', label: 'ℓ₁ Penalty λ', min: 0.1, max: 2.2, step: 0.05, value: stState.lam, display: parts.outLam }
      ],
      presets: [
        { label: 'z=2.2 (Active)', active: parts.activePresets[0] },
        { label: 'z=0.65 (Zero!)', active: parts.activePresets[1] },
        { label: 'z=−1.8', active: parts.activePresets[2] }
      ]
    });
    const dock = paper
      ? `<div class="pk-kpis pk-kpis-row" data-slot="kpis">${parts.kpiInner}</div>`
      : `<div class="pk-dock">${controls}<div class="pk-kpis" data-slot="kpis">${parts.kpiInner}</div></div>`;
    return `<div class="pk-card" data-fig="soft-threshold">
      <div class="pk-header">
        <span class="pk-title">1D LASSO · ½(w − z)² + λ|w| ↔ Soft-Thresholding</span>
        ${P.legendHTML([
          { kind: 'line', color: C.maroon, label: 'LASSO / S(z)' },
          { kind: 'band', color: 'rgba(9,108,112,0.18)', label: 'Deadzone |z| ≤ λ' },
          { kind: 'dot', color: C.teal, label: 'Optimum w*' }
        ])}
      </div>
      <div class="pk-dual">
        <div class="pk-pane">
          <div class="pk-pane-title"><span>LASSO Objective</span><span class="pk-pane-sub">kink at w = 0</span></div>
          <div class="pk-stage" data-slot="svgL">${parts.svgL}</div>
        </div>
        <div class="pk-pane">
          <div class="pk-pane-title"><span>Soft-Thresholding Map</span><span class="pk-pane-sub">w* = sign(z) max(|z|−λ, 0)</span></div>
          <div class="pk-stage" data-slot="svgR">${parts.svgR}</div>
        </div>
      </div>
      ${dock}
    </div>`;
  }

  function updateSt(el, syncInputs) {
    const parts = buildStParts(stState.z, stState.lam);
    const sL = el.querySelector('[data-slot="svgL"]'), sR = el.querySelector('[data-slot="svgR"]');
    const kpis = el.querySelector('[data-slot="kpis"]');
    if (sL) sL.innerHTML = parts.svgL;
    if (sR) sR.innerHTML = parts.svgR;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    const o1 = el.querySelector('[data-out="z"]'), o2 = el.querySelector('[data-out="lam"]');
    if (o1) o1.textContent = parts.outZ;
    if (o2) o2.textContent = parts.outLam;
    if (syncInputs) {
      const i1 = el.querySelector('input[data-param="z"]'), i2 = el.querySelector('input[data-param="lam"]');
      if (i1) i1.value = String(stState.z);
      if (i2) i2.value = String(stState.lam);
    }
    el.querySelectorAll('[data-preset]').forEach((b, i) => b.setAttribute('aria-pressed', parts.activePresets[i] ? 'true' : 'false'));
  }

  // -------------------------------------------------------------------------
  // 3. Boundary Optimum with Nonzero Gradient on Box [0, 1.8] x [0, 1.1]
  // -------------------------------------------------------------------------
  const bndPresets = [
    { cx: 1.0, cy: 0.6 },   // Interior optimum (grad = 0)
    { cx: 2.6, cy: 0.6 },   // Edge optimum
    { cx: 2.6, cy: 1.55 }   // Corner optimum
  ];
  const bndState = { cx: 2.6, cy: 1.55 };

  function buildBndParts(cx, cy) {
    const P = window.isePlot, C = P.C;
    // Exact 1:1 plot box 494 x 226 -> x span 4.80 (-0.8..4.0), y span 2.20 (-0.25..1.95)
    const W = 560, H = 280;
    const padL = 50, padR = 16, padT = 16, padB = 38;
    const xmin = -0.8, xmax = 4.0, ymin = -0.25, ymax = 1.95;
    const X = P.scale(xmin, xmax, padL, W - padR);
    const Y = P.scale(ymin, ymax, H - padB, padT);

    const wx = P.clamp(cx, 0, 1.8), wy = P.clamp(cy, 0, 1.1);
    const gx = wx - cx, gy = wy - cy; // grad f(w*) = w* - c
    const gNorm = Math.hypot(gx, gy);
    const interior = gNorm < 1e-4;

    const defs = P.arrowDef('l06-ba', C.axis) + P.arrowDef('l06-bo', C.orangeDeep) +
      `<clipPath id="l06-bc"><rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4"/></clipPath>`;

    let body = `<rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4" fill="#fbfcfc" stroke="#dde5e6" stroke-width="1"/>`;
    body += P.axes({
      xScale: X, yScale: Y, xDomain: [xmin, xmax], yDomain: [ymin, ymax],
      xTicks: [0, 1, 2, 3], yTicks: [0, 0.5, 1, 1.5],
      xLabel: 'w₁', yLabel: 'w₂',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 1),
      arrowId: 'l06-ba'
    });

    body += '<g clip-path="url(#l06-bc)">';
    // Contours around c
    for (const r of [0.35, 0.70, 1.05, 1.45]) {
      const rx = X(r) - X(0), ry = Y(0) - Y(r);
      body += `<ellipse cx="${X(cx).toFixed(1)}" cy="${Y(cy).toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="none" stroke="${C.maroon}" stroke-opacity="0.34" stroke-width="1.35" stroke-dasharray="5 3"/>`;
    }
    body += `<rect x="${X(0).toFixed(1)}" y="${Y(1.1).toFixed(1)}" width="${(X(1.8) - X(0)).toFixed(1)}" height="${(Y(0) - Y(1.1)).toFixed(1)}" fill="${C.teal}" fill-opacity="0.16" stroke="${C.teal}" stroke-width="2.2"/>`;

    if (!interior) {
      // Show negative gradient -grad f(w*) = c - w* pointing outward into normal cone!
      body += `<line x1="${X(wx).toFixed(1)}" y1="${Y(wy).toFixed(1)}" x2="${X(cx).toFixed(1)}" y2="${Y(cy).toFixed(1)}" stroke="${C.orangeDeep}" stroke-width="2.4" marker-end="url(#l06-bo)"/>`;
      body += `<text x="${P.clamp(X(cx) + 10, padL + 22, W - padR - 58).toFixed(1)}" y="${P.clamp(Y(cy) - 8, padT + 14, H - padB - 10).toFixed(1)}" fill="${C.orangeDeep}" font-size="11.5" font-weight="700">−∇f(w*)</text>`;
    }
    body += `<circle cx="${X(cx).toFixed(1)}" cy="${Y(cy).toFixed(1)}" r="4.8" fill="#fff" stroke="${C.maroon}" stroke-width="2"/>`;
    body += `<circle cx="${X(wx).toFixed(1)}" cy="${Y(wy).toFixed(1)}" r="6.2" fill="${C.teal}" stroke="#fff" stroke-width="1.9"/>`;
    body += '</g>';

    const loc = interior ? 'Interior (∇f = 0)' : (wx === 1.8 && wy === 1.1) ? 'Corner (−∇f ∈ N)' : 'Edge (−∇f ∈ N)';
    const kpiInner = [
      { label: 'Optimum w*', value: `(${P.fmt(wx, 2)}, ${P.fmt(wy, 2)})`, tone: 'teal' },
      { label: '‖∇f(w*)‖₂', value: P.fmt(gNorm, 2), tone: interior ? 'ok' : 'orange' },
      { label: 'Location', value: loc, tone: 'blue' },
      { label: 'Optimality', value: '∇fᵀ(w−w*) ≥ 0 ✓', tone: 'ok' }
    ].map(it => `<div class="pk-kpi" data-tone="${it.tone}"><span class="pk-kpi-label">${it.label}</span><span class="pk-kpi-val">${it.value}</span></div>`).join('');

    return {
      svg: P.svgFrame(W, H, `Constrained quadratic minimization on box with unconstrained target (${P.fmt(cx, 2)}, ${P.fmt(cy, 2)}).`, body, defs),
      kpiInner,
      outCx: `c₁ = ${P.fmt(cx, 2)}`,
      outCy: `c₂ = ${P.fmt(cy, 2)}`,
      activePresets: bndPresets.map(pr => Math.abs(cx - pr.cx) < 0.08 && Math.abs(cy - pr.cy) < 0.08)
    };
  }

  function renderBnd(paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildBndParts(bndState.cx, bndState.cy);
    const controls = P.controlsHTML({
      paper,
      sliders: [
        { name: 'cx', label: 'Target center c₁', min: 0.2, max: 3.4, step: 0.02, value: bndState.cx, display: parts.outCx },
        { name: 'cy', label: 'Target center c₂', min: 0.1, max: 1.8, step: 0.02, value: bndState.cy, display: parts.outCy }
      ],
      presets: [
        { label: 'Interior', active: parts.activePresets[0] },
        { label: 'Edge', active: parts.activePresets[1] },
        { label: 'Corner', active: parts.activePresets[2] }
      ]
    });
    return `<div class="pk-card" data-fig="boundary-optimum">
      <div class="pk-header">
        <span class="pk-title">min ½‖w − c‖₂² s.t. w ∈ S · Normal Cone Condition</span>
        ${P.legendHTML([
          { kind: 'band', color: 'rgba(9,108,112,0.20)', label: 'Feasible box S' },
          { kind: 'dash', color: C.maroon, label: 'Contours' },
          { kind: 'line', color: C.orangeDeep, label: '−∇f(w*)' }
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

  function updateBnd(el, syncInputs) {
    const parts = buildBndParts(bndState.cx, bndState.cy);
    const svg = el.querySelector('[data-slot="svg"]');
    const kpis = el.querySelector('[data-slot="kpis"]');
    if (svg) svg.innerHTML = parts.svg;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    const o1 = el.querySelector('[data-out="cx"]'), o2 = el.querySelector('[data-out="cy"]');
    if (o1) o1.textContent = parts.outCx;
    if (o2) o2.textContent = parts.outCy;
    if (syncInputs) {
      const i1 = el.querySelector('input[data-param="cx"]'), i2 = el.querySelector('input[data-param="cy"]');
      if (i1) i1.value = String(bndState.cx);
      if (i2) i2.value = String(bndState.cy);
    }
    el.querySelectorAll('[data-preset]').forEach((b, i) => b.setAttribute('aria-pressed', parts.activePresets[i] ? 'true' : 'false'));
  }

  function html(p, paper = false) {
    switch (p.figure) {
      case 'subgradient-fan': return renderSg(paper);
      case 'soft-threshold': return renderSt(paper);
      case 'boundary-optimum': return renderBnd(paper);
      default: return '';
    }
  }

  function mount(el, p) {
    if (p.figure === 'subgradient-fan') {
      el.querySelectorAll('input[data-param]').forEach(inp => {
        inp.oninput = () => { sgState[inp.dataset.param] = inp.valueAsNumber; updateSg(el, false); };
      });
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => {
          sgState.mode = Number(btn.dataset.preset);
          sgState.w0 = sgModes[sgState.mode].w0Init;
          sgState.g = sgModes[sgState.mode].gInit;
          updateSg(el, true);
        };
      });
    } else if (p.figure === 'soft-threshold') {
      el.querySelectorAll('input[data-param]').forEach(inp => {
        inp.oninput = () => { stState[inp.dataset.param] = inp.valueAsNumber; updateSt(el, false); };
      });
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => { Object.assign(stState, stPresets[Number(btn.dataset.preset)]); updateSt(el, true); };
      });
    } else if (p.figure === 'boundary-optimum') {
      el.querySelectorAll('input[data-param]').forEach(inp => {
        inp.oninput = () => { bndState[inp.dataset.param] = inp.valueAsNumber; updateBnd(el, false); };
      });
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => { Object.assign(bndState, bndPresets[Number(btn.dataset.preset)]); updateBnd(el, true); };
      });
    }
  }

  window.iseFigures['06'] = { html, mount };
})();
