// Lecture 0 cover art: curved nonlinear feasible set, objective contours, and gradient path.
(() => {
  'use strict';
  window.iseFigures = window.iseFigures || {};

  function coverArt() {
    const P = window.isePlot;
    const C = P.C;
    const W = 468, H = 362;
    const padL = 50, padR = 20, padT = 22, padB = 42;
    const X = P.scale(-2.4, 2.8, padL, W - padR);
    const Y = P.scale(-1.9, 2.3, H - padB, padT);

    // Objective contours centered at unconstrained minimum (1.8, 1.35)
    // Constrained feasible set: smooth ellipse 0.45*(x+0.35)^2 + 0.85*(y+0.15)^2 <= 1
    const cx = -0.35, cy = -0.15;
    const rx = Math.sqrt(1 / 0.45), ry = Math.sqrt(1 / 0.85);
    const ox = 1.85, oy = 1.35;

    let body = '';
    const defs =
      P.arrowDef('l00-arr', C.axis) +
      P.arrowDef('l00-grad', C.orangeDeep) +
      `<linearGradient id="l00-feas" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${C.teal}" stop-opacity="0.16"/>
        <stop offset="100%" stop-color="${C.maroon}" stop-opacity="0.22"/>
      </linearGradient>
      <clipPath id="l00-clip"><rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="5"/></clipPath>`;

    body += `<rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="5" fill="#fbfcfc" stroke="#dde5e6" stroke-width="1"/>`;
    body += P.axes({
      xScale: X, yScale: Y,
      xDomain: [-2.4, 2.8], yDomain: [-1.9, 2.3],
      xTicks: [-2, -1, 0, 1, 2], yTicks: [-1, 0, 1, 2],
      xLabel: 'w₁', yLabel: 'w₂',
      arrowId: 'l00-arr'
    });

    body += '<g clip-path="url(#l00-clip)">';
    // Elliptical objective level curves centered at (ox, oy)
    for (const r of [0.42, 0.82, 1.24, 1.66, 2.12, 2.62, 3.15]) {
      const ex = (X(ox + r * 1.15) - X(ox));
      const ey = (Y(oy - r * 0.82) - Y(oy));
      body += `<ellipse cx="${X(ox).toFixed(1)}" cy="${Y(oy).toFixed(1)}" rx="${ex.toFixed(1)}" ry="${ey.toFixed(1)}" fill="none" stroke="${C.maroon}" stroke-opacity="0.34" stroke-width="1.35" stroke-dasharray="5 4"/>`;
    }

    // Curved nonlinear feasible region S
    const frx = X(cx + rx) - X(cx);
    const fry = Y(cy - ry) - Y(cy);
    body += `<ellipse cx="${X(cx).toFixed(1)}" cy="${Y(cy).toFixed(1)}" rx="${frx.toFixed(1)}" ry="${fry.toFixed(1)}" fill="url(#l00-feas)" stroke="${C.teal}" stroke-width="2.4"/>`;

    // Constrained optimum on boundary near (0.77, 0.56)
    const tx = 0.77, ty = 0.56;
    // Smooth tangent line at (tx, ty)
    body += `<line x1="${X(tx - 0.85).toFixed(1)}" y1="${Y(ty + 0.70).toFixed(1)}" x2="${X(tx + 0.90).toFixed(1)}" y2="${Y(ty - 0.74).toFixed(1)}" stroke="${C.slate}" stroke-width="1.5" stroke-dasharray="4 3"/>`;

    // Projected/iterative trajectory inside S converging to (tx, ty)
    const path = [[-1.35, -0.75], [-0.88, -0.25], [-0.32, 0.14], [0.22, 0.42], [0.58, 0.53], [tx, ty]];
    body += `<polyline points="${path.map(([a, b]) => `${X(a).toFixed(1)},${Y(b).toFixed(1)}`).join(' ')}" fill="none" stroke="${C.maroon}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
    for (let i = 0; i < path.length - 1; i++) {
      body += `<circle cx="${X(path[i][0]).toFixed(1)}" cy="${Y(path[i][1]).toFixed(1)}" r="${i === 0 ? 4.4 : 3.2}" fill="${C.maroon}" stroke="#fff" stroke-width="1.4"/>`;
    }

    // Negative gradient arrow pointing toward unconstrained min
    body += `<line x1="${X(tx).toFixed(1)}" y1="${Y(ty).toFixed(1)}" x2="${X(tx + 0.62).toFixed(1)}" y2="${Y(ty + 0.48).toFixed(1)}" stroke="${C.orangeDeep}" stroke-width="2.4" marker-end="url(#l00-grad)"/>`;

    // Key points & crisp labels
    body += `<circle cx="${X(ox).toFixed(1)}" cy="${Y(oy).toFixed(1)}" r="4.8" fill="#fff" stroke="${C.maroon}" stroke-width="2.2"/>`;
    body += `<circle cx="${X(tx).toFixed(1)}" cy="${Y(ty).toFixed(1)}" r="6.8" fill="${C.orange}" stroke="#fff" stroke-width="2.2"/>`;

    body += `<text x="${X(-1.35).toFixed(1)}" y="${Y(-1.25).toFixed(1)}" fill="${C.teal}" font-size="13.5" font-weight="700">Feasible set <tspan class="pk-math">S</tspan></text>`;
    body += `<text x="${X(ox - 0.15).toFixed(1)}" y="${Y(oy + 0.25).toFixed(1)}" fill="${C.maroon}" font-size="12" font-weight="650" text-anchor="middle">Unconstrained min</text>`;
    body += `<text x="${X(tx + 0.66).toFixed(1)}" y="${Y(ty + 0.62).toFixed(1)}" fill="${C.orangeDeep}" font-size="12.5" font-weight="700">−∇<tspan class="pk-math">f</tspan>(<tspan class="pk-math">w</tspan>*)</text>`;
    body += `<g transform="translate(${(X(tx) - 86).toFixed(1)},${(Y(ty) - 32).toFixed(1)})">
      <rect width="78" height="22" rx="11" fill="${C.maroon}" opacity="0.93"/>
      <text x="39" y="14.5" fill="#fff" font-size="11.5" font-weight="700" text-anchor="middle">Optimal w*</text>
    </g>`;
    body += '</g>';

    return `<div class="pk-card">
      <div class="pk-header">
        <span class="pk-title">Constrained Nonlinear Optimization</span>
        ${P.legendHTML([
          { kind: 'band', color: 'rgba(9,108,112,0.22)', label: 'Feasible set S' },
          { kind: 'dash', color: C.maroon, label: 'Level curves f(w)' },
          { kind: 'line', color: C.maroon, label: 'Iterates' }
        ])}
      </div>
      <div class="pk-stage">${P.svgFrame(W, H, 'Curved elliptical feasible set S with dashed objective level curves, a trajectory converging to boundary optimum w*, and negative gradient normal to the boundary.', body, defs)}</div>
    </div>`;
  }

  window.iseFigures['00'] = {
    html(p) {
      if (p.figure === 'cover') return coverArt();
      return '';
    },
    mount() {}
  };
})();
