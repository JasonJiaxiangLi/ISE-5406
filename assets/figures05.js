// Publication-grade interactive visualizations for ISE 5406 Lecture 5.
// All controls remain mounted across updates (in-place DOM patching only).
(() => {
  'use strict';
  window.iseFigures = window.iseFigures || {};

  // -------------------------------------------------------------------------
  // 1. Global Tangent Underestimator Test
  // -------------------------------------------------------------------------
  const tanModes = [
    {
      name: 'w² (Convex)',
      convex: true,
      fn: w => w * w,
      df: w => 2 * w,
      xDom: [-2.2, 2.2], yDom: [-1.0, 4.8]
    },
    {
      name: 'log(1+e⁻ʷ)',
      convex: true,
      fn: w => Math.log(1 + Math.exp(-w)),
      df: w => -1 / (1 + Math.exp(w)),
      xDom: [-2.2, 3.0], yDom: [-0.8, 3.0]
    },
    {
      name: 'Quartic (Nonconvex)',
      convex: false,
      fn: w => 0.25 * w ** 4 - (w ** 3) / 3 - w * w + 3,
      df: w => w ** 3 - w * w - 2 * w,
      xDom: [-2.1, 2.7], yDom: [-0.4, 5.2]
    }
  ];
  const tanState = { mode: 2, w0: -0.25, y: 1.80 };

  function buildTanParts(modeIdx, w0, y) {
    const P = window.isePlot, C = P.C;
    const M = tanModes[modeIdx];
    const w0c = P.clamp(w0, M.xDom[0] + 0.2, M.xDom[1] - 0.2);
    const yc = P.clamp(y, M.xDom[0] + 0.1, M.xDom[1] - 0.1);
    const W = 560, H = 280;
    const padL = 50, padR = 16, padT = 16, padB = 38;
    const X = P.scale(M.xDom[0], M.xDom[1], padL, W - padR);
    const Y = P.scale(M.yDom[0], M.yDom[1], H - padB, padT);

    const f0 = M.fn(w0c), g0 = M.df(w0c);
    const tanFn = t => f0 + g0 * (t - w0c);
    const fy = M.fn(yc), ty = tanFn(yc);
    const gap = fy - ty;
    const ok = gap >= -1e-5;

    const defs = P.arrowDef('l05-ta', C.axis) +
      `<clipPath id="l05-tc"><rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4"/></clipPath>`;

    let body = `<rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4" fill="#fbfcfc" stroke="#dde5e6" stroke-width="1"/>`;
    body += P.axes({
      xScale: X, yScale: Y, xDomain: M.xDom, yDomain: M.yDom,
      xTicks: [-2, -1, 0, 1, 2], yTicks: M.yDom[1] > 3.5 ? [0, 1, 2, 3, 4] : [0, 1, 2, 3],
      xLabel: 'Point w', yLabel: 'Value',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 0),
      arrowId: 'l05-ta', zeroAxes: true
    });

    body += '<g clip-path="url(#l05-tc)">';
    body += `<path d="${P.curvePath(M.fn, M.xDom[0], M.xDom[1], 160, X, Y, [M.yDom[0] - 1, M.yDom[1] + 1])}" fill="none" stroke="${C.maroon}" stroke-width="2.9"/>`;
    body += `<line x1="${X(M.xDom[0]).toFixed(1)}" y1="${Y(tanFn(M.xDom[0])).toFixed(1)}" x2="${X(M.xDom[1]).toFixed(1)}" y2="${Y(tanFn(M.xDom[1])).toFixed(1)}" stroke="${ok ? C.teal : C.red}" stroke-width="2.2" stroke-dasharray="5 3"/>`;
    body += `<line x1="${X(yc).toFixed(1)}" y1="${Y(fy).toFixed(1)}" x2="${X(yc).toFixed(1)}" y2="${Y(ty).toFixed(1)}" stroke="${ok ? C.teal : C.red}" stroke-width="2.5"/>`;

    body += `<circle cx="${X(w0c).toFixed(1)}" cy="${Y(f0).toFixed(1)}" r="5.8" fill="${C.orange}" stroke="#fff" stroke-width="1.9"/>`;
    body += `<circle cx="${X(yc).toFixed(1)}" cy="${Y(fy).toFixed(1)}" r="5.2" fill="${C.maroon}" stroke="#fff" stroke-width="1.7"/>`;
    body += `<circle cx="${X(yc).toFixed(1)}" cy="${Y(ty).toFixed(1)}" r="4.6" fill="${ok ? C.teal : C.red}" stroke="#fff" stroke-width="1.6"/>`;
    body += '</g>';

    const kpiInner = [
      { label: 'f(y)', value: P.fmt(fy, 3), tone: 'maroon' },
      { label: 'Tangent T(y)', value: P.fmt(ty, 3), tone: 'blue' },
      { label: 'Gap f(y) − T(y)', value: P.signed(gap, 3), tone: ok ? 'ok' : 'warn' },
      { label: 'Underestimates?', value: ok ? 'Yes (≥ 0) ✓' : 'Violated (< 0) ✗', tone: ok ? 'ok' : 'warn' }
    ].map(it => `<div class="pk-kpi" data-tone="${it.tone}"><span class="pk-kpi-label">${it.label}</span><span class="pk-kpi-val">${it.value}</span></div>`).join('');

    return {
      svg: P.svgFrame(W, H, `Tangent underestimator check for ${M.name} anchored at w0=${P.fmt(w0c, 2)} and tested at y=${P.fmt(yc, 2)}.`, body, defs),
      kpiInner,
      outW0: `w₀ = ${P.fmt(w0c, 2)}`,
      outY: `y = ${P.fmt(yc, 2)}`,
      activeModes: tanModes.map((_, i) => i === modeIdx)
    };
  }

  function renderTan(paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildTanParts(tanState.mode, tanState.w0, tanState.y);
    const controls = P.controlsHTML({
      paper,
      sliders: [
        { name: 'w0', label: 'Anchor w₀', min: -1.8, max: 2.2, step: 0.02, value: tanState.w0, display: parts.outW0 },
        { name: 'y', label: 'Test point y', min: -1.8, max: 2.2, step: 0.02, value: tanState.y, display: parts.outY }
      ],
      presets: tanModes.map((m, i) => ({ label: m.name, active: parts.activeModes[i] }))
    });
    return `<div class="pk-card" data-fig="tangent-underestimator">
      <div class="pk-header">
        <span class="pk-title">Tangent Line T(y) = f(w₀) + f′(w₀)(y − w₀)</span>
        ${P.legendHTML([
          { kind: 'line', color: C.maroon, label: 'f(w)' },
          { kind: 'dash', color: C.teal, label: 'Tangent T(w)' },
          { kind: 'dot', color: C.orange, label: 'Anchor w₀' }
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

  function updateTan(el) {
    const parts = buildTanParts(tanState.mode, tanState.w0, tanState.y);
    const svg = el.querySelector('[data-slot="svg"]');
    const kpis = el.querySelector('[data-slot="kpis"]');
    if (svg) svg.innerHTML = parts.svg;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    const o1 = el.querySelector('[data-out="w0"]'), o2 = el.querySelector('[data-out="y"]');
    if (o1) o1.textContent = parts.outW0;
    if (o2) o2.textContent = parts.outY;
    el.querySelectorAll('[data-preset]').forEach((b, i) => b.setAttribute('aria-pressed', parts.activeModes[i] ? 'true' : 'false'));
  }

  // -------------------------------------------------------------------------
  // 2. 2D Quadratic Curvature & Hessian Eigenvalues (exact 1:1 contours)
  // -------------------------------------------------------------------------
  const quadPresets = [
    { a: 3.0, b: 0.6, c: 1.2 },  // PD bowl
    { a: 1.0, b: 2.0, c: 4.0 },  // PSD degenerate valley
    { a: 2.0, b: 0.0, c: -1.5 }, // Indefinite saddle
    { a: -2.0, b: 0.4, c: -1.0 } // ND concave
  ];
  const quadState = { a: 3.0, b: 0.6, c: 1.2 };

  function eig2x2(a, b, c) {
    const tr = a + c;
    const disc = Math.sqrt((a - c) * (a - c) + 4 * b * b);
    const l1 = 0.5 * (tr + disc), l2 = 0.5 * (tr - disc);
    // Principal eigenvector angle for l1
    const th = Math.abs(b) > 1e-6 ? 0.5 * Math.atan2(2 * b, a - c) : (a >= c ? 0 : Math.PI / 2);
    return { l1, l2, th, det: a * c - b * b };
  }

  function buildQuadParts(a, b, c) {
    const P = window.isePlot, C = P.C;
    const E = eig2x2(a, b, c);
    // Exact 1:1 plot box 494 x 226 -> x span 6.20, y span 2.84
    const W = 560, H = 280;
    const padL = 50, padR = 16, padT = 16, padB = 38;
    const xmin = -3.1, xmax = 3.1, ymin = -1.42, ymax = 1.42;
    const X = P.scale(xmin, xmax, padL, W - padR);
    const Y = P.scale(ymin, ymax, H - padB, padT);

    const defs = P.arrowDef('l05-qa', C.axis) +
      `<clipPath id="l05-qc"><rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4"/></clipPath>`;

    let body = `<rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4" fill="#fbfcfc" stroke="#dde5e6" stroke-width="1"/>`;
    body += P.axes({
      xScale: X, yScale: Y, xDomain: [xmin, xmax], yDomain: [ymin, ymax],
      xTicks: [-3, -2, -1, 0, 1, 2, 3], yTicks: [-1, 0, 1],
      xLabel: 'w₁', yLabel: 'w₂',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 0),
      arrowId: 'l05-qa', zeroAxes: true
    });

    const u1x = Math.cos(E.th), u1y = Math.sin(E.th);
    const u2x = -u1y, u2y = u1x;
    const eps = 0.04;
    const isPD = E.l2 > eps, isPSD = E.l2 >= -eps && E.l1 > eps;
    const isND = E.l1 < -eps, isNSD = E.l1 <= eps && E.l2 < -eps;
    const isSaddle = E.l1 > eps && E.l2 < -eps;

    body += '<g clip-path="url(#l05-qc)">';
    if (isPD || isND) {
      const col = isPD ? C.maroon : C.blue;
      const al1 = Math.abs(E.l1), al2 = Math.abs(E.l2);
      for (const lv of [0.25, 0.75, 1.5, 2.5, 4.0, 6.0]) {
        const rx = Math.sqrt((2 * lv) / al1), ry = Math.sqrt((2 * lv) / al2);
        const pts = [];
        for (let i = 0; i <= 72; i++) {
          const t = (2 * Math.PI * i) / 72;
          const x = rx * Math.cos(t) * u1x + ry * Math.sin(t) * u2x;
          const y = rx * Math.cos(t) * u1y + ry * Math.sin(t) * u2y;
          pts.push(`${X(x).toFixed(1)},${Y(y).toFixed(1)}`);
        }
        body += `<polygon points="${pts.join(' ')}" fill="none" stroke="${col}" stroke-opacity="0.72" stroke-width="1.6"/>`;
      }
    } else if (isSaddle) {
      // Hyperbola contours in eigenvector frame: l1*p^2 - |l2|*q^2 = ±2*lv
      const al1 = E.l1, al2 = -E.l2;
      for (const lv of [0.3, 1.0, 2.2]) {
        for (const sgn of [-1, 1]) {
          // +2*lv branches
          const ptsP = [], ptsM = [];
          for (let i = -30; i <= 30; i++) {
            const s = i * 0.1;
            const p = sgn * Math.sqrt((2 * lv) / al1) * Math.cosh(s);
            const q = Math.sqrt((2 * lv) / al2) * Math.sinh(s);
            ptsP.push(`${X(p * u1x + q * u2x).toFixed(1)},${Y(p * u1y + q * u2y).toFixed(1)}`);
            const q2 = sgn * Math.sqrt((2 * lv) / al2) * Math.cosh(s);
            const p2 = Math.sqrt((2 * lv) / al1) * Math.sinh(s);
            ptsM.push(`${X(p2 * u1x + q2 * u2x).toFixed(1)},${Y(p2 * u1y + q2 * u2y).toFixed(1)}`);
          }
          body += `<polyline points="${ptsP.join(' ')}" fill="none" stroke="${C.maroon}" stroke-opacity="0.75" stroke-width="1.5"/>`;
          body += `<polyline points="${ptsM.join(' ')}" fill="none" stroke="${C.blue}" stroke-opacity="0.75" stroke-width="1.5" stroke-dasharray="4 3"/>`;
        }
      }
    } else if (isPSD || isNSD) {
      // Parallel valley lines along zero-eigenvector direction
      const nonzero = Math.abs(E.l1) > eps ? E.l1 : E.l2;
      const nx = Math.abs(E.l1) > eps ? u1x : u2x;
      const ny = Math.abs(E.l1) > eps ? u1y : u2y;
      const tx = -ny, ty = nx;
      for (const lv of [0.25, 0.9, 2.0, 3.6]) {
        const off = Math.sqrt((2 * lv) / Math.abs(nonzero));
        for (const sgn of [-1, 1]) {
          const cx = sgn * off * nx, cy = sgn * off * ny;
          body += `<line x1="${X(cx - 5 * tx).toFixed(1)}" y1="${Y(cy - 5 * ty).toFixed(1)}" x2="${X(cx + 5 * tx).toFixed(1)}" y2="${Y(cy + 5 * ty).toFixed(1)}" stroke="${C.maroon}" stroke-opacity="0.7" stroke-width="1.6"/>`;
        }
      }
      body += `<line x1="${X(-5 * tx).toFixed(1)}" y1="${Y(-5 * ty).toFixed(1)}" x2="${X(5 * tx).toFixed(1)}" y2="${Y(5 * ty).toFixed(1)}" stroke="${C.teal}" stroke-width="2.6"/>`;
    }

    // Principal eigenvector axes
    body += `<line x1="${X(-1.1 * u1x).toFixed(1)}" y1="${Y(-1.1 * u1y).toFixed(1)}" x2="${X(1.1 * u1x).toFixed(1)}" y2="${Y(1.1 * u1y).toFixed(1)}" stroke="${C.orangeDeep}" stroke-width="1.8" stroke-dasharray="4 3"/>`;
    body += `<line x1="${X(-1.1 * u2x).toFixed(1)}" y1="${Y(-1.1 * u2y).toFixed(1)}" x2="${X(1.1 * u2x).toFixed(1)}" y2="${Y(1.1 * u2y).toFixed(1)}" stroke="${C.teal}" stroke-width="1.8" stroke-dasharray="4 3"/>`;
    body += `<circle cx="${X(0).toFixed(1)}" cy="${Y(0).toFixed(1)}" r="4.8" fill="${C.ink}" stroke="#fff" stroke-width="1.6"/>`;
    body += '</g>';

    const verdict = isPD ? 'PD · Strictly Convex' : isPSD ? 'PSD · Convex Valley' : isSaddle ? 'Indefinite · Saddle' : isND ? 'ND · Strictly Concave' : 'NSD · Concave';
    const vTone = isPD ? 'ok' : isPSD ? 'teal' : isSaddle ? 'warn' : 'blue';

    const kpiInner = [
      { label: 'Eigenvalues', value: `${P.fmt(E.l1, 2)}, ${P.fmt(E.l2, 2)}`, tone: 'maroon' },
      { label: 'det(H) = ac−b²', value: P.fmt(E.det, 2), tone: E.det > 0.02 ? 'ok' : E.det < -0.02 ? 'warn' : 'orange' },
      { label: 'Trace a + c', value: P.fmt(a + c, 2), tone: 'blue' },
      { label: 'Classification', value: verdict, tone: vTone }
    ].map(it => `<div class="pk-kpi" data-tone="${it.tone}"><span class="pk-kpi-label">${it.label}</span><span class="pk-kpi-val">${it.value}</span></div>`).join('');

    return {
      svg: P.svgFrame(W, H, `Contours of 2D quadratic with eigenvalues ${P.fmt(E.l1, 2)} and ${P.fmt(E.l2, 2)}.`, body, defs),
      kpiInner,
      outA: `a = ${P.fmt(a, 1)}`,
      outB: `b = ${P.fmt(b, 1)}`,
      outC: `c = ${P.fmt(c, 1)}`,
      activePresets: quadPresets.map(pr => Math.abs(a - pr.a) < 0.11 && Math.abs(b - pr.b) < 0.11 && Math.abs(c - pr.c) < 0.11)
    };
  }

  function renderQuad(paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildQuadParts(quadState.a, quadState.b, quadState.c);
    const controls = P.controlsHTML({
      paper,
      sliders: [
        { name: 'a', label: 'H₁₁ = a', min: -3, max: 4, step: 0.1, value: quadState.a, display: parts.outA },
        { name: 'b', label: 'H₁₂ = b', min: -2.5, max: 2.5, step: 0.1, value: quadState.b, display: parts.outB },
        { name: 'c', label: 'H₂₂ = c', min: -3, max: 4, step: 0.1, value: quadState.c, display: parts.outC }
      ],
      presets: [
        { label: 'PD Bowl', active: parts.activePresets[0] },
        { label: 'PSD Valley', active: parts.activePresets[1] },
        { label: 'Saddle', active: parts.activePresets[2] },
        { label: 'ND Concave', active: parts.activePresets[3] }
      ]
    });
    return `<div class="pk-card" data-fig="quadratic-curvature">
      <div class="pk-header">
        <span class="pk-title">Quadratic Level Sets · ½(aw₁² + 2bw₁w₂ + cw₂²)</span>
        ${P.legendHTML([
          { kind: 'line', color: C.maroon, label: 'f > 0 contours' },
          { kind: 'dash', color: C.blue, label: 'f < 0 contours' },
          { kind: 'dash', color: C.teal, label: 'Eigenvectors' }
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

  function updateQuad(el, syncInputs) {
    const parts = buildQuadParts(quadState.a, quadState.b, quadState.c);
    const svg = el.querySelector('[data-slot="svg"]');
    const kpis = el.querySelector('[data-slot="kpis"]');
    if (svg) svg.innerHTML = parts.svg;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    ['a', 'b', 'c'].forEach(k => {
      const o = el.querySelector(`[data-out="${k}"]`);
      if (o) o.textContent = `${k} = ${window.isePlot.fmt(quadState[k], 1)}`;
      if (syncInputs) {
        const inp = el.querySelector(`input[data-param="${k}"]`);
        if (inp) inp.value = String(quadState[k]);
      }
    });
    el.querySelectorAll('[data-preset]').forEach((b, i) => b.setAttribute('aria-pressed', parts.activePresets[i] ? 'true' : 'false'));
  }

  // -------------------------------------------------------------------------
  // 3. Collinear Least Squares Valley -> Ridge Bowl
  //    F_lam(w) = 0.5*(w1 + 2*w2 - 3)^2 + 0.5*lam*(w1^2 + w2^2)
  // -------------------------------------------------------------------------
  const ridgePresets = [0.0, 0.25, 0.80, 2.00];
  const ridgeState = { lam: 0.40 };

  function buildRidgeParts(lam) {
    const P = window.isePlot, C = P.C;
    // Exact 1:1 plot box 494 x 226 -> x span 5.40 (-1.4..4.0), y span 2.47 (-0.32..2.15)
    const W = 560, H = 280;
    const padL = 50, padR = 16, padT = 16, padB = 38;
    const xmin = -1.4, xmax = 4.0, ymin = -0.32, ymax = 2.15;
    const X = P.scale(xmin, xmax, padL, W - padR);
    const Y = P.scale(ymin, ymax, H - padB, padT);

    // Exact eigenvalues of H_lam = [[1+lam, 2], [2, 4+lam]]: l1 = 5+lam along (1,2)/sqrt(5), l2 = lam along (-2,1)/sqrt(5)
    const l1 = 5 + lam, l2 = lam;
    const u1x = 1 / Math.sqrt(5), u1y = 2 / Math.sqrt(5);
    const u2x = -2 / Math.sqrt(5), u2y = 1 / Math.sqrt(5);
    const wx = 3 / (5 + lam), wy = 6 / (5 + lam);

    const defs = P.arrowDef('l05-ra', C.axis) +
      `<clipPath id="l05-rc"><rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4"/></clipPath>`;

    let body = `<rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4" fill="#fbfcfc" stroke="#dde5e6" stroke-width="1"/>`;
    body += P.axes({
      xScale: X, yScale: Y, xDomain: [xmin, xmax], yDomain: [ymin, ymax],
      xTicks: [-1, 0, 1, 2, 3], yTicks: [0, 0.5, 1, 1.5, 2],
      xLabel: 'Weight w₁', yLabel: 'Weight w₂',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 1),
      arrowId: 'l05-ra', zeroAxes: true
    });

    body += '<g clip-path="url(#l05-rc)">';
    // Reference valley line w1 + 2*w2 = 3
    body += `<line x1="${X(-1.4).toFixed(1)}" y1="${Y((3 + 1.4) / 2).toFixed(1)}" x2="${X(4.0).toFixed(1)}" y2="${Y((3 - 4.0) / 2).toFixed(1)}" stroke="${C.teal}" stroke-opacity="${lam < 0.01 ? 0.95 : 0.4}" stroke-width="${lam < 0.01 ? 3.0 : 1.5}" ${lam < 0.01 ? '' : 'stroke-dasharray="5 3"'}/>`;

    if (lam < 0.01) {
      // Parallel contours along w1 + 2*w2 = 3 ± sqrt(2*lv)
      for (const lv of [0.25, 0.9, 2.0, 3.6]) {
        const off = Math.sqrt(2 * lv);
        for (const sgn of [-1, 1]) {
          body += `<line x1="${X(-1.4).toFixed(1)}" y1="${Y((3 + sgn * off + 1.4) / 2).toFixed(1)}" x2="${X(4.0).toFixed(1)}" y2="${Y((3 + sgn * off - 4.0) / 2).toFixed(1)}" stroke="${C.maroon}" stroke-opacity="0.65" stroke-width="1.5"/>`;
        }
      }
      body += `<text x="${X(2.45).toFixed(1)}" y="${Y(0.55).toFixed(1)}" fill="${C.teal}" font-size="11.5" font-weight="680">w₁ + 2w₂ = 3 (∞ mins)</text>`;
    } else {
      // Elliptical contours centered at (wx, wy) with semi-axes sqrt(2*dv / l1), sqrt(2*dv / l2)
      for (const dv of [0.12, 0.45, 1.0, 1.8, 3.0]) {
        const rx = Math.sqrt((2 * dv) / l1), ry = Math.sqrt((2 * dv) / l2);
        const pts = [];
        for (let i = 0; i <= 80; i++) {
          const t = (2 * Math.PI * i) / 80;
          const x = wx + rx * Math.cos(t) * u1x + ry * Math.sin(t) * u2x;
          const y = wy + rx * Math.cos(t) * u1y + ry * Math.sin(t) * u2y;
          pts.push(`${X(x).toFixed(1)},${Y(y).toFixed(1)}`);
        }
        body += `<polygon points="${pts.join(' ')}" fill="none" stroke="${C.maroon}" stroke-opacity="0.72" stroke-width="1.55"/>`;
      }
      // Show Ridge path from (0,0) to min-norm (0.6, 1.2)
      body += `<line x1="${X(0).toFixed(1)}" y1="${Y(0).toFixed(1)}" x2="${X(0.6).toFixed(1)}" y2="${Y(1.2).toFixed(1)}" stroke="${C.orangeDeep}" stroke-width="1.7" stroke-dasharray="3 3"/>`;
      body += `<circle cx="${X(wx).toFixed(1)}" cy="${Y(wy).toFixed(1)}" r="6.2" fill="${C.orange}" stroke="#fff" stroke-width="1.9"/>`;
      body += `<text x="${(X(wx) + 12).toFixed(1)}" y="${P.clamp(Y(wy) - 8, padT + 14, H - padB - 10).toFixed(1)}" fill="${C.orangeDeep}" font-size="11.5" font-weight="680">w*(λ) = (${P.fmt(wx, 2)}, ${P.fmt(wy, 2)})</text>`;
    }
    body += '</g>';

    const cond = lam > 1e-4 ? (l1 / l2) : Infinity;
    const kpiInner = [
      { label: 'λ<sub>min</sub>(H)', value: P.fmt(l2, 2), tone: lam > 0.01 ? 'ok' : 'warn' },
      { label: 'λ<sub>max</sub>(H)', value: P.fmt(l1, 2), tone: 'blue' },
      { label: 'Condition κ', value: Number.isFinite(cond) ? P.fmt(cond, 1) : '∞', tone: cond < 15 ? 'ok' : 'orange' },
      { label: 'Minimizer', value: lam > 0.01 ? 'Unique w* ✓' : 'Line (∞)', tone: lam > 0.01 ? 'ok' : 'warn' }
    ].map(it => `<div class="pk-kpi" data-tone="${it.tone}"><span class="pk-kpi-label">${it.label}</span><span class="pk-kpi-val">${it.value}</span></div>`).join('');

    return {
      svg: P.svgFrame(W, H, `Ridge contours for collinear least squares at lambda=${P.fmt(lam, 2)}.`, body, defs),
      kpiInner,
      outLam: `λ = ${P.fmt(lam, 2)}`,
      activePresets: ridgePresets.map(v => Math.abs(lam - v) < 0.02)
    };
  }

  function renderRidge(paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildRidgeParts(ridgeState.lam);
    const controls = P.controlsHTML({
      paper,
      sliders: [{ name: 'lam', label: 'Ridge penalty λ', min: 0, max: 2.0, step: 0.02, value: ridgeState.lam, display: parts.outLam }],
      presets: [
        { label: 'λ = 0 (Valley)', active: parts.activePresets[0] },
        { label: 'λ = 0.25', active: parts.activePresets[1] },
        { label: 'λ = 0.80', active: parts.activePresets[2] },
        { label: 'λ = 2.00', active: parts.activePresets[3] }
      ]
    });
    return `<div class="pk-card" data-fig="collinear-ridge">
      <div class="pk-header">
        <span class="pk-title">Collinear Least Squares + ½λ‖w‖₂² · Spectrum Shift</span>
        ${P.legendHTML([
          { kind: 'line', color: C.maroon, label: 'Level curves' },
          { kind: 'dash', color: C.teal, label: 'w₁ + 2w₂ = 3' },
          { kind: 'dot', color: C.orange, label: 'w*(λ)' }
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

  function updateRidge(el, syncInputs) {
    const parts = buildRidgeParts(ridgeState.lam);
    const svg = el.querySelector('[data-slot="svg"]');
    const kpis = el.querySelector('[data-slot="kpis"]');
    const out = el.querySelector('[data-out="lam"]');
    if (svg) svg.innerHTML = parts.svg;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    if (out) out.textContent = parts.outLam;
    if (syncInputs) {
      const inp = el.querySelector('input[data-param="lam"]');
      if (inp) inp.value = String(ridgeState.lam);
    }
    el.querySelectorAll('[data-preset]').forEach((b, i) => b.setAttribute('aria-pressed', parts.activePresets[i] ? 'true' : 'false'));
  }

  function html(p, paper = false) {
    switch (p.figure) {
      case 'tangent-underestimator': return renderTan(paper);
      case 'quadratic-curvature': return renderQuad(paper);
      case 'collinear-ridge': return renderRidge(paper);
      default: return '';
    }
  }

  function mount(el, p) {
    if (p.figure === 'tangent-underestimator') {
      el.querySelectorAll('input[data-param]').forEach(inp => {
        inp.oninput = () => { tanState[inp.dataset.param] = inp.valueAsNumber; updateTan(el); };
      });
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => { tanState.mode = Number(btn.dataset.preset); updateTan(el); };
      });
    } else if (p.figure === 'quadratic-curvature') {
      el.querySelectorAll('input[data-param]').forEach(inp => {
        inp.oninput = () => { quadState[inp.dataset.param] = inp.valueAsNumber; updateQuad(el, false); };
      });
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => { Object.assign(quadState, quadPresets[Number(btn.dataset.preset)]); updateQuad(el, true); };
      });
    } else if (p.figure === 'collinear-ridge') {
      const inp = el.querySelector('input[data-param="lam"]');
      if (inp) inp.oninput = () => { ridgeState.lam = inp.valueAsNumber; updateRidge(el, false); };
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => { ridgeState.lam = ridgePresets[Number(btn.dataset.preset)]; updateRidge(el, true); };
      });
    }
  }

  window.iseFigures['05'] = { html, mount };
})();
