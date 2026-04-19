import { formatNumber } from '../../utils/format.js';

export function getSparklineMarkup(values, color) {
  if (!values?.length) return '';

  const width = 220;
  const height = 40;
  const padding = 4;
  const filtered = values.map((value) => (Number.isFinite(value) ? value : null));
  const numeric = filtered.filter((value) => value != null);
  if (!numeric.length) return '';

  const min = Math.min(...numeric);
  const max = Math.max(...numeric);
  const range = max - min || 1;

  const points = filtered.map((value, index) => {
    const x = padding + (index / Math.max(filtered.length - 1, 1)) * (width - padding * 2);
    const safeValue = value ?? min;
    const y = height - padding - ((safeValue - min) / range) * (height - padding * 2);
    return `${x.toFixed(2)},${y.toFixed(2)}`;
  }).join(' ');

  return `
    <svg viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <polyline points="${points}" stroke="${color}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `;
}

export function heatColor(value, limit) {
  if (!Number.isFinite(value) || !limit) return 'rgba(17, 17, 15, 0.04)';

  const intensity = Math.min(Math.abs(value) / limit, 1);
  if (value >= 0) {
    return `rgba(196, 59, 43, ${0.08 + intensity * 0.78})`;
  }

  return `rgba(28, 106, 66, ${0.08 + intensity * 0.78})`;
}

export function heatTextColor(value, limit) {
  if (!limit) return '#11110f';
  return Math.abs(value) / limit > 0.62 ? '#fcfbf8' : '#11110f';
}

function getFiniteValues(series) {
  return series.flatMap((item) => item.values).filter((value) => Number.isFinite(value));
}

function buildPath(values, x, y) {
  let path = '';
  values.forEach((value, index) => {
    if (!Number.isFinite(value)) return;
    path += `${path ? ' L' : 'M'} ${x(index).toFixed(2)} ${y(value).toFixed(2)}`;
  });
  return path;
}

function getLineChartMarkup(chart) {
  if (!chart?.labels?.length || !chart?.series?.length) {
    return '<div class="loading-block">No hay trayectoria suficiente para dibujar el gráfico principal.</div>';
  }

  const width = 960;
  const height = 320;
  const pad = { top: 18, right: 26, bottom: 58, left: 64 };
  const values = getFiniteValues(chart.series);
  if (!values.length) {
    return '<div class="loading-block">No hay valores suficientes para dibujar el gráfico principal.</div>';
  }

  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const innerWidth = width - pad.left - pad.right;
  const innerHeight = height - pad.top - pad.bottom;
  const x = (index) => pad.left + (index / Math.max(chart.labels.length - 1, 1)) * innerWidth;
  const y = (value) => pad.top + ((max - value) / range) * innerHeight;
  const yTicks = Array.from({ length: 5 }, (_, index) => min + (range / 4) * index).reverse();
  const xTicks = chart.labels
    .map((label, index) => ({ label, index }))
    .filter((_, index) => index === 0 || index === chart.labels.length - 1 || index % Math.max(Math.floor(chart.labels.length / 5), 1) === 0);

  return `
    <svg viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${chart.ariaLabel}">
      ${yTicks.map((tick) => `
        <g>
          <line x1="${pad.left}" y1="${y(tick)}" x2="${width - pad.right}" y2="${y(tick)}" stroke="#e5e2da" stroke-width="1"/>
          <text x="${pad.left - 8}" y="${y(tick) + 4}" text-anchor="end" font-size="10" fill="#8f8d87">${formatNumber(tick, chart.digits ?? 1)}</text>
        </g>
      `).join('')}

      ${xTicks.map((tick) => `
        <text x="${x(tick.index)}" y="${height - 14}" text-anchor="middle" font-size="10" fill="#8f8d87">${tick.label}</text>
      `).join('')}

      <text x="${width / 2}" y="${height - 2}" text-anchor="middle" font-size="11" fill="#8f8d87">${chart.xLabel ?? 'Periodo'}</text>
      <text x="18" y="${height / 2}" text-anchor="middle" font-size="11" fill="#8f8d87" transform="rotate(-90 18 ${height / 2})">${chart.yLabel ?? 'Valor'}</text>

      ${chart.series.map((series) => `
        <path d="${buildPath(series.values, x, y)}" fill="none" stroke="${series.color}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
        ${series.values.map((value, index) => {
          if (!Number.isFinite(value)) return '';
          const radius = index === chart.labels.length - 1 ? 3.6 : 2.2;
          return `<circle cx="${x(index)}" cy="${y(value)}" r="${radius}" fill="${series.color}" opacity="${index === chart.labels.length - 1 ? 1 : 0.75}"/>`;
        }).join('')}
      `).join('')}
    </svg>
  `;
}

function getScatterChartMarkup(chart) {
  if (!chart?.points?.length) {
    return '<div class="loading-block">No hay puntos suficientes para dibujar el mapa estructural.</div>';
  }

  const width = 960;
  const height = 320;
  const pad = { top: 18, right: 28, bottom: 48, left: 56 };
  const xValues = chart.points.map((point) => point.x).filter((value) => Number.isFinite(value));
  const yValues = chart.points.map((point) => point.y).filter((value) => Number.isFinite(value));
  const minX = Math.min(...xValues);
  const maxX = Math.max(...xValues);
  const minY = Math.min(...yValues);
  const maxY = Math.max(...yValues);
  const rangeX = maxX - minX || 1;
  const rangeY = maxY - minY || 1;
  const innerWidth = width - pad.left - pad.right;
  const innerHeight = height - pad.top - pad.bottom;
  const x = (value) => pad.left + ((value - minX) / rangeX) * innerWidth;
  const y = (value) => pad.top + ((maxY - value) / rangeY) * innerHeight;
  const xTicks = Array.from({ length: 5 }, (_, index) => minX + (rangeX / 4) * index);
  const yTicks = Array.from({ length: 5 }, (_, index) => minY + (rangeY / 4) * index).reverse();

  return `
    <svg viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${chart.ariaLabel}">
      ${yTicks.map((tick) => `
        <g>
          <line x1="${pad.left}" y1="${y(tick)}" x2="${width - pad.right}" y2="${y(tick)}" stroke="#e5e2da" stroke-width="1"/>
          <text x="${pad.left - 8}" y="${y(tick) + 4}" text-anchor="end" font-size="10" fill="#8f8d87">${formatNumber(tick, chart.yDigits ?? 1)}</text>
        </g>
      `).join('')}

      ${xTicks.map((tick) => `
        <text x="${x(tick)}" y="${height - 16}" text-anchor="middle" font-size="10" fill="#8f8d87">${formatNumber(tick, chart.xDigits ?? 1)}</text>
      `).join('')}

      <text x="${width / 2}" y="${height - 2}" text-anchor="middle" font-size="11" fill="#8f8d87">${chart.xLabel}</text>
      <text x="16" y="${height / 2}" text-anchor="middle" font-size="11" fill="#8f8d87" transform="rotate(-90 16 ${height / 2})">${chart.yLabel}</text>

      ${chart.points.map((point) => `
        <g>
          <circle cx="${x(point.x)}" cy="${y(point.y)}" r="${point.r ?? 4.2}" fill="${point.color ?? '#c43b2b'}" opacity="0.88"/>
        </g>
      `).join('')}
    </svg>
  `;
}

export function getTrendChartMarkup(chart) {
  if (chart?.kind === 'scatter') {
    return getScatterChartMarkup(chart);
  }

  return getLineChartMarkup(chart);
}
