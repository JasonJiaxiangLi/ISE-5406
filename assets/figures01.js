// Publication-grade dynamic visualizations for ISE 5406 Lecture 1.
(() => {
  'use strict';
  window.iseFigures = window.iseFigures || {};

  // -------------------------------------------------------------------------
  // 1. Slide 1 Cover Hero: 2D Nonconvex Loss Landscape (Local vs. Global Min)
  // -------------------------------------------------------------------------
  const heroState = { mode: 'both' };

  function landscapeVal(x, y) {
    const g1 = -2.35 * Math.exp(-((x - 1.55) ** 2 / 1.45 + (y - 0.72) ** 2 / 0.85));
    const g2 = -1.45 * Math.exp(-((x + 1.25) ** 2 / 1.20 + (y + 0.55) ** 2 / 0.90));
    return 0.17 * (x * x + 1.35 * y * y) + g1 + g2 + 2.4;
  }

  function landscapeGrad(x, y) {
    const e1 = Math.exp(-((x - 1.55) ** 2 / 1.45 + (y - 0.72) ** 2 / 0.85));
    const e2 = Math.exp(-((x + 1.25) ** 2 / 1.20 + (y + 0.55) ** 2 / 0.90));
    return [
      0.34 * x + 2.35 * (2 * (x - 1.55) / 1.45) * e1 + 1.45 * (2 * (x + 1.25) / 1.20) * e2,
      0.34 * 1.35 * y + 2.35 * (2 * (y - 0.72) / 0.85) * e1 + 1.45 * (2 * (y + 0.55) / 0.90) * e2
    ];
  }

  function traceGD(x0, y0, eta = 0.14, steps = 38) {
    const pts = [[x0, y0]];
    let x = x0, y = y0;
    for (let k = 0; k < steps; k++) {
      const [gx, gy] = landscapeGrad(x, y);
      x -= eta * gx;
      y -= eta * gy;
      pts.push([x, y]);
    }
    return pts;
  }

  function marchingContours(xmin, xmax, ymin, ymax, nx, ny, level) {
    const xs = Array.from({ length: nx + 1 }, (_, i) => xmin + ((xmax - xmin) * i) / nx);
    const ys = Array.from({ length: ny + 1 }, (_, j) => ymin + ((ymax - ymin) * j) / ny);
    const vals = ys.map(y => xs.map(x => landscapeVal(x, y) - level));
    const segs = [];
    for (let j = 0; j < ny; j++) {
      for (let i = 0; i < nx; i++) {
        const v00 = vals[j][i], v10 = vals[j][i + 1], v11 = vals[j + 1][i + 1], v01 = vals[j + 1][i];
        const pts = [];
        if ((v00 > 0) !== (v10 > 0)) pts.push([xs[i] + (v00 / (v00 - v10)) * (xs[i + 1] - xs[i]), ys[j]]);
        if ((v10 > 0) !== (v11 > 0)) pts.push([xs[i + 1], ys[j] + (v10 / (v10 - v11)) * (ys[j + 1] - ys[j])]);
        if ((v11 > 0) !== (v01 > 0)) pts.push([xs[i + 1] - (v11 / (v11 - v01)) * (xs[i + 1] - xs[i]), ys[j + 1]]);
        if ((v01 > 0) !== (v00 > 0)) pts.push([xs[i], ys[j + 1] - (v01 / (v01 - v00)) * (ys[j + 1] - ys[j])]);
        if (pts.length === 2) segs.push([pts[0], pts[1]]);
        else if (pts.length === 4) { segs.push([pts[0], pts[1]]); segs.push([pts[2], pts[3]]); }
      }
    }
    return segs;
  }

  let cachedContourPaths = null;
  function renderHeroLandscape(mode, paper) {
    const P = window.isePlot, C = P.C;
    const W = 476, H = 322;
    const padL = 50, padR = 16, padT = 16, padB = 42;
    const xmin = -2.85, xmax = 3.05, ymin = -1.95, ymax = 2.15;
    const X = P.scale(xmin, xmax, padL, W - padR);
    const Y = P.scale(ymin, ymax, H - padB, padT);

    if (!cachedContourPaths) {
      const levels = [0.75, 1.05, 1.35, 1.65, 1.95, 2.25, 2.60, 3.05, 3.60];
      cachedContourPaths = levels.map((lv, idx) => {
        const segs = marchingContours(xmin, xmax, ymin, ymax, 56, 42, lv);
        const d = segs.map(([a, b]) => `M${X(a[0]).toFixed(1)},${Y(a[1]).toFixed(1)}L${X(b[0]).toFixed(1)},${Y(b[1]).toFixed(1)}`).join(' ');
        const color = idx < 3 ? C.teal : C.maroon;
        const op = (0.54 - idx * 0.032).toFixed(2);
        const w = (idx === 1 || idx === 3 || idx === 5) ? 1.45 : 1.05;
        return `<path d="${d}" stroke="${color}" stroke-opacity="${op}" stroke-width="${w}" fill="none"/>`;
      }).join('');
    }

    const defs =
      P.arrowDef('l01-harr', C.axis) +
      `<radialGradient id="l01-g1" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="${C.teal}" stop-opacity="0.24"/><stop offset="100%" stop-color="${C.teal}" stop-opacity="0"/></radialGradient>` +
      `<radialGradient id="l01-g2" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="${C.orange}" stop-opacity="0.22"/><stop offset="100%" stop-color="${C.orange}" stop-opacity="0"/></radialGradient>` +
      `<clipPath id="l01-hclip"><rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4"/></clipPath>`;

    let body = `<rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4" fill="#fbfcfc" stroke="#dde5e6" stroke-width="1"/>`;
    body += P.axes({
      xScale: X, yScale: Y, xDomain: [xmin, xmax], yDomain: [ymin, ymax],
      xTicks: [-2, -1, 0, 1, 2], yTicks: [-1, 0, 1],
      xLabel: 'w₁', yLabel: 'w₂', arrowId: 'l01-harr'
    });

    const pGlob = traceGD(0.28, -1.42, 0.14, 38);
    const pLoc = traceGD(-2.32, 1.35, 0.14, 38);
    const [gxOpt, gyOpt] = pGlob[pGlob.length - 1];
    const [lxOpt, lyOpt] = pLoc[pLoc.length - 1];

    body += '<g clip-path="url(#l01-hclip)">';
    body += `<ellipse cx="${X(gxOpt).toFixed(1)}" cy="${Y(gyOpt).toFixed(1)}" rx="105" ry="78" fill="url(#l01-g1)"/>`;
    body += `<ellipse cx="${X(lxOpt).toFixed(1)}" cy="${Y(lyOpt).toFixed(1)}" rx="88" ry="68" fill="url(#l01-g2)"/>`;
    body += cachedContourPaths;

    const drawPath = (pts, stroke, fill, show) => {
      if (!show) return '';
      let s = `<polyline points="${pts.map(([a, b]) => `${X(a).toFixed(1)},${Y(b).toFixed(1)}`).join(' ')}" fill="none" stroke="${stroke}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
      for (const k of [0, 3, 7, 13]) {
        const [a, b] = pts[k];
        s += `<circle cx="${X(a).toFixed(1)}" cy="${Y(b).toFixed(1)}" r="${k === 0 ? 4.4 : 2.9}" fill="${fill}" stroke="#fff" stroke-width="1.3"/>`;
      }
      return s;
    };

    body += drawPath(pGlob, C.teal, C.teal, mode === 'both' || mode === 'global');
    body += drawPath(pLoc, C.orangeDeep, C.orange, mode === 'both' || mode === 'local');

    body += `<circle cx="${X(gxOpt).toFixed(1)}" cy="${Y(gyOpt).toFixed(1)}" r="6.2" fill="${C.teal}" stroke="#fff" stroke-width="2"/>`;
    body += `<circle cx="${X(lxOpt).toFixed(1)}" cy="${Y(lyOpt).toFixed(1)}" r="5.8" fill="${C.orange}" stroke="#fff" stroke-width="2"/>`;

    body += `<g transform="translate(${(X(gxOpt) - 52).toFixed(1)},${(Y(gyOpt) - 28).toFixed(1)})">
      <rect width="104" height="21" rx="10.5" fill="${C.teal}" opacity="0.94"/>
      <text x="52" y="14" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">Global min w*</text>
    </g>`;
    body += `<g transform="translate(${(X(lxOpt) - 44).toFixed(1)},${(Y(lyOpt) + 11).toFixed(1)})">
      <rect width="88" height="21" rx="10.5" fill="${C.orangeDeep}" opacity="0.94"/>
      <text x="44" y="14" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">Local min</text>
    </g>`;
    body += '</g>';

    const controls = P.controlsHTML({
      paper,
      presets: [
        { label: 'Both starts', active: mode === 'both' },
        { label: 'Global basin', active: mode === 'global' },
        { label: 'Local basin', active: mode === 'local' }
      ]
    });

    return `<div class="pk-card" data-fig="hero-landscape">
      <div class="pk-header">
        <span class="pk-title">2D Nonconvex Loss Landscape</span>
        ${P.legendHTML([
          { kind: 'line', color: C.teal, label: 'Global basin' },
          { kind: 'line', color: C.orangeDeep, label: 'Local basin' }
        ])}
      </div>
      <div class="pk-stage">${P.svgFrame(W, H, 'Smooth two-valley nonconvex contour plot illustrating gradient descent paths converging to a global minimum versus a local minimum depending on initialization.', body, defs)}</div>
      ${controls}
    </div>`;
  }

  // -------------------------------------------------------------------------
  // 2. Slide 5 Dual-Panel Linked Regression: Data Space <-> Loss Parabola
  // -------------------------------------------------------------------------
  const regPts = [[1, 1], [2, 5], [3, 7], [4, 7]];
  const regState = { w: 1.2 };
  const regMSE = w => 7.5 * (w - 2) * (w - 2) + 1;
  const regGrad = w => 15 * (w - 2);

  function renderRegressionDual(w, paper) {
    const P = window.isePlot, C = P.C;

    // Left pane: Data space (a vs y)
    const WL = 396, HL = 252;
    const XL = P.scale(0, 4.6, 52, WL - 18);
    const YL = P.scale(0, 11.5, HL - 42, 16);
    const defsL = P.arrowDef('l01-regL', C.axis) +
      `<clipPath id="l01-clipL"><rect x="52" y="16" width="${WL - 70}" height="${HL - 58}"/></clipPath>`;

    let svgL = `<rect x="52" y="16" width="${WL - 70}" height="${HL - 58}" fill="#ffffff"/>`;
    svgL += P.axes({
      xScale: XL, yScale: YL, xDomain: [0, 4.6], yDomain: [0, 11.5],
      xTicks: [0, 1, 2, 3, 4], yTicks: [0, 2, 4, 6, 8, 10],
      xLabel: 'Feature a', yLabel: 'Target y',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 0),
      arrowId: 'l01-regL'
    });

    svgL += '<g clip-path="url(#l01-clipL)">';
    // Residual vertical bars & translucent squared-error highlights
    for (const [a, y] of regPts) {
      const yhat = w * a;
      const px = XL(a), py = YL(y), pyh = YL(yhat);
      const top = Math.min(py, pyh), h = Math.abs(py - pyh);
      if (h > 0.5) {
        svgL += `<rect x="${(px - 6).toFixed(1)}" y="${top.toFixed(1)}" width="12" height="${h.toFixed(1)}" fill="${C.orange}" fill-opacity="0.18" rx="2"/>`;
        svgL += `<line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${px.toFixed(1)}" y2="${pyh.toFixed(1)}" stroke="${C.orangeDeep}" stroke-width="2.4" stroke-dasharray="4 2.5"/>`;
      }
    }
    // Fitted line extending cleanly across plot
    const xEnd = 4.5, yEnd = w * xEnd;
    svgL += `<line x1="${XL(0).toFixed(1)}" y1="${YL(0).toFixed(1)}" x2="${XL(xEnd).toFixed(1)}" y2="${YL(yEnd).toFixed(1)}" stroke="${C.maroon}" stroke-width="3" stroke-linecap="round"/>`;

    // Predicted ticks & observed data points
    for (const [a, y] of regPts) {
      const yhat = w * a;
      svgL += `<circle cx="${XL(a).toFixed(1)}" cy="${YL(yhat).toFixed(1)}" r="3.6" fill="#fff" stroke="${C.maroon}" stroke-width="2"/>`;
      svgL += `<circle cx="${XL(a).toFixed(1)}" cy="${YL(y).toFixed(1)}" r="6" fill="${C.teal}" stroke="#fff" stroke-width="1.8"/>`;
      const dy = y >= yhat ? -11 : 17;
      const ly = P.clamp(YL(y) + dy, 30, HL - 48);
      const lx = P.clamp(XL(a) + (y < yhat && YL(y) + 17 > HL - 48 ? 26 : 0), 74, WL - 40);
      svgL += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" fill="${C.teal}" font-size="11.5" font-weight="650" text-anchor="middle">(${a}, ${y})</text>`;
    }
    svgL += '</g>';

    // Right pane: Parameter / Loss space (w vs F(w))
    const WR = 396, HR = 252;
    const XR = P.scale(0, 3.6, 54, WR - 18);
    const YR = P.scale(0, 26, HR - 42, 16);
    const defsR = P.arrowDef('l01-regR', C.axis) +
      `<linearGradient id="l01-parab" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${C.maroon}" stop-opacity="0.18"/>
        <stop offset="100%" stop-color="${C.maroon}" stop-opacity="0.01"/>
      </linearGradient>
      <clipPath id="l01-clipR"><rect x="54" y="16" width="${WR - 72}" height="${HR - 58}"/></clipPath>`;

    let svgR = `<rect x="54" y="16" width="${WR - 72}" height="${HR - 58}" fill="#ffffff"/>`;
    svgR += P.axes({
      xScale: XR, yScale: YR, xDomain: [0, 3.6], yDomain: [0, 26],
      xTicks: [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5], yTicks: [0, 5, 10, 15, 20, 25],
      xLabel: 'Parameter w', yLabel: 'MSE  F(w)',
      xTickFmt: v => P.fmt(v, 1), yTickFmt: v => P.fmt(v, 0),
      arrowId: 'l01-regR'
    });

    svgR += '<g clip-path="url(#l01-clipR)">';
    svgR += `<path d="${P.areaPath(regMSE, 0.15, 3.55, 0, 90, XR, YR)}" fill="url(#l01-parab)"/>`;
    svgR += `<path d="${P.curvePath(regMSE, 0.15, 3.55, 100, XR, YR, [0, 26.5])}" fill="none" stroke="${C.maroon}" stroke-width="3" stroke-linecap="round"/>`;

    // Global optimum marker (2, 1)
    svgR += `<line x1="${XR(2).toFixed(1)}" y1="${YR(1).toFixed(1)}" x2="${XR(2).toFixed(1)}" y2="${YR(0).toFixed(1)}" stroke="${C.teal}" stroke-width="1.4" stroke-dasharray="3 3"/>`;
    svgR += `<circle cx="${XR(2).toFixed(1)}" cy="${YR(1).toFixed(1)}" r="5.5" fill="${C.teal}" stroke="#fff" stroke-width="1.8"/>`;
    svgR += `<text x="${(XR(2) + 8).toFixed(1)}" y="${(YR(1) - 10).toFixed(1)}" fill="${C.teal}" font-size="11.5" font-weight="700">min (2, 1)</text>`;

    // Tangent line at current w
    const fw = regMSE(w), gw = regGrad(w);
    const dt = 0.42;
    const t1 = w - dt, t2 = w + dt;
    svgR += `<line x1="${XR(t1).toFixed(1)}" y1="${YR(fw - gw * dt).toFixed(1)}" x2="${XR(t2).toFixed(1)}" y2="${YR(fw + gw * dt).toFixed(1)}" stroke="${C.orangeDeep}" stroke-width="2" stroke-dasharray="5 3"/>`;

    // Current cursor
    svgR += `<line x1="${XR(w).toFixed(1)}" y1="${YR(fw).toFixed(1)}" x2="${XR(w).toFixed(1)}" y2="${YR(0).toFixed(1)}" stroke="${C.slate}" stroke-width="1.3" stroke-dasharray="3 3"/>`;
    svgR += `<circle cx="${XR(w).toFixed(1)}" cy="${YR(fw).toFixed(1)}" r="6.8" fill="${C.orange}" stroke="#fff" stroke-width="2"/>`;
    svgR += '</g>';

    const errs = regPts.map(([a, y]) => w * a - y);
    const errSum = errs.reduce((s, e) => s + e, 0);
    const isOpt = Math.abs(w - 2) < 1e-6;

    const kpis = P.kpiHTML([
      { label: 'Parameter w', value: P.fmt(w, 2), tone: 'maroon' },
      { label: 'MSE  F(w)', value: P.fmt(fw, 3), tone: isOpt ? 'ok' : 'orange' },
      { label: 'Slope  F′(w)', value: P.signed(gw, 2), tone: isOpt ? 'ok' : 'blue' },
      { label: 'Signed Error Sum', value: P.signed(errSum, 2), tone: 'teal' }
    ]);

    const controls = P.controlsHTML({
      paper,
      sliders: [{ name: 'w', label: 'Model weight w', min: 0.4, max: 3.4, step: 0.05, value: w, display: `w = ${P.fmt(w, 2)}` }],
      presets: [
        { label: 'w = 1.0', active: Math.abs(w - 1.0) < 0.01 },
        { label: 'w = 1.5', active: Math.abs(w - 1.5) < 0.01 },
        { label: 'w* = 2.0 (Global min)', active: isOpt },
        { label: 'w = 3.0', active: Math.abs(w - 3.0) < 0.01 }
      ]
    });

    return `<div class="pk-card" data-fig="regression-dual">
      <div class="pk-header">
        <span class="pk-title">Linked View · Model Predictions &amp; Quadratic Loss Landscape</span>
        ${P.legendHTML([
          { kind: 'dot', color: C.teal, label: 'Training data (aᵢ, yᵢ)' },
          { kind: 'line', color: C.maroon, label: 'Model ŷ = wa / Loss F(w)' },
          { kind: 'dash', color: C.orangeDeep, label: 'Residuals / Tangent slope' }
        ])}
      </div>
      <div class="pk-dual">
        <div class="pk-pane">
          <div class="pk-pane-title"><span>Data Space</span><span class="pk-pane-sub">ŷ = ${P.fmt(w, 2)}a</span></div>
          <div class="pk-stage">${P.svgFrame(WL, HL, `Four training points with linear predictor y-hat equals ${P.fmt(w, 2)} a and vertical residual segments.`, svgL, defsL)}</div>
        </div>
        <div class="pk-pane">
          <div class="pk-pane-title"><span>Parameter Space</span><span class="pk-pane-sub">F(w) = 7.5(w − 2)² + 1</span></div>
          <div class="pk-stage">${P.svgFrame(WR, HR, `Convex quadratic MSE curve F(w) with active marker at w = ${P.fmt(w, 2)} and F(w) = ${P.fmt(fw, 3)}.`, svgR, defsR)}</div>
        </div>
      </div>
      ${kpis}
      ${controls}
    </div>`;
  }

  // -------------------------------------------------------------------------
  // 3. Slide 9 Interactive Hard-Margin SVM: Angle -> Margin Width & Support Vectors
  // -------------------------------------------------------------------------
  const svmPos = [[2, 3], [3, 2], [3, 3], [3.6, 3.2]];
  const svmNeg = [[0, 1], [1, 0], [0, 0], [0.3, 0.2]];
  const svmState = { deg: 24 };

  function evalSVM(deg) {
    const rad = (deg * Math.PI) / 180;
    const u1 = Math.cos(rad), u2 = Math.sin(rad); // unit normal pointing toward +1 class
    const pDots = svmPos.map(([a, b]) => u1 * a + u2 * b);
    const nDots = svmNeg.map(([a, b]) => u1 * a + u2 * b);
    const pMin = Math.min(...pDots);
    const nMax = Math.max(...nDots);
    const gap = pMin - nMax; // perpendicular geometric margin 2 / ||w||
    const feasible = gap > 0.04;
    const mid = (pMin + nMax) / 2;
    const wNorm = feasible ? 2 / gap : NaN;
    const w1 = feasible ? u1 * wNorm : u1;
    const w2 = feasible ? u2 * wNorm : u2;
    const b = feasible ? -mid * wNorm : -mid;
    const obj = feasible ? 0.5 * wNorm * wNorm : NaN;
    const isOpt = feasible && Math.abs(deg - 45) <= 1;
    return { rad, u1, u2, pMin, nMax, gap, feasible, mid, wNorm, w1, w2, b, obj, isOpt, pDots, nDots };
  }

  function clipLineToBox(u1, u2, c, x0, x1, y0, y1) {
    // Line u1*x + u2*y = c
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

  function renderSVMMargin(deg, paper) {
    const P = window.isePlot, C = P.C;
    const st = evalSVM(deg);
    const W = 476, H = 304;
    const xmin = -0.5, xmax = 4.2, ymin = -0.5, ymax = 3.8;
    const padL = 52, padR = 18, padT = 16, padB = 42;
    const X = P.scale(xmin, xmax, padL, W - padR);
    const Y = P.scale(ymin, ymax, H - padB, padT);

    const defs = P.arrowDef('l01-sarr', C.axis) + P.arrowDef('l01-marr', C.maroon) +
      `<clipPath id="l01-sclip"><rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4"/></clipPath>`;

    let body = `<rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4" fill="#fbfcfc" stroke="#dde5e6" stroke-width="1"/>`;
    body += P.axes({
      xScale: X, yScale: Y, xDomain: [xmin, xmax], yDomain: [ymin, ymax],
      xTicks: [0, 1, 2, 3, 4], yTicks: [0, 1, 2, 3],
      xLabel: 'Feature a₁', yLabel: 'Feature a₂',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 0),
      arrowId: 'l01-sarr'
    });

    body += '<g clip-path="url(#l01-sclip)">';
    const segMid = clipLineToBox(st.u1, st.u2, st.mid, xmin, xmax, ymin, ymax);
    const segP = clipLineToBox(st.u1, st.u2, st.pMin, xmin, xmax, ymin, ymax);
    const segN = clipLineToBox(st.u1, st.u2, st.nMax, xmin, xmax, ymin, ymax);

    if (st.feasible && segP && segN) {
      // Shaded margin slab polygon using wide extension along tangent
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
      body += `<line x1="${X(segP[0][0]).toFixed(1)}" y1="${Y(segP[0][1]).toFixed(1)}" x2="${X(segP[1][0]).toFixed(1)}" y2="${Y(segP[1][1]).toFixed(1)}" stroke="${C.teal}" stroke-width="1.6" stroke-dasharray="5 4"/>`;
      body += `<line x1="${X(segN[0][0]).toFixed(1)}" y1="${Y(segN[0][1]).toFixed(1)}" x2="${X(segN[1][0]).toFixed(1)}" y2="${Y(segN[1][1]).toFixed(1)}" stroke="${C.orangeDeep}" stroke-width="1.6" stroke-dasharray="5 4"/>`;

      // Margin width double-headed arrow anchored near center (1.5, 1.5) projected onto midline
      const tAnchor = -st.u2 * 1.55 + st.u1 * 1.55;
      const mx = st.u1 * st.mid + tx * tAnchor;
      const my = st.u2 * st.mid + ty * tAnchor;
      const half = st.gap / 2;
      const p1x = mx - half * st.u1, p1y = my - half * st.u2;
      const p2x = mx + half * st.u1, p2y = my + half * st.u2;
      body += `<line x1="${X(p1x).toFixed(1)}" y1="${Y(p1y).toFixed(1)}" x2="${X(p2x).toFixed(1)}" y2="${Y(p2y).toFixed(1)}" stroke="${C.maroon}" stroke-width="2" marker-start="url(#l01-marr)" marker-end="url(#l01-marr)"/>`;
    }

    if (segMid) {
      body += `<line x1="${X(segMid[0][0]).toFixed(1)}" y1="${Y(segMid[0][1]).toFixed(1)}" x2="${X(segMid[1][0]).toFixed(1)}" y2="${Y(segMid[1][1]).toFixed(1)}" stroke="${st.feasible ? C.maroon : C.red}" stroke-width="2.8"/>`;
    }

    // Plot positive class (+1, teal circles) and negative class (-1, orange diamonds)
    svmPos.forEach(([a, b], i) => {
      const sv = st.feasible && Math.abs(st.pDots[i] - st.pMin) < 0.03;
      if (sv) body += `<circle cx="${X(a).toFixed(1)}" cy="${Y(b).toFixed(1)}" r="10.5" fill="none" stroke="${C.teal}" stroke-width="2" stroke-dasharray="3 2"/>`;
      body += `<circle cx="${X(a).toFixed(1)}" cy="${Y(b).toFixed(1)}" r="6.2" fill="${C.teal}" stroke="#fff" stroke-width="1.8"/>`;
    });
    svmNeg.forEach(([a, b], i) => {
      const sv = st.feasible && Math.abs(st.nDots[i] - st.nMax) < 0.03;
      const px = X(a), py = Y(b);
      if (sv) body += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="10.5" fill="none" stroke="${C.orangeDeep}" stroke-width="2" stroke-dasharray="3 2"/>`;
      body += `<polygon points="${px.toFixed(1)},${(py - 6.8).toFixed(1)} ${(px + 6.8).toFixed(1)},${py.toFixed(1)} ${px.toFixed(1)},${(py + 6.8).toFixed(1)} ${(px - 6.8).toFixed(1)},${py.toFixed(1)}" fill="${C.orange}" stroke="#fff" stroke-width="1.6"/>`;
    });
    body += '</g>';

    const kpis = P.kpiHTML([
      { label: 'Normal angle θ', value: `${P.fmt(deg, 0)}°`, tone: 'blue' },
      { label: 'Margin  2 / ‖w‖₂', value: st.feasible ? P.fmt(st.gap, 2) : '—', tone: st.isOpt ? 'ok' : st.feasible ? 'teal' : 'warn' },
      { label: 'Objective  ½‖w‖₂²', value: st.feasible ? P.fmt(st.obj, 3) : '∞', tone: st.isOpt ? 'ok' : 'maroon' },
      { label: 'Status', value: st.isOpt ? 'Max Margin ✓' : st.feasible ? 'Feasible' : 'Infeasible', tone: st.isOpt ? 'ok' : st.feasible ? 'orange' : 'warn' }
    ]);

    const controls = P.controlsHTML({
      paper,
      sliders: [{ name: 'deg', label: 'Normal direction θ', min: 10, max: 80, step: 1, value: deg, display: `${P.fmt(deg, 0)}°` }],
      presets: [
        { label: 'θ = 20° (Narrow)', active: Math.abs(deg - 20) <= 1 },
        { label: 'θ* = 45° (Max-Margin Optimum)', active: st.isOpt },
        { label: 'θ = 72° (Tilted)', active: Math.abs(deg - 72) <= 1 }
      ]
    });

    return `<div class="pk-card" data-fig="svm-margin">
      <div class="pk-header">
        <span class="pk-title">Hard-Margin SVM · Rotate the Classifier Normal</span>
        ${P.legendHTML([
          { kind: 'dot', color: C.teal, label: 'Class y = +1' },
          { kind: 'diamond', color: C.orange, label: 'Class y = −1' },
          { kind: 'line', color: C.maroon, label: 'wᵀa + b = 0' }
        ])}
      </div>
      <div class="pk-stage">${P.svgFrame(W, H, `2D linearly separable dataset with separating boundary at ${deg} degrees, shaded margin slab width ${st.feasible ? P.fmt(st.gap, 2) : 'infeasible'}, and circled support vectors.`, body, defs)}</div>
      ${kpis}
      ${controls}
    </div>`;
  }

  // -------------------------------------------------------------------------
  // 4. Slide 13 Interactive Smooth Nonconvex Local vs. Global Explorer
  //    f(w) = (1/4)w^4 - (1/3)w^3 - w^2 + 3
  //    f'(w) = w(w + 1)(w - 2) => local min at -1 (31/12), local max at 0 (3), global min at 2 (1/3)
  // -------------------------------------------------------------------------
  const locState = { w0: -1.0, eps: 0.8 };
  const fPoly = w => 0.25 * w ** 4 - (w ** 3) / 3 - w * w + 3;

  function renderLocalGlobal(w0, eps, paper) {
    const P = window.isePlot, C = P.C;
    const W = 546, H = 258;
    const xmin = -2.25, xmax = 2.95, ymin = -0.1, ymax = 5.4;
    const padL = 52, padR = 20, padT = 18, padB = 42;
    const X = P.scale(xmin, xmax, padL, W - padR);
    const Y = P.scale(ymin, ymax, H - padB, padT);

    // Evaluate neighborhood min inside (w0 - eps, w0 + eps)
    const nLo = Math.max(xmin, w0 - eps);
    const nHi = Math.min(xmax, w0 + eps);
    const f0 = fPoly(w0);
    let bestInN = f0, bestW = w0;
    for (let i = 0; i <= 240; i++) {
      const t = nLo + ((nHi - nLo) * i) / 240;
      const ft = fPoly(t);
      if (ft < bestInN - 1e-6) {
        bestInN = ft;
        bestW = t;
      }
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
    // Shaded ε-neighborhood band
    const bandColor = beatsLocal ? C.teal : C.orange;
    body += `<rect x="${X(nLo).toFixed(1)}" y="${padT}" width="${Math.max(0, X(nHi) - X(nLo)).toFixed(1)}" height="${H - padT - padB}" fill="${bandColor}" fill-opacity="0.13"/>`;
    body += `<line x1="${X(nLo).toFixed(1)}" y1="${padT}" x2="${X(nLo).toFixed(1)}" y2="${H - padB}" stroke="${bandColor}" stroke-width="1.4" stroke-dasharray="4 3"/>`;
    body += `<line x1="${X(nHi).toFixed(1)}" y1="${padT}" x2="${X(nHi).toFixed(1)}" y2="${H - padB}" stroke="${bandColor}" stroke-width="1.4" stroke-dasharray="4 3"/>`;

    // Horizontal reference level at f(w0)
    body += `<line x1="${padL}" y1="${Y(f0).toFixed(1)}" x2="${W - padR}" y2="${Y(f0).toFixed(1)}" stroke="${C.slate}" stroke-width="1.2" stroke-dasharray="4 4"/>`;

    // Full nonconvex curve
    body += `<path d="${P.curvePath(fPoly, xmin, xmax, 160, X, Y, [ymin, ymax + 0.5])}" fill="none" stroke="${C.maroon}" stroke-width="3" stroke-linecap="round"/>`;

    // Mark special stationary points cleanly inside clip box
    body += `<circle cx="${X(2).toFixed(1)}" cy="${Y(1 / 3).toFixed(1)}" r="4.6" fill="${C.teal}" stroke="#fff" stroke-width="1.5"/>`;
    body += `<text x="${(X(2) - 10).toFixed(1)}" y="${(Y(1 / 3) + 4).toFixed(1)}" fill="${C.teal}" font-size="11.5" font-weight="700" text-anchor="end">Global min (2, 1/3)</text>`;
    body += `<circle cx="${X(-1).toFixed(1)}" cy="${Y(31 / 12).toFixed(1)}" r="4.4" fill="${C.blue}" stroke="#fff" stroke-width="1.5"/>`;
    body += `<text x="${(X(-1) - 4).toFixed(1)}" y="${(Y(31 / 12) + 21).toFixed(1)}" fill="${C.blue}" font-size="11" font-weight="680" text-anchor="middle">Local min (−1, 31/12)</text>`;

    // Highlight strictly better competitor inside neighborhood if beaten
    if (!beatsLocal) {
      body += `<circle cx="${X(bestW).toFixed(1)}" cy="${Y(bestInN).toFixed(1)}" r="6" fill="${C.red}" stroke="#fff" stroke-width="1.8"/>`;
    }

    // Active candidate point w0
    body += `<line x1="${X(w0).toFixed(1)}" y1="${Y(f0).toFixed(1)}" x2="${X(w0).toFixed(1)}" y2="${H - padB}" stroke="${C.ink}" stroke-width="1.3" stroke-dasharray="3 3"/>`;
    body += `<circle cx="${X(w0).toFixed(1)}" cy="${Y(f0).toFixed(1)}" r="7.2" fill="${beatsLocal ? C.teal : C.orange}" stroke="#fff" stroke-width="2.1"/>`;
    const lblX = P.clamp(X(w0), padL + 84, W - padR - 84);
    body += `<text x="${lblX.toFixed(1)}" y="${(padT + 14).toFixed(1)}" fill="${bandColor}" font-size="11.5" font-weight="700" text-anchor="middle">N_ε(w₀) = (${P.fmt(w0 - eps, 2)}, ${P.fmt(w0 + eps, 2)})</text>`;
    body += '</g>';

    const verdict = isGlobal
      ? 'Global & Local Min ✓'
      : beatsLocal
      ? 'Lowest in N_ε(w₀) ✓'
      : 'Beaten in N_ε(w₀) ✗';

    const kpis = P.kpiHTML([
      { label: 'Candidate w₀', value: P.fmt(w0, 2), tone: 'maroon' },
      { label: 'f(w₀)', value: P.fmt(f0, 3), tone: 'blue' },
      { label: 'Lowest in N_ε(w₀)', value: P.fmt(bestInN, 3), tone: beatsLocal ? 'ok' : 'warn' },
      { label: 'Neighborhood Check', value: verdict, tone: beatsLocal ? 'ok' : 'warn' }
    ]);

    const controls = P.controlsHTML({
      paper,
      sliders: [
        { name: 'w0', label: 'Candidate w₀', min: -1.9, max: 2.6, step: 0.05, value: w0, display: `w₀ = ${P.fmt(w0, 2)}` },
        { name: 'eps', label: 'Radius ε', min: 0.2, max: 3.3, step: 0.05, value: eps, display: `ε = ${P.fmt(eps, 2)}` }
      ],
      presets: [
        { label: 'w₀ = −1, ε = 0.8 (Local min ✓)', active: Math.abs(w0 + 1) < 0.01 && Math.abs(eps - 0.8) < 0.02 },
        { label: 'w₀ = −1, ε = 3.2 (Reaches w = 2)', active: Math.abs(w0 + 1) < 0.01 && Math.abs(eps - 3.2) < 0.02 },
        { label: 'w₀ = 0, ε = 0.6 (Local max)', active: Math.abs(w0) < 0.01 && Math.abs(eps - 0.6) < 0.02 },
        { label: 'w₀ = 2, ε = 1.5 (Global min ✓)', active: Math.abs(w0 - 2) < 0.01 && Math.abs(eps - 1.5) < 0.02 }
      ]
    });

    return `<div class="pk-card" data-fig="local-global">
      <div class="pk-header">
        <span class="pk-title">Smooth Nonconvex Objective · f(w) = ¼w⁴ − ⅓w³ − w² + 3</span>
        ${P.legendHTML([
          { kind: 'line', color: C.maroon, label: 'f(w)' },
          { kind: 'band', color: 'rgba(9,108,112,0.18)', label: 'Neighborhood N_ε(w₀)' },
          { kind: 'dot', color: C.red, label: 'Better neighbor (if any)' }
        ])}
      </div>
      <div class="pk-stage">${P.svgFrame(W, H, `Smooth nonconvex objective curve with local minimum at -1, local maximum at 0, and global minimum at 2. Candidate w0 = ${P.fmt(w0, 2)} tested over radius ${P.fmt(eps, 2)}.`, body, defs)}</div>
      ${kpis}
      ${controls}
    </div>`;
  }

  // -------------------------------------------------------------------------
  // Registry interface (html + mount) for Lecture 01
  // -------------------------------------------------------------------------
  function html(p, paper = false) {
    switch (p.figure) {
      case 'hero-landscape': return renderHeroLandscape(heroState.mode, paper);
      case 'regression-dual': return renderRegressionDual(regState.w, paper);
      case 'svm-margin': return renderSVMMargin(svmState.deg, paper);
      case 'local-global': return renderLocalGlobal(locState.w0, locState.eps, paper);
      default: return '';
    }
  }

  function mount(el, p) {
    const redraw = () => {
      el.innerHTML = html(p, false);
      mount(el, p);
    };

    if (p.figure === 'hero-landscape') {
      const modes = ['both', 'global', 'local'];
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => { heroState.mode = modes[Number(btn.dataset.preset)]; redraw(); };
      });
    } else if (p.figure === 'regression-dual') {
      const inp = el.querySelector('input[data-param="w"]');
      if (inp) inp.oninput = () => { regState.w = inp.valueAsNumber; redraw(); };
      const vals = [1.0, 1.5, 2.0, 3.0];
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => { regState.w = vals[Number(btn.dataset.preset)]; redraw(); };
      });
    } else if (p.figure === 'svm-margin') {
      const inp = el.querySelector('input[data-param="deg"]');
      if (inp) inp.oninput = () => { svmState.deg = inp.valueAsNumber; redraw(); };
      const vals = [20, 45, 72];
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => { svmState.deg = vals[Number(btn.dataset.preset)]; redraw(); };
      });
    } else if (p.figure === 'local-global') {
      el.querySelectorAll('input[data-param]').forEach(inp => {
        inp.oninput = () => {
          locState[inp.dataset.param] = inp.valueAsNumber;
          redraw();
        };
      });
      const presets = [
        { w0: -1.0, eps: 0.8 },
        { w0: -1.0, eps: 3.2 },
        { w0: 0.0, eps: 0.6 },
        { w0: 2.0, eps: 1.5 }
      ];
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => {
          Object.assign(locState, presets[Number(btn.dataset.preset)]);
          redraw();
        };
      });
    }
  }

  window.iseFigures['01'] = { html, mount };
})();
