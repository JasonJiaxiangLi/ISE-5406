// Shared publication-grade SVG plotting and interactive controls for ISE 5406.
window.isePlot = (() => {
  'use strict';

  const C = Object.freeze({
    maroon: '#861f41',
    maroonDark: '#5e142d',
    maroonSoft: '#f6e7ec',
    orange: '#e87722',
    orangeDeep: '#b8500b',
    orangeSoft: '#fdf1e6',
    teal: '#096c70',
    tealSoft: '#e6f4f3',
    blue: '#1f5a8a',
    blueSoft: '#edf4fa',
    green: '#16794c',
    red: '#b52b3b',
    ink: '#182428',
    slate: '#475569',
    muted: '#64748b',
    grid: '#e6ecec',
    axis: '#5f717a',
    paper: '#ffffff'
  });

  const fmt = (v, n = 2) => {
    const rounded = Math.abs(v) < 1e-10 ? 0 : +v.toFixed(n);
    return String(rounded).replace('-', '−');
  };

  const signed = (v, n = 2) => {
    const rounded = Math.abs(v) < 1e-10 ? 0 : +v.toFixed(n);
    if (rounded > 0) return '+' + String(rounded);
    if (rounded < 0) return '−' + String(Math.abs(rounded));
    return '0';
  };

  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  const scale = (d0, d1, r0, r1) => v => r0 + ((v - d0) / (d1 - d0)) * (r1 - r0);

  function svgFrame(width, height, label, body, defs = '') {
    const defBlock = defs ? `<defs>${defs}</defs>` : '';
    return `<svg role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}">${defBlock}${body}</svg>`;
  }

  function arrowDef(id, color = C.axis) {
    return `<marker id="${id}" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M1.2 1.6 L8.6 5 L1.2 8.4 z" fill="${color}"/>
    </marker>`;
  }

  function axes({
    xScale, yScale, xDomain, yDomain,
    xTicks = [], yTicks = [],
    xLabel = '', yLabel = '',
    xTickFmt = v => fmt(v, 1),
    yTickFmt = v => fmt(v, 1),
    arrowId = '',
    zeroAxes = false
  }) {
    const [x0, x1] = xDomain;
    const [y0, y1] = yDomain;
    const left = xScale(x0), right = xScale(x1);
    const bottom = yScale(y0), top = yScale(y1);
    let out = '';

    // Subtle gridlines
    for (const y of yTicks) {
      const py = yScale(y);
      out += `<line x1="${left.toFixed(1)}" y1="${py.toFixed(1)}" x2="${right.toFixed(1)}" y2="${py.toFixed(1)}" stroke="${C.grid}" stroke-width="1"/>`;
    }
    for (const x of xTicks) {
      const px = xScale(x);
      out += `<line x1="${px.toFixed(1)}" y1="${top.toFixed(1)}" x2="${px.toFixed(1)}" y2="${bottom.toFixed(1)}" stroke="${C.grid}" stroke-width="1"/>`;
    }

    // Optional interior zero axes
    if (zeroAxes && x0 < 0 && x1 > 0) {
      const px = xScale(0);
      out += `<line x1="${px.toFixed(1)}" y1="${top.toFixed(1)}" x2="${px.toFixed(1)}" y2="${bottom.toFixed(1)}" stroke="#b9c6ca" stroke-width="1.2"/>`;
    }
    if (zeroAxes && y0 < 0 && y1 > 0) {
      const py = yScale(0);
      out += `<line x1="${left.toFixed(1)}" y1="${py.toFixed(1)}" x2="${right.toFixed(1)}" y2="${py.toFixed(1)}" stroke="#b9c6ca" stroke-width="1.2"/>`;
    }

    // Main frame axes
    const marker = arrowId ? ` marker-end="url(#${arrowId})"` : '';
    out += `<line x1="${left.toFixed(1)}" y1="${bottom.toFixed(1)}" x2="${(right + (arrowId ? 6 : 0)).toFixed(1)}" y2="${bottom.toFixed(1)}" stroke="${C.axis}" stroke-width="1.45"${marker}/>`;
    out += `<line x1="${left.toFixed(1)}" y1="${bottom.toFixed(1)}" x2="${left.toFixed(1)}" y2="${(top - (arrowId ? 6 : 0)).toFixed(1)}" stroke="${C.axis}" stroke-width="1.45"${marker}/>`;

    // Tick marks and labels
    for (const x of xTicks) {
      const px = xScale(x);
      out += `<line x1="${px.toFixed(1)}" y1="${bottom.toFixed(1)}" x2="${px.toFixed(1)}" y2="${(bottom + 4.5).toFixed(1)}" stroke="${C.axis}" stroke-width="1.2"/>`;
      out += `<text x="${px.toFixed(1)}" y="${(bottom + 17).toFixed(1)}" fill="${C.slate}" font-size="11.5" text-anchor="middle">${xTickFmt(x)}</text>`;
    }
    for (const y of yTicks) {
      const py = yScale(y);
      out += `<line x1="${(left - 4.5).toFixed(1)}" y1="${py.toFixed(1)}" x2="${left.toFixed(1)}" y2="${py.toFixed(1)}" stroke="${C.axis}" stroke-width="1.2"/>`;
      out += `<text x="${(left - 8).toFixed(1)}" y="${(py + 4.0).toFixed(1)}" fill="${C.slate}" font-size="11.5" text-anchor="end">${yTickFmt(y)}</text>`;
    }

    if (xLabel) {
      out += `<text x="${((left + right) / 2).toFixed(1)}" y="${(bottom + 32).toFixed(1)}" fill="${C.ink}" font-size="12.5" font-weight="600" text-anchor="middle">${xLabel}</text>`;
    }
    if (yLabel) {
      const midY = (top + bottom) / 2;
      const yx = Math.max(11, left - 38);
      out += `<text x="${yx.toFixed(1)}" y="${midY.toFixed(1)}" fill="${C.ink}" font-size="12.5" font-weight="600" text-anchor="middle" transform="rotate(-90 ${yx.toFixed(1)} ${midY.toFixed(1)})">${yLabel}</text>`;
    }

    return out;
  }

  function curvePath(fn, x0, x1, steps, xScale, yScale, clipY = null) {
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const x = x0 + ((x1 - x0) * i) / steps;
      const y = fn(x);
      if (!Number.isFinite(y)) continue;
      if (clipY && (y < clipY[0] || y > clipY[1])) continue;
      pts.push(`${xScale(x).toFixed(2)},${yScale(y).toFixed(2)}`);
    }
    if (!pts.length) return '';
    return 'M' + pts[0] + ' L' + pts.slice(1).join(' L');
  }

  function areaPath(fn, x0, x1, yBase, steps, xScale, yScale) {
    const topPts = [];
    for (let i = 0; i <= steps; i++) {
      const x = x0 + ((x1 - x0) * i) / steps;
      const y = fn(x);
      if (!Number.isFinite(y)) continue;
      topPts.push(`${xScale(x).toFixed(2)},${yScale(y).toFixed(2)}`);
    }
    if (topPts.length < 2) return '';
    const base = yScale(yBase).toFixed(2);
    return `M${xScale(x0).toFixed(2)},${base} L${topPts.join(' L')} L${xScale(x1).toFixed(2)},${base} Z`;
  }

  function legendHTML(items) {
    return `<div class="pk-legend">${items.map(it => {
      let swatch = '';
      if (it.kind === 'dot') swatch = `<span class="pk-swatch-dot" style="background:${it.color}"></span>`;
      else if (it.kind === 'diamond') swatch = `<span class="pk-swatch-diamond" style="background:${it.color}"></span>`;
      else if (it.kind === 'dash') swatch = `<span class="pk-swatch-dash" style="color:${it.color}"></span>`;
      else if (it.kind === 'band') swatch = `<span class="pk-swatch-band" style="background:${it.color}"></span>`;
      else swatch = `<span class="pk-swatch-line" style="color:${it.color}"></span>`;
      return `<span class="pk-legend-item">${swatch}<span>${it.label}</span></span>`;
    }).join('')}</div>`;
  }

  function kpiHTML(items) {
    return `<div class="pk-kpis">${items.map(it =>
      `<div class="pk-kpi" data-tone="${it.tone || 'maroon'}"><span class="pk-kpi-label">${it.label}</span><span class="pk-kpi-val">${it.value}</span></div>`
    ).join('')}</div>`;
  }

  function controlsHTML({ sliders = [], presets = [], paper = false }) {
    if (paper || (!sliders.length && !presets.length)) return '';
    const sliderRow = sliders.length ? `<div class="pk-sliders">${sliders.map(s => `
      <label class="pk-slider">
        <span class="pk-slider-label">${s.label}</span>
        <span class="pk-slider-val" data-out="${s.name}">${s.display}</span>
        <input type="range" data-param="${s.name}" min="${s.min}" max="${s.max}" step="${s.step}" value="${s.value}" aria-label="${s.aria || s.label}">
      </label>`).join('')}</div>` : '';
    const presetRow = presets.length ? `<div class="pk-presets"><span class="pk-presets-label">Try:</span>${presets.map((pr, idx) =>
      `<button type="button" class="pk-preset" data-preset="${idx}" aria-pressed="${pr.active ? 'true' : 'false'}">${pr.label}</button>`
    ).join('')}</div>` : '';
    return `<div class="pk-controls">${sliderRow}${presetRow}</div>`;
  }

  return { C, fmt, signed, clamp, scale, svgFrame, arrowDef, axes, curvePath, areaPath, legendHTML, kpiHTML, controlsHTML };
})();
