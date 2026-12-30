// Publication-grade interactive visualizations for ISE 5406 Lecture 10.
// All Newton, Levenberg-Marquardt, BFGS, and GD trajectories are computed live;
// all controls remain mounted across updates (in-place DOM patching only).
(() => {
  'use strict';
  window.iseFigures = window.iseFigures || {};

  // -------------------------------------------------------------------------
  // 1. Linked Dual View: 1D Regularized Logistic — Osculating Parabola & Digit Doubling
  // -------------------------------------------------------------------------
  const n1dPresets = [-2.0, 0.0, 1.8];
  const n1dState = { w0: -2.0 };

  const sig = z => 1 / (1 + Math.exp(-z));
  const f1d = w => Math.log(1 + Math.exp(-w)) + 0.25 * w * w;
  const g1d = w => 0.5 * w - sig(-w);
  const h1d = w => 0.5 + sig(w) * sig(-w);
  let W_STAR_1D = 0.0;
  for (let i = 0; i < 12; i++) W_STAR_1D -= g1d(W_STAR_1D) / h1d(W_STAR_1D);

  function buildN1dParts(w0) {
    const P = window.isePlot, C = P.C;
    const K = 12;
    const nw = [w0];
    let wn = w0;
    for (let k = 0; k < 6; k++) {
      wn = wn - g1d(wn) / h1d(wn);
      nw.push(wn);
    }
    const gw = [w0];
    let wg = w0;
    for (let k = 0; k < K; k++) {
      wg = wg - (1 / 0.75) * g1d(wg);
      gw.push(wg);
    }

    // Left pane: f(w) and osculating quadratic model q_0(w) at w0
    const WL = 430, HL = 206;
    const XL = P.scale(-2.5, 2.5, 54, WL - 14);
    const YL = P.scale(0, 3.8, HL - 38, 14);
    const defsL = P.arrowDef('l10-nl', C.axis) + `<clipPath id="l10-ncl"><rect x="54" y="14" width="${WL - 68}" height="${HL - 52}"/></clipPath>`;
    let svgL = `<rect x="54" y="14" width="${WL - 68}" height="${HL - 52}" fill="#ffffff"/>`;
    svgL += P.axes({
      xScale: XL, yScale: YL, xDomain: [-2.5, 2.5], yDomain: [0, 3.8],
      xTicks: [-2, -1, 0, 1, 2], yTicks: [0, 1, 2, 3],
      xLabel: 'w', yLabel: 'f(w)',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 0),
      arrowId: 'l10-nl', zeroAxes: true
    });
    const fw0 = f1d(w0), gw0 = g1d(w0), hw0 = h1d(w0);
    const q0 = w => fw0 + gw0 * (w - w0) + 0.5 * hw0 * (w - w0) * (w - w0);
    const w1 = nw[1];
    svgL += '<g clip-path="url(#l10-ncl)">';
    svgL += `<path d="${P.curvePath(f1d, -2.5, 2.5, 160, XL, YL, [-0.5, 4.5])}" fill="none" stroke="${C.maroon}" stroke-width="2.4"/>`;
    svgL += `<path d="${P.curvePath(q0, -2.5, 2.5, 160, XL, YL, [-0.5, 4.5])}" fill="none" stroke="${C.teal}" stroke-width="2.0" stroke-dasharray="5 3"/>`;
    // Vertical guide at w1 (minimum of parabola q0)
    const xw1 = XL(P.clamp(w1, -2.45, 2.45));
    svgL += `<line x1="${xw1.toFixed(1)}" y1="${YL(0).toFixed(1)}" x2="${xw1.toFixed(1)}" y2="${YL(Math.min(3.75, f1d(w1))).toFixed(1)}" stroke="${C.teal}" stroke-opacity="0.55" stroke-width="1.3" stroke-dasharray="2.5 2.5"/>`;
    svgL += `<circle cx="${XL(W_STAR_1D).toFixed(1)}" cy="${YL(f1d(W_STAR_1D)).toFixed(1)}" r="4.5" fill="${C.maroon}" stroke="#fff" stroke-width="1.5"/>`;
    svgL += `<circle cx="${XL(w0).toFixed(1)}" cy="${YL(Math.min(3.75, fw0)).toFixed(1)}" r="5" fill="${C.orange}" stroke="#fff" stroke-width="1.5"/>`;
    svgL += `<circle cx="${xw1.toFixed(1)}" cy="${YL(Math.min(3.75, q0(w1))).toFixed(1)}" r="4.6" fill="${C.teal}" stroke="#fff" stroke-width="1.5"/>`;
    svgL += '</g>';

    // Right pane: log10(|w_k - w*|) vs k
    const WR = 430, HR = 206;
    const XR = P.scale(0, K, 54, WR - 14);
    const YR = P.scale(-13, 1.0, HR - 38, 14);
    const defsR = P.arrowDef('l10-nr', C.axis) + `<clipPath id="l10-ncr"><rect x="54" y="14" width="${WR - 68}" height="${HR - 52}"/></clipPath>`;
    let svgR = `<rect x="54" y="14" width="${WR - 68}" height="${HR - 52}" fill="#ffffff"/>`;
    svgR += P.axes({
      xScale: XR, yScale: YR, xDomain: [0, K], yDomain: [-13, 1.0],
      xTicks: [0, 3, 6, 9, 12], yTicks: [-12, -8, -4, 0],
      xLabel: 'Iteration k', yLabel: 'log₁₀ |wₖ − w⋆|',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 0),
      arrowId: 'l10-nr'
    });
    const toLog = e => Math.max(-13.2, Math.log10(Math.max(1e-14, e)));
    svgR += '<g clip-path="url(#l10-ncr)">';
    svgR += `<polyline points="${gw.map((w, k) => `${XR(k).toFixed(1)},${YR(toLog(Math.abs(w - W_STAR_1D))).toFixed(1)}`).join(' ')}" fill="none" stroke="${C.maroon}" stroke-width="2.2"/>`;
    for (let k = 0; k < gw.length; k += 2) {
      svgR += `<circle cx="${XR(k).toFixed(1)}" cy="${YR(toLog(Math.abs(gw[k] - W_STAR_1D))).toFixed(1)}" r="2.8" fill="${C.maroon}"/>`;
    }
    svgR += `<polyline points="${nw.map((w, k) => `${XR(k).toFixed(1)},${YR(toLog(Math.abs(w - W_STAR_1D))).toFixed(1)}`).join(' ')}" fill="none" stroke="${C.teal}" stroke-width="2.5"/>`;
    for (let k = 0; k < nw.length; k++) {
      svgR += `<circle cx="${XR(k).toFixed(1)}" cy="${YR(toLog(Math.abs(nw[k] - W_STAR_1D))).toFixed(1)}" r="3.4" fill="${C.teal}" stroke="#fff" stroke-width="1"/>`;
    }
    svgR += '</g>';

    const e1 = Math.abs(nw[1] - W_STAR_1D);
    const e2 = Math.abs(nw[2] - W_STAR_1D);
    const e3 = Math.abs(nw[3] - W_STAR_1D);
    const fmtErr = v => v < 1e-12 ? '<1e−12' : v < 1e-3 ? v.toExponential(1).replace('e-', 'e−') : P.fmt(v, 3);
    const kpiInner = [
      { label: 'Newton w₁', value: P.fmt(w1, 3), tone: 'teal' },
      { label: '|w₁ − w⋆|', value: fmtErr(e1), tone: 'blue' },
      { label: '|w₂ − w⋆|', value: fmtErr(e2), tone: 'ok' },
      { label: '|w₃ − w⋆|', value: fmtErr(e3), tone: 'ok' }
    ].map(it => `<div class="pk-kpi" data-tone="${it.tone}"><span class="pk-kpi-label">${it.label}</span><span class="pk-kpi-val">${it.value}</span></div>`).join('');

    return {
      svgL: P.svgFrame(WL, HL, `1D regularized logistic loss and osculating parabola at w0=${P.fmt(w0, 2)}.`, svgL, defsL),
      svgR: P.svgFrame(WR, HR, `Log error comparison of GD and pure Newton starting from w0=${P.fmt(w0, 2)}.`, svgR, defsR),
      subL: `w₀ = ${P.fmt(w0, 2)} → w₁ = ${P.fmt(w1, 2)}`,
      kpiInner,
      outW: `w₀ = ${P.fmt(w0, 2)}`,
      activePresets: n1dPresets.map(v => Math.abs(w0 - v) < 0.08)
    };
  }

  function renderN1d(paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildN1dParts(n1dState.w0);
    const controls = P.controlsHTML({
      paper,
      sliders: [{ name: 'w0', label: 'Initial point w₀', min: -2.2, max: 2.2, step: 0.1, value: n1dState.w0, display: parts.outW }],
      presets: [
        { label: 'Far w₀=−2', active: parts.activePresets[0] },
        { label: 'Origin w₀=0', active: parts.activePresets[1] },
        { label: 'Right w₀=1.8', active: parts.activePresets[2] }
      ]
    });
    const dock = paper
      ? `<div class="pk-kpis pk-kpis-row" data-slot="kpis">${parts.kpiInner}</div>`
      : `<div class="pk-dock">${controls}<div class="pk-kpis" data-slot="kpis">${parts.kpiInner}</div></div>`;
    return `<div class="pk-card" data-fig="newton-vs-gd-1d">
      <div class="pk-header">
        <span class="pk-title">1D Regularized Logistic · Osculating Model ↔ Digit Doubling</span>
        ${P.legendHTML([
          { kind: 'line', color: C.maroon, label: 'f(w) / GD (η=1/L)' },
          { kind: 'dash', color: C.teal, label: 'q₀(w) / Pure Newton' },
          { kind: 'dot', color: C.orange, label: 'Start w₀' }
        ])}
      </div>
      <div class="pk-dual">
        <div class="pk-pane">
          <div class="pk-pane-title"><span>Quadratic Taylor Model</span><span class="pk-pane-sub" data-slot="subL">${parts.subL}</span></div>
          <div class="pk-stage" data-slot="svgL">${parts.svgL}</div>
        </div>
        <div class="pk-pane">
          <div class="pk-pane-title"><span>Error Decay (Log Scale)</span><span class="pk-pane-sub">quadratic vs. linear</span></div>
          <div class="pk-stage" data-slot="svgR">${parts.svgR}</div>
        </div>
      </div>
      ${dock}
    </div>`;
  }

  function updateN1d(el, syncInputs) {
    const parts = buildN1dParts(n1dState.w0);
    const sL = el.querySelector('[data-slot="svgL"]'), sR = el.querySelector('[data-slot="svgR"]');
    const subL = el.querySelector('[data-slot="subL"]'), kpis = el.querySelector('[data-slot="kpis"]'), out = el.querySelector('[data-out="w0"]');
    if (sL) sL.innerHTML = parts.svgL;
    if (sR) sR.innerHTML = parts.svgR;
    if (subL) subL.textContent = parts.subL;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    if (out) out.textContent = parts.outW;
    if (syncInputs) {
      const inp = el.querySelector('input[data-param="w0"]');
      if (inp) inp.value = String(n1dState.w0);
    }
    el.querySelectorAll('[data-preset]').forEach((b, i) => b.setAttribute('aria-pressed', parts.activePresets[i] ? 'true' : 'false'));
  }

  // -------------------------------------------------------------------------
  // 2. Indefinite Hessian & Levenberg-Marquardt Shift (H + tau I)^(-1) g
  // -------------------------------------------------------------------------
  const lmPresets = [0.0, 0.9, 2.5];
  const lmState = { tau: 0.0 };

  function buildLmParts(tau) {
    const P = window.isePlot, C = P.C;
    // Double-well saddle: f(w1, w2) = 0.25*w1^4 - 0.5*w1^2 + 0.5*w2^2
    // Evaluated at w_k = (0.42, 0.30): g = (-0.3459, 0.30), H = diag(-0.4708, 1.0)
    const wk1 = 0.42, wk2 = 0.30;
    const g1 = wk1 * wk1 * wk1 - wk1;
    const g2 = wk2;
    const h11 = 3 * wk1 * wk1 - 1.0; // -0.4708
    const h22 = 1.0;
    const lam1 = h11 + tau;
    const lam2 = h22 + tau;

    // Avoid exact singularity at tau = 0.4708
    const safeLam1 = Math.abs(lam1) < 0.05 ? (lam1 >= 0 ? 0.05 : -0.05) : lam1;
    let d1 = -g1 / safeLam1;
    let d2 = -g2 / lam2;
    const dirDeriv = g1 * d1 + g2 * d2;
    const isDescent = lam1 > 0 && dirDeriv < 0;

    // Clamp display vector length cleanly inside plot box while keeping true direction
    const dNorm = Math.hypot(d1, d2);
    const scaleArrow = dNorm > 0.95 ? 0.95 / dNorm : 1.0;
    const ad1 = d1 * scaleArrow, ad2 = d2 * scaleArrow;

    // Exact 1:1 plot inside W=560, H=280 -> inner 492x228 (ratio 2.158) -> x [-1.35, 1.55] (span 2.9), y [-0.672, 0.672] (span 1.344)
    const W = 560, H = 280;
    const X = P.scale(-1.35, 1.55, 54, W - 14);
    const Y = P.scale(-0.672, 0.672, H - 38, 14);
    const defs =
      P.arrowDef('l10-ax', C.axis) +
      P.arrowDef('l10-ar-ok', C.teal) +
      P.arrowDef('l10-ar-bad', C.red) +
      P.arrowDef('l10-ar-gd', C.slate) +
      `<clipPath id="l10-lmclip"><rect x="54" y="14" width="${W - 68}" height="${H - 52}"/></clipPath>`;

    let svg = `<rect x="54" y="14" width="${W - 68}" height="${H - 52}" fill="#ffffff"/>`;
    svg += P.axes({
      xScale: X, yScale: Y, xDomain: [-1.35, 1.55], yDomain: [-0.672, 0.672],
      xTicks: [-1, 0, 1], yTicks: [-0.5, 0, 0.5],
      xLabel: 'w₁', yLabel: 'w₂',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 1),
      arrowId: 'l10-ax', zeroAxes: true
    });

    svg += '<g clip-path="url(#l10-lmclip)">';
    // Contours: w2 = +- sqrt(2*(c - (0.25*w1^4 - 0.5*w1^2)))
    for (const c of [-0.20, -0.10, 0.0, 0.14, 0.34]) {
      const upper = [], lower = [];
      for (let i = 0; i <= 180; i++) {
        const u = -1.35 + (2.9 * i) / 180;
        const rad = 2 * (c - (0.25 * Math.pow(u, 4) - 0.5 * u * u));
        if (rad >= 0) {
          const v = Math.sqrt(rad);
          upper.push(`${X(u).toFixed(1)},${Y(v).toFixed(1)}`);
          lower.push(`${X(u).toFixed(1)},${Y(-v).toFixed(1)}`);
        } else {
          if (upper.length > 1) {
            svg += `<polyline points="${upper.join(' ')}" fill="none" stroke="${C.maroon}" stroke-opacity="0.28" stroke-width="1.2"/>`;
            svg += `<polyline points="${lower.join(' ')}" fill="none" stroke="${C.maroon}" stroke-opacity="0.28" stroke-width="1.2"/>`;
          }
          upper.length = 0; lower.length = 0;
        }
      }
      if (upper.length > 1) {
        svg += `<polyline points="${upper.join(' ')}" fill="none" stroke="${C.maroon}" stroke-opacity="0.28" stroke-width="1.2"/>`;
        svg += `<polyline points="${lower.join(' ')}" fill="none" stroke="${C.maroon}" stroke-opacity="0.28" stroke-width="1.2"/>`;
      }
    }

    // Minima at (-1,0) and (1,0), Saddle at (0,0)
    svg += `<circle cx="${X(-1).toFixed(1)}" cy="${Y(0).toFixed(1)}" r="4.8" fill="${C.teal}" stroke="#fff" stroke-width="1.5"/>`;
    svg += `<circle cx="${X(1).toFixed(1)}" cy="${Y(0).toFixed(1)}" r="4.8" fill="${C.teal}" stroke="#fff" stroke-width="1.5"/>`;
    svg += `<text x="${X(1).toFixed(1)}" y="${(Y(0) + 18).toFixed(1)}" fill="${C.teal}" font-size="11.5" font-weight="600" text-anchor="middle">min (1, 0)</text>`;
    svg += `<text x="${X(-1).toFixed(1)}" y="${(Y(0) + 18).toFixed(1)}" fill="${C.teal}" font-size="11.5" font-weight="600" text-anchor="middle">min (−1, 0)</text>`;

    // Saddle X marker
    const sx = X(0), sy = Y(0);
    svg += `<line x1="${(sx - 5).toFixed(1)}" y1="${(sy - 5).toFixed(1)}" x2="${(sx + 5).toFixed(1)}" y2="${(sy + 5).toFixed(1)}" stroke="${C.orangeDeep}" stroke-width="2.2"/>`;
    svg += `<line x1="${(sx - 5).toFixed(1)}" y1="${(sy + 5).toFixed(1)}" x2="${(sx + 5).toFixed(1)}" y2="${(sy - 5).toFixed(1)}" stroke="${C.orangeDeep}" stroke-width="2.2"/>`;
    svg += `<text x="${sx.toFixed(1)}" y="${(sy + 18).toFixed(1)}" fill="${C.orangeDeep}" font-size="11" font-weight="600" text-anchor="middle">saddle</text>`;

    // Reference negative gradient direction (-g normalized to length 0.55)
    const gNorm = Math.hypot(g1, g2);
    const ng1 = (-g1 / gNorm) * 0.52, ng2 = (-g2 / gNorm) * 0.52;
    svg += `<line x1="${X(wk1).toFixed(1)}" y1="${Y(wk2).toFixed(1)}" x2="${X(wk1 + ng1).toFixed(1)}" y2="${Y(wk2 + ng2).toFixed(1)}" stroke="${C.slate}" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#l10-ar-gd)"/>`;

    // Modified Newton arrow d(tau)
    const aCol = isDescent ? C.teal : C.red;
    const aId = isDescent ? 'l10-ar-ok' : 'l10-ar-bad';
    svg += `<line x1="${X(wk1).toFixed(1)}" y1="${Y(wk2).toFixed(1)}" x2="${X(wk1 + ad1).toFixed(1)}" y2="${Y(wk2 + ad2).toFixed(1)}" stroke="${aCol}" stroke-width="2.9" marker-end="url(#l10-ar-${isDescent ? 'ok' : 'bad'})"/>`;

    // Current iterate w_k
    svg += `<circle cx="${X(wk1).toFixed(1)}" cy="${Y(wk2).toFixed(1)}" r="5.2" fill="${C.maroon}" stroke="#fff" stroke-width="1.6"/>`;
    svg += `<text x="${(X(wk1) + 10).toFixed(1)}" y="${(Y(wk2) - 9).toFixed(1)}" fill="${C.maroon}" font-size="11.5" font-weight="700">wₖ</text>`;
    svg += '</g>';

    const status = lam1 <= 0 ? (Math.abs(lam1) < 0.05 ? 'Singular!' : 'Indefinite') : 'PD Descent';
    const kpiInner = [
      { label: 'λ₁ + τ (min eig)', value: P.signed(lam1, 2), tone: lam1 > 0 ? 'ok' : 'warn' },
      { label: '∇f(wₖ)ᵀ d(τ)', value: Math.abs(lam1) < 0.05 ? '∞' : P.signed(dirDeriv, 2), tone: isDescent ? 'teal' : 'warn' },
      { label: 'Step Status', value: status, tone: isDescent ? 'ok' : 'warn' }
    ].map(it => `<div class="pk-kpi" data-tone="${it.tone}"><span class="pk-kpi-label">${it.label}</span><span class="pk-kpi-val">${it.value}</span></div>`).join('');

    return {
      svg: P.svgFrame(W, H, `Modified Newton direction on double-well saddle with damping tau=${P.fmt(tau, 2)}.`, svg, defs),
      kpiInner,
      outT: `τ = ${P.fmt(tau, 2)}`,
      activePresets: lmPresets.map(v => Math.abs(tau - v) < 0.08)
    };
  }

  function renderLm(paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildLmParts(lmState.tau);
    const controls = P.controlsHTML({
      paper,
      sliders: [{ name: 'tau', label: 'Hessian shift τ  (need τ > 0.47)', min: 0.0, max: 3.0, step: 0.05, value: lmState.tau, display: parts.outT }],
      presets: [
        { label: 'Pure τ=0', active: parts.activePresets[0] },
        { label: 'LM τ=0.9', active: parts.activePresets[1] },
        { label: 'GD-like τ=2.5', active: parts.activePresets[2] }
      ]
    });
    return `<div class="pk-card" data-fig="damped-newton-indef">
      <div class="pk-header">
        <span class="pk-title">Indefinite Hessian at wₖ = (0.42, 0.30) · Levenberg–Marquardt Shift (H + τI)⁻¹g</span>
        ${P.legendHTML([
          { kind: 'line', color: C.red, label: 'Indefinite / Ascent' },
          { kind: 'line', color: C.teal, label: 'PD Descent d(τ)' },
          { kind: 'dash', color: C.slate, label: '−∇f(wₖ)' }
        ])}
      </div>
      <div class="pk-side-wide">
        <div class="pk-stage" data-slot="svg">${parts.svg}</div>
        <div class="pk-sidebar">
          <div class="pk-kpis pk-kpis-col" data-slot="kpis">${parts.kpiInner}</div>
          ${controls}
        </div>
      </div>
    </div>`;
  }

  function updateLm(el, syncInputs) {
    const parts = buildLmParts(lmState.tau);
    const svg = el.querySelector('[data-slot="svg"]'), kpis = el.querySelector('[data-slot="kpis"]'), out = el.querySelector('[data-out="tau"]');
    if (svg) svg.innerHTML = parts.svg;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    if (out) out.textContent = parts.outT;
    if (syncInputs) {
      const inp = el.querySelector('input[data-param="tau"]');
      if (inp) inp.value = String(lmState.tau);
    }
    el.querySelectorAll('[data-preset]').forEach((b, i) => b.setAttribute('aria-pressed', parts.activePresets[i] ? 'true' : 'false'));
  }

  // -------------------------------------------------------------------------
  // 3. Linked Dual View: GD vs. BFGS vs. Newton on Rotated Ill-Conditioned Valley
  // -------------------------------------------------------------------------
  const bfgsPresets = [4, 15, 28];
  const bfgsState = { kappa: 16 };

  function buildBfgsParts(kappa) {
    const P = window.isePlot, C = P.C;
    const th = Math.PI / 6; // 30 degrees rotation
    const ct = Math.cos(th), st = Math.sin(th);
    const toU = (x, y) => [ct * x + st * y, -st * x + ct * y];
    const toW = (u1, u2) => [ct * u1 - st * u2, st * u1 + ct * u2];

    const fVal = (x, y) => {
      const [u1, u2] = toU(x, y);
      return 0.5 * (u1 * u1 + kappa * u2 * u2) + 0.06 * (Math.pow(u1, 4) + Math.pow(u2, 4));
    };
    const grad = (x, y) => {
      const [u1, u2] = toU(x, y);
      return toW(u1 + 0.24 * u1 * u1 * u1, kappa * u2 + 0.24 * u2 * u2 * u2);
    };
    const hessInvMul = (x, y, gx, gy) => {
      const [u1, u2] = toU(x, y);
      const [gu1, gu2] = toU(gx, gy);
      const h1 = 1 + 0.72 * u1 * u1;
      const h2 = kappa + 0.72 * u2 * u2;
      return toW(gu1 / h1, gu2 / h2);
    };

    const w0 = [2.0, 0.75];
    const K = 24;

    // 1. GD with safe fixed step
    let gx = w0[0], gy = w0[1];
    const gdPts = [[gx, gy]], gdF = [fVal(gx, gy)];
    const etaGd = 1.0 / (kappa + 1.8);
    for (let k = 0; k < K; k++) {
      const [g1, g2] = grad(gx, gy);
      gx -= etaGd * g1; gy -= etaGd * g2;
      gdPts.push([gx, gy]); gdF.push(fVal(gx, gy));
    }

    // 2. BFGS with Armijo backtracking
    let bx = w0[0], by = w0[1];
    let h00 = 1, h01 = 0, h11 = 1;
    const bfPts = [[bx, by]], bfF = [fVal(bx, by)];
    for (let k = 0; k < K; k++) {
      const [g1, g2] = grad(bx, by);
      if (Math.hypot(g1, g2) < 1e-11) {
        bfPts.push([bx, by]); bfF.push(fVal(bx, by)); continue;
      }
      const d1 = -(h00 * g1 + h01 * g2);
      const d2 = -(h01 * g1 + h11 * g2);
      let eta = 1.0;
      const f0 = fVal(bx, by);
      const gd = g1 * d1 + g2 * d2;
      while (eta > 1e-6 && fVal(bx + eta * d1, by + eta * d2) > f0 + 1e-4 * eta * gd) eta *= 0.5;
      const s1 = eta * d1, s2 = eta * d2;
      const nx = bx + s1, ny = by + s2;
      const [ng1, ng2] = grad(nx, ny);
      const y1 = ng1 - g1, y2 = ng2 - g2;
      const sy = s1 * y1 + s2 * y2;
      if (sy > 1e-14) {
        const rho = 1 / sy;
        // H_new = (I - rho s y^T) H (I - rho y s^T) + rho s s^T
        const Hy1 = h00 * y1 + h01 * y2, Hy2 = h01 * y1 + h11 * y2;
        const yHy = y1 * Hy1 + y2 * Hy2;
        const c = rho * (1 + rho * yHy);
        const nh00 = h00 - rho * (s1 * Hy1 + Hy1 * s1) + c * s1 * s1;
        const nh01 = h01 - rho * (s1 * Hy2 + Hy1 * s2) + c * s1 * s2;
        const nh11 = h11 - rho * (s2 * Hy2 + Hy2 * s2) + c * s2 * s2;
        h00 = nh00; h01 = nh01; h11 = nh11;
      }
      bx = nx; by = ny;
      bfPts.push([bx, by]); bfF.push(fVal(bx, by));
    }

    // 3. Pure Newton
    let nx = w0[0], ny = w0[1];
    const nwPts = [[nx, ny]], nwF = [fVal(nx, ny)];
    for (let k = 0; k < 10; k++) {
      const [g1, g2] = grad(nx, ny);
      if (Math.hypot(g1, g2) < 1e-12) {
        nwPts.push([nx, ny]); nwF.push(fVal(nx, ny)); continue;
      }
      const [step1, step2] = hessInvMul(nx, ny, g1, g2);
      nx -= step1; ny -= step2;
      nwPts.push([nx, ny]); nwF.push(fVal(nx, ny));
    }

    // Left pane: 2D contours + trajectories (exact 1:1 inside 430x206 -> inner 362x154)
    const WL = 430, HL = 206;
    const XL = P.scale(-0.7, 2.6, 54, WL - 14);
    const YL = P.scale(-0.45, 0.954, HL - 38, 14);
    const defsL = P.arrowDef('l10-bl', C.axis) + `<clipPath id="l10-bcl"><rect x="54" y="14" width="${WL - 68}" height="${HL - 52}"/></clipPath>`;
    let svgL = `<rect x="54" y="14" width="${WL - 68}" height="${HL - 52}" fill="#ffffff"/>`;
    svgL += P.axes({
      xScale: XL, yScale: YL, xDomain: [-0.7, 2.6], yDomain: [-0.45, 0.954],
      xTicks: [0, 1, 2], yTicks: [0, 0.5],
      xLabel: 'w₁', yLabel: 'w₂',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 1),
      arrowId: 'l10-bl', zeroAxes: true
    });
    svgL += '<g clip-path="url(#l10-bcl)">';
    // Rotated approximate quadratic level ellipses
    for (const lv of [0.15, 0.6, 1.8, 4.2]) {
      const a = Math.sqrt(2 * lv), b = Math.sqrt((2 * lv) / kappa);
      const pts = [];
      for (let i = 0; i <= 72; i++) {
        const ang = (2 * Math.PI * i) / 72;
        const [wx, wy] = toW(a * Math.cos(ang), b * Math.sin(ang));
        pts.push(`${XL(wx).toFixed(1)},${YL(wy).toFixed(1)}`);
      }
      svgL += `<polyline points="${pts.join(' ')}" fill="none" stroke="${C.maroon}" stroke-opacity="0.28" stroke-width="1.2"/>`;
    }
    svgL += `<polyline points="${gdPts.map(([a, b]) => `${XL(a).toFixed(1)},${YL(b).toFixed(1)}`).join(' ')}" fill="none" stroke="${C.maroon}" stroke-width="2.0"/>`;
    svgL += `<polyline points="${bfPts.slice(0, 14).map(([a, b]) => `${XL(a).toFixed(1)},${YL(b).toFixed(1)}`).join(' ')}" fill="none" stroke="${C.orangeDeep}" stroke-width="2.2"/>`;
    svgL += `<polyline points="${nwPts.slice(0, 6).map(([a, b]) => `${XL(a).toFixed(1)},${YL(b).toFixed(1)}`).join(' ')}" fill="none" stroke="${C.teal}" stroke-width="2.3" stroke-dasharray="4 2.5"/>`;
    svgL += `<circle cx="${XL(0).toFixed(1)}" cy="${YL(0).toFixed(1)}" r="4.5" fill="${C.teal}" stroke="#fff" stroke-width="1.5"/>`;
    svgL += `<circle cx="${XL(w0[0]).toFixed(1)}" cy="${YL(w0[1]).toFixed(1)}" r="4.2" fill="${C.maroon}" stroke="#fff" stroke-width="1.4"/>`;
    svgL += '</g>';

    // Right pane: log10(f(w_k)) vs k
    const WR = 430, HR = 206;
    const XR = P.scale(0, K, 54, WR - 14);
    const YR = P.scale(-12, 1.5, HR - 38, 14);
    const defsR = P.arrowDef('l10-br', C.axis) + `<clipPath id="l10-bcr"><rect x="54" y="14" width="${WR - 68}" height="${HR - 52}"/></clipPath>`;
    let svgR = `<rect x="54" y="14" width="${WR - 68}" height="${HR - 52}" fill="#ffffff"/>`;
    svgR += P.axes({
      xScale: XR, yScale: YR, xDomain: [0, K], yDomain: [-12, 1.5],
      xTicks: [0, 6, 12, 18, 24], yTicks: [-12, -8, -4, 0],
      xLabel: 'Iteration k', yLabel: 'log₁₀ f(wₖ)',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 0),
      arrowId: 'l10-br'
    });
    const toLog = v => Math.max(-12.2, Math.log10(Math.max(1e-13, v)));
    svgR += '<g clip-path="url(#l10-bcr)">';
    svgR += `<polyline points="${gdF.map((v, k) => `${XR(k).toFixed(1)},${YR(toLog(v)).toFixed(1)}`).join(' ')}" fill="none" stroke="${C.maroon}" stroke-width="2.2"/>`;
    svgR += `<polyline points="${bfF.map((v, k) => `${XR(k).toFixed(1)},${YR(toLog(v)).toFixed(1)}`).join(' ')}" fill="none" stroke="${C.orangeDeep}" stroke-width="2.4"/>`;
    svgR += `<polyline points="${nwF.map((v, k) => `${XR(k).toFixed(1)},${YR(toLog(v)).toFixed(1)}`).join(' ')}" fill="none" stroke="${C.teal}" stroke-width="2.4"/>`;
    svgR += '</g>';

    const stepsTo = arr => {
      const idx = arr.findIndex(v => v < 1e-8);
      return idx < 0 ? `>${arr.length - 1}` : String(idx);
    };
    const kpiInner = [
      { label: 'Condition κ', value: P.fmt(kappa, 0), tone: kappa > 12 ? 'warn' : 'ok' },
      { label: 'GD to 10⁻⁸', value: stepsTo(gdF), tone: 'maroon' },
      { label: 'BFGS to 10⁻⁸', value: stepsTo(bfF), tone: 'blue' },
      { label: 'Newton to 10⁻⁸', value: stepsTo(nwF), tone: 'teal' }
    ].map(it => `<div class="pk-kpi" data-tone="${it.tone}"><span class="pk-kpi-label">${it.label}</span><span class="pk-kpi-val">${it.value}</span></div>`).join('');

    return {
      svgL: P.svgFrame(WL, HL, `Rotated 2D valley trajectories of GD, BFGS, and Newton for kappa=${kappa}.`, svgL, defsL),
      svgR: P.svgFrame(WR, HR, `Log-loss decay of GD, BFGS, and Newton for kappa=${kappa}.`, svgR, defsR),
      subL: `30° rotated · κ = ${P.fmt(kappa, 0)}`,
      kpiInner,
      outK: `κ = ${P.fmt(kappa, 0)}`,
      activePresets: bfgsPresets.map(v => Math.abs(kappa - v) < 1.5)
    };
  }

  function renderBfgs(paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildBfgsParts(bfgsState.kappa);
    const controls = P.controlsHTML({
      paper,
      sliders: [{ name: 'kappa', label: 'Condition number κ', min: 2, max: 30, step: 1, value: bfgsState.kappa, display: parts.outK }],
      presets: [
        { label: 'Mild κ=4', active: parts.activePresets[0] },
        { label: 'Valley κ=15', active: parts.activePresets[1] },
        { label: 'Steep κ=28', active: parts.activePresets[2] }
      ]
    });
    const dock = paper
      ? `<div class="pk-kpis pk-kpis-row" data-slot="kpis">${parts.kpiInner}</div>`
      : `<div class="pk-dock">${controls}<div class="pk-kpis" data-slot="kpis">${parts.kpiInner}</div></div>`;
    return `<div class="pk-card" data-fig="bfgs-vs-gd">
      <div class="pk-header">
        <span class="pk-title">Rotated Valley · GD (Linear) vs. BFGS (Superlinear) vs. Newton (Quadratic)</span>
        ${P.legendHTML([
          { kind: 'line', color: C.maroon, label: 'GD' },
          { kind: 'line', color: C.orangeDeep, label: 'BFGS (grads only)' },
          { kind: 'line', color: C.teal, label: 'Newton (exact H)' }
        ])}
      </div>
      <div class="pk-dual">
        <div class="pk-pane">
          <div class="pk-pane-title"><span>2D Parameter Space</span><span class="pk-pane-sub" data-slot="subL">${parts.subL}</span></div>
          <div class="pk-stage" data-slot="svgL">${parts.svgL}</div>
        </div>
        <div class="pk-pane">
          <div class="pk-pane-title"><span>Objective Gap (Log Scale)</span><span class="pk-pane-sub">BFGS learns curvature</span></div>
          <div class="pk-stage" data-slot="svgR">${parts.svgR}</div>
        </div>
      </div>
      ${dock}
    </div>`;
  }

  function updateBfgs(el, syncInputs) {
    const parts = buildBfgsParts(bfgsState.kappa);
    const sL = el.querySelector('[data-slot="svgL"]'), sR = el.querySelector('[data-slot="svgR"]');
    const subL = el.querySelector('[data-slot="subL"]'), kpis = el.querySelector('[data-slot="kpis"]'), out = el.querySelector('[data-out="kappa"]');
    if (sL) sL.innerHTML = parts.svgL;
    if (sR) sR.innerHTML = parts.svgR;
    if (subL) subL.textContent = parts.subL;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    if (out) out.textContent = parts.outK;
    if (syncInputs) {
      const inp = el.querySelector('input[data-param="kappa"]');
      if (inp) inp.value = String(bfgsState.kappa);
    }
    el.querySelectorAll('[data-preset]').forEach((b, i) => b.setAttribute('aria-pressed', parts.activePresets[i] ? 'true' : 'false'));
  }

  function html(p, paper = false) {
    switch (p.figure) {
      case 'newton-vs-gd-1d': return renderN1d(paper);
      case 'damped-newton-indef': return renderLm(paper);
      case 'bfgs-vs-gd': return renderBfgs(paper);
      default: return '';
    }
  }

  function mount(el, p) {
    if (p.figure === 'newton-vs-gd-1d') {
      const inp = el.querySelector('input[data-param="w0"]');
      if (inp) inp.oninput = () => { n1dState.w0 = inp.valueAsNumber; updateN1d(el, false); };
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => { n1dState.w0 = n1dPresets[Number(btn.dataset.preset)]; updateN1d(el, true); };
      });
    } else if (p.figure === 'damped-newton-indef') {
      const inp = el.querySelector('input[data-param="tau"]');
      if (inp) inp.oninput = () => { lmState.tau = inp.valueAsNumber; updateLm(el, false); };
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => { lmState.tau = lmPresets[Number(btn.dataset.preset)]; updateLm(el, true); };
      });
    } else if (p.figure === 'bfgs-vs-gd') {
      const inp = el.querySelector('input[data-param="kappa"]');
      if (inp) inp.oninput = () => { bfgsState.kappa = inp.valueAsNumber; updateBfgs(el, false); };
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => { bfgsState.kappa = bfgsPresets[Number(btn.dataset.preset)]; updateBfgs(el, true); };
      });
    }
  }

  window.iseFigures['10'] = { html, mount };
})();
