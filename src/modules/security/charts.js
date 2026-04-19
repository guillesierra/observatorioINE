import { formatNumber, last } from '../../utils/format.js';

export function getSparklineMarkup(values, color) {
  if (!values.length) return '';

  const width = 220;
  const height = 40;
  const padding = 4;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  const points = values.map((value, index) => {
    const x = padding + (index / Math.max(values.length - 1, 1)) * (width - padding * 2);
    const y = height - padding - ((value - min) / range) * (height - padding * 2);
    return `${x.toFixed(2)},${y.toFixed(2)}`;
  }).join(' ');

  return `
    <svg viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <polyline points="${points}" stroke="${color}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `;
}

function buildLinePath(points, x, y) {
  return points
    .map((point, index) => `${index === 0 ? 'M' : 'L'} ${x(index).toFixed(2)} ${y(point.value).toFixed(2)}`)
    .join(' ');
}

export function getIndexedTrendChartMarkup(analysis) {
  const series = analysis.indexedTrendSeries;
  if (!series.length) return '';

  const labels = series[0].points.map((point) => point.year);
  const values = series.flatMap((item) => item.points.map((point) => point.value));
  const width = 960;
  const height = 320;
  const pad = { top: 18, right: 34, bottom: 58, left: 58 };
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const innerWidth = width - pad.left - pad.right;
  const innerHeight = height - pad.top - pad.bottom;

  const x = (index) => pad.left + (index / Math.max(labels.length - 1, 1)) * innerWidth;
  const y = (value) => pad.top + ((max - value) / range) * innerHeight;
  const yTicks = Array.from({ length: 5 }, (_, index) => min + (range / 4) * index).reverse();
  const xTicks = labels
    .map((label, index) => ({ label, index }))
    .filter((tick, index) => index % 2 === 0 || tick.index === labels.length - 1);

  return `
    <svg viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Evolución indexada de delitos de adultos, violencia de género y violencia doméstica">
      ${yTicks.map((tick) => `
        <g>
          <line x1="${pad.left}" y1="${y(tick)}" x2="${width - pad.right}" y2="${y(tick)}" stroke="#e5e2da" stroke-width="1"/>
          <text x="${pad.left - 8}" y="${y(tick) + 4}" text-anchor="end" font-size="10" fill="#8f8d87">${formatNumber(tick, 0)}</text>
        </g>
      `).join('')}

      ${xTicks.map((tick) => `
        <text x="${x(tick.index)}" y="${height - 14}" text-anchor="middle" font-size="10" fill="#8f8d87">${tick.label}</text>
      `).join('')}

      <text x="${width / 2}" y="${height - 2}" text-anchor="middle" font-size="11" fill="#8f8d87">Año</text>
      <text x="18" y="${height / 2}" text-anchor="middle" font-size="11" fill="#8f8d87" transform="rotate(-90 18 ${height / 2})">Índice (base ${analysis.indexedTrendStartYear} = 100)</text>

      ${series.map((item) => `
        <path
          d="${buildLinePath(item.points, x, y)}"
          fill="none"
          stroke="${item.color}"
          stroke-width="2.4"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      `).join('')}

      ${series.map((item) => `
        <circle
          cx="${x(item.points.length - 1)}"
          cy="${y(last(item.points).value)}"
          r="3.4"
          fill="${item.color}"
        />
      `).join('')}
    </svg>
  `;
}
