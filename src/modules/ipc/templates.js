import {
  getDivergenceChartMarkup,
  getHistoricalTrendChartMarkup,
  getSparklineMarkup,
  heatColor,
  heatTextColor
} from './charts.js';
import {
  deltaArrow,
  deltaClass,
  formatNumber,
  formatPercent,
  formatPeriod,
  formatShortPeriod,
  formatSigned
} from '../../utils/format.js';

function getComparison(historical, yearsBack) {
  return historical.comparisons.find((comparison) => comparison.yearsBack === yearsBack) ?? null;
}

function getComparisonStrip(historical) {
  return [5, 10, 15].map((yearsBack) => {
    const comparison = getComparison(historical, yearsBack);
    if (!comparison) return `${yearsBack}a n/d`;
    return `${yearsBack}a ${formatSigned(comparison.delta, 1)} pp`;
  }).join(' · ');
}

function getHistoricalPositionCopy(historical) {
  if (historical.rank === 1) {
    return 'máximo de la ventana';
  }

  if (historical.rank === historical.total) {
    return 'mínimo de la ventana';
  }

  return `puesto ${historical.rank} de ${historical.total}`;
}

function getHistoricalRecencyCopy(point, fallback) {
  if (!point) return fallback;
  return `${formatPeriod(point)}`;
}

function getSignalCardMarkup({ label, value, unit, note, delta, deltaText, period, sparklineColor, sparklineValues }) {
  return `
    <article class="card">
      <div>
        <div class="pattern-card-head">
          <p class="card-label">${label}</p>
          <span class="delta-badge ${deltaClass(delta)}">${deltaText}</span>
        </div>
        <div class="card-value">${value}<span class="card-unit">${unit}</span></div>
        <p class="card-note">${note}</p>
      </div>
      <div>
        <div class="sparkline-wrap">${getSparklineMarkup(sparklineValues, sparklineColor)}</div>
        <p class="card-period">${period}</p>
      </div>
    </article>
  `;
}

function getPatternCardMarkup(title, value, unit, note, delta, deltaText) {
  return `
    <article class="pattern-card">
      <div class="pattern-card-head">
        <p class="card-label">${title}</p>
        <span class="delta-badge ${deltaClass(delta)}">${deltaText}</span>
      </div>
      <div class="pattern-card-value">${value}<span class="card-unit">${unit}</span></div>
      <p class="pattern-card-note">${note}</p>
    </article>
  `;
}

export function getLoadingMarkup(message) {
  return `<div class="loading-block">${message}</div>`;
}

export function getErrorMarkup(message) {
  return `<div class="loading-block">${message}</div>`;
}

