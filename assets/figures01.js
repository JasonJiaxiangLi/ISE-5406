// Publication-grade dynamic visualizations for ISE 5406 Lecture 1.
// Uses (x_i, y_i) for training data and w for optimization parameters.
// Every figure layout is strictly bounded to fit cleanly inside the 16:9 slide frame.
// IMPORTANT: Interactive controls stay mounted across slider/preset updates—only
// dedicated SVG, KPI, and readout slots are patched in place so dragging works smoothly.
(() => {
  'use strict';
  window.iseFigures = window.iseFigures || {};

  // -------------------------------------------------------------------------
  // 1. Example 1.1 · Linked Dual-Panel Regression: Data Space <-> Parameter Space
  //    Points: (1,1), (2,5), (3,7), (4,7)  =>  F(w) = 7.5 (w - 2)^2 + 1
  // -------------------------------------------------------------------------
  const regPts = [[1, 1], [2, 5], [3, 7], [4, 7]];
  const regPresets = [1.0, 1.5, 2.0, 3.0];
  const regState = { w: 1.2 };
  const regMSE = w => 7.5 * (w - 2) * (w - 2) + 1;
  const regGrad = w => 15 * (w - 2);

  function buildRegressionParts(w) {
    const P = window.isePlot, C = P.C;

    // Left pane: Data space (x vs y), compact 430x208 aspect so full card <= 37cqw
    const WL = 430, HL = 208;
    const XL = P.scale(0, 4.6, 52, WL - 16);
    const YL = P.scale(0, 11.5, HL - 40, 14);
    const defsL = P.arrowDef('l01-regL', C.axis) +
      `<clipPath id="l01-clipL"><rect x="52" y="14" width="${WL - 68}" height="${HL - 54}"/></clipPath>`;

    let svgL = `<rect x="52" y="14" width="${WL - 68}" height="${HL - 54}" fill="#ffffff"/>`;
    svgL += P.axes({
      xScale: XL, yScale: YL, xDomain: [0, 4.6], yDomain: [0, 11.5],
      xTicks: [0, 1, 2, 3, 4], yTicks: [0, 2, 4, 6, 8, 10],
      xLabel: 'Feature x', yLabel: 'Target y',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 0),
      arrowId: 'l01-regL'
    });

    svgL += '<g clip-path="url(#l01-clipL)">';
    for (const [x, y] of regPts) {
      const yhat = w * x;
      const px = XL(x), py = YL(y), pyh = YL(yhat);
      const top = Math.min(py, pyh), h = Math.abs(py - pyh);
      if (h > 0.5) {
        svgL += `<rect x="${(px - 6).toFixed(1)}" y="${top.toFixed(1)}" width="12" height="${h.toFixed(1)}" fill="${C.orange}" fill-opacity="0.18" rx="2"/>`;
        svgL += `<line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${px.toFixed(1)}" y2="${pyh.toFixed(1)}" stroke="${C.orangeDeep}" stroke-width="2.3" stroke-dasharray="4 2.5"/>`;
      }
    }
    svgL += `<line x1="${XL(0).toFixed(1)}" y1="${YL(0).toFixed(1)}" x2="${XL(4.5).toFixed(1)}" y2="${YL(w * 4.5).toFixed(1)}" stroke="${C.maroon}" stroke-width="2.8" stroke-linecap="round"/>`;

    for (const [x, y] of regPts) {
      const yhat = w * x;
      svgL += `<circle cx="${XL(x).toFixed(1)}" cy="${YL(yhat).toFixed(1)}" r="3.4" fill="#fff" stroke="${C.maroon}" stroke-width="2"/>`;
      svgL += `<circle cx="${XL(x).toFixed(1)}" cy="${YL(y).toFixed(1)}" r="5.6" fill="${C.teal}" stroke="#fff" stroke-width="1.7"/>`;
      const dy = y >= yhat ? -10 : 16;
      const ly = P.clamp(YL(y) + dy, 28, HL - 46);
      const lx = P.clamp(XL(x) + (y < yhat && YL(y) + 16 > HL - 46 ? 26 : 0), 74, WL - 38);
      svgL += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" fill="${C.teal}" font-size="11.5" font-weight="650" text-anchor="middle">(${x}, ${y})</text>`;
    }
    svgL += '</g>';

    // Right pane: Parameter / Loss space (w vs F(w))
    const WR = 430, HR = 208;
    const XR = P.scale(0, 3.6, 54, WR - 16);
    const YR = P.scale(0, 26, HR - 40, 14);
    const defsR = P.arrowDef('l01-regR', C.axis) +
      `<linearGradient id="l01-parab" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${C.maroon}" stop-opacity="0.16"/>
        <stop offset="100%" stop-color="${C.maroon}" stop-opacity="0.01"/>
      </linearGradient>
      <clipPath id="l01-clipR"><rect x="54" y="14" width="${WR - 70}" height="${HR - 54}"/></clipPath>`;

    let svgR = `<rect x="54" y="14" width="${WR - 70}" height="${HR - 54}" fill="#ffffff"/>`;
    svgR += P.axes({
      xScale: XR, yScale: YR, xDomain: [0, 3.6], yDomain: [0, 26],
      xTicks: [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5], yTicks: [0, 5, 10, 15, 20, 25],
      xLabel: 'Weight w', yLabel: 'MSE  F(w)',
      xTickFmt: v => P.fmt(v, 1), yTickFmt: v => P.fmt(v, 0),
      arrowId: 'l01-regR'
    });

    svgR += '<g clip-path="url(#l01-clipR)">';
    svgR += `<path d="${P.areaPath(regMSE, 0.15, 3.55, 0, 90, XR, YR)}" fill="url(#l01-parab)"/>`;
    svgR += `<path d="${P.curvePath(regMSE, 0.15, 3.55, 100, XR, YR, [0, 26.5])}" fill="none" stroke="${C.maroon}" stroke-width="2.8" stroke-linecap="round"/>`;

    svgR += `<line x1="${XR(2).toFixed(1)}" y1="${YR(1).toFixed(1)}" x2="${XR(2).toFixed(1)}" y2="${YR(0).toFixed(1)}" stroke="${C.teal}" stroke-width="1.3" stroke-dasharray="3 3"/>`;
    svgR += `<circle cx="${XR(2).toFixed(1)}" cy="${YR(1).toFixed(1)}" r="5.2" fill="${C.teal}" stroke="#fff" stroke-width="1.7"/>`;
    svgR += `<text x="${(XR(2) + 8).toFixed(1)}" y="${(YR(1) - 8).toFixed(1)}" fill="${C.teal}" font-size="11.5" font-weight="680">min (2, 1)</text>`;

    const fw = regMSE(w), gw = regGrad(w);
    const dt = 0.42;
    svgR += `<line x1="${XR(w - dt).toFixed(1)}" y1="${YR(fw - gw * dt).toFixed(1)}" x2="${XR(w + dt).toFixed(1)}" y2="${YR(fw + gw * dt).toFixed(1)}" stroke="${C.orangeDeep}" stroke-width="1.9" stroke-dasharray="5 3"/>`;
    svgR += `<line x1="${XR(w).toFixed(1)}" y1="${YR(fw).toFixed(1)}" x2="${XR(w).toFixed(1)}" y2="${YR(0).toFixed(1)}" stroke="${C.slate}" stroke-width="1.2" stroke-dasharray="3 3"/>`;
    svgR += `<circle cx="${XR(w).toFixed(1)}" cy="${YR(fw).toFixed(1)}" r="6.4" fill="${C.orange}" stroke="#fff" stroke-width="1.9"/>`;
    svgR += '</g>';

    const errSum = regPts.reduce((s, [x, y]) => s + (w * x - y), 0);
    const isOpt = Math.abs(w - 2) < 0.006;

    const kpiItems = [
      { label: 'Weight w', value: P.fmt(w, 2), tone: 'maroon' },
      { label: 'MSE  F(w)', value: P.fmt(fw, 3), tone: isOpt ? 'ok' : 'orange' },
      { label: 'Slope  F′(w)', value: P.signed(gw, 2), tone: isOpt ? 'ok' : 'blue' },
      { label: 'Σ Residuals', value: P.signed(errSum, 2), tone: 'teal' }
    ];

    return {
      svgL: P.svgFrame(WL, HL, `Four training points with linear predictor y-hat equals ${P.fmt(w, 2)} x and vertical residual segments.`, svgL, defsL),
      svgR: P.svgFrame(WR, HR, `Convex quadratic MSE curve F(w) with active marker at w = ${P.fmt(w, 2)} and F(w) = ${P.fmt(fw, 3)}.`, svgR, defsR),
      subL: `ŷ = ${P.fmt(w, 2)}x`,
      outW: `w = ${P.fmt(w, 2)}`,
      kpiInner: kpiItems.map(it =>
        `<div class="pk-kpi" data-tone="${it.tone}"><span class="pk-kpi-label">${it.label}</span><span class="pk-kpi-val">${it.value}</span></div>`
      ).join(''),
      activePresets: regPresets.map(v => Math.abs(w - v) < 0.006)
    };
  }

  function renderRegressionDual(w, paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildRegressionParts(w);
    const controls = P.controlsHTML({
      paper,
      sliders: [{ name: 'w', label: 'Model weight w', min: 0.4, max: 3.4, step: 0.01, value: w, display: parts.outW }],
      presets: [
        { label: 'w = 1.0', active: parts.activePresets[0] },
        { label: 'w = 1.5', active: parts.activePresets[1] },
        { label: 'w* = 2.0 (min)', active: parts.activePresets[2] },
        { label: 'w = 3.0', active: parts.activePresets[3] }
      ]
    });

    const dock = paper
      ? `<div class="pk-kpis pk-kpis-row" data-slot="kpis">${parts.kpiInner}</div>`
      : `<div class="pk-dock">${controls}<div class="pk-kpis" data-slot="kpis">${parts.kpiInner}</div></div>`;

    return `<div class="pk-card" data-fig="regression-dual">
      <div class="pk-header">
        <span class="pk-title">Linked View · Data Space ↔ Parameter Space</span>
        ${P.legendHTML([
          { kind: 'dot', color: C.teal, label: 'Data (xᵢ, yᵢ)' },
          { kind: 'line', color: C.maroon, label: 'ŷ = wx / F(w)' },
          { kind: 'dash', color: C.orangeDeep, label: 'Residuals / Tangent' }
        ])}
      </div>
      <div class="pk-dual">
        <div class="pk-pane">
          <div class="pk-pane-title"><span>Data Space</span><span class="pk-pane-sub" data-slot="subL">${parts.subL}</span></div>
          <div class="pk-stage" data-slot="svgL">${parts.svgL}</div>
        </div>
        <div class="pk-pane">
          <div class="pk-pane-title"><span>Parameter Space</span><span class="pk-pane-sub">F(w) = 7.5(w − 2)² + 1</span></div>
          <div class="pk-stage" data-slot="svgR">${parts.svgR}</div>
        </div>
      </div>
      ${dock}
    </div>`;
  }

  function updateRegressionDual(el, syncInputs) {
    const parts = buildRegressionParts(regState.w);
    const sL = el.querySelector('[data-slot="svgL"]');
    const sR = el.querySelector('[data-slot="svgR"]');
    const subL = el.querySelector('[data-slot="subL"]');
    const kpis = el.querySelector('[data-slot="kpis"]');
    const outW = el.querySelector('[data-out="w"]');
    if (sL) sL.innerHTML = parts.svgL;
    if (sR) sR.innerHTML = parts.svgR;
    if (subL) subL.textContent = parts.subL;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    if (outW) outW.textContent = parts.outW;
    if (syncInputs) {
      const inp = el.querySelector('input[data-param="w"]');
      if (inp) inp.value = String(regState.w);
    }
    el.querySelectorAll('[data-preset]').forEach((btn, idx) => {
      btn.setAttribute('aria-pressed', parts.activePresets[idx] ? 'true' : 'false');
    });
  }

  // -------------------------------------------------------------------------
  // 2. Example 1.2 · Hard-Margin SVM (1:1 aspect plot left + sidebar right)
  // -------------------------------------------------------------------------
  const svmPos = [[2, 3], [3, 2], [3, 3], [3.6, 3.2]];
  const svmNeg = [[0, 1], [1, 0], [0, 0], [0.3, 0.2]];
  const svmPresets = [20, 45, 72];
  const svmState = { deg: 24 };

  function evalSVM(deg) {
    const rad = (deg * Math.PI) / 180;
    const u1 = Math.cos(rad), u2 = Math.sin(rad);
    const pDots = svmPos.map(([a, b]) => u1 * a + u2 * b);
    const nDots = svmNeg.map(([a, b]) => u1 * a + u2 * b);
    const pMin = Math.min(...pDots);
    const nMax = Math.max(...nDots);
    const gap = pMin - nMax;
    const feasible = gap > 0.04;
    const mid = (pMin + nMax) / 2;
    const wNorm = feasible ? 2 / gap : NaN;
    const obj = feasible ? 0.5 * wNorm * wNorm : NaN;
    const isOpt = feasible && Math.abs(deg - 45) <= 0.6;
    return { u1, u2, pMin, nMax, gap, feasible, mid, obj, isOpt, pDots, nDots };
  }

  function clipLineToBox(u1, u2, c, x0, x1, y0, y1) {
    const pts = [];
    if (Math.abs(u2) > 1e-6) {
      for (const x of [x0, x1]) {
        const y = (c - u1 * x) / u2;
        if (y >= y0 - 1e-5 && y <= y1 + 1e-5) pts.push([x, y]);
      }
    }
    if (Math.abs(u1) > 1e-6) {
      for (const y of [y0, y1]) {
        const x = (c - u2 * y) / u1;
        if (x > x0 + 1e-5 && x < x1 - 1e-5) pts.push([x, y]);
      }
    }
    return pts.length >= 2 ? [pts[0], pts[1]] : null;
  }

  function buildSVMParts(deg) {
    const P = window.isePlot, C = P.C;
    const st = evalSVM(deg);
    // Exact 1:1 coordinate scale (62.5 px per unit on both axes) inside 355x306
    const W = 355, H = 306;
    const xmin = -0.45, xmax = 4.15, ymin = -0.45, ymax = 3.55;
    const padL = 50, padR = 17, padT = 16, padB = 40;
    const X = P.scale(xmin, xmax, padL, W - padR);
    const Y = P.scale(ymin, ymax, H - padB, padT);

    const defs = P.arrowDef('l01-sarr', C.axis) + P.arrowDef('l01-marr', C.maroon) +
      `<clipPath id="l01-sclip"><rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4"/></clipPath>`;

    let body = `<rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4" fill="#fbfcfc" stroke="#dde5e6" stroke-width="1"/>`;
    body += P.axes({
      xScale: X, yScale: Y, xDomain: [xmin, xmax], yDomain: [ymin, ymax],
      xTicks: [0, 1, 2, 3, 4], yTicks: [0, 1, 2, 3],
      xLabel: 'Feature x₁', yLabel: 'Feature x₂',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 0),
      arrowId: 'l01-sarr'
    });

    body += '<g clip-path="url(#l01-sclip)">';
    const segMid = clipLineToBox(st.u1, st.u2, st.mid, xmin, xmax, ymin, ymax);
    const segP = clipLineToBox(st.u1, st.u2, st.pMin, xmin, xmax, ymin, ymax);
    const segN = clipLineToBox(st.u1, st.u2, st.nMax, xmin, xmax, ymin, ymax);

    if (st.feasible && segP && segN) {
      const tx = -st.u2, ty = st.u1, L = 10;
      const cxP = st.u1 * st.pMin, cyP = st.u2 * st.pMin;
      const cxN = st.u1 * st.nMax, cyN = st.u2 * st.nMax;
      const poly = [
        [cxP - L * tx, cyP - L * ty],
        [cxP + L * tx, cyP + L * ty],
        [cxN + L * tx, cyN + L * ty],
        [cxN - L * tx, cyN - L * ty]
      ].map(([a, b]) => `${X(a).toFixed(1)},${Y(b).toFixed(1)}`).join(' ');
      body += `<polygon points="${poly}" fill="${st.isOpt ? C.teal : C.maroon}" fill-opacity="0.11"/>`;
      body += `<line x1="${X(segP[0][0]).toFixed(1)}" y1="${Y(segP[0][1]).toFixed(1)}" x2="${X(segP[1][0]).toFixed(1)}" y2="${Y(segP[1][1]).toFixed(1)}" stroke="${C.teal}" stroke-width="1.5" stroke-dasharray="5 4"/>`;
      body += `<line x1="${X(segN[0][0]).toFixed(1)}" y1="${Y(segN[0][1]).toFixed(1)}" x2="${X(segN[1][0]).toFixed(1)}" y2="${Y(segN[1][1]).toFixed(1)}" stroke="${C.orangeDeep}" stroke-width="1.5" stroke-dasharray="5 4"/>`;

      const tAnchor = -st.u2 * 1.55 + st.u1 * 1.55;
      const mx = st.u1 * st.mid + tx * tAnchor;
      const my = st.u2 * st.mid + ty * tAnchor;
      const half = st.gap / 2;
      body += `<line x1="${X(mx - half * st.u1).toFixed(1)}" y1="${Y(my - half * st.u2).toFixed(1)}" x2="${X(mx + half * st.u1).toFixed(1)}" y2="${Y(my + half * st.u2).toFixed(1)}" stroke="${C.maroon}" stroke-width="2" marker-start="url(#l01-marr)" marker-end="url(#l01-marr)"/>`;
    }

    if (segMid) {
      body += `<line x1="${X(segMid[0][0]).toFixed(1)}" y1="${Y(segMid[0][1]).toFixed(1)}" x2="${X(segMid[1][0]).toFixed(1)}" y2="${Y(segMid[1][1]).toFixed(1)}" stroke="${st.feasible ? C.maroon : C.red}" stroke-width="2.6"/>`;
    }

    svmPos.forEach(([a, b], i) => {
      const sv = st.feasible && Math.abs(st.pDots[i] - st.pMin) < 0.03;
      if (sv) body += `<circle cx="${X(a).toFixed(1)}" cy="${Y(b).toFixed(1)}" r="9.5" fill="none" stroke="${C.teal}" stroke-width="1.8" stroke-dasharray="3 2"/>`;
      body += `<circle cx="${X(a).toFixed(1)}" cy="${Y(b).toFixed(1)}" r="5.6" fill="${C.teal}" stroke="#fff" stroke-width="1.7"/>`;
    });
    svmNeg.forEach(([a, b], i) => {
      const sv = st.feasible && Math.abs(st.nDots[i] - st.nMax) < 0.03;
      const px = X(a), py = Y(b);
      if (sv) body += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="9.5" fill="none" stroke="${C.orangeDeep}" stroke-width="1.8" stroke-dasharray="3 2"/>`;
      body += `<polygon points="${px.toFixed(1)},${(py - 6.2).toFixed(1)} ${(px + 6.2).toFixed(1)},${py.toFixed(1)} ${px.toFixed(1)},${(py + 6.2).toFixed(1)} ${(px - 6.2).toFixed(1)},${py.toFixed(1)}" fill="${C.orange}" stroke="#fff" stroke-width="1.5"/>`;
    });
    body += '</g>';

    const degLabel = `${P.fmt(deg, Number.isInteger(deg) ? 0 : 1)}°`;
    const kpiInner = [
      ['Angle θ', degLabel, 'blue'],
      ['Margin 2/‖w‖₂', st.feasible ? P.fmt(st.gap, 2) : '—', st.isOpt ? 'ok' : st.feasible ? 'teal' : 'warn'],
      ['Obj ½‖w‖₂²', st.feasible ? P.fmt(st.obj, 3) : '∞', st.isOpt ? 'ok' : 'maroon'],
      ['Status', st.isOpt ? 'Max Margin ✓' : st.feasible ? 'Feasible' : 'Infeasible', st.isOpt ? 'ok' : st.feasible ? 'orange' : 'warn']
    ].map(([l, v, t]) => `<div class="pk-kpi" data-tone="${t}"><span class="pk-kpi-label">${l}</span><span class="pk-kpi-val">${v}</span></div>`).join('');

    return {
      svg: P.svgFrame(W, H, `2D linearly separable dataset with separating boundary at ${degLabel}, margin width ${st.feasible ? P.fmt(st.gap, 2) : 'infeasible'}, and circled support vectors.`, body, defs),
      kpiInner,
      outDeg: degLabel,
      activePresets: svmPresets.map(v => Math.abs(deg - v) <= 0.6)
    };
  }

  function renderSVMMargin(deg, paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildSVMParts(deg);
    const controls = P.controlsHTML({
      paper,
      sliders: [{ name: 'deg', label: 'Normal θ', min: 10, max: 80, step: 0.5, value: deg, display: parts.outDeg }],
      presets: [
        { label: '20°', active: parts.activePresets[0] },
        { label: '45° (Opt)', active: parts.activePresets[1] },
        { label: '72°', active: parts.activePresets[2] }
      ]
    });

    return `<div class="pk-card" data-fig="svm-margin">
      <div class="pk-header">
        <span class="pk-title">Hard-Margin SVM · Margin vs. Normal Direction</span>
        ${P.legendHTML([
          { kind: 'dot', color: C.teal, label: 'y = +1' },
          { kind: 'diamond', color: C.orange, label: 'y = −1' },
          { kind: 'line', color: C.maroon, label: 'wᵀx + b = 0' }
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

  function updateSVMMargin(el, syncInputs) {
    const parts = buildSVMParts(svmState.deg);
    const svg = el.querySelector('[data-slot="svg"]');
    const kpis = el.querySelector('[data-slot="kpis"]');
    const outDeg = el.querySelector('[data-out="deg"]');
    if (svg) svg.innerHTML = parts.svg;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    if (outDeg) outDeg.textContent = parts.outDeg;
    if (syncInputs) {
      const inp = el.querySelector('input[data-param="deg"]');
      if (inp) inp.value = String(svmState.deg);
    }
    el.querySelectorAll('[data-preset]').forEach((btn, idx) => {
      btn.setAttribute('aria-pressed', parts.activePresets[idx] ? 'true' : 'false');
    });
  }

  // -------------------------------------------------------------------------
  // 3. Smooth Nonconvex Local vs. Global Explorer (plot left + sidebar right)
  //    f(w) = (1/4)w^4 - (1/3)w^3 - w^2 + 3
  // -------------------------------------------------------------------------
  const locPresets = [
    { w0: -1.0, eps: 0.8 },
    { w0: -1.0, eps: 3.2 },
    { w0: 0.0, eps: 0.6 },
    { w0: 2.0, eps: 1.5 }
  ];
  const locState = { w0: -1.0, eps: 0.8 };
  const fPoly = w => 0.25 * w ** 4 - (w ** 3) / 3 - w * w + 3;

  function buildLocalGlobalParts(w0, eps) {
    const P = window.isePlot, C = P.C;
    // Plot width ~58cqw -> 560x286 aspect gives height ~29.6cqw (total slide <= 37.5cqw)
    const W = 560, H = 286;
    const xmin = -2.25, xmax = 2.95, ymin = -0.1, ymax = 5.4;
    const padL = 52, padR = 18, padT = 16, padB = 40;
    const X = P.scale(xmin, xmax, padL, W - padR);
    const Y = P.scale(ymin, ymax, H - padB, padT);

    const nLo = Math.max(xmin, w0 - eps);
    const nHi = Math.min(xmax, w0 + eps);
    const f0 = fPoly(w0);
    let bestInN = f0, bestW = w0;
    for (let i = 0; i <= 240; i++) {
      const t = nLo + ((nHi - nLo) * i) / 240;
      const ft = fPoly(t);
      if (ft < bestInN - 1e-6) { bestInN = ft; bestW = t; }
    }
    const beatsLocal = f0 <= bestInN + 1e-4;
    const isGlobal = Math.abs(f0 - 1 / 3) < 0.015;

    const defs = P.arrowDef('l01-lgarr', C.axis) +
      `<clipPath id="l01-lgclip"><rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4"/></clipPath>`;

    let body = `<rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4" fill="#fbfcfc" stroke="#dde5e6" stroke-width="1"/>`;
    body += P.axes({
      xScale: X, yScale: Y, xDomain: [xmin, xmax], yDomain: [ymin, ymax],
      xTicks: [-2, -1, 0, 1, 2], yTicks: [0, 1, 2, 3, 4, 5],
      xLabel: 'Decision w', yLabel: 'Objective f(w)',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 0),
      arrowId: 'l01-lgarr', zeroAxes: true
    });

    body += '<g clip-path="url(#l01-lgclip)">';
    const bandColor = beatsLocal ? C.teal : C.orange;
    body += `<rect x="${X(nLo).toFixed(1)}" y="${padT}" width="${Math.max(0, X(nHi) - X(nLo)).toFixed(1)}" height="${H - padT - padB}" fill="${bandColor}" fill-opacity="0.13"/>`;
    body += `<line x1="${X(nLo).toFixed(1)}" y1="${padT}" x2="${X(nLo).toFixed(1)}" y2="${H - padB}" stroke="${bandColor}" stroke-width="1.4" stroke-dasharray="4 3"/>`;
    body += `<line x1="${X(nHi).toFixed(1)}" y1="${padT}" x2="${X(nHi).toFixed(1)}" y2="${H - padB}" stroke="${bandColor}" stroke-width="1.4" stroke-dasharray="4 3"/>`;
    body += `<line x1="${padL}" y1="${Y(f0).toFixed(1)}" x2="${W - padR}" y2="${Y(f0).toFixed(1)}" stroke="${C.slate}" stroke-width="1.15" stroke-dasharray="4 4"/>`;
    body += `<path d="${P.curvePath(fPoly, xmin, xmax, 160, X, Y, [ymin, ymax + 0.5])}" fill="none" stroke="${C.maroon}" stroke-width="2.9" stroke-linecap="round"/>`;

    body += `<circle cx="${X(2).toFixed(1)}" cy="${Y(1 / 3).toFixed(1)}" r="4.5" fill="${C.teal}" stroke="#fff" stroke-width="1.5"/>`;
    body += `<text x="${(X(2) - 10).toFixed(1)}" y="${(Y(1 / 3) + 4).toFixed(1)}" fill="${C.teal}" font-size="11.5" font-weight="680" text-anchor="end">Global min (2, 1/3)</text>`;
    body += `<circle cx="${X(-1).toFixed(1)}" cy="${Y(31 / 12).toFixed(1)}" r="4.3" fill="${C.blue}" stroke="#fff" stroke-width="1.5"/>`;
    body += `<text x="${(X(-1) - 4).toFixed(1)}" y="${(Y(31 / 12) + 20).toFixed(1)}" fill="${C.blue}" font-size="11" font-weight="660" text-anchor="middle">Local min (−1, 31/12)</text>`;

    if (!beatsLocal) {
      body += `<circle cx="${X(bestW).toFixed(1)}" cy="${Y(bestInN).toFixed(1)}" r="5.8" fill="${C.red}" stroke="#fff" stroke-width="1.7"/>`;
    }

    body += `<line x1="${X(w0).toFixed(1)}" y1="${Y(f0).toFixed(1)}" x2="${X(w0).toFixed(1)}" y2="${H - padB}" stroke="${C.ink}" stroke-width="1.25" stroke-dasharray="3 3"/>`;
    body += `<circle cx="${X(w0).toFixed(1)}" cy="${Y(f0).toFixed(1)}" r="6.8" fill="${beatsLocal ? C.teal : C.orange}" stroke="#fff" stroke-width="2"/>`;
    const lblX = P.clamp(X(w0), padL + 84, W - padR - 84);
    body += `<text x="${lblX.toFixed(1)}" y="${(padT + 14).toFixed(1)}" fill="${bandColor}" font-size="11.5" font-weight="680" text-anchor="middle">N<tspan dy="2.5" font-size="9">ε</tspan><tspan dy="-2.5">(w₀) = (${P.fmt(w0 - eps, 2)}, ${P.fmt(w0 + eps, 2)})</tspan></text>`;
    body += '</g>';

    const verdict = isGlobal ? 'Global Min ✓' : beatsLocal ? 'Local Min ✓' : 'Beaten ✗';
    const kpiInner = [
      { label: 'Candidate w₀', value: P.fmt(w0, 2), tone: 'maroon' },
      { label: 'f(w₀)', value: P.fmt(f0, 3), tone: 'blue' },
      { label: 'min on N<sub>ε</sub>', value: P.fmt(bestInN, 3), tone: beatsLocal ? 'ok' : 'warn' },
      { label: 'Verdict', value: verdict, tone: beatsLocal ? 'ok' : 'warn' }
    ].map(it =>
      `<div class="pk-kpi" data-tone="${it.tone}"><span class="pk-kpi-label">${it.label}</span><span class="pk-kpi-val">${it.value}</span></div>`
    ).join('');

    return {
      svg: P.svgFrame(W, H, `Smooth nonconvex objective with local minimum at -1, local maximum at 0, and global minimum at 2. Candidate w0 = ${P.fmt(w0, 2)} tested over radius ${P.fmt(eps, 2)}.`, body, defs),
      kpiInner,
      outW0: `w₀ = ${P.fmt(w0, 2)}`,
      outEps: `ε = ${P.fmt(eps, 2)}`,
      activePresets: locPresets.map(pr => Math.abs(w0 - pr.w0) < 0.015 && Math.abs(eps - pr.eps) < 0.025)
    };
  }

  function renderLocalGlobal(w0, eps, paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildLocalGlobalParts(w0, eps);
    const controls = P.controlsHTML({
      paper,
      sliders: [
        { name: 'w0', label: 'Candidate w₀', min: -1.9, max: 2.6, step: 0.01, value: w0, display: parts.outW0 },
        { name: 'eps', label: 'Radius ε', min: 0.2, max: 3.3, step: 0.01, value: eps, display: parts.outEps }
      ],
      presets: [
        { label: 'w₀ = −1, ε = 0.8', active: parts.activePresets[0] },
        { label: 'w₀ = −1, ε = 3.2', active: parts.activePresets[1] },
        { label: 'w₀ = 0, ε = 0.6', active: parts.activePresets[2] },
        { label: 'w₀ = 2, ε = 1.5', active: parts.activePresets[3] }
      ]
    });

    return `<div class="pk-card" data-fig="local-global">
      <div class="pk-header">
        <span class="pk-title">f(w) = ¼w⁴ − ⅓w³ − w² + 3 · Neighborhood Test</span>
        ${P.legendHTML([
          { kind: 'line', color: C.maroon, label: 'f(w)' },
          { kind: 'band', color: 'rgba(9,108,112,0.18)', label: 'N<sub>ε</sub>(w<sub>0</sub>)' },
          { kind: 'dot', color: C.red, label: 'Better neighbor' }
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

  function updateLocalGlobal(el, syncInputs) {
    const parts = buildLocalGlobalParts(locState.w0, locState.eps);
    const svg = el.querySelector('[data-slot="svg"]');
    const kpis = el.querySelector('[data-slot="kpis"]');
    const outW0 = el.querySelector('[data-out="w0"]');
    const outEps = el.querySelector('[data-out="eps"]');
    if (svg) svg.innerHTML = parts.svg;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    if (outW0) outW0.textContent = parts.outW0;
    if (outEps) outEps.textContent = parts.outEps;
    if (syncInputs) {
      const inpW0 = el.querySelector('input[data-param="w0"]');
      const inpEps = el.querySelector('input[data-param="eps"]');
      if (inpW0) inpW0.value = String(locState.w0);
      if (inpEps) inpEps.value = String(locState.eps);
    }
    el.querySelectorAll('[data-preset]').forEach((btn, idx) => {
      btn.setAttribute('aria-pressed', parts.activePresets[idx] ? 'true' : 'false');
    });
  }

  function html(p, paper = false) {
    switch (p.figure) {
      case 'regression-dual': return renderRegressionDual(regState.w, paper);
      case 'svm-margin': return renderSVMMargin(svmState.deg, paper);
      case 'local-global': return renderLocalGlobal(locState.w0, locState.eps, paper);
      default: return '';
    }
  }

  function mount(el, p) {
    if (p.figure === 'regression-dual') {
      const inp = el.querySelector('input[data-param="w"]');
      if (inp) {
        inp.oninput = () => {
          regState.w = inp.valueAsNumber;
          updateRegressionDual(el, false);
        };
      }
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => {
          regState.w = regPresets[Number(btn.dataset.preset)];
          updateRegressionDual(el, true);
        };
      });
    } else if (p.figure === 'svm-margin') {
      const inp = el.querySelector('input[data-param="deg"]');
      if (inp) {
        inp.oninput = () => {
          svmState.deg = inp.valueAsNumber;
          updateSVMMargin(el, false);
        };
      }
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => {
          svmState.deg = svmPresets[Number(btn.dataset.preset)];
          updateSVMMargin(el, true);
        };
      });
    } else if (p.figure === 'local-global') {
      el.querySelectorAll('input[data-param]').forEach(inp => {
        inp.oninput = () => {
          locState[inp.dataset.param] = inp.valueAsNumber;
          updateLocalGlobal(el, false);
        };
      });
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => {
          Object.assign(locState, locPresets[Number(btn.dataset.preset)]);
          updateLocalGlobal(el, true);
        };
      });
    }
  }

  window.iseFigures['01'] = { html, mount };
})();
