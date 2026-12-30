// Publication-grade interactive visualizations for ISE 5406 Lecture 11.
// All CG, AGD, GD, and flop-scaling trajectories are computed live;
// all controls stay mounted across updates (in-place DOM patching only).
(() => {
  'use strict';
  window.iseFigures = window.iseFigures || {};

  // -------------------------------------------------------------------------
  // 1. Exact-LS GD Zigzag vs. 2-Step Linear CG on 2D Ellipse (1:1 aspect)
  // -------------------------------------------------------------------------
  const c2dPresets = [2.0, 10.0, 22.0];
  const c2dState = { kappa: 10.0 };

  function buildC2dParts(kappa) {
    const P = window.isePlot, C = P.C;
    const w0 = [2.2, 0.56];
    const fVal = (a, b) => 0.5 * (a * a + kappa * b * b);

    // Exact-LS GD (16 steps)
    let gx = w0[0], gy = w0[1];
    const gdPts = [[gx, gy]];
    for (let k = 0; k < 16; k++) {
      const g1 = gx, g2 = kappa * gy;
      const denom = g1 * g1 + kappa * g2 * g2;
      if (denom < 1e-18) break;
      const alpha = (g1 * g1 + g2 * g2) / denom;
      gx -= alpha * g1;
      gy -= alpha * g2;
      gdPts.push([gx, gy]);
    }

    // Linear CG (exact 2 steps!)
    let cx = w0[0], cy = w0[1];
    let r1 = cx, r2 = kappa * cy;
    let p1 = -r1, p2 = -r2;
    const cgPts = [[cx, cy]];
    const p0Vec = [p1, p2];
    let p1Vec = [0, 0];
    for (let k = 0; k < 2; k++) {
      const Qp1 = p1, Qp2 = kappa * p2;
      const rr = r1 * r1 + r2 * r2;
      const pQp = p1 * Qp1 + p2 * Qp2;
      if (pQp < 1e-18) break;
      const alpha = rr / pQp;
      cx += alpha * p1;
      cy += alpha * p2;
      cgPts.push([cx, cy]);
      const nr1 = r1 + alpha * Qp1, nr2 = r2 + alpha * Qp2;
      const beta = (nr1 * nr1 + nr2 * nr2) / rr;
      p1 = -nr1 + beta * p1;
      p2 = -nr2 + beta * p2;
      if (k === 0) p1Vec = [p1, p2];
      r1 = nr1; r2 = nr2;
    }
    const conjCheck = p0Vec[0] * p1Vec[0] + kappa * p0Vec[1] * p1Vec[1];
    const gdEnd = fVal(gdPts[gdPts.length - 1][0], gdPts[gdPts.length - 1][1]);
    const cgEnd = fVal(cgPts[cgPts.length - 1][0], cgPts[cgPts.length - 1][1]);

    // Exact 1:1 plot in W=560, H=280 -> inner 492x228 (ratio 2.158) -> x [-0.45, 2.55] (span 3.0), y [-0.695, 0.695] (span 1.39)
    const W = 560, H = 280;
    const X = P.scale(-0.45, 2.55, 54, W - 14);
    const Y = P.scale(-0.695, 0.695, H - 38, 14);
    const defs =
      P.arrowDef('l11-cax', C.axis) +
      `<clipPath id="l11-cclip"><rect x="54" y="14" width="${W - 68}" height="${H - 52}"/></clipPath>`;

    let svg = `<rect x="54" y="14" width="${W - 68}" height="${H - 52}" fill="#ffffff"/>`;
    svg += P.axes({
      xScale: X, yScale: Y, xDomain: [-0.45, 2.55], yDomain: [-0.695, 0.695],
      xTicks: [0, 0.5, 1, 1.5, 2], yTicks: [-0.5, 0, 0.5],
      xLabel: 'w₁', yLabel: 'w₂',
      xTickFmt: v => P.fmt(v, 1), yTickFmt: v => P.fmt(v, 1),
      arrowId: 'l11-cax', zeroAxes: true
    });

    svg += '<g clip-path="url(#l11-cclip)">';
    for (const lv of [0.12, 0.45, 1.2, 2.6, 4.8]) {
      const rx = X(Math.sqrt(2 * lv)) - X(0);
      const ry = Y(0) - Y(Math.sqrt((2 * lv) / kappa));
      svg += `<ellipse cx="${X(0).toFixed(1)}" cy="${Y(0).toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="none" stroke="${C.maroon}" stroke-opacity="0.28" stroke-width="1.2"/>`;
    }
    // GD zigzag path
    svg += `<polyline points="${gdPts.map(([a, b]) => `${X(a).toFixed(1)},${Y(b).toFixed(1)}`).join(' ')}" fill="none" stroke="${C.maroon}" stroke-width="2.0" stroke-opacity="0.88"/>`;
    for (let k = 1; k < Math.min(gdPts.length, 8); k++) {
      svg += `<circle cx="${X(gdPts[k][0]).toFixed(1)}" cy="${Y(gdPts[k][1]).toFixed(1)}" r="2.7" fill="${C.maroon}"/>`;
    }
    // CG 2-step path
    svg += `<polyline points="${cgPts.map(([a, b]) => `${X(a).toFixed(1)},${Y(b).toFixed(1)}`).join(' ')}" fill="none" stroke="${C.teal}" stroke-width="2.8"/>`;
    for (let k = 0; k < cgPts.length; k++) {
      const col = k === 0 ? C.orange : (k === cgPts.length - 1 ? C.teal : C.teal);
      svg += `<circle cx="${X(cgPts[k][0]).toFixed(1)}" cy="${Y(cgPts[k][1]).toFixed(1)}" r="${k === 0 ? 4.8 : 4.5}" fill="${col}" stroke="#fff" stroke-width="1.5"/>`;
    }
    // Clean labels away from crowded points
    svg += `<text x="${(X(w0[0]) + 8).toFixed(1)}" y="${(Y(w0[1]) - 8).toFixed(1)}" fill="${C.orangeDeep}" font-size="11.5" font-weight="700">w₀</text>`;
    if (cgPts.length > 1) {
      svg += `<text x="${(X(cgPts[1][0]) + 8).toFixed(1)}" y="${(Y(cgPts[1][1]) + 15).toFixed(1)}" fill="${C.teal}" font-size="11.5" font-weight="700">w₁ (Step 1)</text>`;
    }
    svg += `<text x="${(X(0) - 8).toFixed(1)}" y="${(Y(0) - 10).toFixed(1)}" fill="${C.teal}" font-size="11.5" font-weight="700" text-anchor="end">w₂ = w⋆</text>`;
    svg += '</g>';

    const kpiInner = [
      { label: 'p₀ᵀ Q p₁', value: P.fmt(conjCheck, 3), tone: 'teal' },
      { label: 'CG f(w₂)', value: cgEnd < 1e-10 ? '0.000' : P.fmt(cgEnd, 4), tone: 'ok' },
      { label: 'GD f(w₁₆)', value: gdEnd < 1e-4 ? '<1e−4' : P.fmt(gdEnd, 3), tone: gdEnd > 0.05 ? 'warn' : 'maroon' }
    ].map(it => `<div class="pk-kpi" data-tone="${it.tone}"><span class="pk-kpi-label">${it.label}</span><span class="pk-kpi-val">${it.value}</span></div>`).join('');

    return {
      svg: P.svgFrame(W, H, `2D ellipse comparison of exact-LS GD zigzagging vs. 2-step CG for kappa=${P.fmt(kappa, 1)}.`, svg, defs),
      kpiInner,
      outK: `κ = ${P.fmt(kappa, 1)}`,
      activePresets: c2dPresets.map(v => Math.abs(kappa - v) < 0.8)
    };
  }

  function renderC2d(paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildC2dParts(c2dState.kappa);
    const controls = P.controlsHTML({
      paper,
      sliders: [{ name: 'kappa', label: 'Condition number κ = λ₂/λ₁', min: 1.5, max: 25.0, step: 0.5, value: c2dState.kappa, display: parts.outK }],
      presets: [
        { label: 'Round κ=2', active: parts.activePresets[0] },
        { label: 'Ellipse κ=10', active: parts.activePresets[1] },
        { label: 'Narrow κ=22', active: parts.activePresets[2] }
      ]
    });
    return `<div class="pk-card" data-fig="conjugate-2d">
      <div class="pk-header">
        <span class="pk-title">2D SPD Quadratic · Exact-LS GD (16 Steps) vs. Conjugate Gradient (Exact in 2!)</span>
        ${P.legendHTML([
          { kind: 'line', color: C.maroon, label: 'Exact-LS GD' },
          { kind: 'line', color: C.teal, label: 'Linear CG (2 steps)' }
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

  function updateC2d(el, syncInputs) {
    const parts = buildC2dParts(c2dState.kappa);
    const svg = el.querySelector('[data-slot="svg"]'), kpis = el.querySelector('[data-slot="kpis"]'), out = el.querySelector('[data-out="kappa"]');
    if (svg) svg.innerHTML = parts.svg;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    if (out) out.textContent = parts.outK;
    if (syncInputs) {
      const inp = el.querySelector('input[data-param="kappa"]');
      if (inp) inp.value = String(c2dState.kappa);
    }
    el.querySelectorAll('[data-preset]').forEach((b, i) => b.setAttribute('aria-pressed', parts.activePresets[i] ? 'true' : 'false'));
  }

  // -------------------------------------------------------------------------
  // 2. 12D Quadratic: GD vs. Nesterov AGD vs. CG (Spread vs. Clustered Spectrum)
  // -------------------------------------------------------------------------
  const subPresets = [
    { kappa: 20, clustered: false },
    { kappa: 80, clustered: false },
    { kappa: 80, clustered: true }
  ];
  const subState = { kappa: 80, clustered: false };

  function buildSubParts(kappa, clustered) {
    const P = window.isePlot, C = P.C;
    const d = 12, K = 18;
    const eigs = [];
    if (!clustered) {
      for (let i = 0; i < d; i++) eigs.push(1 + ((kappa - 1) * i) / (d - 1));
    } else {
      const mid = Math.sqrt(kappa);
      const base = [1.0, mid, kappa];
      const off = [-0.015, -0.005, 0.005, 0.015];
      for (let g = 0; g < 3; g++) {
        for (let j = 0; j < 4; j++) {
          eigs.push(Math.max(1.0, base[g] * (1 + off[j])));
        }
      }
    }
    const L = Math.max(...eigs), mu = Math.min(...eigs);
    const kap = L / mu;
    const w0 = Array(d).fill(1.0);
    const energy = w => Math.sqrt(w.reduce((s, wi, i) => s + eigs[i] * wi * wi, 0));
    const e0 = energy(w0);

    // GD (eta = 1/L)
    let wg = w0.slice();
    const eg = [1.0];
    for (let k = 0; k < K; k++) {
      wg = wg.map((wi, i) => wi - (1 / L) * eigs[i] * wi);
      eg.push(energy(wg) / e0);
    }

    // Nesterov AGD
    const sq = Math.sqrt(kap);
    const betaA = (sq - 1) / (sq + 1);
    let wa = w0.slice(), ya = w0.slice();
    const ea = [1.0];
    for (let k = 0; k < K; k++) {
      const ny = wa.map((wi, i) => wi - (1 / L) * eigs[i] * wi);
      wa = ny.map((ni, i) => ni + betaA * (ni - ya[i]));
      ya = ny;
      ea.push(energy(ya) / e0);
    }

    // Linear CG
    let wc = w0.slice();
    let r = wc.map((wi, i) => eigs[i] * wi);
    let p = r.map(ri => -ri);
    const ec = [1.0];
    for (let k = 0; k < K; k++) {
      const rr = r.reduce((s, ri) => s + ri * ri, 0);
      if (rr < 1e-26) { ec.push(1e-13); continue; }
      const Qp = p.map((pi, i) => eigs[i] * pi);
      const pQp = p.reduce((s, pi, i) => s + pi * Qp[i], 0);
      const alpha = rr / pQp;
      wc = wc.map((wi, i) => wi + alpha * p[i]);
      const nr = r.map((ri, i) => ri + alpha * Qp[i]);
      const nrr = nr.reduce((s, ri) => s + ri * ri, 0);
      const beta = nrr / rr;
      p = nr.map((nri, i) => -nri + beta * p[i]);
      r = nr;
      ec.push(Math.max(1e-13, energy(wc) / e0));
    }

    // Chebyshev upper bound: 2 * ((sqrt(kap)-1)/(sqrt(kap)+1))^k
    const eb = [];
    for (let k = 0; k <= K; k++) eb.push(Math.min(2.0, 2 * Math.pow(betaA, k)));

    const W = 560, H = 280;
    const X = P.scale(0, K, 54, W - 14);
    const Y = P.scale(-12, 0.6, H - 38, 14);
    const defs =
      P.arrowDef('l11-sax', C.axis) +
      `<clipPath id="l11-sclip"><rect x="54" y="14" width="${W - 68}" height="${H - 52}"/></clipPath>`;
    let svg = `<rect x="54" y="14" width="${W - 68}" height="${H - 52}" fill="#ffffff"/>`;
    svg += P.axes({
      xScale: X, yScale: Y, xDomain: [0, K], yDomain: [-12, 0.6],
      xTicks: [0, 3, 6, 9, 12, 15, 18], yTicks: [-12, -9, -6, -3, 0],
      xLabel: 'Iteration k  (dimension d = 12)', yLabel: 'log₁₀ (‖eₖ‖ / ‖e₀‖)',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 0),
      arrowId: 'l11-sax'
    });
    const toLog = v => Math.max(-12.2, Math.log10(Math.max(1e-13, v)));
    svg += '<g clip-path="url(#l11-sclip)">';
    // Vertical line at k = d = 12
    svg += `<line x1="${X(12).toFixed(1)}" y1="${Y(-12).toFixed(1)}" x2="${X(12).toFixed(1)}" y2="${Y(0.5).toFixed(1)}" stroke="${C.teal}" stroke-opacity="0.35" stroke-width="1.3" stroke-dasharray="3 3"/>`;
    svg += `<text x="${(X(12) + 5).toFixed(1)}" y="${(Y(0.1)).toFixed(1)}" fill="${C.teal}" font-size="11" font-weight="600">k = d = 12</text>`;

    svg += `<polyline points="${eb.map((v, k) => `${X(k).toFixed(1)},${Y(toLog(v)).toFixed(1)}`).join(' ')}" fill="none" stroke="${C.slate}" stroke-opacity="0.55" stroke-width="1.5" stroke-dasharray="3 3"/>`;
    svg += `<polyline points="${eg.map((v, k) => `${X(k).toFixed(1)},${Y(toLog(v)).toFixed(1)}`).join(' ')}" fill="none" stroke="${C.maroon}" stroke-width="2.1"/>`;
    svg += `<polyline points="${ea.map((v, k) => `${X(k).toFixed(1)},${Y(toLog(v)).toFixed(1)}`).join(' ')}" fill="none" stroke="${C.orangeDeep}" stroke-width="2.1" stroke-dasharray="5 3"/>`;
    svg += `<polyline points="${ec.map((v, k) => `${X(k).toFixed(1)},${Y(toLog(v)).toFixed(1)}`).join(' ')}" fill="none" stroke="${C.teal}" stroke-width="2.6"/>`;
    for (let k = 0; k <= K; k += 2) {
      svg += `<circle cx="${X(k).toFixed(1)}" cy="${Y(toLog(ec[k])).toFixed(1)}" r="3.0" fill="${C.teal}" stroke="#fff" stroke-width="1"/>`;
    }
    svg += '</g>';

    const cgHit = ec.findIndex(v => v < 1e-6);
    const agHit = ea.findIndex(v => v < 1e-6);
    const kpiInner = [
      { label: 'Spectrum', value: clustered ? '3 Clusters' : 'Spread (12)', tone: clustered ? 'ok' : 'blue' },
      { label: 'CG to 10⁻⁶', value: cgHit < 0 ? '>18' : `${cgHit} steps`, tone: 'teal' },
      { label: 'AGD to 10⁻⁶', value: agHit < 0 ? '>18' : `${agHit} steps`, tone: 'maroon' }
    ].map(it => `<div class="pk-kpi" data-tone="${it.tone}"><span class="pk-kpi-label">${it.label}</span><span class="pk-kpi-val">${it.value}</span></div>`).join('');

    return {
      svg: P.svgFrame(W, H, `Convergence of GD, Nesterov AGD, and CG on a 12D quadratic with kappa=${kappa}.`, svg, defs),
      kpiInner,
      outK: `κ = ${P.fmt(kappa, 0)}`,
      activePresets: subPresets.map(pr => pr.clustered === clustered && Math.abs(pr.kappa - kappa) < 4)
    };
  }

  function renderSub(paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildSubParts(subState.kappa, subState.clustered);
    const controls = P.controlsHTML({
      paper,
      sliders: [{ name: 'kappa', label: 'Condition number κ = L/μ', min: 5, max: 100, step: 5, value: subState.kappa, display: parts.outK }],
      presets: [
        { label: 'Spread κ=20', active: parts.activePresets[0] },
        { label: 'Spread κ=80', active: parts.activePresets[1] },
        { label: '3 Clusters κ=80', active: parts.activePresets[2] }
      ]
    });
    return `<div class="pk-card" data-fig="cg-subspace-opt">
      <div class="pk-header">
        <span class="pk-title">12D SPD Quadratic · GD vs. Nesterov AGD vs. CG (Chebyshev &amp; Clusters)</span>
        ${P.legendHTML([
          { kind: 'line', color: C.maroon, label: 'GD (1/L)' },
          { kind: 'dash', color: C.orangeDeep, label: 'Nesterov AGD' },
          { kind: 'line', color: C.teal, label: 'Linear CG' },
          { kind: 'dash', color: C.slate, label: 'Chebyshev bound' }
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

  function updateSub(el, syncInputs) {
    const parts = buildSubParts(subState.kappa, subState.clustered);
    const svg = el.querySelector('[data-slot="svg"]'), kpis = el.querySelector('[data-slot="kpis"]'), out = el.querySelector('[data-out="kappa"]');
    if (svg) svg.innerHTML = parts.svg;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    if (out) out.textContent = parts.outK;
    if (syncInputs) {
      const inp = el.querySelector('input[data-param="kappa"]');
      if (inp) inp.value = String(subState.kappa);
    }
    el.querySelectorAll('[data-preset]').forEach((b, i) => b.setAttribute('aria-pressed', parts.activePresets[i] ? 'true' : 'false'));
  }

  // -------------------------------------------------------------------------
  // 3. Flop Scaling vs. Dimension d: Cholesky vs. Dense BFGS vs. Sparse GD vs. CG
  // -------------------------------------------------------------------------
  const costPresets = [16, 100, 400];
  const costState = { kappa: 100 };

  function buildCostParts(kappa) {
    const P = window.isePlot, C = P.C;
    const eps = 1e-6;
    const lnEps = Math.log(1 / eps);
    const ln2Eps = Math.log(2 / eps);

    // Flop models for sparse SPD system with nnz = 10*d
    const cholF = d => (d * d * d) / 3;
    const cgF = d => Math.min(d, 0.5 * Math.sqrt(kappa) * ln2Eps) * (20 * d);
    const gdF = d => (kappa * lnEps) * (20 * d);
    const bfgsF = d => Math.min(d, 1.5 * Math.sqrt(kappa) * lnEps) * (4 * d * d);

    const W = 560, H = 280;
    const X = P.scale(1, 4, 62, W - 14);     // log10(d) in [1, 4] -> d in [10, 10^4]
    const Y = P.scale(2, 12, H - 38, 14);    // log10(flops) in [2, 12]
    const defs =
      P.arrowDef('l11-fax', C.axis) +
      `<clipPath id="l11-fclip"><rect x="62" y="14" width="${W - 76}" height="${H - 52}"/></clipPath>`;
    let svg = `<rect x="62" y="14" width="${W - 76}" height="${H - 52}" fill="#ffffff"/>`;
    svg += P.axes({
      xScale: X, yScale: Y, xDomain: [1, 4], yDomain: [2, 12],
      xTicks: [1, 2, 3, 4], yTicks: [2, 4, 6, 8, 10, 12],
      xLabel: 'Dimension d (log scale)', yLabel: 'Flops (ε = 10⁻⁶)',
      xTickFmt: v => `10${v === 1 ? '¹' : v === 2 ? '²' : v === 3 ? '³' : '⁴'}`,
      yTickFmt: v => `10${v === 2 ? '²' : v === 4 ? '⁴' : v === 6 ? '⁶' : v === 8 ? '⁸' : v === 10 ? '¹⁰' : '¹²'}`,
      arrowId: 'l11-fax'
    });

    const mkPath = fn => {
      const pts = [];
      for (let i = 0; i <= 80; i++) {
        const ld = 1 + (3 * i) / 80;
        const lf = Math.log10(Math.max(1, fn(Math.pow(10, ld))));
        pts.push(`${X(ld).toFixed(1)},${Y(lf).toFixed(1)}`);
      }
      return pts.join(' ');
    };

    svg += '<g clip-path="url(#l11-fclip)">';
    svg += `<polyline points="${mkPath(cholF)}" fill="none" stroke="${C.slate}" stroke-width="2.2"/>`;
    svg += `<polyline points="${mkPath(bfgsF)}" fill="none" stroke="${C.orangeDeep}" stroke-width="2.0" stroke-dasharray="5 3"/>`;
    svg += `<polyline points="${mkPath(gdF)}" fill="none" stroke="${C.maroon}" stroke-width="2.1"/>`;
    svg += `<polyline points="${mkPath(cgF)}" fill="none" stroke="${C.teal}" stroke-width="2.8"/>`;

    // Mark d = 10^4 speedup arrow/dots
    const yChol4 = Y(Math.log10(cholF(1e4)));
    const yCg4 = Y(Math.log10(cgF(1e4)));
    svg += `<circle cx="${X(4).toFixed(1)}" cy="${yChol4.toFixed(1)}" r="4.0" fill="${C.slate}" stroke="#fff" stroke-width="1.2"/>`;
    svg += `<circle cx="${X(4).toFixed(1)}" cy="${yCg4.toFixed(1)}" r="4.4" fill="${C.teal}" stroke="#fff" stroke-width="1.4"/>`;
    svg += '</g>';

    const ratioChol = cholF(1e4) / cgF(1e4);
    const ratioGd = gdF(1e4) / cgF(1e4);
    const cgSteps = Math.round(0.5 * Math.sqrt(kappa) * ln2Eps);
    const kpiInner = [
      { label: 'CG Steps (10⁻⁶)', value: `~${cgSteps}`, tone: 'teal' },
      { label: 'vs. Cholesky (10⁴)', value: `${Math.round(ratioChol).toLocaleString()}× faster`, tone: 'ok' },
      { label: 'vs. Sparse GD', value: `${P.fmt(ratioGd, 1)}× faster`, tone: 'blue' }
    ].map(it => `<div class="pk-kpi" data-tone="${it.tone}"><span class="pk-kpi-label">${it.label}</span><span class="pk-kpi-val">${it.value}</span></div>`).join('');

    return {
      svg: P.svgFrame(W, H, `Flop scaling comparison of Cholesky, BFGS, GD, and CG for kappa=${kappa}.`, svg, defs),
      kpiInner,
      outK: `κ = ${P.fmt(kappa, 0)}`,
      activePresets: costPresets.map(v => Math.abs(kappa - v) < 12)
    };
  }

  function renderCost(paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildCostParts(costState.kappa);
    const controls = P.controlsHTML({
      paper,
      sliders: [{ name: 'kappa', label: 'Condition number κ', min: 10, max: 500, step: 10, value: costState.kappa, display: parts.outK }],
      presets: [
        { label: 'Easy κ=16', active: parts.activePresets[0] },
        { label: 'Medium κ=100', active: parts.activePresets[1] },
        { label: 'Hard κ=400', active: parts.activePresets[2] }
      ]
    });
    return `<div class="pk-card" data-fig="cg-cost-scaling">
      <div class="pk-header">
        <span class="pk-title">Sparse SPD Flop Budget (nnz = 10d) · Why Matrix-Free CG Wins at Scale</span>
        ${P.legendHTML([
          { kind: 'line', color: C.slate, label: 'Cholesky (d³/3)' },
          { kind: 'dash', color: C.orangeDeep, label: 'Dense BFGS' },
          { kind: 'line', color: C.maroon, label: 'Sparse GD' },
          { kind: 'line', color: C.teal, label: 'Sparse CG' }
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

  function updateCost(el, syncInputs) {
    const parts = buildCostParts(costState.kappa);
    const svg = el.querySelector('[data-slot="svg"]'), kpis = el.querySelector('[data-slot="kpis"]'), out = el.querySelector('[data-out="kappa"]');
    if (svg) svg.innerHTML = parts.svg;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    if (out) out.textContent = parts.outK;
    if (syncInputs) {
      const inp = el.querySelector('input[data-param="kappa"]');
      if (inp) inp.value = String(costState.kappa);
    }
    el.querySelectorAll('[data-preset]').forEach((b, i) => b.setAttribute('aria-pressed', parts.activePresets[i] ? 'true' : 'false'));
  }

  function html(p, paper = false) {
    switch (p.figure) {
      case 'conjugate-2d': return renderC2d(paper);
      case 'cg-subspace-opt': return renderSub(paper);
      case 'cg-cost-scaling': return renderCost(paper);
      default: return '';
    }
  }

  function mount(el, p) {
    if (p.figure === 'conjugate-2d') {
      const inp = el.querySelector('input[data-param="kappa"]');
      if (inp) inp.oninput = () => { c2dState.kappa = inp.valueAsNumber; updateC2d(el, false); };
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => { c2dState.kappa = c2dPresets[Number(btn.dataset.preset)]; updateC2d(el, true); };
      });
    } else if (p.figure === 'cg-subspace-opt') {
      const inp = el.querySelector('input[data-param="kappa"]');
      if (inp) inp.oninput = () => { subState.kappa = inp.valueAsNumber; updateSub(el, false); };
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => {
          const pr = subPresets[Number(btn.dataset.preset)];
          subState.kappa = pr.kappa;
          subState.clustered = pr.clustered;
          updateSub(el, true);
        };
      });
    } else if (p.figure === 'cg-cost-scaling') {
      const inp = el.querySelector('input[data-param="kappa"]');
      if (inp) inp.oninput = () => { costState.kappa = inp.valueAsNumber; updateCost(el, false); };
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => { costState.kappa = costPresets[Number(btn.dataset.preset)]; updateCost(el, true); };
      });
    }
  }

  window.iseFigures['11'] = { html, mount };
})();