export function getSignalCardsMarkup(analysis) {
  const fifteenYearsAgo = getComparison(analysis.nationalHistorical, 15);
  const cards = [
    {
      label: 'Máxima presión territorial',
      value: formatNumber(analysis.leader.current, 1),
      unit: '%',
      delta: analysis.leader.current - analysis.nationalCurrent,
      deltaText: `${deltaArrow(analysis.leader.current - analysis.nationalCurrent)} ${formatSigned(analysis.leader.current - analysis.nationalCurrent, 1)} pp vs España`,
      note: `${analysis.leader.label} encabeza el último dato y supera la media nacional por ${formatNumber(analysis.leader.current - analysis.nationalCurrent, 1)} puntos.`,
      period: formatPeriod(analysis.latestNational),
      sparklineColor: '#c43b2b',
      sparklineValues: analysis.leader.points12
    },
    {
      label: 'Mayor giro mensual',
      value: formatSigned(analysis.biggestMove.delta, 1),
      unit: 'pp',
      delta: analysis.biggestMove.delta,
      deltaText: `${deltaArrow(analysis.biggestMove.delta)} ${analysis.biggestMove.label}`,
      note: `${analysis.biggestMove.label} registra el cambio más brusco frente al mes anterior al pasar de ${formatPercent(analysis.biggestMove.previous, 1)} a ${formatPercent(analysis.biggestMove.current, 1)}.`,
      period: formatPeriod(analysis.latestNational),
      sparklineColor: analysis.biggestMove.delta > 0 ? '#c43b2b' : '#1c6a42',
      sparklineValues: analysis.biggestMove.points12
    },
    {
      label: 'España vs hace 15 años',
      value: fifteenYearsAgo ? formatSigned(fifteenYearsAgo.delta, 1) : 'n/d',
      unit: fifteenYearsAgo ? 'pp' : '',
      delta: fifteenYearsAgo?.delta ?? 0,
      deltaText: fifteenYearsAgo
        ? `${deltaArrow(fifteenYearsAgo.delta)} ${formatPercent(analysis.nationalCurrent, 1)} hoy`
        : 'Serie histórica insuficiente',
      note: fifteenYearsAgo
        ? `El IPC nacional está en ${formatPercent(analysis.nationalCurrent, 1)} frente a ${formatPercent(fifteenYearsAgo.point.value, 1)} en ${formatPeriod(fifteenYearsAgo.point)}.`
        : 'No hay un punto comparable a 15 años para este mismo mes.',
      period: 'mismo mes, 15 años atrás',
      sparklineColor: '#11110f',
      sparklineValues: analysis.nationalHistorical.sameMonthWindow.map((point) => point.value)
    },
    {
      label: 'Posición histórica',
      value: String(analysis.nationalHistorical.rank),
      unit: `/${analysis.nationalHistorical.total}`,
      delta: analysis.nationalHistorical.deltaVsMean,
      deltaText: `${deltaArrow(analysis.nationalHistorical.deltaVsMean)} ${formatSigned(analysis.nationalHistorical.deltaVsMean, 1)} pp vs media de 15 años`,
      note: `España está en ${getHistoricalPositionCopy(analysis.nationalHistorical)} para este mismo mes y se mueve en el percentil ${formatNumber(analysis.nationalHistorical.percentile, 0)}.`,
      period: 'mismo mes, 15 años',
      sparklineColor: '#c43b2b',
      sparklineValues: analysis.nationalHistorical.sameMonthWindow.map((point) => point.value)
    },
    {
      label: 'Presión más persistente',
      value: formatNumber(analysis.stickyCategory.avg6, 1),
      unit: '%',
      delta: analysis.stickyCategory.current - analysis.nationalCurrent,
      deltaText: `${deltaArrow(analysis.stickyCategory.current - analysis.nationalCurrent)} ${formatSigned(analysis.stickyCategory.current - analysis.nationalCurrent, 1)} pp vs índice general`,
      note: `${analysis.stickyCategory.label} mantiene la media de 6 meses más alta y sigue en ${formatPercent(analysis.stickyCategory.current, 1)} en el último dato.`,
      period: 'media móvil de 6 meses',
      sparklineColor: '#c43b2b',
      sparklineValues: analysis.stickyCategory.points12
    }
  ];

  return cards.map(getSignalCardMarkup).join('');
}

export function getHistoricalSnapshotMarkup(analysis) {
  const steps = [
    {
      label: 'Actual',
      value: formatPercent(analysis.nationalCurrent, 1),
      period: formatPeriod(analysis.latestNational),
      current: true
    },
    ...[5, 10, 15].map((yearsBack) => {
      const comparison = getComparison(analysis.nationalHistorical, yearsBack);
      if (!comparison) {
        return {
          label: `Hace ${yearsBack} años`,
          value: 'n/d',
          period: `No disponible: ventana ${analysis.nationalHistorical.total} años`,
          unavailable: true
        };
      }

      return {
        label: `Hace ${yearsBack} años`,
        value: formatPercent(comparison.point.value, 1),
        period: formatPeriod(comparison.point)
      };
    })
  ];

  return `
    <article class="comparison-deck">
      <div class="comparison-deck-head">
        <div>
          <p class="module-summary-label">Serie nacional</p>
          <h3>Índice general de España</h3>
        </div>
        <div class="module-pills">
          <span class="module-pill live">${formatPeriod(analysis.latestNational)}</span>
        </div>
      </div>
      <div class="historical-snapshot">
        ${steps.map((step) => `
          <div class="historical-step ${step.current ? 'current' : ''} ${step.unavailable ? 'na' : ''}">
            <p class="historical-step-label">${step.label}</p>
            <div class="historical-step-value">${step.value}</div>
            <p class="historical-step-period">${step.period}</p>
          </div>
        `).join('')}
      </div>
      <p class="comparison-note">
        ${getHistoricalPositionCopy(analysis.nationalHistorical)}. Comparativas: ${getComparisonStrip(analysis.nationalHistorical)}.
      </p>
    </article>
  `;
}

export function getHistoricalTrendMarkup(analysis) {
  return getHistoricalTrendChartMarkup(analysis);
}

