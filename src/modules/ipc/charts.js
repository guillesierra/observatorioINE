import { formatNumber, formatShortPeriod, last } from '../../utils/format.js';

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

export function heatColor(gap, limit) {
  if (!Number.isFinite(gap) || !limit) return 'rgba(17, 17, 15, 0.04)';

  const intensity = Math.min(Math.abs(gap) / limit, 1);
  if (gap >= 0) {
    return `rgba(196, 59, 43, ${0.08 + intensity * 0.78})`;
  }

  return `rgba(28, 106, 66, ${0.08 + intensity * 0.78})`;
}

export function heatTextColor(gap, limit) {
  if (!limit) return '#11110f';
  return Math.abs(gap) / limit > 0.62 ? '#fcfbf8' : '#11110f';
}

function buildLinePath(values, x, y) {
  return values
    .map((value, index) => `${index === 0 ? 'M' : 'L'} ${x(index).toFixed(2)} ${y(value).toFixed(2)}`)
    .join(' ');
}

export function getDivergenceChartMarkup(analysis) {
  const labels = analysis.spreadSeries.map((point) => formatShortPeriod(point));
  const spreadValues = analysis.spreadSeries.map((point) => point.spread);
  const nationalValues = analysis.spreadSeries.map((point) => analysis.nationalLookup[point.key] ?? analysis.nationalCurrent);
  const allValues = spreadValues.concat(nationalValues);
  const width = 960;
  const height = 290;
  const pad = { top: 14, right: 42, bottom: 58, left: 58 };
  const min = Math.min(...allValues);
  const max = Math.max(...allValues);
  const range = max - min || 1;
  const innerWidth = width - pad.left - pad.right;
  const innerHeight = height - pad.top - pad.bottom;

  const x = (index) => pad.left + (index / Math.max(labels.length - 1, 1)) * innerWidth;
  const y = (value) => pad.top + ((max - value) / range) * innerHeight;
  const yTicks = Array.from({ length: 5 }, (_, index) => min + (range / 4) * index).reverse();
  const xTicks = labels
    .map((label, index) => ({ label, index }))
    .filter((_, index) => index % 4 === 0 || index === labels.length - 1);

  return `
    <svg viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Brecha territorial e IPC nacional">
      ${yTicks.map((tick) => `
        <g>
          <line x1="${pad.left}" y1="${y(tick)}" x2="${width - pad.right}" y2="${y(tick)}" stroke="#e5e2da" stroke-width="1"/>
          <text x="${pad.left - 8}" y="${y(tick) + 4}" text-anchor="end" font-size="10" fill="#8f8d87">${formatNumber(tick, 1)}</text>
        </g>
      `).join('')}

      ${xTicks.map((tick) => `
        <text x="${x(tick.index)}" y="${height - 14}" text-anchor="middle" font-size="10" fill="#8f8d87">${tick.label}</text>
      `).join('')}

      <text x="${width / 2}" y="${height - 2}" text-anchor="middle" font-size="11" fill="#8f8d87">Mes</text>
      <text x="18" y="${height / 2}" text-anchor="middle" font-size="11" fill="#8f8d87" transform="rotate(-90 18 ${height / 2})">Tasa anual y brecha territorial (p.p.)</text>

      <path d="${buildLinePath(spreadValues, x, y)}" fill="none" stroke="#11110f" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${buildLinePath(nationalValues, x, y)}" fill="none" stroke="#c43b2b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>

      <circle cx="${x(labels.length - 1)}" cy="${y(last(spreadValues))}" r="3.2" fill="#11110f"/>
      <circle cx="${x(labels.length - 1)}" cy="${y(last(nationalValues))}" r="3.2" fill="#c43b2b"/>
    </svg>
  `;
}

export function getHistoricalTrendChartMarkup(analysis) {
  const points = analysis.nationalHistorical.sameMonthWindow;
  const values = points.map((point) => point.value);
  const width = 960;
  const height = 320;
  const pad = { top: 18, right: 26, bottom: 58, left: 58 };
  const min = Math.min(...values, analysis.nationalHistorical.mean);
  const max = Math.max(...values, analysis.nationalHistorical.mean);
  const range = max - min || 1;
  const innerWidth = width - pad.left - pad.right;
  const innerHeight = height - pad.top - pad.bottom;

  const x = (index) => pad.left + (index / Math.max(values.length - 1, 1)) * innerWidth;
  const y = (value) => pad.top + ((max - value) / range) * innerHeight;
  const yTicks = Array.from({ length: 5 }, (_, index) => min + (range / 4) * index).reverse();
  const comparisonYears = new Set([
    analysis.latestNational.year,
    analysis.latestNational.year - 5,
    analysis.latestNational.year - 10,
    analysis.latestNational.year - 15
  ].filter((year) => year >= points[0].year));
  const xTicks = points
    .map((point, index) => ({ point, index }))
    .filter(({ point }, index) => comparisonYears.has(point.year) || index === 0 || index === points.length - 1);
  const highlightedKeys = new Set([
    analysis.latestNational.key,
    ...analysis.nationalHistorical.comparisons.map((comparison) => comparison.point.key)
  ]);

  return `
    <svg viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparativa histórica del IPC nacional para el mismo mes en 15 años">
      ${yTicks.map((tick) => `
        <g>
          <line x1="${pad.left}" y1="${y(tick)}" x2="${width - pad.right}" y2="${y(tick)}" stroke="#e5e2da" stroke-width="1"/>
          <text x="${pad.left - 8}" y="${y(tick) + 4}" text-anchor="end" font-size="10" fill="#8f8d87">${formatNumber(tick, 1)}</text>
        </g>
      `).join('')}

      <line
        x1="${pad.left}"
        y1="${y(analysis.nationalHistorical.mean)}"
        x2="${width - pad.right}"
        y2="${y(analysis.nationalHistorical.mean)}"
        stroke="#11110f"
        stroke-width="1.5"
        stroke-dasharray="6 6"
        opacity="0.45"
      />

      ${xTicks.map((tick) => `
        <text x="${x(tick.index)}" y="${height - 14}" text-anchor="middle" font-size="10" fill="#8f8d87">${tick.point.year}</text>
      `).join('')}

      <text x="${width / 2}" y="${height - 2}" text-anchor="middle" font-size="11" fill="#8f8d87">Año comparable</text>
      <text x="18" y="${height / 2}" text-anchor="middle" font-size="11" fill="#8f8d87" transform="rotate(-90 18 ${height / 2})">Tasa anual del IPC (%)</text>

      <path d="${buildLinePath(values, x, y)}" fill="none" stroke="#c43b2b" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>

      ${points.map((point, index) => {
        const highlighted = highlightedKeys.has(point.key);
        const radius = point.key === analysis.latestNational.key ? 5 : (highlighted ? 4 : 2.6);
        const fill = point.key === analysis.latestNational.key ? '#11110f' : '#c43b2b';
        const opacity = highlighted ? 1 : 0.52;

        return `
          <circle
            cx="${x(index)}"
            cy="${y(point.value)}"
            r="${radius}"
            fill="${fill}"
            opacity="${opacity}"
          />
        `;
      }).join('')}
    </svg>
  `;
}
