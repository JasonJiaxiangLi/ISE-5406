// Publication-grade interactive visualizations for ISE 5406 Lecture 9.
// All GD and Nesterov AGD trajectories are computed mathematically in real time;
// all controls stay mounted across updates (in-place DOM patching only).
(() => {
  'use strict';
  window.iseFigures = window.iseFigures || {};

  // -------------------------------------------------------------------------
  // 1. Linked Dual View: Conditioning & Feature Scaling (Contours <-> Log Error)
  // -------------------------------------------------------------------------
  const condPresets = [1.5, 8.0, 25.0];
  const condState = { kappa: 10.0 };

  function buildCondParts(kappa) {
    const P = window.isePlot, C = P.C;
    const K = 24;
    const w0 = [2.4, 0.72];
    const fVal = (a, b) => 0.5 * (a * a + kappa * b * b);

    // GD with eta = 1/L = 1/kappa
    let x1 = w0[0], y1 = w0[1];
    const pts1 = [[x1, y1]], f1 = [fVal(x1, y1)];
    for (let k = 0; k < K; k++) {
      x1 -= (1 / kappa) * x1;
      y1 -= (1 / kappa) * kappa * y1;
      pts1.push([x1, y1]); f1.push(fVal(x1, y1));
    }

    // GD with optimal fixed step eta = 2/(1 + kappa)
    let x2 = w0[0], y2 = w0[1];
    const etaOpt = 2 / (1 + kappa);
    const pts2 = [[x2, y2]], f2 = [fVal(x2, y2)];
    for (let k = 0; k < K; k++) {
      x2 -= etaOpt * x2;
      y2 -= etaOpt * kappa * y2;
      pts2.push([x2, y2]); f2.push(fVal(x2, y2));
    }

    // Left pane: 2D contours (exact 1:1 inside 430x206 -> inner 364x154 -> x span 3.80, y span 1.61)
    const WL = 430, HL = 206;
    const XL = P.scale(-0.7, 3.1, 52, WL - 14);
    const YL = P.scale(-0.805, 0.805, HL - 38, 14);
    const defsL = P.arrowDef('l09-cl', C.axis) + `<clipPath id="l09-ccl"><rect x="52" y="14" width="${WL - 66}" height="${HL - 52}"/></clipPath>`;
    let svgL = `<rect x="52" y="14" width="${WL - 66}" height="${HL - 52}" fill="#ffffff"/>`;
    svgL += P.axes({
      xScale: XL, yScale: YL, xDomain: [-0.7, 3.1], yDomain: [-0.805, 0.805],
      xTicks: [0, 1, 2, 3], yTicks: [-0.5, 0, 0.5],
      xLabel: 'w₁', yLabel: 'w₂',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 1),
      arrowId: 'l09-cl', zeroAxes: true
    });
    svgL += '<g clip-path="url(#l09-ccl)">';
    for (const lv of [0.12, 0.5, 1.4, 3.0, 5.5]) {
      const rx = XL(Math.sqrt(2 * lv)) - XL(0);
      const ry = YL(0) - YL(Math.sqrt((2 * lv) / kappa));
      svgL += `<ellipse cx="${XL(0).toFixed(1)}" cy="${YL(0).toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="none" stroke="${C.maroon}" stroke-opacity="0.32" stroke-width="1.25"/>`;
    }
    svgL += `<polyline points="${pts1.map(([a, b]) => `${XL(a).toFixed(1)},${YL(b).toFixed(1)}`).join(' ')}" fill="none" stroke="${C.maroon}" stroke-width="2.2"/>`;
    svgL += `<polyline points="${pts2.map(([a, b]) => `${XL(a).toFixed(1)},${YL(b).toFixed(1)}`).join(' ')}" fill="none" stroke="${C.orangeDeep}" stroke-width="2.0" stroke-dasharray="4 2.5"/>`;
    svgL += `<circle cx="${XL(0).toFixed(1)}" cy="${YL(0).toFixed(1)}" r="4.6" fill="${C.teal}" stroke="#fff" stroke-width="1.5"/>`;
    svgL += '</g>';

    // Right pane: log10(f(w_k)) vs k
    const WR = 430, HR = 206;
    const XR = P.scale(0, K, 52, WR - 14);
    const YR = P.scale(-7, 1.5, HR - 38, 14);
    const defsR = P.arrowDef('l09-cr', C.axis) + `<clipPath id="l09-ccr"><rect x="52" y="14" width="${WR - 66}" height="${HR - 52}"/></clipPath>`;
    let svgR = `<rect x="52" y="14" width="${WR - 66}" height="${HR - 52}" fill="#ffffff"/>`;
    svgR += P.axes({
      xScale: XR, yScale: YR, xDomain: [0, K], yDomain: [-7, 1.5],
      xTicks: [0, 6, 12, 18, 24], yTicks: [-6, -4, -2, 0],
      xLabel: 'Iteration k', yLabel: 'log₁₀ f(wₖ)',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 0),
      arrowId: 'l09-cr'
    });
    const toLog = v => Math.max(-7.2, Math.log10(Math.max(1e-12, v)));
    svgR += '<g clip-path="url(#l09-ccr)">';
    const envPts = [];
    for (let k = 0; k <= K; k++) {
      envPts.push(`${XR(k).toFixed(1)},${YR(toLog(f1[0] * Math.pow(1 - 1 / kappa, k))).toFixed(1)}`);
    }
    svgR += `<polyline points="${envPts.join(' ')}" fill="none" stroke="${C.slate}" stroke-opacity="0.55" stroke-width="1.5" stroke-dasharray="3 3"/>`;
    svgR += `<polyline points="${f1.map((v, k) => `${XR(k).toFixed(1)},${YR(toLog(v)).toFixed(1)}`).join(' ')}" fill="none" stroke="${C.maroon}" stroke-width="2.4"/>`;
    svgR += `<polyline points="${f2.map((v, k) => `${XR(k).toFixed(1)},${YR(toLog(v)).toFixed(1)}`).join(' ')}" fill="none" stroke="${C.orangeDeep}" stroke-width="2.2" stroke-dasharray="5 3"/>`;
    svgR += '</g>';

    const rate1 = 1 - 1 / kappa;
    const kpiInner = [
      { label: 'Condition κ', value: P.fmt(kappa, 1), tone: kappa > 10 ? 'warn' : 'ok' },
      { label: 'Factor 1 − 1/κ', value: P.fmt(rate1, 3), tone: 'blue' },
      { label: 'f(w₂₄) at 1/L', value: f1[K] < 1e-4 ? '<1e−4' : P.fmt(f1[K], 3), tone: 'maroon' },
      { label: 'Opt Step 2/(μ+L)', value: f2[K] < 1e-4 ? '<1e−4' : P.fmt(f2[K], 3), tone: 'teal' }
    ].map(it => `<div class="pk-kpi" data-tone="${it.tone}"><span class="pk-kpi-label">${it.label}</span><span class="pk-kpi-val">${it.value}</span></div>`).join('');

    return {
      svgL: P.svgFrame(WL, HL, `Contours and GD trajectory for condition number ${P.fmt(kappa, 1)}.`, svgL, defsL),
      svgR: P.svgFrame(WR, HR, `Log-loss convergence curve of GD for condition number ${P.fmt(kappa, 1)}.`, svgR, defsR),
      subL: `κ = ${P.fmt(kappa, 1)}`,
      kpiInner,
      outK: `κ = ${P.fmt(kappa, 1)}`,
      activePresets: condPresets.map(v => Math.abs(kappa - v) < 0.6)
    };
  }

  function renderCond(paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildCondParts(condState.kappa);
    const controls = P.controlsHTML({
      paper,
      sliders: [{ name: 'kappa', label: 'Condition number κ = L/μ', min: 1.0, max: 30.0, step: 0.5, value: condState.kappa, display: parts.outK }],
      presets: [
        { label: 'Scaled κ=1.5', active: parts.activePresets[0] },
        { label: 'Moderate κ=8', active: parts.activePresets[1] },
        { label: 'Ill-Cond κ=25', active: parts.activePresets[2] }
      ]
    });
    const dock = paper
      ? `<div class="pk-kpis pk-kpis-row" data-slot="kpis">${parts.kpiInner}</div>`
      : `<div class="pk-dock">${controls}<div class="pk-kpis" data-slot="kpis">${parts.kpiInner}</div></div>`;
    return `<div class="pk-card" data-fig="conditioning-scaling">
      <div class="pk-header">
        <span class="pk-title">Conditioning &amp; Feature Scaling · Contours ↔ Linear Convergence</span>
        ${P.legendHTML([
          { kind: 'line', color: C.maroon, label: 'GD (η = 1/L)' },
          { kind: 'dash', color: C.orangeDeep, label: 'GD (2/(μ+L))' },
          { kind: 'dash', color: C.slate, label: '(1 − 1/κ)ᵏ bound' }
        ])}
      </div>
      <div class="pk-dual">
        <div class="pk-pane">
          <div class="pk-pane-title"><span>2D Parameter Space</span><span class="pk-pane-sub" data-slot="subL">${parts.subL}</span></div>
          <div class="pk-stage" data-slot="svgL">${parts.svgL}</div>
        </div>
        <div class="pk-pane">
          <div class="pk-pane-title"><span>Suboptimality (Log Scale)</span><span class="pk-pane-sub">slope ∝ −1/κ</span></div>
          <div class="pk-stage" data-slot="svgR">${parts.svgR}</div>
        </div>
      </div>
      ${dock}
    </div>`;
  }

  function updateCond(el, syncInputs) {
    const parts = buildCondParts(condState.kappa);
    const sL = el.querySelector('[data-slot="svgL"]'), sR = el.querySelector('[data-slot="svgR"]');
    const subL = el.querySelector('[data-slot="subL"]'), kpis = el.querySelector('[data-slot="kpis"]'), out = el.querySelector('[data-out="kappa"]');
    if (sL) sL.innerHTML = parts.svgL;
    if (sR) sR.innerHTML = parts.svgR;
    if (subL) subL.textContent = parts.subL;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    if (out) out.textContent = parts.outK;
    if (syncInputs) {
      const inp = el.querySelector('input[data-param="kappa"]');
      if (inp) inp.value = String(condState.kappa);
    }
    el.querySelectorAll('[data-preset]').forEach((b, i) => b.setAttribute('aria-pressed', parts.activePresets[i] ? 'true' : 'false'));
  }

  // -------------------------------------------------------------------------
  // 2. Linked Dual View: GD vs. Nesterov AGD (Contours <-> Log Error + Ripples)
  // -------------------------------------------------------------------------
  const agdPresets = [4, 20, 45];
  const agdState = { kappa: 25 };

  function buildAgdParts(kappa) {
    const P = window.isePlot, C = P.C;
    const K = 32;
    const fVal = (a, b) => 0.5 * (a * a + kappa * b * b);

    // GD (eta = 1/L)
    let gx = 2.5, gy = 0.68;
    const gdPts = [[gx, gy]], gdF = [fVal(gx, gy)];
    for (let k = 0; k < K; k++) {
      gx -= (1 / kappa) * gx;
      gy -= (1 / kappa) * kappa * gy;
      gdPts.push([gx, gy]); gdF.push(fVal(gx, gy));
    }

    // Nesterov AGD (strongly convex optimal beta)
    const sq = Math.sqrt(kappa);
    const beta = (sq - 1) / (sq + 1);
    let ax = 2.5, ay = 0.68, py1 = ax, py2 = ay;
    const agPts = [[py1, py2]], agF = [fVal(py1, py2)];
    for (let k = 0; k < K; k++) {
      const ny1 = ax - (1 / kappa) * ax;
      const ny2 = ay - (1 / kappa) * kappa * ay;
      ax = ny1 + beta * (ny1 - py1);
      ay = ny2 + beta * (ny2 - py2);
      py1 = ny1; py2 = ny2;
      agPts.push([ny1, ny2]); agF.push(fVal(ny1, ny2));
    }

    // Left pane: 2D trajectory (exact 1:1 inside 430x206)
    const WL = 430, HL = 206;
    const XL = P.scale(-0.9, 2.9, 52, WL - 14);
    const YL = P.scale(-0.805, 0.805, HL - 38, 14);
    const defsL = P.arrowDef('l09-al', C.axis) + `<clipPath id="l09-acl"><rect x="52" y="14" width="${WL - 66}" height="${HL - 52}"/></clipPath>`;
    let svgL = `<rect x="52" y="14" width="${WL - 66}" height="${HL - 52}" fill="#ffffff"/>`;
    svgL += P.axes({
      xScale: XL, yScale: YL, xDomain: [-0.9, 2.9], yDomain: [-0.805, 0.805],
      xTicks: [0, 1, 2], yTicks: [-0.5, 0, 0.5],
      xLabel: 'w₁', yLabel: 'w₂',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 1),
      arrowId: 'l09-al', zeroAxes: true
    });
    svgL += '<g clip-path="url(#l09-acl)">';
    for (const lv of [0.15, 0.6, 1.8, 4.0, 8.0]) {
      const rx = XL(Math.sqrt(2 * lv)) - XL(0);
      const ry = YL(0) - YL(Math.sqrt((2 * lv) / kappa));
      svgL += `<ellipse cx="${XL(0).toFixed(1)}" cy="${YL(0).toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="none" stroke="${C.maroon}" stroke-opacity="0.28" stroke-width="1.2"/>`;
    }
    svgL += `<polyline points="${gdPts.map(([a, b]) => `${XL(a).toFixed(1)},${YL(b).toFixed(1)}`).join(' ')}" fill="none" stroke="${C.maroon}" stroke-width="2.2" stroke-dasharray="4 2.5"/>`;
    svgL += `<polyline points="${agPts.map(([a, b]) => `${XL(a).toFixed(1)},${YL(b).toFixed(1)}`).join(' ')}" fill="none" stroke="${C.teal}" stroke-width="2.5"/>`;
    svgL += `<circle cx="${XL(0).toFixed(1)}" cy="${YL(0).toFixed(1)}" r="4.6" fill="${C.orange}" stroke="#fff" stroke-width="1.5"/>`;
    svgL += '</g>';

    // Right pane: log10 error curves
    const WR = 430, HR = 206;
    const XR = P.scale(0, K, 52, WR - 14);
    const YR = P.scale(-7, 1.5, HR - 38, 14);
    const defsR = P.arrowDef('l09-ar', C.axis) + `<clipPath id="l09-acr"><rect x="52" y="14" width="${WR - 66}" height="${HR - 52}"/></clipPath>`;
    let svgR = `<rect x="52" y="14" width="${WR - 66}" height="${HR - 52}" fill="#ffffff"/>`;
    svgR += P.axes({
      xScale: XR, yScale: YR, xDomain: [0, K], yDomain: [-7, 1.5],
      xTicks: [0, 8, 16, 24, 32], yTicks: [-6, -4, -2, 0],
      xLabel: 'Iteration k', yLabel: 'log₁₀ f(yₖ)',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 0),
      arrowId: 'l09-ar'
    });
    const toLog = v => Math.max(-7.2, Math.log10(Math.max(1e-12, v)));
    svgR += '<g clip-path="url(#l09-acr)">';
    svgR += `<polyline points="${gdF.map((v, k) => `${XR(k).toFixed(1)},${YR(toLog(v)).toFixed(1)}`).join(' ')}" fill="none" stroke="${C.maroon}" stroke-width="2.3" stroke-dasharray="4 2.5"/>`;
    svgR += `<polyline points="${agF.map((v, k) => `${XR(k).toFixed(1)},${YR(toLog(v)).toFixed(1)}`).join(' ')}" fill="none" stroke="${C.teal}" stroke-width="2.6"/>`;
    svgR += '</g>';

    const kpiInner = [
      { label: 'Momentum β', value: P.fmt(beta, 2), tone: 'blue' },
      { label: 'Speedup √κ', value: `${P.fmt(sq, 1)}×`, tone: 'ok' },
      { label: 'GD f(w₃₂)', value: gdF[K] < 1e-4 ? '<1e−4' : P.fmt(gdF[K], 3), tone: 'maroon' },
      { label: 'AGD f(y₃₂)', value: agF[K] < 1e-4 ? '<1e−4' : P.fmt(agF[K], 4), tone: 'ok' }
    ].map(it => `<div class="pk-kpi" data-tone="${it.tone}"><span class="pk-kpi-label">${it.label}</span><span class="pk-kpi-val">${it.value}</span></div>`).join('');

    return {
      svgL: P.svgFrame(WL, HL, `GD vs Nesterov AGD trajectories for kappa=${kappa}.`, svgL, defsL),
      svgR: P.svgFrame(WR, HR, `GD vs Nesterov AGD log-error curves showing sqrt(kappa) speedup and slight ripples.`, svgR, defsR),
      subL: `κ = ${P.fmt(kappa, 0)}, β = ${P.fmt(beta, 2)}`,
      kpiInner,
      outK: `κ = ${P.fmt(kappa, 0)}`,
      activePresets: agdPresets.map(v => Math.abs(kappa - v) <= 1)
    };
  }

  function renderAgd(paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildAgdParts(agdState.kappa);
    const controls = P.controlsHTML({
      paper,
      sliders: [{ name: 'kappa', label: 'Condition number κ', min: 2, max: 50, step: 1, value: agdState.kappa, display: parts.outK }],
      presets: [
        { label: 'κ = 4', active: parts.activePresets[0] },
        { label: 'κ = 20', active: parts.activePresets[1] },
        { label: 'κ = 45', active: parts.activePresets[2] }
      ]
    });
    const dock = paper
      ? `<div class="pk-kpis pk-kpis-row" data-slot="kpis">${parts.kpiInner}</div>`
      : `<div class="pk-dock">${controls}<div class="pk-kpis" data-slot="kpis">${parts.kpiInner}</div></div>`;
    return `<div class="pk-card" data-fig="gd-vs-nesterov">
      <div class="pk-header">
        <span class="pk-title">GD (η = 1/L) vs. Nesterov’s Optimal AGD</span>
        ${P.legendHTML([
          { kind: 'dash', color: C.maroon, label: 'Standard GD' },
          { kind: 'line', color: C.teal, label: 'Nesterov AGD' },
          { kind: 'dot', color: C.orange, label: 'Optimum' }
        ])}
      </div>
      <div class="pk-dual">
        <div class="pk-pane">
          <div class="pk-pane-title"><span>Iterates in ℝ²</span><span class="pk-pane-sub" data-slot="subL">${parts.subL}</span></div>
          <div class="pk-stage" data-slot="svgL">${parts.svgL}</div>
        </div>
        <div class="pk-pane">
          <div class="pk-pane-title"><span>Log₁₀ Error (Notice Ripples!)</span><span class="pk-pane-sub">O(√κ) optimal rate</span></div>
          <div class="pk-stage" data-slot="svgR">${parts.svgR}</div>
        </div>
      </div>
      ${dock}
    </div>`;
  }

  function updateAgd(el, syncInputs) {
    const parts = buildAgdParts(agdState.kappa);
    const sL = el.querySelector('[data-slot="svgL"]'), sR = el.querySelector('[data-slot="svgR"]');
    const subL = el.querySelector('[data-slot="subL"]'), kpis = el.querySelector('[data-slot="kpis"]'), out = el.querySelector('[data-out="kappa"]');
    if (sL) sL.innerHTML = parts.svgL;
    if (sR) sR.innerHTML = parts.svgR;
    if (subL) subL.textContent = parts.subL;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    if (out) out.textContent = parts.outK;
    if (syncInputs) {
      const inp = el.querySelector('input[data-param="kappa"]');
      if (inp) inp.value = String(agdState.kappa);
    }
    el.querySelectorAll('[data-preset]').forEach((b, i) => b.setAttribute('aria-pressed', parts.activePresets[i] ? 'true' : 'false'));
  }

  // -------------------------------------------------------------------------
  // 3. Complexity Scaling: kappa vs sqrt(kappa) (visual layout)
  // -------------------------------------------------------------------------
  const gapPresets = [16, 100, 400];
  const gapState = { kappa: 100, acc: 6 };

  function buildGapParts(kappa, acc) {
    const P = window.isePlot, C = P.C;
    const W = 365, H = 296;
    const padL = 56, padR = 16, padT = 16, padB = 38;
    const xmin = 0, xmax = 420, ymin = 0, ymax = 6000;
    const X = P.scale(xmin, xmax, padL, W - padR);
    const Y = P.scale(ymin, ymax, H - padB, padT);

    const logInv = acc * Math.LN10;
    const gdFn = k => k * logInv;
    const agdFn = k => Math.sqrt(k) * logInv;
    const gdK = Math.ceil(gdFn(kappa));
    const agdK = Math.ceil(agdFn(kappa));

    const defs = P.arrowDef('l09-ga', C.axis) +
      `<clipPath id="l09-gc"><rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4"/></clipPath>`;
    let body = `<rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4" fill="#fbfcfc" stroke="#dde5e6" stroke-width="1"/>`;
    body += P.axes({
      xScale: X, yScale: Y, xDomain: [xmin, xmax], yDomain: [ymin, ymax],
      xTicks: [0, 100, 200, 300, 400], yTicks: [0, 2000, 4000, 6000],
      xLabel: 'Condition κ', yLabel: 'Steps K',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => v === 0 ? '0' : `${v / 1000}k`,
      arrowId: 'l09-ga'
    });
    body += '<g clip-path="url(#l09-gc)">';
    body += `<path d="${P.curvePath(gdFn, 1, 415, 100, X, Y, [0, 6200])}" fill="none" stroke="${C.maroon}" stroke-width="2.6"/>`;
    body += `<path d="${P.curvePath(agdFn, 1, 415, 100, X, Y, [0, 6200])}" fill="none" stroke="${C.teal}" stroke-width="2.7"/>`;
    body += `<line x1="${X(kappa).toFixed(1)}" y1="${Y(Math.min(ymax, gdFn(kappa))).toFixed(1)}" x2="${X(kappa).toFixed(1)}" y2="${Y(agdFn(kappa)).toFixed(1)}" stroke="${C.orangeDeep}" stroke-width="1.8" stroke-dasharray="4 2.5"/>`;
    if (gdFn(kappa) <= ymax) body += `<circle cx="${X(kappa).toFixed(1)}" cy="${Y(gdFn(kappa)).toFixed(1)}" r="5.2" fill="${C.maroon}" stroke="#fff" stroke-width="1.6"/>`;
    body += `<circle cx="${X(kappa).toFixed(1)}" cy="${Y(agdFn(kappa)).toFixed(1)}" r="5.6" fill="${C.teal}" stroke="#fff" stroke-width="1.7"/>`;
    body += '</g>';

    const kpiInner = [
      ['Target ε', `10⁻${acc}`, 'blue'],
      ['GD Steps', String(gdK), 'maroon'],
      ['AGD Steps', String(agdK), 'ok'],
      ['Speedup √κ', `${P.fmt(Math.sqrt(kappa), 1)}×`, 'ok']
    ].map(([l, v, t]) => `<div class="pk-kpi" data-tone="${t}"><span class="pk-kpi-label">${l}</span><span class="pk-kpi-val">${v}</span></div>`).join('');

    return {
      svg: P.svgFrame(W, H, `Iterations required for GD vs Nesterov AGD across condition numbers up to 400.`, body, defs),
      kpiInner,
      outK: `κ = ${kappa}`,
      outAcc: `ε = 10⁻${acc}`,
      activePresets: gapPresets.map(v => Math.abs(kappa - v) <= 4)
    };
  }

  function renderGap(paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildGapParts(gapState.kappa, gapState.acc);
    const controls = P.controlsHTML({
      paper,
      sliders: [
        { name: 'kappa', label: 'Condition κ', min: 4, max: 400, step: 4, value: gapState.kappa, display: parts.outK },
        { name: 'acc', label: 'Digits log₁₀(1/ε)', min: 2, max: 8, step: 1, value: gapState.acc, display: parts.outAcc }
      ],
      presets: [
        { label: 'κ=16', active: parts.activePresets[0] },
        { label: 'κ=100', active: parts.activePresets[1] },
        { label: 'κ=400', active: parts.activePresets[2] }
      ]
    });
    return `<div class="pk-card" data-fig="rate-gap-explorer">
      <div class="pk-header">
        <span class="pk-title">Complexity Budget · κ ln(1/ε) vs. √κ ln(1/ε)</span>
        ${P.legendHTML([
          { kind: 'line', color: C.maroon, label: 'GD (κ)' },
          { kind: 'line', color: C.teal, label: 'AGD (√κ)' }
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

  function updateGap(el, syncInputs) {
    const parts = buildGapParts(gapState.kappa, gapState.acc);
    const svg = el.querySelector('[data-slot="svg"]'), kpis = el.querySelector('[data-slot="kpis"]');
    if (svg) svg.innerHTML = parts.svg;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    const o1 = el.querySelector('[data-out="kappa"]'), o2 = el.querySelector('[data-out="acc"]');
    if (o1) o1.textContent = parts.outK;
    if (o2) o2.textContent = parts.outAcc;
    if (syncInputs) {
      const i1 = el.querySelector('input[data-param="kappa"]'), i2 = el.querySelector('input[data-param="acc"]');
      if (i1) i1.value = String(gapState.kappa);
      if (i2) i2.value = String(gapState.acc);
    }
    el.querySelectorAll('[data-preset]').forEach((b, i) => b.setAttribute('aria-pressed', parts.activePresets[i] ? 'true' : 'false'));
  }

  function html(p, paper = false) {
    switch (p.figure) {
      case 'conditioning-scaling': return renderCond(paper);
      case 'gd-vs-nesterov': return renderAgd(paper);
      case 'rate-gap-explorer': return renderGap(paper);
      default: return '';
    }
  }

  function mount(el, p) {
    if (p.figure === 'conditioning-scaling') {
      const inp = el.querySelector('input[data-param="kappa"]');
      if (inp) inp.oninput = () => { condState.kappa = inp.valueAsNumber; updateCond(el, false); };
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => { condState.kappa = condPresets[Number(btn.dataset.preset)]; updateCond(el, true); };
      });
    } else if (p.figure === 'gd-vs-nesterov') {
      const inp = el.querySelector('input[data-param="kappa"]');
      if (inp) inp.oninput = () => { agdState.kappa = inp.valueAsNumber; updateAgd(el, false); };
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => { agdState.kappa = agdPresets[Number(btn.dataset.preset)]; updateAgd(el, true); };
      });
    } else if (p.figure === 'rate-gap-explorer') {
      el.querySelectorAll('input[data-param]').forEach(inp => {
        inp.oninput = () => { gapState[inp.dataset.param] = inp.valueAsNumber; updateGap(el, false); };
      });
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => { gapState.kappa = gapPresets[Number(btn.dataset.preset)]; updateGap(el, true); };
      });
    }
  }

  window.iseFigures['09'] = { html, mount };
})();