export function getHistoricalExtremesMarkup(analysis) {
  const positiveRegion = analysis.territoryPositiveOutlier;
  const negativeRegion = analysis.territoryNegativeOutlier;
  const category = analysis.categoryOutlier;

  return `
    <div class="pattern-grid">
      ${getPatternCardMarkup(
        'España frente a su patrón',
        formatSigned(analysis.nationalHistorical.deltaVsMean, 1),
        'pp',
        `El dato actual queda ${analysis.nationalHistorical.rank === 1 ? 'en el máximo' : 'en el ' + getHistoricalPositionCopy(analysis.nationalHistorical)} y no se veía algo más alto desde ${getHistoricalRecencyCopy(analysis.nationalHistorical.lastHigherPoint, 'el inicio de la ventana')}.`,
        analysis.nationalHistorical.deltaVsMean,
        `${deltaArrow(analysis.nationalHistorical.deltaVsMean)} percentil ${formatNumber(analysis.nationalHistorical.percentile, 0)}`
      )}

      ${getPatternCardMarkup(
        'Territorio más sobrecalentado',
        formatSigned(positiveRegion.historical.deltaVsMean, 1),
        'pp',
        `${positiveRegion.label} está ${formatSigned(positiveRegion.historical.deltaVsMean, 1)} puntos sobre su media histórica para este mes y marca ${formatPercent(positiveRegion.current, 1)}.`,
        positiveRegion.historical.deltaVsMean,
        `${deltaArrow(positiveRegion.historical.deltaVsMean)} ${formatNumber(positiveRegion.historical.zScore, 1)} sigmas`
      )}

      ${getPatternCardMarkup(
        'Territorio más enfriado',
        formatSigned(negativeRegion.historical.deltaVsMean, 1),
        'pp',
        `${negativeRegion.label} cae por debajo de su patrón largo y ahora está en ${formatPercent(negativeRegion.current, 1)} para ${formatPeriod(analysis.latestNational)}.`,
        negativeRegion.historical.deltaVsMean,
        `${deltaArrow(negativeRegion.historical.deltaVsMean)} ${formatNumber(negativeRegion.historical.zScore, 1)} sigmas`
      )}

      ${getPatternCardMarkup(
        'Componente más raro',
        formatSigned(category.historical.deltaVsMean, 1),
        'pp',
        `${category.label} es la partida más fuera de guion: ${formatPercent(category.current, 1)} ahora frente a una media histórica del mismo mes de ${formatPercent(category.historical.mean, 1)}.`,
        category.historical.deltaVsMean,
        `${deltaArrow(category.historical.deltaVsMean)} ${formatNumber(Math.abs(category.historical.zScore), 1)} sigmas`
      )}
    </div>
  `;
}

export function getDivergenceMarkup(analysis) {
  return getDivergenceChartMarkup(analysis);
}

export function getPatternCardsMarkup(analysis) {
  const spreadDelta = analysis.spreadCurrent - analysis.spreadPrevYear;
  const fifteenYearsAgo = getComparison(analysis.territoryLongRise.historical, 15);

  return `
    ${getPatternCardMarkup(
      'España frente a su media',
      formatSigned(analysis.nationalHistorical.deltaVsMean, 1),
      'pp',
      `El índice general queda en ${getHistoricalPositionCopy(analysis.nationalHistorical)} y se mueve en el percentil ${formatNumber(analysis.nationalHistorical.percentile, 0)} de su ventana de 15 años.`,
      analysis.nationalHistorical.deltaVsMean,
      `${deltaArrow(analysis.nationalHistorical.deltaVsMean)} ${formatSigned(analysis.nationalHistorical.deltaVsMean, 1)} pp`
    )}

    ${getPatternCardMarkup(
      'Brecha territorial actual',
      formatNumber(analysis.spreadCurrent, 1),
      'pp',
      `La distancia entre la comunidad más alta y la más baja cambia ${formatSigned(spreadDelta, 1)} puntos frente al mismo mes del año anterior.`,
      spreadDelta,
      `${deltaArrow(spreadDelta)} ${formatSigned(spreadDelta, 1)} pp vs hace 12m`
    )}

    ${getPatternCardMarkup(
      'Territorio más persistente',
      formatNumber(analysis.persistentRegion.avgGap, 1),
      'pp',
      `${analysis.persistentRegion.label} ha pasado ${analysis.persistentRegion.aboveCount} de los últimos 12 meses por encima de España y ahora sigue en ${formatPercent(analysis.persistentRegion.current, 1)}.`,
      analysis.persistentRegion.avgGap,
      `${deltaArrow(analysis.persistentRegion.avgGap)} ${formatSigned(analysis.persistentRegion.avgGap, 1)} pp medios`
    )}

    ${getPatternCardMarkup(
      'Ascenso territorial de largo plazo',
      fifteenYearsAgo ? formatSigned(fifteenYearsAgo.delta, 1) : 'n/d',
      fifteenYearsAgo ? 'pp' : '',
      fifteenYearsAgo
        ? `${analysis.territoryLongRise.label} es el territorio con mayor subida frente al mismo mes de hace 15 años.`
        : 'No hay un corte comparable a 15 años para este territorio.',
      fifteenYearsAgo?.delta ?? 0,
      fifteenYearsAgo
        ? `${deltaArrow(fifteenYearsAgo.delta)} ${analysis.territoryLongRise.label}`
        : 'Serie histórica insuficiente'
    )}
  `;
}

