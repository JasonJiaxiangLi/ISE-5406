// Publication-grade interactive visualizations for ISE 5406 Lecture 8.
// All trajectories are mathematically computed in real time; controls stay mounted in place.
(() => {
  'use strict';
  window.iseFigures = window.iseFigures || {};

  // -------------------------------------------------------------------------
  // 1. Step-Size Stability Regimes on f(w) = w^2 (L = 2, 1/L = 0.5, 2/L = 1.0)
  // -------------------------------------------------------------------------
  const ssPresets = [0.22, 0.50, 0.86, 1.08];
  const ssState = { eta: 0.86 };

  function buildStepParts(eta) {
    const P = window.isePlot, C = P.C;
    const W = 560, H = 280;
    const padL = 52, padR = 16, padT = 16, padB = 38;
    const xmin = -2.4, xmax = 2.4, ymin = -0.15, ymax = 5.6;
    const X = P.scale(xmin, xmax, padL, W - padR);
    const Y = P.scale(ymin, ymax, H - padB, padT);

    const w0 = 1.5;
    const mult = 1 - 2 * eta;
    const pts = [w0];
    for (let k = 0; k < 8; k++) {
      const nxt = mult * pts[pts.length - 1];
      pts.push(nxt);
      if (Math.abs(nxt) > 3.2) break;
    }

    const defs = P.arrowDef('l08-sa', C.axis) +
      `<clipPath id="l08-sc"><rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4"/></clipPath>`;

    let body = `<rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4" fill="#fbfcfc" stroke="#dde5e6" stroke-width="1"/>`;
    body += P.axes({
      xScale: X, yScale: Y, xDomain: [xmin, xmax], yDomain: [ymin, ymax],
      xTicks: [-2, -1, 0, 1, 2], yTicks: [0, 1, 2, 3, 4, 5],
      xLabel: 'Iterate w', yLabel: 'f(w) = w²',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 0),
      arrowId: 'l08-sa', zeroAxes: true
    });

    const conv = Math.abs(mult) < 0.999;
    const exact = Math.abs(mult) < 0.015;
    const osc = mult < -0.015 && mult > -0.999;
    const col = conv ? C.teal : C.red;

    body += '<g clip-path="url(#l08-sc)">';
    body += `<path d="${P.curvePath(w => w * w, xmin, xmax, 160, X, Y, [-0.5, 6.2])}" fill="none" stroke="${C.maroon}" stroke-width="2.6"/>`;
    const poly = pts.map(w => `${X(w).toFixed(1)},${Y(w * w).toFixed(1)}`).join(' ');
    body += `<polyline points="${poly}" fill="none" stroke="${col}" stroke-width="2.1" stroke-linejoin="round"/>`;
    pts.forEach((w, i) => {
      if (Math.abs(w) <= xmax + 0.1 && w * w <= ymax + 0.2) {
        body += `<circle cx="${X(w).toFixed(1)}" cy="${Y(w * w).toFixed(1)}" r="${i === 0 ? 5.8 : 4.2}" fill="${i === 0 ? C.orange : col}" stroke="#fff" stroke-width="1.6"/>`;
      }
    });
    body += `<circle cx="${X(0).toFixed(1)}" cy="${Y(0).toFixed(1)}" r="4.6" fill="${C.maroon}" stroke="#fff" stroke-width="1.5"/>`;
    body += '</g>';

    const regime = exact ? 'Exact 1-Step ✓' : Math.abs(mult) >= 1.001 ? 'Diverges ✗' : Math.abs(mult) >= 0.999 ? 'Oscillates' : osc ? 'Damped Oscill.' : 'Monotone ✓';
    const rTone = exact || (conv && !osc) ? 'ok' : osc ? 'orange' : 'warn';
    const wLast = pts[pts.length - 1];
    const kpiInner = [
      { label: 'Step η (L = 2)', value: P.fmt(eta, 2), tone: 'maroon' },
      { label: 'Factor 1 − ηL', value: P.signed(mult, 2), tone: 'blue' },
      { label: 'Final |wₖ|', value: Math.abs(wLast) > 99 ? '>99' : P.fmt(Math.abs(wLast), 3), tone: conv ? 'teal' : 'warn' },
      { label: 'Regime', value: regime, tone: rTone }
    ].map(it => `<div class="pk-kpi" data-tone="${it.tone}"><span class="pk-kpi-label">${it.label}</span><span class="pk-kpi-val">${it.value}</span></div>`).join('');

    return {
      svg: P.svgFrame(W, H, `Gradient descent on f(w)=w^2 with step size eta=${P.fmt(eta, 2)} showing ${regime}.`, body, defs),
      kpiInner,
      outEta: `η = ${P.fmt(eta, 2)}`,
      activePresets: ssPresets.map(v => Math.abs(eta - v) < 0.025)
    };
  }

  function renderStep(paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildStepParts(ssState.eta);
    const controls = P.controlsHTML({
      paper,
      sliders: [{ name: 'eta', label: 'Learning rate η', min: 0.05, max: 1.14, step: 0.01, value: ssState.eta, display: parts.outEta }],
      presets: [
        { label: '0.22 (Mono)', active: parts.activePresets[0] },
        { label: '0.50 (1/L)', active: parts.activePresets[1] },
        { label: '0.86 (Osc)', active: parts.activePresets[2] },
        { label: '1.08 (>2/L)', active: parts.activePresets[3] }
      ]
    });
    return `<div class="pk-card" data-fig="step-size-1d">
      <div class="pk-header">
        <span class="pk-title">GD Stability · wₖ₊₁ = (1 − ηL)wₖ (L = 2, 2/L = 1.0)</span>
        ${P.legendHTML([
          { kind: 'line', color: C.maroon, label: 'f(w) = w²' },
          { kind: 'dot', color: C.orange, label: 'Start w₀ = 1.5' },
          { kind: 'line', color: C.teal, label: 'Convergent path' }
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

  function updateStep(el, syncInputs) {
    const parts = buildStepParts(ssState.eta);
    const svg = el.querySelector('[data-slot="svg"]'), kpis = el.querySelector('[data-slot="kpis"]'), out = el.querySelector('[data-out="eta"]');
    if (svg) svg.innerHTML = parts.svg;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    if (out) out.textContent = parts.outEta;
    if (syncInputs) {
      const inp = el.querySelector('input[data-param="eta"]');
      if (inp) inp.value = String(ssState.eta);
    }
    el.querySelectorAll('[data-preset]').forEach((b, i) => b.setAttribute('aria-pressed', parts.activePresets[i] ? 'true' : 'false'));
  }

  // -------------------------------------------------------------------------
  // 2. Exact Line Search Orthogonal Zigzag vs. Fixed 1/L GD (exact 1:1!)
  // -------------------------------------------------------------------------
  const zigPresets = [
    { kappa: 1.5, steps: 8 },
    { kappa: 6.0, steps: 10 },
    { kappa: 14.0, steps: 12 }
  ];
  const zigState = { kappa: 8.0, steps: 10 };

  function buildZigParts(kappa, steps) {
    const P = window.isePlot, C = P.C;
    // Exact 1:1 box 494 x 226 -> x span 4.60 (-0.9..3.7), y span 2.10 (-1.05..1.05)
    const W = 560, H = 280;
    const padL = 52, padR = 16, padT = 16, padB = 38;
    const xmin = -0.9, xmax = 3.7, ymin = -1.05, ymax = 1.05;
    const X = P.scale(xmin, xmax, padL, W - padR);
    const Y = P.scale(ymin, ymax, H - padB, padT);

    // Exact LS from (3.0, 0.72)
    let x = 3.0, y = 0.72;
    const exPts = [[x, y]];
    for (let k = 0; k < steps; k++) {
      const g1 = x, g2 = kappa * y;
      const denom = g1 * g1 + kappa * g2 * g2;
      const a = denom > 1e-12 ? (g1 * g1 + g2 * g2) / denom : 0;
      x -= a * g1; y -= a * g2;
      exPts.push([x, y]);
    }

    // Fixed step eta = 1/kappa from same start
    let fx = 3.0, fy = 0.72;
    const fxPts = [[fx, fy]];
    const eta = 1 / kappa;
    for (let k = 0; k < steps; k++) {
      fx -= eta * fx;
      fy -= eta * kappa * fy;
      fxPts.push([fx, fy]);
    }

    const fVal = (a, b) => 0.5 * (a * a + kappa * b * b);
    const fEx = fVal(exPts[exPts.length - 1][0], exPts[exPts.length - 1][1]);
    const fFx = fVal(fxPts[fxPts.length - 1][0], fxPts[fxPts.length - 1][1]);

    const defs = P.arrowDef('l08-za', C.axis) +
      `<clipPath id="l08-zc"><rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4"/></clipPath>`;

    let body = `<rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4" fill="#fbfcfc" stroke="#dde5e6" stroke-width="1"/>`;
    body += P.axes({
      xScale: X, yScale: Y, xDomain: [xmin, xmax], yDomain: [ymin, ymax],
      xTicks: [0, 1, 2, 3], yTicks: [-1, -0.5, 0, 0.5, 1],
      xLabel: 'w₁', yLabel: 'w₂',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 1),
      arrowId: 'l08-za', zeroAxes: true
    });

    body += '<g clip-path="url(#l08-zc)">';
    for (const lv of [0.15, 0.6, 1.5, 3.0, 5.5, 8.5]) {
      const rx = (X(Math.sqrt(2 * lv)) - X(0));
      const ry = (Y(0) - Y(Math.sqrt((2 * lv) / kappa)));
      body += `<ellipse cx="${X(0).toFixed(1)}" cy="${Y(0).toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="none" stroke="${C.maroon}" stroke-opacity="0.32" stroke-width="1.3"/>`;
    }
    body += `<polyline points="${fxPts.map(([a, b]) => `${X(a).toFixed(1)},${Y(b).toFixed(1)}`).join(' ')}" fill="none" stroke="${C.teal}" stroke-width="2.0" stroke-dasharray="4 3"/>`;
    body += `<polyline points="${exPts.map(([a, b]) => `${X(a).toFixed(1)},${Y(b).toFixed(1)}`).join(' ')}" fill="none" stroke="${C.orangeDeep}" stroke-width="2.4" stroke-linejoin="round"/>`;
    exPts.forEach(([a, b], i) => {
      if (i <= 8) body += `<circle cx="${X(a).toFixed(1)}" cy="${Y(b).toFixed(1)}" r="${i === 0 ? 5.2 : 3.2}" fill="${C.orange}" stroke="#fff" stroke-width="1.2"/>`;
    });
    body += `<circle cx="${X(0).toFixed(1)}" cy="${Y(0).toFixed(1)}" r="5.2" fill="${C.teal}" stroke="#fff" stroke-width="1.7"/>`;
    body += '</g>';

    const kpiInner = [
      { label: 'Condition κ', value: P.fmt(kappa, 1), tone: kappa > 8 ? 'warn' : 'ok' },
      { label: 'Steps K', value: String(steps), tone: 'blue' },
      { label: 'Exact LS f(wₖ)', value: P.fmt(fEx, 3), tone: 'orange' },
      { label: 'Fixed 1/L f(wₖ)', value: P.fmt(fFx, 3), tone: 'teal' }
    ].map(it => `<div class="pk-kpi" data-tone="${it.tone}"><span class="pk-kpi-label">${it.label}</span><span class="pk-kpi-val">${it.value}</span></div>`).join('');

    return {
      svg: P.svgFrame(W, H, `Exact line search orthogonal zigzag vs fixed step 1/L on quadratic with condition number ${P.fmt(kappa, 1)}.`, body, defs),
      kpiInner,
      outK: `κ = ${P.fmt(kappa, 1)}`,
      outS: `K = ${steps}`,
      activePresets: zigPresets.map(pr => Math.abs(kappa - pr.kappa) < 0.6)
    };
  }

  function renderZig(paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildZigParts(zigState.kappa, zigState.steps);
    const controls = P.controlsHTML({
      paper,
      sliders: [
        { name: 'kappa', label: 'Condition κ = L/μ', min: 1.0, max: 16.0, step: 0.5, value: zigState.kappa, display: parts.outK },
        { name: 'steps', label: 'Iterations K', min: 1, max: 20, step: 1, value: zigState.steps, display: parts.outS }
      ],
      presets: [
        { label: 'κ = 1.5', active: parts.activePresets[0] },
        { label: 'κ = 6', active: parts.activePresets[1] },
        { label: 'κ = 14', active: parts.activePresets[2] }
      ]
    });
    return `<div class="pk-card" data-fig="exact-ls-zigzag">
      <div class="pk-header">
        <span class="pk-title">Exact Line Search (90° Turns) vs. Fixed η = 1/L</span>
        ${P.legendHTML([
          { kind: 'line', color: C.orangeDeep, label: 'Exact LS' },
          { kind: 'dash', color: C.teal, label: 'Fixed η = 1/L' },
          { kind: 'dot', color: C.teal, label: 'Optimum (0,0)' }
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

  function updateZig(el, syncInputs) {
    const parts = buildZigParts(zigState.kappa, zigState.steps);
    const svg = el.querySelector('[data-slot="svg"]'), kpis = el.querySelector('[data-slot="kpis"]');
    if (svg) svg.innerHTML = parts.svg;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    const o1 = el.querySelector('[data-out="kappa"]'), o2 = el.querySelector('[data-out="steps"]');
    if (o1) o1.textContent = parts.outK;
    if (o2) o2.textContent = parts.outS;
    if (syncInputs) {
      const i1 = el.querySelector('input[data-param="kappa"]'), i2 = el.querySelector('input[data-param="steps"]');
      if (i1) i1.value = String(zigState.kappa);
      if (i2) i2.value = String(zigState.steps);
    }
    el.querySelectorAll('[data-preset]').forEach((b, i) => b.setAttribute('aria-pressed', parts.activePresets[i] ? 'true' : 'false'));
  }

  // -------------------------------------------------------------------------
  // 3. Armijo Backtracking Along phi(alpha) = 5.5 - 101*a + 500.5*a^2
  // -------------------------------------------------------------------------
  const armPresets = [
    { c1: 0.10, rho: 0.50 },
    { c1: 0.45, rho: 0.50 },
    { c1: 0.10, rho: 0.75 }
  ];
  const armState = { c1: 0.10, rho: 0.50 };
  const phiArm = a => 5.5 - 101 * a + 500.5 * a * a;

  function buildArmParts(c1, rho) {
    const P = window.isePlot, C = P.C;
    const W = 560, H = 280;
    const padL = 52, padR = 16, padT = 16, padB = 38;
    const xmin = 0, xmax = 0.30, ymin = -2.5, ymax = 14.5;
    const X = P.scale(xmin, xmax, padL, W - padR);
    const Y = P.scale(ymin, ymax, H - padB, padT);

    const armLine = a => 5.5 - 101 * c1 * a;
    const aMaxAcc = (101 * (1 - c1)) / 500.5;
    // Run actual backtracking from alpha0 = 1.0
    let a = 1.0;
    const trials = [a];
    while (phiArm(a) > armLine(a) + 1e-12 && trials.length < 30) {
      a *= rho;
      trials.push(a);
    }
    const aAcc = trials[trials.length - 1];

    const defs = P.arrowDef('l08-aa', C.axis) +
      `<clipPath id="l08-ac"><rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4"/></clipPath>`;

    let body = `<rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4" fill="#fbfcfc" stroke="#dde5e6" stroke-width="1"/>`;
    body += P.axes({
      xScale: X, yScale: Y, xDomain: [xmin, xmax], yDomain: [ymin, ymax],
      xTicks: [0, 0.05, 0.1, 0.15, 0.2, 0.25], yTicks: [0, 4, 8, 12],
      xLabel: 'Step length α', yLabel: 'φ(α)',
      xTickFmt: v => P.fmt(v, 2), yTickFmt: v => P.fmt(v, 0),
      arrowId: 'l08-aa'
    });

    body += '<g clip-path="url(#l08-ac)">';
    // Shaded acceptable region [0, aMaxAcc]
    body += `<rect x="${X(0).toFixed(1)}" y="${padT}" width="${Math.max(0, X(Math.min(xmax, aMaxAcc)) - X(0)).toFixed(1)}" height="${H - padT - padB}" fill="${C.teal}" fill-opacity="0.12"/>`;
    // Tangent & Armijo lines
    body += `<line x1="${X(0).toFixed(1)}" y1="${Y(5.5).toFixed(1)}" x2="${X(0.1).toFixed(1)}" y2="${Y(5.5 - 10.1).toFixed(1)}" stroke="${C.slate}" stroke-opacity="0.45" stroke-width="1.4" stroke-dasharray="3 3"/>`;
    body += `<line x1="${X(0).toFixed(1)}" y1="${Y(5.5).toFixed(1)}" x2="${X(xmax).toFixed(1)}" y2="${Y(armLine(xmax)).toFixed(1)}" stroke="${C.teal}" stroke-width="2.1" stroke-dasharray="5 3"/>`;
    body += `<path d="${P.curvePath(phiArm, xmin, xmax, 160, X, Y, [ymin - 3, ymax + 5])}" fill="none" stroke="${C.maroon}" stroke-width="2.8"/>`;

    // Plot visible trials (rejected red, accepted teal)
    trials.forEach((tv, idx) => {
      if (tv <= xmax) {
        const isAcc = idx === trials.length - 1;
        body += `<circle cx="${X(tv).toFixed(1)}" cy="${Y(phiArm(tv)).toFixed(1)}" r="${isAcc ? 6.4 : 4.8}" fill="${isAcc ? C.teal : C.red}" stroke="#fff" stroke-width="1.8"/>`;
      }
    });
    body += `<text x="${(W - padR - 8).toFixed(1)}" y="${(padT + 14).toFixed(1)}" fill="${C.teal}" font-size="11" font-weight="680" text-anchor="end">Accept zone: α ≤ ${P.fmt(aMaxAcc, 3)}</text>`;
    body += '</g>';

    const kpiInner = [
      { label: 'Accepted α', value: P.fmt(aAcc, 3), tone: 'ok' },
      { label: 'Backtracks', value: `${trials.length} trials`, tone: 'blue' },
      { label: 'New φ(α)', value: P.fmt(phiArm(aAcc), 2), tone: 'teal' },
      { label: 'Decrease Δf', value: P.signed(phiArm(aAcc) - 5.5, 2), tone: 'ok' }
    ].map(it => `<div class="pk-kpi" data-tone="${it.tone}"><span class="pk-kpi-label">${it.label}</span><span class="pk-kpi-val">${it.value}</span></div>`).join('');

    return {
      svg: P.svgFrame(W, H, `Armijo backtracking with c1=${P.fmt(c1, 2)}, rho=${P.fmt(rho, 2)}, accepting alpha=${P.fmt(aAcc, 3)}.`, body, defs),
      kpiInner,
      outC1: `c₁ = ${P.fmt(c1, 2)}`,
      outRho: `ρ = ${P.fmt(rho, 2)}`,
      activePresets: armPresets.map(pr => Math.abs(c1 - pr.c1) < 0.03 && Math.abs(rho - pr.rho) < 0.03)
    };
  }

  function renderArm(paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildArmParts(armState.c1, armState.rho);
    const controls = P.controlsHTML({
      paper,
      sliders: [
        { name: 'c1', label: 'Armijo slope c₁', min: 0.02, max: 0.70, step: 0.02, value: armState.c1, display: parts.outC1 },
        { name: 'rho', label: 'Shrinkage ρ', min: 0.30, max: 0.85, step: 0.05, value: armState.rho, display: parts.outRho }
      ],
      presets: [
        { label: 'c₁=0.1, ρ=0.5', active: parts.activePresets[0] },
        { label: 'Strict c₁=0.45', active: parts.activePresets[1] },
        { label: 'Gentle ρ=0.75', active: parts.activePresets[2] }
      ]
    });
    return `<div class="pk-card" data-fig="armijo-backtracking">
      <div class="pk-header">
        <span class="pk-title">Armijo Backtracking · φ(α) ≤ φ(0) + c₁αφ′(0) (α₀ = 1)</span>
        ${P.legendHTML([
          { kind: 'line', color: C.maroon, label: 'φ(α)' },
          { kind: 'dash', color: C.teal, label: 'Armijo line' },
          { kind: 'dot', color: C.teal, label: 'Accepted' },
          { kind: 'dot', color: C.red, label: 'Rejected' }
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

  function updateArm(el, syncInputs) {
    const parts = buildArmParts(armState.c1, armState.rho);
    const svg = el.querySelector('[data-slot="svg"]'), kpis = el.querySelector('[data-slot="kpis"]');
    if (svg) svg.innerHTML = parts.svg;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    const o1 = el.querySelector('[data-out="c1"]'), o2 = el.querySelector('[data-out="rho"]');
    if (o1) o1.textContent = parts.outC1;
    if (o2) o2.textContent = parts.outRho;
    if (syncInputs) {
      const i1 = el.querySelector('input[data-param="c1"]'), i2 = el.querySelector('input[data-param="rho"]');
      if (i1) i1.value = String(armState.c1);
      if (i2) i2.value = String(armState.rho);
    }
    el.querySelectorAll('[data-preset]').forEach((b, i) => b.setAttribute('aria-pressed', parts.activePresets[i] ? 'true' : 'false'));
  }

  function html(p, paper = false) {
    switch (p.figure) {
      case 'step-size-1d': return renderStep(paper);
      case 'exact-ls-zigzag': return renderZig(paper);
      case 'armijo-backtracking': return renderArm(paper);
      default: return '';
    }
  }

  function mount(el, p) {
    if (p.figure === 'step-size-1d') {
      const inp = el.querySelector('input[data-param="eta"]');
      if (inp) inp.oninput = () => { ssState.eta = inp.valueAsNumber; updateStep(el, false); };
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => { ssState.eta = ssPresets[Number(btn.dataset.preset)]; updateStep(el, true); };
      });
    } else if (p.figure === 'exact-ls-zigzag') {
      el.querySelectorAll('input[data-param]').forEach(inp => {
        inp.oninput = () => { zigState[inp.dataset.param] = inp.valueAsNumber; updateZig(el, false); };
      });
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => { Object.assign(zigState, zigPresets[Number(btn.dataset.preset)]); updateZig(el, true); };
      });
    } else if (p.figure === 'armijo-backtracking') {
      el.querySelectorAll('input[data-param]').forEach(inp => {
        inp.oninput = () => { armState[inp.dataset.param] = inp.valueAsNumber; updateArm(el, false); };
      });
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => { Object.assign(armState, armPresets[Number(btn.dataset.preset)]); updateArm(el, true); };
      });
    }
  }

  window.iseFigures['08'] = { html, mount };
})();
