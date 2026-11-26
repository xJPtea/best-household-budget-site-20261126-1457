// Charts drawn by hand as inline SVG — no chart library, no network.
// Both functions return an SVG string ready to drop into a page.

import { money, moneyShort, percent } from './format.js';

// Grouped bars: income (teal) vs spending (coral) for each month.
export function trendChart(months) {
  const width = 640;
  const height = 260;
  const padLeft = 48;
  const padBottom = 28;
  const padTop = 14;
  const plotW = width - padLeft - 16;
  const plotH = height - padTop - padBottom;
  const max = Math.max(...months.flatMap((m) => [m.income, m.spent])) * 1.08;
  const slot = plotW / months.length;
  const barW = Math.min(30, slot / 3.4);

  const y = (v) => padTop + plotH - (v / max) * plotH;
  let grid = '';
  for (let i = 0; i <= 4; i++) {
    const v = (max / 1.08 / 4) * i;
    const gy = y(v);
    grid += `<line x1="${padLeft}" y1="${gy}" x2="${width - 16}" y2="${gy}" stroke="#e3dccb" stroke-width="1"/>` +
      `<text x="${padLeft - 8}" y="${gy + 4}" text-anchor="end" font-size="11" fill="#6b6558">${moneyShort(v)}</text>`;
  }
  let bars = '';
  months.forEach((m, i) => {
    const cx = padLeft + slot * i + slot / 2;
    bars += `<rect x="${cx - barW - 3}" y="${y(m.income)}" width="${barW}" height="${padTop + plotH - y(m.income)}" rx="3" fill="#0f4c4c"/>` +
      `<rect x="${cx + 3}" y="${y(m.spent)}" width="${barW}" height="${padTop + plotH - y(m.spent)}" rx="3" fill="#c25e3a"/>` +
      `<text x="${cx}" y="${height - 8}" text-anchor="middle" font-size="12" fill="#3d3a33">${m.month}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Monthly income versus spending, June to November 2026">${grid}${bars}</svg>`;
}

// Donut: each slice is a spending category's share of the month's spending.
export function categoryDonut(parts) {
  const size = 240;
  const r = 88;
  const cx = size / 2;
  const cy = size / 2;
  const circ = 2 * Math.PI * r;
  const total = parts.reduce((s, p) => s + p.amount, 0);
  let offset = 0;
  let slices = '';
  parts.forEach((p) => {
    const frac = p.amount / total;
    const len = frac * circ;
    slices += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${p.color}" stroke-width="34" ` +
      `stroke-dasharray="${Math.max(len - 2, 0)} ${circ - len + 2}" stroke-dashoffset="${-offset}" />`;
    offset += len;
  });
  return `<svg viewBox="0 0 ${size} ${size}" width="100%" style="max-width:240px" role="img" aria-label="Spending by category for November 2026">${slices}` +
    `<text x="${cx}" y="${cy - 6}" text-anchor="middle" font-size="22" font-weight="700" fill="#1e2a26">${money(total)}</text>` +
    `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="12" fill="#6b6558">spent in November</text></svg>`;
}

// A plain horizontal bar used for budget progress.
export function progressBar(frac, color) {
  const pct = Math.min(frac * 100, 100);
  const over = frac > 1;
  return `<div class="bar" role="img" aria-label="${percent(frac)} of budget used"><div class="bar-fill" style="width:${pct}%;background:${over ? '#b23a1d' : color}"></div></div>`;
}