export function getHeatmapMarkup(analysis) {
  const limit = Math.max(...analysis.ranking.flatMap((region) => {
    return analysis.heatmapTimeline.map((point) => {
      const value = region.lookup[point.key];
      const nationalValue = analysis.nationalLookup[point.key];
      return Number.isFinite(value) ? Math.abs(value - nationalValue) : 0;
    });
  }));

  const header = `
    <div class="heatmap-header">
      <div class="heatmap-label">Territorio</div>
      ${analysis.heatmapTimeline.map((point) => `<div class="heatmap-cell">${formatShortPeriod(point)}</div>`).join('')}
    </div>
  `;

  const rows = analysis.ranking.map((region) => {
    const cells = analysis.heatmapTimeline.map((point) => {
      const value = region.lookup[point.key];
      const nationalValue = analysis.nationalLookup[point.key];
      const gap = value - nationalValue;
      const background = heatColor(gap, limit);
      const color = heatTextColor(gap, limit);

      return `
        <div
          class="heatmap-cell"
          style="background:${background}; color:${color};"
          title="${region.label} · ${formatShortPeriod(point)} · ${formatPercent(value, 1)} · ${formatSigned(gap, 1)} pp vs España"
        >
          ${formatNumber(value, 1)}
        </div>
      `;
    }).join('');

    return `
      <div class="heatmap-row">
        <div class="heatmap-label">${region.label}</div>
        ${cells}
      </div>
    `;
  }).join('');

  return `
    <div class="heatmap-grid">
      ${header}
      ${rows}
    </div>
    <p class="heatmap-note">Escala cromática centrada en el IPC nacional del mismo mes.</p>
  `;
}

export function getTerritoryRankingMarkup(analysis) {
  const max = Math.max(...analysis.ranking.map((region) => region.current), analysis.nationalCurrent);
  const benchmark = (analysis.nationalCurrent / max) * 100;

  return analysis.ranking.map((region) => {
    const width = (region.current / max) * 100;
    const gap = region.current - analysis.nationalCurrent;

    return `
      <div class="bar-row">
        <div class="bar-topline">
          <span class="bar-name">${region.label}</span>
          <span class="bar-value">${formatPercent(region.current, 1)}</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill neutral" style="width:${width}%"></div>
          <span class="bar-marker" style="left:${benchmark}%"></span>
        </div>
        <div class="bar-meta">
          <span>${deltaArrow(region.delta)} ${formatSigned(region.delta, 1)} pp vs mes anterior</span>
          <span class="bar-gap ${deltaClass(gap)}">${formatSigned(gap, 1)} pp vs España</span>
        </div>
        <div class="bar-meta bar-meta-history">
          <span>${getComparisonStrip(region.historical)}</span>
          <span class="bar-gap ${deltaClass(region.historical.deltaVsMean)}">${formatSigned(region.historical.deltaVsMean, 1)} pp vs su media 15a</span>
        </div>
      </div>
    `;
  }).join('');
}

export function getCategoryRankingMarkup(analysis) {
  const topCategories = [...analysis.categoryStats]
    .sort((left, right) => right.avg6 - left.avg6)
    .slice(0, 8);
  const max = Math.max(...topCategories.map((category) => Math.max(category.current, category.avg6)));

  return topCategories.map((category) => {
    const width = (category.current / max) * 100;
    const marker = (category.avg6 / max) * 100;

    return `
      <div class="bar-row">
        <div class="bar-topline">
          <span class="bar-name">${category.label}</span>
          <span class="bar-value">${formatPercent(category.current, 1)}</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill" style="width:${width}%"></div>
          <span class="bar-marker" style="left:${marker}%"></span>
        </div>
        <div class="bar-meta">
          <span>Media 6m: ${formatPercent(category.avg6, 1)}</span>
          <span class="bar-gap ${deltaClass(category.delta12)}">${formatSigned(category.delta12, 1)} pp vs hace 12 meses</span>
        </div>
        <div class="bar-meta bar-meta-history">
          <span>${getComparisonStrip(category.historical)}</span>
          <span class="bar-gap ${deltaClass(category.historical.deltaVsMean)}">${formatSigned(category.historical.deltaVsMean, 1)} pp vs su media 15a</span>
        </div>
      </div>
    `;
  }).join('');
}

