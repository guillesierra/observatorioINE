import { formatNumber } from '../../utils/format.js';

export function getScatterChartMarkup(relation) {
  if (!relation?.points?.length) {
    return '<div class="loading-block">No hay puntos suficientes para dibujar esta relación.</div>';
  }

  const width = 520;
  const height = 320;
  const pad = { top: 18, right: 22, bottom: 58, left: 64 };
  const xValues = relation.points.map((point) => point.x);
  const yValues = relation.points.map((point) => point.y);
  const minX = Math.min(...xValues);
  const maxX = Math.max(...xValues);
  const minY = Math.min(...yValues);
  const maxY = Math.max(...yValues);
  const rangeX = maxX - minX || 1;
  const rangeY = maxY - minY || 1;
  const color = relation.correlation >= 0 ? '#c43b2b' : '#1c6a42';
  const xDigits = Number.isFinite(relation.xDigits) ? relation.xDigits : relation.digits;
  const yDigits = Number.isFinite(relation.yDigits) ? relation.yDigits : relation.digits;

  const x = (value) => pad.left + ((value - minX) / rangeX) * (width - pad.left - pad.right);
  const y = (value) => height - pad.bottom - ((value - minY) / rangeY) * (height - pad.top - pad.bottom);
  const xTicks = Array.from({ length: 5 }, (_, index) => minX + (rangeX / 4) * index);
  const yTicks = Array.from({ length: 5 }, (_, index) => minY + (rangeY / 4) * index).reverse();

  return `
    <svg viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${relation.leftLabel} frente a ${relation.rightLabel}">
      ${yTicks.map((tick) => `
        <g>
          <line x1="${pad.left}" y1="${y(tick)}" x2="${width - pad.right}" y2="${y(tick)}" stroke="#e5e2da" stroke-width="1"/>
          <text x="${pad.left - 8}" y="${y(tick) + 4}" text-anchor="end" font-size="10" fill="#8f8d87">${formatNumber(tick, yDigits)}</text>
        </g>
      `).join('')}

      ${xTicks.map((tick) => `
        <text x="${x(tick)}" y="${height - 16}" text-anchor="middle" font-size="10" fill="#8f8d87">${formatNumber(tick, xDigits)}</text>
      `).join('')}

      <text x="${width / 2}" y="${height - 2}" text-anchor="middle" font-size="11" fill="#8f8d87">${relation.xLabel ?? relation.leftLabel}</text>
      <text x="18" y="${height / 2}" text-anchor="middle" font-size="11" fill="#8f8d87" transform="rotate(-90 18 ${height / 2})">${relation.yLabel ?? relation.rightLabel}</text>

      ${relation.points.map((point) => `
        <circle
          cx="${x(point.x)}"
          cy="${y(point.y)}"
          r="4"
          fill="${color}"
          opacity="0.78"
        >
          <title>${point.label} · ${formatNumber(point.x, xDigits)} / ${formatNumber(point.y, yDigits)}</title>
        </circle>
      `).join('')}
    </svg>
  `;
}
