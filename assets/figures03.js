// Publication-grade interactive visualizations for ISE 5406 Lecture 3.
// Exact 1:1 coordinate aspect ratios and in-place DOM slot updates throughout.
(() => {
  'use strict';
  window.iseFigures = window.iseFigures || {};

  // -------------------------------------------------------------------------
  // 1. Obtuse-Angle Variational Inequality on Box [0, 1.8] x [0, 1.1]
  // -------------------------------------------------------------------------
  const projPresets = [
    { zx: 2.65, zy: 1.55, wAng: 215 },
    { zx: 2.75, zy: 0.55, wAng: 195 },
    { zx: 0.85, zy: 1.70, wAng: 250 }
  ];
  const projState = { zx: 2.65, zy: 1.55, wAng: 215 };

  function buildProjParts(zx, zy, wAng) {
    const P = window.isePlot, C = P.C;
    // Inner plot box 494 x 226 -> x span 4.80 (-0.8..4.0), y span 2.20 (-0.25..1.95) => 102.9 vs 102.7 px/unit (1:1!)
    const W = 560, H = 280;
    const padL = 50, padR = 16, padT = 16, padB = 38;
    const xmin = -0.8, xmax = 4.0, ymin = -0.25, ymax = 1.95;
    const X = P.scale(xmin, xmax, padL, W - padR);
    const Y = P.scale(ymin, ymax, H - padB, padT);

    const px = P.clamp(zx, 0, 1.8), py = P.clamp(zy, 0, 1.1);
    const rad = (wAng * Math.PI) / 180;
    // Pick a point inside the box smoothly from center (0.9, 0.55)
    const wx = P.clamp(0.9 + 0.85 * Math.cos(rad), 0.08, 1.72);
    const wy = P.clamp(0.55 + 0.50 * Math.sin(rad), 0.08, 1.02);

    const vx = zx - px, vy = zy - py;
    const ux = wx - px, uy = wy - py;
    const dot = vx * ux + vy * uy;
    const nv = Math.hypot(vx, vy), nu = Math.hypot(ux, uy);
    const deg = (nv > 1e-6 && nu > 1e-6) ? (Math.acos(P.clamp(dot / (nv * nu), -1, 1)) * 180) / Math.PI : 90;

    const defs = P.arrowDef('l03-pa', C.axis) + P.arrowDef('l03-po', C.orangeDeep) + P.arrowDef('l03-pm', C.maroon) +
      `<clipPath id="l03-pc"><rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4"/></clipPath>`;

    let body = `<rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4" fill="#fbfcfc" stroke="#dde5e6" stroke-width="1"/>`;
    body += P.axes({
      xScale: X, yScale: Y, xDomain: [xmin, xmax], yDomain: [ymin, ymax],
      xTicks: [0, 1, 2, 3], yTicks: [0, 0.5, 1, 1.5],
      xLabel: 'Coordinate w₁', yLabel: 'Coordinate w₂',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 1),
      arrowId: 'l03-pa'
    });

    body += '<g clip-path="url(#l03-pc)">';
    body += `<rect x="${X(0).toFixed(1)}" y="${Y(1.1).toFixed(1)}" width="${(X(1.8) - X(0)).toFixed(1)}" height="${(Y(0) - Y(1.1)).toFixed(1)}" fill="${C.teal}" fill-opacity="0.16" stroke="${C.teal}" stroke-width="2.2"/>`;
    body += `<text x="${X(0.22).toFixed(1)}" y="${Y(0.90).toFixed(1)}" fill="${C.teal}" font-size="12" font-weight="700">S</text>`;

    // Vectors from Pi_S(z) to z and to w
    body += `<line x1="${X(px).toFixed(1)}" y1="${Y(py).toFixed(1)}" x2="${X(zx).toFixed(1)}" y2="${Y(zy).toFixed(1)}" stroke="${C.orangeDeep}" stroke-width="2.4" marker-end="url(#l03-po)"/>`;
    body += `<line x1="${X(px).toFixed(1)}" y1="${Y(py).toFixed(1)}" x2="${X(wx).toFixed(1)}" y2="${Y(wy).toFixed(1)}" stroke="${C.maroon}" stroke-width="2.3" marker-end="url(#l03-pm)"/>`;

    body += `<circle cx="${X(zx).toFixed(1)}" cy="${Y(zy).toFixed(1)}" r="5.6" fill="${C.orange}" stroke="#fff" stroke-width="1.8"/>`;
    body += `<circle cx="${X(wx).toFixed(1)}" cy="${Y(wy).toFixed(1)}" r="5.2" fill="${C.maroon}" stroke="#fff" stroke-width="1.7"/>`;
    body += `<circle cx="${X(px).toFixed(1)}" cy="${Y(py).toFixed(1)}" r="6.0" fill="${C.teal}" stroke="#fff" stroke-width="1.9"/>`;

    body += `<text x="${P.clamp(X(zx) + 10, padL + 20, W - padR - 22).toFixed(1)}" y="${P.clamp(Y(zy) - 8, padT + 14, H - padB - 10).toFixed(1)}" fill="${C.orangeDeep}" font-size="11.5" font-weight="700">z</text>`;
    body += `<text x="${P.clamp(X(wx) - 10, padL + 24, W - padR - 24).toFixed(1)}" y="${P.clamp(Y(wy) + 15, padT + 16, H - padB - 8).toFixed(1)}" fill="${C.maroon}" font-size="11.5" font-weight="700" text-anchor="end">w</text>`;
    body += `<text x="${(X(px) + 12).toFixed(1)}" y="${P.clamp(Y(py) + 16, padT + 16, H - padB - 8).toFixed(1)}" fill="${C.teal}" font-size="11" font-weight="700">Π(z)</text>`;
    body += '</g>';

    const kpiInner = [
      { label: 'Projection Π(z)', value: `(${P.fmt(px, 2)}, ${P.fmt(py, 2)})`, tone: 'teal' },
      { label: 'Distance ‖z−Π‖', value: P.fmt(nv, 2), tone: 'blue' },
      { label: 'Inner Product', value: P.signed(dot, 2), tone: dot <= 1e-6 ? 'ok' : 'warn' },
      { label: 'Angle', value: `${P.fmt(deg, 1)}° ≥ 90°`, tone: 'ok' }
    ].map(it => `<div class="pk-kpi" data-tone="${it.tone}"><span class="pk-kpi-label">${it.label}</span><span class="pk-kpi-val">${it.value}</span></div>`).join('');

    return {
      svg: P.svgFrame(W, H, `Projection onto convex box showing obtuse angle ${P.fmt(deg, 1)} degrees and inner product ${P.signed(dot, 2)}.`, body, defs),
      kpiInner,
      outZx: `z₁ = ${P.fmt(zx, 2)}`,
      outZy: `z₂ = ${P.fmt(zy, 2)}`,
      outW: `w angle = ${P.fmt(wAng, 0)}°`,
      activePresets: projPresets.map(pr => Math.abs(zx - pr.zx) < 0.05 && Math.abs(zy - pr.zy) < 0.05)
    };
  }

  function renderProj(paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildProjParts(projState.zx, projState.zy, projState.wAng);
    const controls = P.controlsHTML({
      paper,
      sliders: [
        { name: 'zx', label: 'Point z₁', min: 0.2, max: 3.6, step: 0.02, value: projState.zx, display: parts.outZx },
        { name: 'zy', label: 'Point z₂', min: 0.1, max: 1.85, step: 0.02, value: projState.zy, display: parts.outZy },
        { name: 'wAng', label: 'Test w ∈ S', min: 0, max: 360, step: 2, value: projState.wAng, display: parts.outW }
      ],
      presets: [
        { label: 'Corner', active: parts.activePresets[0] },
        { label: 'Right Edge', active: parts.activePresets[1] },
        { label: 'Top Edge', active: parts.activePresets[2] }
      ]
    });
    return `<div class="pk-card" data-fig="projection-angle">
      <div class="pk-header">
        <span class="pk-title">Obtuse-Angle Condition · (z − Π<sub>S</sub>(z))ᵀ(w − Π<sub>S</sub>(z)) ≤ 0</span>
        ${P.legendHTML([
          { kind: 'line', color: C.orangeDeep, label: 'z − Π(z)' },
          { kind: 'line', color: C.maroon, label: 'w − Π(z)' }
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

  function updateProj(el, syncInputs) {
    const parts = buildProjParts(projState.zx, projState.zy, projState.wAng);
    const svg = el.querySelector('[data-slot="svg"]');
    const kpis = el.querySelector('[data-slot="kpis"]');
    if (svg) svg.innerHTML = parts.svg;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    const o1 = el.querySelector('[data-out="zx"]'), o2 = el.querySelector('[data-out="zy"]'), o3 = el.querySelector('[data-out="wAng"]');
    if (o1) o1.textContent = parts.outZx;
    if (o2) o2.textContent = parts.outZy;
    if (o3) o3.textContent = parts.outW;
    if (syncInputs) {
      ['zx', 'zy', 'wAng'].forEach(k => {
        const inp = el.querySelector(`input[data-param="${k}"]`);
        if (inp) inp.value = String(projState[k]);
      });
    }
    el.querySelectorAll('[data-preset]').forEach((b, i) => b.setAttribute('aria-pressed', parts.activePresets[i] ? 'true' : 'false'));
  }

  // -------------------------------------------------------------------------
  // 2. Canonical Separating Hyperplane via Projection onto Disk
  // -------------------------------------------------------------------------
  const sepPresets = [
    { ang: 24, dist: 1.25 },
    { ang: 145, dist: 0.90 },
    { ang: -30, dist: 0.45 }
  ];
  const sepState = { ang: 24, dist: 1.25 };

  function buildSepParts(ang, dist) {
    const P = window.isePlot, C = P.C;
    // Inner 494x226 -> x span 6.20 (-3.1..3.1), y span 2.84 (-1.42..1.42) => 79.7 vs 79.6 px/unit (1:1!)
    const W = 560, H = 280;
    const padL = 50, padR = 16, padT = 16, padB = 38;
    const xmin = -3.1, xmax = 3.1, ymin = -1.42, ymax = 1.42;
    const X = P.scale(xmin, xmax, padL, W - padR);
    const Y = P.scale(ymin, ymax, H - padB, padT);

    const R = 0.88;
    const rad = (ang * Math.PI) / 180;
    const ux = Math.cos(rad), uy = Math.sin(rad);
    const px = R * ux, py = R * uy;
    const zx = (R + dist) * ux, zy = (R + dist) * uy;
    const mx = 0.5 * (px + zx), my = 0.5 * (py + zy);
    const tx = -uy, ty = ux;

    const defs = P.arrowDef('l03-sa', C.axis) + P.arrowDef('l03-so', C.orangeDeep) +
      `<clipPath id="l03-sc"><rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4"/></clipPath>`;

    let body = `<rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4" fill="#fbfcfc" stroke="#dde5e6" stroke-width="1"/>`;
    body += P.axes({
      xScale: X, yScale: Y, xDomain: [xmin, xmax], yDomain: [ymin, ymax],
      xTicks: [-3, -2, -1, 0, 1, 2, 3], yTicks: [-1, 0, 1],
      xLabel: 'Coordinate w₁', yLabel: 'Coordinate w₂',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 0),
      arrowId: 'l03-sa', zeroAxes: true
    });

    body += '<g clip-path="url(#l03-sc)">';
    // Halfspace tint on z side
    const L = 8;
    const poly = [
      [mx - L * tx, my - L * ty],
      [mx + L * tx, my + L * ty],
      [mx + L * tx + L * ux, my + L * ty + L * uy],
      [mx - L * tx + L * ux, my - L * ty + L * uy]
    ].map(([a, b]) => `${X(a).toFixed(1)},${Y(b).toFixed(1)}`).join(' ');
    body += `<polygon points="${poly}" fill="${C.orange}" fill-opacity="0.09"/>`;

    // Disk S
    const rx = X(R) - X(0), ry = Y(0) - Y(R);
    body += `<ellipse cx="${X(0).toFixed(1)}" cy="${Y(0).toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="${C.teal}" fill-opacity="0.18" stroke="${C.teal}" stroke-width="2.3"/>`;
    body += `<text x="${X(-0.22).toFixed(1)}" y="${Y(-0.08).toFixed(1)}" fill="${C.teal}" font-size="13" font-weight="700">S</text>`;

    // Separating hyperplane p^T w = alpha
    body += `<line x1="${X(mx - 4 * tx).toFixed(1)}" y1="${Y(my - 4 * ty).toFixed(1)}" x2="${X(mx + 4 * tx).toFixed(1)}" y2="${Y(my + 4 * ty).toFixed(1)}" stroke="${C.maroon}" stroke-width="2.6"/>`;
    // Normal vector p = z - Pi(z)
    body += `<line x1="${X(px).toFixed(1)}" y1="${Y(py).toFixed(1)}" x2="${X(zx).toFixed(1)}" y2="${Y(zy).toFixed(1)}" stroke="${C.orangeDeep}" stroke-width="2.2" marker-end="url(#l03-so)"/>`;

    body += `<circle cx="${X(px).toFixed(1)}" cy="${Y(py).toFixed(1)}" r="5.2" fill="${C.teal}" stroke="#fff" stroke-width="1.7"/>`;
    body += `<circle cx="${X(zx).toFixed(1)}" cy="${Y(zy).toFixed(1)}" r="6.2" fill="${C.orange}" stroke="#fff" stroke-width="1.9"/>`;
    body += `<text x="${P.clamp(X(zx) + (ux >= 0 ? 10 : -10), padL + 22, W - padR - 22).toFixed(1)}" y="${P.clamp(Y(zy) - 8, padT + 14, H - padB - 10).toFixed(1)}" fill="${C.orangeDeep}" font-size="11.5" font-weight="700" text-anchor="${ux >= 0 ? 'start' : 'end'}">z</text>`;
    body += '</g>';

    const halfGap = 0.5 * dist * dist;
    const kpiInner = [
      { label: 'Distance ‖p‖₂', value: P.fmt(dist, 2), tone: 'teal' },
      { label: 'Normal p', value: `(${P.fmt(dist * ux, 2)}, ${P.fmt(dist * uy, 2)})`, tone: 'orange' },
      { label: 'Gap ½‖p‖₂²', value: P.fmt(halfGap, 2), tone: 'ok' },
      { label: 'Separation', value: 'Strict ✓', tone: 'ok' }
    ].map(it => `<div class="pk-kpi" data-tone="${it.tone}"><span class="pk-kpi-label">${it.label}</span><span class="pk-kpi-val">${it.value}</span></div>`).join('');

    return {
      svg: P.svgFrame(W, H, `Separating hyperplane constructed from projection normal p = z - Pi_S(z) at angle ${P.fmt(ang, 0)} degrees.`, body, defs),
      kpiInner,
      outAng: `θ = ${P.fmt(ang, 0)}°`,
      outDist: `d = ${P.fmt(dist, 2)}`,
      activePresets: sepPresets.map(pr => Math.abs(ang - pr.ang) <= 2 && Math.abs(dist - pr.dist) < 0.06)
    };
  }

  function renderSep(paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildSepParts(sepState.ang, sepState.dist);
    const controls = P.controlsHTML({
      paper,
      sliders: [
        { name: 'ang', label: 'Direction θ', min: -180, max: 180, step: 1, value: sepState.ang, display: parts.outAng },
        { name: 'dist', label: 'Distance ‖z − Π(z)‖', min: 0.20, max: 1.80, step: 0.02, value: sepState.dist, display: parts.outDist }
      ],
      presets: [
        { label: '24°, d=1.25', active: parts.activePresets[0] },
        { label: '145°, d=0.90', active: parts.activePresets[1] },
        { label: '−30°, d=0.45', active: parts.activePresets[2] }
      ]
    });
    return `<div class="pk-card" data-fig="separating-hyperplane">
      <div class="pk-header">
        <span class="pk-title">Strict Separation · p = z − Π<sub>S</sub>(z),  α = ½pᵀ(z + Π<sub>S</sub>(z))</span>
        ${P.legendHTML([
          { kind: 'band', color: 'rgba(9,108,112,0.20)', label: 'Closed convex S' },
          { kind: 'line', color: C.maroon, label: 'pᵀw = α' },
          { kind: 'dot', color: C.orange, label: 'z ∉ S' }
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

  function updateSep(el, syncInputs) {
    const parts = buildSepParts(sepState.ang, sepState.dist);
    const svg = el.querySelector('[data-slot="svg"]');
    const kpis = el.querySelector('[data-slot="kpis"]');
    if (svg) svg.innerHTML = parts.svg;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    const o1 = el.querySelector('[data-out="ang"]'), o2 = el.querySelector('[data-out="dist"]');
    if (o1) o1.textContent = parts.outAng;
    if (o2) o2.textContent = parts.outDist;
    if (syncInputs) {
      ['ang', 'dist'].forEach(k => {
        const inp = el.querySelector(`input[data-param="${k}"]`);
        if (inp) inp.value = String(sepState[k]);
      });
    }
    el.querySelectorAll('[data-preset]').forEach((b, i) => b.setAttribute('aria-pressed', parts.activePresets[i] ? 'true' : 'false'));
  }

  // -------------------------------------------------------------------------
  // 3. Supporting Hyperplanes: Smooth Disk vs. L1 Diamond Corner (visual)
  // -------------------------------------------------------------------------
  const supState = { mode: 1, ang: 0, tilt: 0 };

  function buildSupParts(mode, ang, tilt) {
    const P = window.isePlot, C = P.C;
    // Exact 1:1 square inside 355x306 (inner 288x250 -> x span 3.46, y span 3.00 -> 83.2 vs 83.3 px/unit)
    const W = 355, H = 306;
    const padL = 48, padR = 19, padT = 16, padB = 40;
    const xmin = -1.73, xmax = 1.73, ymin = -1.5, ymax = 1.5;
    const X = P.scale(xmin, xmax, padL, W - padR);
    const Y = P.scale(ymin, ymax, H - padB, padT);

    let bx, by, nx, ny, uniqueNormal, coneDesc;
    if (mode === 0) {
      // Smooth disk
      const r = (ang * Math.PI) / 180;
      bx = Math.cos(r); by = Math.sin(r);
      nx = bx; ny = by;
      uniqueNormal = true;
      coneDesc = 'Unique normal';
    } else {
      // L1 diamond at corner (1, 0): valid normal angles in [-45, +45] deg!
      bx = 1.0; by = 0.0;
      const r = (tilt * Math.PI) / 180;
      nx = Math.cos(r); ny = Math.sin(r);
      uniqueNormal = false;
      coneDesc = Math.abs(tilt) <= 45 ? 'Valid normal ✓' : 'Cuts into S ✗';
    }
    const valid = mode === 0 || Math.abs(tilt) <= 45.01;
    const tx = -ny, ty = nx;

    const defs = P.arrowDef('l03-ua', C.axis) + P.arrowDef('l03-uo', valid ? C.orangeDeep : C.red) +
      `<clipPath id="l03-uc"><rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4"/></clipPath>`;

    let body = `<rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="4" fill="#fbfcfc" stroke="#dde5e6" stroke-width="1"/>`;
    body += P.axes({
      xScale: X, yScale: Y, xDomain: [xmin, xmax], yDomain: [ymin, ymax],
      xTicks: [-1, 0, 1], yTicks: [-1, 0, 1],
      xLabel: 'w₁', yLabel: 'w₂',
      xTickFmt: v => P.fmt(v, 0), yTickFmt: v => P.fmt(v, 0),
      arrowId: 'l03-ua', zeroAxes: true
    });

    body += '<g clip-path="url(#l03-uc)">';
    if (mode === 0) {
      const rx = X(1) - X(0), ry = Y(0) - Y(1);
      body += `<ellipse cx="${X(0).toFixed(1)}" cy="${Y(0).toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="${C.teal}" fill-opacity="0.16" stroke="${C.teal}" stroke-width="2.2"/>`;
    } else {
      // Shade valid normal cone at (1, 0)
      const cone = [[1, 0], [1.75, 0.75], [1.75, -0.75]].map(([a, b]) => `${X(a).toFixed(1)},${Y(b).toFixed(1)}`).join(' ');
      body += `<polygon points="${cone}" fill="${C.orange}" fill-opacity="0.14"/>`;
      const pts = [[1, 0], [0, 1], [-1, 0], [0, -1]].map(([a, b]) => `${X(a).toFixed(1)},${Y(b).toFixed(1)}`).join(' ');
      body += `<polygon points="${pts}" fill="${C.teal}" fill-opacity="0.16" stroke="${C.teal}" stroke-width="2.2"/>`;
    }
    body += `<line x1="${X(bx - 3 * tx).toFixed(1)}" y1="${Y(by - 3 * ty).toFixed(1)}" x2="${X(bx + 3 * tx).toFixed(1)}" y2="${Y(by + 3 * ty).toFixed(1)}" stroke="${valid ? C.maroon : C.red}" stroke-width="2.5" ${valid ? '' : 'stroke-dasharray="5 3"'}/>`;
    body += `<line x1="${X(bx).toFixed(1)}" y1="${Y(by).toFixed(1)}" x2="${X(bx + 0.55 * nx).toFixed(1)}" y2="${Y(by + 0.55 * ny).toFixed(1)}" stroke="${valid ? C.orangeDeep : C.red}" stroke-width="2.2" marker-end="url(#l03-uo)"/>`;
    body += `<circle cx="${X(bx).toFixed(1)}" cy="${Y(by).toFixed(1)}" r="5.6" fill="${C.maroon}" stroke="#fff" stroke-width="1.8"/>`;
    body += '</g>';

    const kpiInner = [
      ['Boundary', mode === 0 ? 'Smooth (ℓ₂)' : 'Corner (1, 0)', 'blue'],
      ['Normal p', `(${P.fmt(nx, 2)}, ${P.fmt(ny, 2)})`, 'orange'],
      ['Supports S?', valid ? 'Yes ✓' : 'No ✗', valid ? 'ok' : 'warn'],
      ['Uniqueness', uniqueNormal ? 'Unique' : 'Cone [−45°, 45°]', uniqueNormal ? 'teal' : 'maroon']
    ].map(([l, v, t]) => `<div class="pk-kpi" data-tone="${t}"><span class="pk-kpi-label">${l}</span><span class="pk-kpi-val">${v}</span></div>`).join('');

    return {
      svg: P.svgFrame(W, H, `Supporting hyperplane at boundary point showing ${coneDesc}.`, body, defs),
      kpiInner,
      outCtrl: mode === 0 ? `θ = ${P.fmt(ang, 0)}°` : `φ = ${P.fmt(tilt, 0)}°`,
      ctrlLabel: mode === 0 ? 'Boundary θ' : 'Normal tilt φ',
      cMin: mode === 0 ? -180 : -75,
      cMax: mode === 0 ? 180 : 75,
      cVal: mode === 0 ? ang : tilt,
      activeModes: [mode === 0, mode === 1]
    };
  }

  function renderSup(paper) {
    const P = window.isePlot, C = P.C;
    const parts = buildSupParts(supState.mode, supState.ang, supState.tilt);
    const controls = P.controlsHTML({
      paper,
      sliders: [{ name: 'ctrl', label: parts.ctrlLabel, min: parts.cMin, max: parts.cMax, step: 1, value: parts.cVal, display: parts.outCtrl }],
      presets: [
        { label: 'Smooth Disk', active: parts.activeModes[0] },
        { label: 'ℓ₁ Corner', active: parts.activeModes[1] }
      ]
    });
    return `<div class="pk-card" data-fig="supporting-hyperplane">
      <div class="pk-header">
        <span class="pk-title">Supporting Hyperplane at w̄ ∈ ∂S</span>
        ${P.legendHTML([
          { kind: 'line', color: C.maroon, label: 'pᵀw = pᵀw̄' },
          { kind: 'band', color: 'rgba(232,119,34,0.22)', label: 'Normal cone' }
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

  function updateSup(el, syncSlider) {
    const parts = buildSupParts(supState.mode, supState.ang, supState.tilt);
    const svg = el.querySelector('[data-slot="svg"]');
    const kpis = el.querySelector('[data-slot="kpis"]');
    const out = el.querySelector('[data-out="ctrl"]');
    const lbl = el.querySelector('.pk-slider-label');
    if (svg) svg.innerHTML = parts.svg;
    if (kpis) kpis.innerHTML = parts.kpiInner;
    if (out) out.textContent = parts.outCtrl;
    if (lbl) lbl.textContent = parts.ctrlLabel;
    if (syncSlider) {
      const inp = el.querySelector('input[data-param="ctrl"]');
      if (inp) {
        inp.min = String(parts.cMin);
        inp.max = String(parts.cMax);
        inp.value = String(parts.cVal);
      }
    }
    el.querySelectorAll('[data-preset]').forEach((b, i) => b.setAttribute('aria-pressed', parts.activeModes[i] ? 'true' : 'false'));
  }

  function html(p, paper = false) {
    switch (p.figure) {
      case 'projection-angle': return renderProj(paper);
      case 'separating-hyperplane': return renderSep(paper);
      case 'supporting-hyperplane': return renderSup(paper);
      default: return '';
    }
  }

  function mount(el, p) {
    if (p.figure === 'projection-angle') {
      el.querySelectorAll('input[data-param]').forEach(inp => {
        inp.oninput = () => { projState[inp.dataset.param] = inp.valueAsNumber; updateProj(el, false); };
      });
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => { Object.assign(projState, projPresets[Number(btn.dataset.preset)]); updateProj(el, true); };
      });
    } else if (p.figure === 'separating-hyperplane') {
      el.querySelectorAll('input[data-param]').forEach(inp => {
        inp.oninput = () => { sepState[inp.dataset.param] = inp.valueAsNumber; updateSep(el, false); };
      });
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => { Object.assign(sepState, sepPresets[Number(btn.dataset.preset)]); updateSep(el, true); };
      });
    } else if (p.figure === 'supporting-hyperplane') {
      const inp = el.querySelector('input[data-param="ctrl"]');
      if (inp) {
        inp.oninput = () => {
          if (supState.mode === 0) supState.ang = inp.valueAsNumber;
          else supState.tilt = inp.valueAsNumber;
          updateSup(el, false);
        };
      }
      el.querySelectorAll('[data-preset]').forEach(btn => {
        btn.onclick = () => { supState.mode = Number(btn.dataset.preset); updateSup(el, true); };
      });
    }
  }

  window.iseFigures['03'] = { html, mount };
})();