export function getCategoryPatternCardsMarkup(analysis) {
  return `
    ${getPatternCardMarkup(
      'Presión más persistente',
      formatPercent(analysis.stickyCategory.avg6, 1),
      '',
      `${analysis.stickyCategory.label} conserva la media móvil de 6 meses más alta y sigue en ${formatPercent(analysis.stickyCategory.current, 1)} en el último dato.`,
      analysis.stickyCategory.current - analysis.nationalCurrent,
      `${deltaArrow(analysis.stickyCategory.current - analysis.nationalCurrent)} ${formatSigned(analysis.stickyCategory.current - analysis.nationalCurrent, 1)} pp vs índice`
    )}

    ${getPatternCardMarkup(
      'Mayor enfriamiento',
      formatSigned(analysis.coolingCategory.delta12, 1),
      'pp',
      `${analysis.coolingCategory.label} es la partida que más se enfría frente a hace 12 meses dentro de la lectura actual.`,
      analysis.coolingCategory.delta12,
      `${deltaArrow(analysis.coolingCategory.delta12)} ${formatSigned(analysis.coolingCategory.delta12, 1)} pp interanual`
    )}

    ${getPatternCardMarkup(
      'Componente más anómalo',
      formatSigned(analysis.categoryOutlier.historical.deltaVsMean, 1),
      'pp',
      `${analysis.categoryOutlier.label} es la partida más fuera de patrón y queda en ${formatPercent(analysis.categoryOutlier.current, 1)} frente a su media histórica del mismo mes.`,
      analysis.categoryOutlier.historical.deltaVsMean,
      `${deltaArrow(analysis.categoryOutlier.historical.deltaVsMean)} ${formatNumber(Math.abs(analysis.categoryOutlier.historical.zScore), 1)} sigmas`
    )}
  `;
}

export function getInsightsMarkup(analysis) {
  const fifteenYearsAgo = getComparison(analysis.nationalHistorical, 15);
  const insights = [
    `En ${formatPeriod(analysis.latestNational)}, ${analysis.leader.label} lidera la inflación territorial con ${formatPercent(analysis.leader.current, 1)}, mientras ${analysis.laggard.label} queda en ${formatPercent(analysis.laggard.current, 1)}.`,
    `España está ${analysis.nationalHistorical.directionLabel}: el dato actual ocupa el ${getHistoricalPositionCopy(analysis.nationalHistorical)} y se sitúa ${formatSigned(analysis.nationalHistorical.deltaVsMean, 1)} puntos respecto a su media del mismo mes en 15 años.`,
    fifteenYearsAgo
      ? `Frente a ${formatPeriod(fifteenYearsAgo.point)}, el IPC nacional cambia ${formatSigned(fifteenYearsAgo.delta, 1)} puntos. La lectura actual es ${formatPercent(analysis.nationalCurrent, 1)} frente a ${formatPercent(fifteenYearsAgo.point.value, 1)} hace quince años.`
      : 'La ventana histórica todavía no ofrece un corte equivalente a 15 años para este mismo mes.',
    `${analysis.territoryPositiveOutlier.label} es el territorio más separado de su patrón largo con ${formatSigned(analysis.territoryPositiveOutlier.historical.deltaVsMean, 1)} puntos sobre su media histórica; en el lado opuesto, ${analysis.territoryNegativeOutlier.label} queda ${formatSigned(analysis.territoryNegativeOutlier.historical.deltaVsMean, 1)} puntos por debajo.`,
    `${analysis.categoryOutlier.label} es la partida más anómala ahora mismo, mientras ${analysis.stickyCategory.label} conserva la presión más persistente por media móvil y ${analysis.coolingCategory.label} sigue siendo la que más se enfría frente a hace un año.`
  ];

  return insights.map((text, index) => `
    <div class="insight">
      <span class="insight-index">${String(index + 1).padStart(2, '0')}</span>
      <p>${text}</p>
    </div>
  `).join('');
}
