// Publication-grade interactive visualizations for ISE 5406 Lecture 12.
// All proximal operators, ISTA/FISTA trajectories, and 3-feature LASSO/Ridge paths
// are computed live; all controls stay mounted across updates (in-place DOM patching only).
(() => {
  'use strict';
  window.iseFigures = window.iseFigures || {};

  const soft = (z, t) => (z > t ? z - t : z < -t ? z + t : 0);

  // -------------------------------------------------------------------------
  // 1. Canonical 1D Proximal Operators: Soft-Thresholding vs. Box vs. Ridge
  // -------------------------------------------------------------------------
  const proxPresets = [
    { z: 0.35, tau: 0.65 },
    { z: 1.50, tau: 0.50 },
    { z: -1.80, tau: 0.70 }
  ];
  const proxState = { z: 1.50, tau: 0.50 };

  function buildProxParts(z, tau) {
    const P = window.isePlot, C = P.C;
    const R = 1.0; // Box [-1, 1]
    const pL1 = soft(z, tau);
    const pBox = P.clamp(z, -R, R);
    const pRidge = z / (1 + tau);

    const W = 560, H = 280;
    const X = P.scale(-2.4, 2.4, 54, W - 14);
    const Y = P.scale(-2.0, 2.0, H - 38, 14);
    const defs =
      P.arrowDef('l12-pax', C.axis) +
      `<clipPath id="l12-pclip"><rect x="54" y="14" width="${W - 68}" height="${H - 52}"/></clipPath>`;
    let svg = `<rect x="54" y="14" width="${W - 68}" height="${H - 52}" fill="#ffffff"/>`;
    svg += P.axes({
      xScale: X, yScale: Y, xDomain: [-2.4, 2.4], yDomain: [-2.0, 2.0],
      xTicks: [-2, -1, 0, 1, 2], yTicks: [-2, -1, 0, 1, 2],
      xLabel: 'Input z = w − η∇f(w)', yLabel: 'prox(z)',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 0),
      arrowId: 'l12-pax', zeroAxes: true
    });

    svg += '<g clip-path="url(#l12-pclip)">';
    // Dead-zone band [-tau, +tau]
    const dzL = X(-tau), dzR = X(tau);
    svg += `<rect x="${dzL.toFixed(1)}" y="14" width="${(dzR - dzL).toFixed(1)}" height="${H - 52}" fill="${C.maroon}" fill-opacity="0.09"/>`;
    svg += `<text x="${X(0).toFixed(1)}" y="28" fill="${C.maroon}" font-size="10.5" font-weight="600" text-anchor="middle">dead zone [−${P.fmt(tau, 2)}, +${P.fmt(tau, 2)}]</text>`;

    // Identity reference line
    svg += `<line x1="${X(-2.0).toFixed(1)}" y1="${Y(-2.0).toFixed(1)}" x2="${X(2.0).toFixed(1)}" y2="${Y(2.0).toFixed(1)}" stroke="${C.slate}" stroke-opacity="0.45" stroke-width="1.3" stroke-dasharray="3 3"/>`;
    // Ridge shrinkage z / (1 + tau)
    svg += `<line x1="${X(-2.4).toFixed(1)}" y1="${Y(-2.4 / (1 + tau)).toFixed(1)}" x2="${X(2.4).toFixed(1)}" y2="${Y(2.4 / (1 + tau)).toFixed(1)}" stroke="${C.orangeDeep}" stroke-width="2.0" stroke-dasharray="5 3"/>`;
    // Box projection [-1, 1]
    svg += `<polyline points="${X(-2.4).toFixed(1)},${Y(-R).toFixed(1)} ${X(-R).toFixed(1)},${Y(-R).toFixed(1)} ${X(R).toFixed(1)},${Y(R).toFixed(1)} ${X(2.4).toFixed(1)},${Y(R).toFixed(1)}" fill="none" stroke="${C.blue}" stroke-width="2.1"/>`;
    // Soft-thresholding S_tau(z)
    svg += `<polyline points="${X(-2.4).toFixed(1)},${Y(soft(-2.4, tau)).toFixed(1)} ${X(-tau).toFixed(1)},${Y(0).toFixed(1)} ${X(tau).toFixed(1)},${Y(0).toFixed(1)} ${X(2.4).toFixed(1)},${Y(soft(2.4, tau)).toFixed(1)}" fill="none" stroke="${C.maroon}" stroke-width="2.8"/>`;

    // Vertical probe at input z
    svg += `<line x1="${X(z).toFixed(1)}" y1="${Y(-2.0).toFixed(1)}" x2="${X(z).toFixed(1)}" y2="${Y(2.0).toFixed(1)}" stroke="${C.teal}" stroke-opacity="0.5" stroke-width="1.3" stroke-dasharray="3 2"/>`;
    svg += `<circle cx="${X(z).toFixed(1)}" cy="${Y(pRidge).toFixed(1)}" r="4.2" fill="${C.orangeDeep}" stroke="#fff" stroke-width="1.3"/>`;
    svg += `<circle cx="${X(z).toFixed(1)}" cy="${Y(pBox).toFixed(1)}" r="4.2" fill="${C.blue}" stroke="#fff" stroke-width="1.3"/>`;
    svg += `<circle cx="${X(z).toFixed(1)}" cy="${Y(pL1).toFixed(1)}" r="5.0" fill="${C.maroon}" stroke="#fff" stroke-width="1.5"/>`;
    svg += '</g>';

    const kpiInner = [
      { label: 'ℓ₁ Soft-Thresh', value: Math.abs(pL1) < 1e-9 ? '0 (exact!)' : P.fmt(pL1, 2), tone: Math.abs(pL1) < 1e-9 ? 'ok' : 'maroon' },
      { label: 'Box Π[−1,1]', value: P.fmt(pBox, 2), tone: 'blue' },
      { label: 'Ridge Shrink', value: P.fmt(pRidge, 2), tone: 'teal' }
    ].map(it => `<div class="pk-kpi" data-tone="${it.tone}"><span class="pk-kpi-label">${it.label}</span><span class="pk-kpi-val">${it.value}</span></div>`).join('');

    return {
      svg: P.svgFrame(W, H, `1D proximal operators evaluated at z=${P.fmt(z, 2)} with threshold tau=${P.fmt(tau, 2)}.`, svg, defs),
      kpiInner,
      outZ: `z = ${P.fmt(z, 2)}`,
      outT: `ηλ = ${P.fmt(tau, 2)}`,
      activePresets: proxPresets.map(pr => Math.abs(pr.z - z) < 0.08 && Math.abs(pr.tau - tau) < 0.06)
    };
  }

  function renderProx(paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildProxParts(proxState.z, proxState.tau);
    const controls = P.controlsHTML({
      paper,
      sliders: [
        { name: 'z', label: 'Input z', min: -2.2, max: 2.2, step: 0.05, value: proxState.z, display: parts.outZ },
        { name: 'tau', label: 'Threshold ηλ', min: 0.1, max: 1.2, step: 0.05, value: proxState.tau, display: parts.outT }
      ],
      presets: [
        { label: 'Dead Zone', active: parts.activePresets[0] },
        { label: 'Quiz 1 (z=1.5)', active: parts.activePresets[1] },
        { label: 'Box Clamped', active: parts.activePresets[2] }
      ]
    });
    return `<div class="pk-card" data-fig="prox-unification">
      <div class="pk-header">
        <span class="pk-title">Canonical Proximal Operators · Soft-Thresholding, Box Projection &amp; Ridge</span>
        ${P.legendHTML([
          { kind: 'line', color: C.maroon, label: 'ℓ₁ Soft-Thresh' },
          { kind: 'line', color: C.blue, label: 'Box Π[−1,1]' },
          { kind: 'dash', color: C.orangeDeep, label: 'Ridge' }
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

  function updateProx(el, syncInputs) {
    const parts = buildProxParts(proxState.z, proxState.tau);
    const svg = el.querySelector('[data-slot="svg"]'), kpis = el.querySelector('[data-slot="kpis"]');
    const oz = el.querySelector('[data-out="z"]'), ot = el.querySelector('[data-out="tau"]');
    if (svg) svg.innerHTML = parts.svg;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    if (oz) oz.textContent = parts.outZ;
    if (ot) ot.textContent = parts.outT;
    if (syncInputs) {
      const iz = el.querySelector('input[data-param="z"]'), it = el.querySelector('input[data-param="tau"]');
      if (iz) iz.value = String(proxState.z);
      if (it) it.value = String(proxState.tau);
    }
    el.querySelectorAll('[data-preset]').forEach((b, i) => b.setAttribute('aria-pressed', parts.activePresets[i] ? 'true' : 'false'));
  }

  // -------------------------------------------------------------------------
  // 2. Linked Dual View: 2D LASSO — ISTA O(1/K) vs. FISTA O(1/K^2)
  // -------------------------------------------------------------------------
  const istaPresets = [0.0, 0.8, 1.5];
  const istaState = { lam: 0.8 };

  function buildIstaParts(lam) {
    const P = window.isePlot, C = P.C;
    const th = (22 * Math.PI) / 180;
    const ct = Math.cos(th), st = Math.sin(th);
    // A = R diag(1, 12) R^T
    const a00 = ct * ct + 12 * st * st;
    const a01 = ct * st - 12 * ct * st;
    const a11 = st * st + 12 * ct * ct;
    const wls = [1.9, 0.40];
    const L = 12.0, eta = 1.0 / L;

    const phi = (w1, w2) => {
      const d1 = w1 - wls[0], d2 = w2 - wls[1];
      return 0.5 * (a00 * d1 * d1 + 2 * a01 * d1 * d2 + a11 * d2 * d2) + lam * (Math.abs(w1) + Math.abs(w2));
    };
    const gradF = (w1, w2) => {
      const d1 = w1 - wls[0], d2 = w2 - wls[1];
      return [a00 * d1 + a01 * d2, a01 * d1 + a11 * d2];
    };

    // High-accuracy reference solution via 300 FISTA iterations
    let rx = 0, ry = 0, yx = 0, yy = 0, tr = 1;
    for (let k = 0; k < 300; k++) {
      const [g1, g2] = gradF(yx, yy);
      const nx = soft(yx - eta * g1, eta * lam);
      const ny = soft(yy - eta * g2, eta * lam);
      const nt = 0.5 * (1 + Math.sqrt(1 + 4 * tr * tr));
      yx = nx + ((tr - 1) / nt) * (nx - rx);
      yy = ny + ((tr - 1) / nt) * (ny - ry);
      rx = nx; ry = ny; tr = nt;
    }
    const phiStar = phi(rx, ry);

    const K = 40;
    const w0 = [-0.35, 0.85];
    // ISTA
    let ix = w0[0], iy = w0[1];
    const iPts = [[ix, iy]], iGap = [Math.max(1e-12, phi(ix, iy) - phiStar)];
    for (let k = 0; k < K; k++) {
      const [g1, g2] = gradF(ix, iy);
      ix = soft(ix - eta * g1, eta * lam);
      iy = soft(iy - eta * g2, eta * lam);
      iPts.push([ix, iy]);
      iGap.push(Math.max(1e-12, phi(ix, iy) - phiStar));
    }

    // FISTA
    let fx = w0[0], fy = w0[1], fyx = w0[0], fyy = w0[1], tf = 1;
    const fPts = [[fx, fy]], fGap = [Math.max(1e-12, phi(fx, fy) - phiStar)];
    for (let k = 0; k < K; k++) {
      const [g1, g2] = gradF(fyx, fyy);
      const nx = soft(fyx - eta * g1, eta * lam);
      const ny = soft(fyy - eta * g2, eta * lam);
      const nt = 0.5 * (1 + Math.sqrt(1 + 4 * tf * tf));
      fyx = nx + ((tf - 1) / nt) * (nx - fx);
      fyy = ny + ((tf - 1) / nt) * (ny - fy);
      fx = nx; fy = ny; tf = nt;
      fPts.push([fx, fy]);
      fGap.push(Math.max(1e-12, phi(fx, fy) - phiStar));
    }

    // Left pane: 2D contours + trajectories (exact 1:1 inside 430x206 -> inner 362x154)
    const WL = 430, HL = 206;
    const XL = P.scale(-0.6, 2.4, 54, WL - 14);
    const YL = P.scale(-0.30, 0.976, HL - 38, 14);
    const defsL = P.arrowDef('l12-il', C.axis) + `<clipPath id="l12-icl"><rect x="54" y="14" width="${WL - 68}" height="${HL - 52}"/></clipPath>`;
    let svgL = `<rect x="54" y="14" width="${WL - 68}" height="${HL - 52}" fill="#ffffff"/>`;
    svgL += P.axes({
      xScale: XL, yScale: YL, xDomain: [-0.6, 2.4], yDomain: [-0.30, 0.976],
      xTicks: [0, 1, 2], yTicks: [0, 0.5],
      xLabel: 'w₁', yLabel: 'w₂',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 1),
      arrowId: 'l12-il', zeroAxes: true
    });
    svgL += '<g clip-path="url(#l12-icl)">';
    // Contours of smooth data-fit f(w) around w_ls
    for (const lv of [0.15, 0.55, 1.4, 3.0]) {
      const a = Math.sqrt(2 * lv), b = Math.sqrt((2 * lv) / 12);
      const pts = [];
      for (let i = 0; i <= 72; i++) {
        const ang = (2 * Math.PI * i) / 72;
        const u1 = a * Math.cos(ang), u2 = b * Math.sin(ang);
        const wx = wls[0] + ct * u1 - st * u2;
        const wy = wls[1] + st * u1 + ct * u2;
        pts.push(`${XL(wx).toFixed(1)},${YL(wy).toFixed(1)}`);
      }
      svgL += `<polyline points="${pts.join(' ')}" fill="none" stroke="${C.maroon}" stroke-opacity="0.25" stroke-width="1.15"/>`;
    }
    // Optimal l1 diamond ||w||_1 = ||w*||_1 when lam > 0
    const l1Norm = Math.abs(rx) + Math.abs(ry);
    if (lam > 0.01 && l1Norm > 0.05) {
      svgL += `<polygon points="${XL(l1Norm).toFixed(1)},${YL(0).toFixed(1)} ${XL(0).toFixed(1)},${YL(l1Norm).toFixed(1)} ${XL(-l1Norm).toFixed(1)},${YL(0).toFixed(1)} ${XL(0).toFixed(1)},${YL(-l1Norm).toFixed(1)}" fill="${C.teal}" fill-opacity="0.08" stroke="${C.teal}" stroke-opacity="0.45" stroke-width="1.2" stroke-dasharray="3 2.5"/>`;
    }
    svgL += `<polyline points="${iPts.map(([a, b]) => `${XL(a).toFixed(1)},${YL(b).toFixed(1)}`).join(' ')}" fill="none" stroke="${C.maroon}" stroke-width="2.1"/>`;
    svgL += `<polyline points="${fPts.map(([a, b]) => `${XL(a).toFixed(1)},${YL(b).toFixed(1)}`).join(' ')}" fill="none" stroke="${C.teal}" stroke-width="2.3"/>`;
    svgL += `<circle cx="${XL(wls[0]).toFixed(1)}" cy="${YL(wls[1]).toFixed(1)}" r="3.6" fill="${C.orange}" stroke="#fff" stroke-width="1.2"/>`;
    svgL += `<circle cx="${XL(rx).toFixed(1)}" cy="${YL(ry).toFixed(1)}" r="4.8" fill="${C.teal}" stroke="#fff" stroke-width="1.5"/>`;
    svgL += '</g>';

    // Right pane: log10(phi(w_k) - phi*) vs k
    const WR = 430, HR = 206;
    const XR = P.scale(0, K, 54, WR - 14);
    const YR = P.scale(-9, 1.5, HR - 38, 14);
    const defsR = P.arrowDef('l12-ir', C.axis) + `<clipPath id="l12-icr"><rect x="54" y="14" width="${WR - 68}" height="${HR - 52}"/></clipPath>`;
    let svgR = `<rect x="54" y="14" width="${WR - 68}" height="${HR - 52}" fill="#ffffff"/>`;
    svgR += P.axes({
      xScale: XR, yScale: YR, xDomain: [0, K], yDomain: [-9, 1.5],
      xTicks: [0, 10, 20, 30, 40], yTicks: [-8, -6, -4, -2, 0],
      xLabel: 'Iteration k', yLabel: 'log₁₀(φ(wₖ) − φ⋆)',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 0),
      arrowId: 'l12-ir'
    });
    const toLog = v => Math.max(-9.2, Math.log10(Math.max(1e-10, v)));
    svgR += '<g clip-path="url(#l12-icr)">';
    svgR += `<polyline points="${iGap.map((v, k) => `${XR(k).toFixed(1)},${YR(toLog(v)).toFixed(1)}`).join(' ')}" fill="none" stroke="${C.maroon}" stroke-width="2.2"/>`;
    svgR += `<polyline points="${fGap.map((v, k) => `${XR(k).toFixed(1)},${YR(toLog(v)).toFixed(1)}`).join(' ')}" fill="none" stroke="${C.teal}" stroke-width="2.4"/>`;
    svgR += '</g>';

    const sparseTag = Math.abs(ry) < 1e-4 ? 'Sparse (w₂=0)' : 'Dense (2/2)';
    const fmtG = v => v < 1e-6 ? '<1e−6' : v < 1e-3 ? v.toExponential(1).replace('e-', 'e−') : P.fmt(v, 3);
    const kpiInner = [
      { label: 'Optimum w⋆', value: `(${P.fmt(rx, 2)}, ${Math.abs(ry) < 1e-4 ? '0' : P.fmt(ry, 2)})`, tone: Math.abs(ry) < 1e-4 ? 'ok' : 'blue' },
      { label: 'Support', value: sparseTag, tone: Math.abs(ry) < 1e-4 ? 'teal' : 'blue' },
      { label: 'ISTA Gap (k=40)', value: fmtG(iGap[K]), tone: 'maroon' },
      { label: 'FISTA Gap (k=40)', value: fmtG(fGap[K]), tone: 'ok' }
    ].map(it => `<div class="pk-kpi" data-tone="${it.tone}"><span class="pk-kpi-label">${it.label}</span><span class="pk-kpi-val">${it.value}</span></div>`).join('');

    return {
      svgL: P.svgFrame(WL, HL, `2D LASSO trajectories of ISTA and FISTA for lambda=${P.fmt(lam, 2)}.`, svgL, defsL),
      svgR: P.svgFrame(WR, HR, `Log suboptimality of ISTA vs FISTA on 2D LASSO for lambda=${P.fmt(lam, 2)}.`, svgR, defsR),
      subL: `λ = ${P.fmt(lam, 2)} · ${sparseTag}`,
      kpiInner,
      outL: `λ = ${P.fmt(lam, 2)}`,
      activePresets: istaPresets.map(v => Math.abs(lam - v) < 0.08)
    };
  }

  function renderIsta(paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildIstaParts(istaState.lam);
    const controls = P.controlsHTML({
      paper,
      sliders: [{ name: 'lam', label: 'ℓ₁ penalty λ', min: 0.0, max: 1.8, step: 0.05, value: istaState.lam, display: parts.outL }],
      presets: [
        { label: 'LS λ=0', active: parts.activePresets[0] },
        { label: 'Sparse λ=0.8', active: parts.activePresets[1] },
        { label: 'Strong λ=1.5', active: parts.activePresets[2] }
      ]
    });
    const dock = paper
      ? `<div class="pk-kpis pk-kpis-row" data-slot="kpis">${parts.kpiInner}</div>`
      : `<div class="pk-dock">${controls}<div class="pk-kpis" data-slot="kpis">${parts.kpiInner}</div></div>`;
    return `<div class="pk-card" data-fig="lasso-ista-fista">
      <div class="pk-header">
        <span class="pk-title">2D LASSO · Exact Sparsity on w₂ = 0 ↔ ISTA O(1/K) vs. FISTA O(1/K²)</span>
        ${P.legendHTML([
          { kind: 'line', color: C.maroon, label: 'ISTA' },
          { kind: 'line', color: C.teal, label: 'FISTA' },
          { kind: 'dot', color: C.orange, label: 'Unreg. LS' }
        ])}
      </div>
      <div class="pk-dual">
        <div class="pk-pane">
          <div class="pk-pane-title"><span>2D Parameter Space</span><span class="pk-pane-sub" data-slot="subL">${parts.subL}</span></div>
          <div class="pk-stage" data-slot="svgL">${parts.svgL}</div>
        </div>
        <div class="pk-pane">
          <div class="pk-pane-title"><span>Composite Gap (Log Scale)</span><span class="pk-pane-sub">O(1/K) vs. O(1/K²)</span></div>
          <div class="pk-stage" data-slot="svgR">${parts.svgR}</div>
        </div>
      </div>
      ${dock}
    </div>`;
  }

  function updateIsta(el, syncInputs) {
    const parts = buildIstaParts(istaState.lam);
    const sL = el.querySelector('[data-slot="svgL"]'), sR = el.querySelector('[data-slot="svgR"]');
    const subL = el.querySelector('[data-slot="subL"]'), kpis = el.querySelector('[data-slot="kpis"]'), out = el.querySelector('[data-out="lam"]');
    if (sL) sL.innerHTML = parts.svgL;
    if (sR) sR.innerHTML = parts.svgR;
    if (subL) subL.textContent = parts.subL;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    if (out) out.textContent = parts.outL;
    if (syncInputs) {
      const inp = el.querySelector('input[data-param="lam"]');
      if (inp) inp.value = String(istaState.lam);
    }
    el.querySelectorAll('[data-preset]').forEach((b, i) => b.setAttribute('aria-pressed', parts.activePresets[i] ? 'true' : 'false'));
  }

  // -------------------------------------------------------------------------
  // 3. 3-Feature LASSO Regularization Path vs. Ridge
  // -------------------------------------------------------------------------
  const pathPresets = [0.0, 0.85, 1.80];
  const pathState = { lam: 0.85 };

  // Precompute 57 exact points on lambda in [0, 2.8]
  const A3 = [[1.0, 0.25, 0.10], [0.25, 1.0, 0.15], [0.10, 0.15, 1.0]];
  const c3 = [2.6, 1.7, 0.95];

  function solveLasso3(lam) {
    let w = [0, 0, 0];
    for (let it = 0; it < 260; it++) {
      const g0 = A3[0][0] * w[0] + A3[0][1] * w[1] + A3[0][2] * w[2] - c3[0];
      const g1 = A3[1][0] * w[0] + A3[1][1] * w[1] + A3[1][2] * w[2] - c3[1];
      const g2 = A3[2][0] * w[0] + A3[2][1] * w[1] + A3[2][2] * w[2] - c3[2];
      w = [soft(w[0] - 0.5 * g0, 0.5 * lam), soft(w[1] - 0.5 * g1, 0.5 * lam), soft(w[2] - 0.5 * g2, 0.5 * lam)];
    }
    return w;
  }

  function solveRidge3(lam) {
    // Exact 3x3 Gaussian elimination for (A3 + lam*I) w = c3
    const M = [
      [A3[0][0] + lam, A3[0][1], A3[0][2], c3[0]],
      [A3[1][0], A3[1][1] + lam, A3[1][2], c3[1]],
      [A3[2][0], A3[2][1], A3[2][2] + lam, c3[2]]
    ];
    for (let i = 0; i < 3; i++) {
      const piv = M[i][i];
      for (let j = i; j < 4; j++) M[i][j] /= piv;
      for (let r = 0; r < 3; r++) {
        if (r === i) continue;
        const f = M[r][i];
        for (let j = i; j < 4; j++) M[r][j] -= f * M[i][j];
      }
    }
    return [M[0][3], M[1][3], M[2][3]];
  }

  const PATH_GRID = [];
  for (let i = 0; i <= 56; i++) {
    const l = (2.8 * i) / 56;
    PATH_GRID.push({ lam: l, lasso: solveLasso3(l), ridge: solveRidge3(l) });
  }

  function buildPathParts(lam) {
    const P = window.isePlot, C = P.C;
    const curL = solveLasso3(lam);
    const active = curL.filter(v => Math.abs(v) > 1e-4).length;

    const W = 560, H = 280;
    const X = P.scale(0, 2.8, 54, W - 14);
    const Y = P.scale(-0.1, 2.6, H - 38, 14);
    const defs =
      P.arrowDef('l12-rax', C.axis) +
      `<clipPath id="l12-rclip"><rect x="54" y="14" width="${W - 68}" height="${H - 52}"/></clipPath>`;
    let svg = `<rect x="54" y="14" width="${W - 68}" height="${H - 52}" fill="#ffffff"/>`;
    svg += P.axes({
      xScale: X, yScale: Y, xDomain: [0, 2.8], yDomain: [-0.1, 2.6],
      xTicks: [0, 0.5, 1.0, 1.5, 2.0, 2.5], yTicks: [0, 0.5, 1.0, 1.5, 2.0, 2.5],
      xLabel: 'Regularization λ   (λₘₐₓ = 2.6)', yLabel: 'Optimal weight wⱼ⋆(λ)',
      xTickFmt: v => P.fmt(v, 1), yTickFmt: v => P.fmt(v, 1),
      arrowId: 'l12-rax', zeroAxes: true
    });

    const cols = [C.maroon, C.teal, C.orangeDeep];
    svg += '<g clip-path="url(#l12-rclip)">';
    // lambda_max = 2.6 marker
    svg += `<line x1="${X(2.6).toFixed(1)}" y1="${Y(-0.1).toFixed(1)}" x2="${X(2.6).toFixed(1)}" y2="${Y(2.55).toFixed(1)}" stroke="${C.slate}" stroke-opacity="0.45" stroke-width="1.2" stroke-dasharray="3 3"/>`;
    svg += `<text x="${(X(2.6) - 5).toFixed(1)}" y="${(Y(2.38)).toFixed(1)}" fill="${C.slate}" font-size="10.5" font-weight="600" text-anchor="end">λₘₐₓ = 2.6</text>`;

    // Faint dashed Ridge paths + solid LASSO paths
    for (let j = 0; j < 3; j++) {
      svg += `<polyline points="${PATH_GRID.map(pt => `${X(pt.lam).toFixed(1)},${Y(pt.ridge[j]).toFixed(1)}`).join(' ')}" fill="none" stroke="${cols[j]}" stroke-opacity="0.38" stroke-width="1.6" stroke-dasharray="4 3"/>`;
      svg += `<polyline points="${PATH_GRID.map(pt => `${X(pt.lam).toFixed(1)},${Y(pt.lasso[j]).toFixed(1)}`).join(' ')}" fill="none" stroke="${cols[j]}" stroke-width="2.6"/>`;
    }

    // Vertical cursor at current lambda
    svg += `<line x1="${X(lam).toFixed(1)}" y1="${Y(-0.1).toFixed(1)}" x2="${X(lam).toFixed(1)}" y2="${Y(2.55).toFixed(1)}" stroke="${C.ink}" stroke-opacity="0.65" stroke-width="1.5"/>`;
    for (let j = 0; j < 3; j++) {
      svg += `<circle cx="${X(lam).toFixed(1)}" cy="${Y(curL[j]).toFixed(1)}" r="4.5" fill="${cols[j]}" stroke="#fff" stroke-width="1.4"/>`;
    }
    svg += '</g>';

    const fmtW = v => Math.abs(v) < 1e-4 ? '0 (off)' : P.fmt(v, 2);
    const kpiInner = [
      { label: 'Active Features', value: `${active} / 3`, tone: active < 3 ? 'ok' : 'blue' },
      { label: 'LASSO (w₁, w₂)', value: `${fmtW(curL[0])}, ${fmtW(curL[1])}`, tone: 'maroon' },
      { label: 'LASSO w₃', value: fmtW(curL[2]), tone: Math.abs(curL[2]) < 1e-4 ? 'teal' : 'blue' }
    ].map(it => `<div class="pk-kpi" data-tone="${it.tone}"><span class="pk-kpi-label">${it.label}</span><span class="pk-kpi-val">${it.value}</span></div>`).join('');

    return {
      svg: P.svgFrame(W, H, `3-feature LASSO vs Ridge regularization path evaluated at lambda=${P.fmt(lam, 2)}.`, svg, defs),
      kpiInner,
      outL: `λ = ${P.fmt(lam, 2)}`,
      activePresets: pathPresets.map(v => Math.abs(lam - v) < 0.08)
    };
  }

  function renderPath(paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildPathParts(pathState.lam);
    const controls = P.controlsHTML({
      paper,
      sliders: [{ name: 'lam', label: 'Regularization λ', min: 0.0, max: 2.8, step: 0.05, value: pathState.lam, display: parts.outL }],
      presets: [
        { label: 'Dense λ=0', active: parts.activePresets[0] },
        { label: '2 Active λ=0.85', active: parts.activePresets[1] },
        { label: '1 Active λ=1.8', active: parts.activePresets[2] }
      ]
    });
    return `<div class="pk-card" data-fig="lasso-reg-path">
      <div class="pk-header">
        <span class="pk-title">Regularization Path · Solid = LASSO (Exact Zeros) · Dashed = Ridge (Never Zero)</span>
        ${P.legendHTML([
          { kind: 'line', color: C.maroon, label: 'w₁⋆' },
          { kind: 'line', color: C.teal, label: 'w₂⋆' },
          { kind: 'line', color: C.orangeDeep, label: 'w₃⋆' }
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

  function updatePath(el, syncInputs) {
    const parts = buildPathParts(pathState.lam);
    const svg = el.querySelector('[data-slot="svg"]'), kpis = el.querySelector('[data-slot="kpis"]'), out = el.querySelector('[data-out="lam"]');
    if (svg) svg.innerHTML = parts.svg;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    if (out) out.textContent = parts.outL;
    if (syncInputs) {
      const inp = el.querySelector('input[data-param="lam"]');
      if (inp) inp.value = String(pathState.lam);
    }
    el.querySelectorAll('[data-preset]').forEach((b, i) => b.setAttribute('aria-pressed', parts.activePresets[i] ? 'true' : 'false'));
  }

  function html(p, paper = false) {
    switch (p.figure) {
      case 'prox-unification': return renderProx(paper);
      case 'lasso-ista-fista': return renderIsta(paper);
      case 'lasso-reg-path': return renderPath(paper);
      default: return '';
    }
  }

  function mount(el, p) {
    if (p.figure === 'prox-unification') {
      el.querySelectorAll('input[data-param]').forEach(inp => {
        inp.oninput = () => { proxState[inp.dataset.param] = inp.valueAsNumber; updateProx(el, false); };
      });
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => {
          const pr = proxPresets[Number(btn.dataset.preset)];
          proxState.z = pr.z; proxState.tau = pr.tau;
          updateProx(el, true);
        };
      });
    } else if (p.figure === 'lasso-ista-fista') {
      const inp = el.querySelector('input[data-param="lam"]');
      if (inp) inp.oninput = () => { istaState.lam = inp.valueAsNumber; updateIsta(el, false); };
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => { istaState.lam = istaPresets[Number(btn.dataset.preset)]; updateIsta(el, true); };
      });
    } else if (p.figure === 'lasso-reg-path') {
      const inp = el.querySelector('input[data-param="lam"]');
      if (inp) inp.oninput = () => { pathState.lam = inp.valueAsNumber; updatePath(el, false); };
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => { pathState.lam = pathPresets[Number(btn.dataset.preset)]; updatePath(el, true); };
      });
    }
  }

  window.iseFigures['12'] = { html, mount };
})();
