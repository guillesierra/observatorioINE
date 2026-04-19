import { getIndexedTrendChartMarkup, getSparklineMarkup } from './charts.js';
import { deltaArrow, deltaClass, formatNumber, formatPercent, formatSigned } from '../../utils/format.js';

const SOURCE_LINKS = [
  {
    label: 'Delitos adultos',
    url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/26017',
    meta: 'DATOS_TABLA/26017'
  },
  {
    label: 'Violencia de género por edad y territorio',
    url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/28289',
    meta: 'DATOS_TABLA/28289'
  },
  {
    label: 'Violencia doméstica por edad, sexo y territorio',
    url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/28322',
    meta: 'DATOS_TABLA/28322'
  },
  {
    label: 'Resumen nacional de violencia de género',
    url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/34967',
    meta: 'DATOS_TABLA/34967'
  },
  {
    label: 'Resumen nacional de violencia doméstica',
    url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/28195',
    meta: 'DATOS_TABLA/28195'
  }
];

function getComparison(stat, yearsBack) {
  return stat.historical.comparisons.find((comparison) => comparison.yearsBack === yearsBack) ?? null;
}

function getCount(value) {
  return formatNumber(value, 0);
}

function getHistoricalPositionCopy(stat) {
  if (stat.historical.rank === 1) {
    return `máximo desde ${stat.historical.availableFrom}`;
  }

  if (stat.historical.rank === stat.historical.total) {
    return `mínimo desde ${stat.historical.availableFrom}`;
  }

  return `puesto ${stat.historical.rank} de ${stat.historical.total}`;
}

function getComparisonStrip(stat) {
  return [5, 10, 15].map((yearsBack) => {
    const comparison = getComparison(stat, yearsBack);
    if (!comparison) return `${yearsBack}a n/d`;
    return `${yearsBack}a ${formatSigned(comparison.delta, 0)}`;
  }).join(' · ');
}

function getSignalCardMarkup({ label, value, unit, delta, deltaText, note, period, sparklineValues, sparklineColor }) {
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

function getHistoricalStepMarkup({ label, value, period, current = false, unavailable = false }) {
  const classes = ['historical-step'];
  if (current) classes.push('current');
  if (unavailable) classes.push('na');

  return `
    <div class="${classes.join(' ')}">
      <p class="historical-step-label">${label}</p>
      <div class="historical-step-value">${value}</div>
      <p class="historical-step-period">${period}</p>
    </div>
  `;
}

function getComparisonDeckMarkup(title, subtitle, stat) {
  const steps = [
    {
      label: 'Actual',
      value: getCount(stat.current),
      period: String(stat.latest.year),
      current: true
    },
    ...[5, 10, 15].map((yearsBack) => {
      const comparison = getComparison(stat, yearsBack);
      if (!comparison) {
        return {
          label: `Hace ${yearsBack} años`,
          value: 'n/d',
          period: yearsBack === 15
            ? `No disponible: serie ${stat.historical.availableFrom}-${stat.historical.availableTo}`
            : `Serie ${stat.historical.availableFrom}-${stat.historical.availableTo}`,
          unavailable: true
        };
      }

      return {
        label: `Hace ${yearsBack} años`,
        value: getCount(comparison.point.value),
        period: String(comparison.point.year)
      };
    })
  ];

  return `
    <article class="comparison-deck">
      <div class="comparison-deck-head">
        <div>
          <p class="module-summary-label">Serie nacional</p>
          <h3>${title}</h3>
        </div>
        <div class="module-pills">
          <span class="module-pill live">${subtitle}</span>
        </div>
      </div>
      <div class="historical-snapshot">
        ${steps.map(getHistoricalStepMarkup).join('')}
      </div>
      <p class="comparison-note">
        ${getHistoricalPositionCopy(stat)}. Comparativas: ${getComparisonStrip(stat)}.
      </p>
    </article>
  `;
}

function metricHeatColor(value, limit) {
  if (!Number.isFinite(value) || !limit) return 'rgba(17, 17, 15, 0.04)';

  const intensity = Math.min(Math.abs(value) / limit, 1);
  if (value >= 0) {
    return `rgba(196, 59, 43, ${0.08 + intensity * 0.78})`;
  }

  return `rgba(28, 106, 66, ${0.08 + intensity * 0.78})`;
}

function metricHeatTextColor(value, limit) {
  if (!limit) return '#11110f';
  return Math.abs(value) / limit > 0.62 ? '#fcfbf8' : '#11110f';
}

function getMetricGridMarkup({ rows, columns, note }) {
  const limit = Math.max(
    ...rows.flatMap((row) => {
      return columns
        .filter((column) => column.kind === 'delta')
        .map((column) => Math.abs(row[column.key] ?? 0));
    }),
    1
  );

  const template = `grid-template-columns: 220px repeat(${columns.length}, minmax(108px, 1fr));`;
  const header = `
    <div class="metric-grid-header" style="${template}">
      <div class="metric-grid-label">Bloque</div>
      ${columns.map((column) => `<div class="metric-grid-cell">${column.label}</div>`).join('')}
    </div>
  `;

  const rowsMarkup = rows.map((row) => {
    return `
      <div class="metric-grid-row" style="${template}">
        <div class="metric-grid-label">${row.label}</div>
        ${columns.map((column) => {
          const value = row[column.key];
          if (column.kind === 'value') {
            return `
              <div class="metric-grid-cell neutral" title="${row.label} · ${column.label} · ${getCount(value)}">
                ${getCount(value)}
              </div>
            `;
          }

          if (!Number.isFinite(value)) {
            return `<div class="metric-grid-cell neutral">n/d</div>`;
          }

          const background = metricHeatColor(value, limit);
          const color = metricHeatTextColor(value, limit);

          return `
            <div
              class="metric-grid-cell"
              style="background:${background}; color:${color};"
              title="${row.label} · ${column.label} · ${formatSigned(value, 0)}"
            >
              ${formatSigned(value, 0)}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }).join('');

  return `
    <div class="metric-grid">
      ${header}
      ${rowsMarkup}
    </div>
    <p class="metric-grid-note">${note}</p>
  `;
}

export function getLoadingMarkup(message) {
  return `<div class="loading-block">${message}</div>`;
}

export function getErrorMarkup(message) {
  return `<div class="loading-block">${message}</div>`;
}

export function getSignalCardsMarkup(analysis) {
  const adult10 = getComparison(analysis.adultTotal, 10);
  const gender10 = getComparison(analysis.genderVictims, 10);
  const domestic10 = getComparison(analysis.domesticVictims, 10);
  const offense = analysis.offenseOutlier;

  return [
    getSignalCardMarkup({
      label: 'Delitos de adultos',
      value: getCount(analysis.adultTotal.current),
      unit: 'casos',
      delta: analysis.adultTotal.deltaYoY,
      deltaText: `${deltaArrow(analysis.adultTotal.deltaYoY)} ${formatSigned(analysis.adultTotal.deltaYoY, 0)} vs ${analysis.adultTotal.previous.year}`,
      note: adult10
        ? `En ${analysis.adultTotal.latest.year} se sitúa ${formatSigned(adult10.delta, 0)} casos frente a ${adult10.point.year} y queda en ${getHistoricalPositionCopy(analysis.adultTotal)}.`
        : `La serie arranca en ${analysis.adultTotal.historical.availableFrom}; no hay un corte comparable a 10 años.`,
      period: `Serie ${analysis.adultTotal.historical.availableFrom}-${analysis.adultTotal.historical.availableTo}`,
      sparklineValues: analysis.adultTotal.sparklineValues,
      sparklineColor: '#11110f'
    }),
    getSignalCardMarkup({
      label: 'Tipología más fuera de patrón',
      value: getCount(offense.current),
      unit: 'casos',
      delta: offense.historical.deltaVsMean,
      deltaText: `${deltaArrow(offense.historical.deltaVsMean)} ${formatNumber(Math.abs(offense.historical.zScore), 1)} sigmas`,
      note: `${offense.label} se separa ${formatSigned(offense.historical.deltaVsMean, 0)} de su media histórica y hoy ocupa el ${getHistoricalPositionCopy(offense)}.`,
      period: `Ventana ${offense.historical.availableFrom}-${offense.historical.availableTo}`,
      sparklineValues: offense.sparklineValues,
      sparklineColor: '#c43b2b'
    }),
    getSignalCardMarkup({
      label: 'Violencia de género',
      value: getCount(analysis.genderVictims.current),
      unit: 'víctimas',
      delta: analysis.genderVictims.deltaYoY,
      deltaText: `${deltaArrow(analysis.genderVictims.deltaYoY)} ${formatSigned(analysis.genderVictims.deltaYoY, 0)} vs ${analysis.genderVictims.previous.year}`,
      note: gender10
        ? `El volumen de ${analysis.genderVictims.latest.year} cambia ${formatSigned(gender10.delta, 0)} respecto a ${gender10.point.year}; el grupo de ${analysis.genderCoreAge.label.toLowerCase()} concentra ${formatPercent(analysis.genderCoreShare, 1)} del total.`
        : `La serie disponible empieza en ${analysis.genderVictims.historical.availableFrom}.`,
      period: `Serie ${analysis.genderVictims.historical.availableFrom}-${analysis.genderVictims.historical.availableTo}`,
      sparklineValues: analysis.genderVictims.sparklineValues,
      sparklineColor: '#c43b2b'
    }),
    getSignalCardMarkup({
      label: 'Violencia doméstica',
      value: getCount(analysis.domesticVictims.current),
      unit: 'víctimas',
      delta: analysis.domesticVictims.deltaYoY,
      deltaText: `${deltaArrow(analysis.domesticVictims.deltaYoY)} ${formatSigned(analysis.domesticVictims.deltaYoY, 0)} vs ${analysis.domesticVictims.previous.year}`,
      note: domestic10
        ? `Frente a ${domestic10.point.year}, el dato se mueve ${formatSigned(domestic10.delta, 0)}. Las mujeres suponen ${formatPercent(analysis.domesticWomenShare, 1)} del total actual.`
        : `La serie disponible empieza en ${analysis.domesticVictims.historical.availableFrom}.`,
      period: `Serie ${analysis.domesticVictims.historical.availableFrom}-${analysis.domesticVictims.historical.availableTo}`,
      sparklineValues: analysis.domesticVictims.sparklineValues,
      sparklineColor: '#1c6a42'
    })
  ].join('');
}

export function getPatternCardsMarkup(analysis) {
  return `
    ${getPatternCardMarkup(
      'Denunciados en violencia de género',
      getCount(analysis.genderDenounced.current),
      'casos',
      `El total actual cambia ${formatSigned(analysis.genderDenounced.deltaYoY, 0)} frente a ${analysis.genderDenounced.previous.year} y ${getComparisonStrip(analysis.genderDenounced)}.`,
      analysis.genderDenounced.deltaYoY,
      `${deltaArrow(analysis.genderDenounced.deltaYoY)} ${formatSigned(analysis.genderDenounced.deltaYoY, 0)}`
    )}

    ${getPatternCardMarkup(
      'Víctimas menores en violencia de género',
      getCount(analysis.genderMinorVictims.current),
      'casos',
      `El bloque de menores queda en ${analysis.genderMinorVictims.latest.year} con ${getComparisonStrip(analysis.genderMinorVictims)}.`,
      analysis.genderMinorVictims.deltaYoY,
      `${deltaArrow(analysis.genderMinorVictims.deltaYoY)} ${formatSigned(analysis.genderMinorVictims.deltaYoY, 0)}`
    )}

    ${getPatternCardMarkup(
      'Denunciados en violencia doméstica',
      getCount(analysis.domesticDenounced.current),
      'casos',
      `El resumen nacional marca ${getComparisonStrip(analysis.domesticDenounced)} en la ventana ${analysis.domesticDenounced.historical.availableFrom}-${analysis.domesticDenounced.historical.availableTo}.`,
      analysis.domesticDenounced.deltaYoY,
      `${deltaArrow(analysis.domesticDenounced.deltaYoY)} ${formatSigned(analysis.domesticDenounced.deltaYoY, 0)}`
    )}

    ${getPatternCardMarkup(
      'Peso femenino en violencia doméstica',
      formatNumber(analysis.domesticWomenShare, 1),
      '%',
      `Las mujeres concentran ${getCount(analysis.domesticWomen.current)} de ${getCount(analysis.domesticVictims.current)} víctimas domésticas en ${analysis.domesticVictims.latest.year}.`,
      analysis.domesticWomenShare - analysis.domesticMenShare,
      `${formatPercent(analysis.domesticWomenShare, 1)} del total`
    )}
  `;
}

export function getHistoricalComparisonMarkup(analysis) {
  return `
    ${getComparisonDeckMarkup('Delitos de adultos condenados', `Serie ${analysis.seriesRanges.crimesFrom}-${analysis.latestYear}`, analysis.adultTotal)}
    ${getComparisonDeckMarkup('Violencia de género', `Serie ${analysis.seriesRanges.genderFrom}-${analysis.latestYear}`, analysis.genderVictims)}
    ${getComparisonDeckMarkup('Violencia doméstica', `Serie ${analysis.seriesRanges.domesticFrom}-${analysis.latestYear}`, analysis.domesticVictims)}
  `;
}

export function getHistoricalTrendMarkup(analysis) {
  return getIndexedTrendChartMarkup(analysis);
}

export function getHistoricalExtremesMarkup(analysis) {
  const adult = analysis.adultTotal;
  const offense = analysis.offenseOutlier;
  const genderAge = analysis.genderAgeOutlier;
  const domesticAge = analysis.domesticAgeOutlier;

  return `
    ${getPatternCardMarkup(
      'Delitos totales frente a su media',
      formatSigned(adult.historical.deltaVsMean, 0),
      'casos',
      `El dato actual de ${adult.latest.year} queda ${formatSigned(adult.historical.deltaVsMean, 0)} sobre la media histórica y se coloca en ${getHistoricalPositionCopy(adult)}.`,
      adult.historical.deltaVsMean,
      `${deltaArrow(adult.historical.deltaVsMean)} ${formatNumber(Math.abs(adult.historical.zScore), 1)} sigmas`
    )}

    ${getPatternCardMarkup(
      'Tipología más rara',
      getCount(offense.current),
      'casos',
      `${offense.label} aparece ${formatSigned(offense.historical.deltaVsMean, 0)} frente a su media propia y ${getComparisonStrip(offense)}.`,
      offense.historical.deltaVsMean,
      `${deltaArrow(offense.historical.deltaVsMean)} ${formatNumber(Math.abs(offense.historical.zScore), 1)} sigmas`
    )}

    ${getPatternCardMarkup(
      'Edad más tensionada en violencia de género',
      getCount(genderAge.current),
      'casos',
      `${genderAge.label} es el grupo más desviado respecto a su historial y ahora está ${formatSigned(genderAge.historical.deltaVsMean, 0)} sobre su media.`,
      genderAge.historical.deltaVsMean,
      `${deltaArrow(genderAge.historical.deltaVsMean)} ${formatNumber(Math.abs(genderAge.historical.zScore), 1)} sigmas`
    )}

    ${getPatternCardMarkup(
      'Edad más rara en violencia doméstica',
      getCount(domesticAge.current),
      'casos',
      `${domesticAge.label} se mueve ${formatSigned(domesticAge.historical.deltaVsMean, 0)} frente a su media y queda en ${getHistoricalPositionCopy(domesticAge)}.`,
      domesticAge.historical.deltaVsMean,
      `${deltaArrow(domesticAge.historical.deltaVsMean)} ${formatNumber(Math.abs(domesticAge.historical.zScore), 1)} sigmas`
    )}
  `;
}

export function getTerritoryMatrixMarkup(analysis) {
  return getMetricGridMarkup({
    rows: analysis.crimeTerritoryMatrix,
    columns: [
      { key: 'current', label: '2024', kind: 'value' },
      { key: 'delta5', label: 'vs 2019', kind: 'delta' },
      { key: 'delta10', label: 'vs 2014', kind: 'delta' },
      { key: 'deltaMean', label: 'vs media', kind: 'delta' }
    ],
    note: 'Las celdas rojas señalan valores por encima de la referencia y las verdes, por debajo.'
  });
}

export function getTerritoryRankingMarkup(analysis) {
  const max = Math.max(...analysis.crimeTerritoryRanking.map((item) => Math.max(item.historical.zScore, 0)), 1);

  return analysis.crimeTerritoryRanking.map((item) => {
    const width = (Math.max(item.historical.zScore, 0) / max) * 100;
    const comparison5 = getComparison(item, 5);
    const comparison10 = getComparison(item, 10);

    return `
      <div class="bar-row">
        <div class="bar-topline">
          <span class="bar-name">${item.label}</span>
          <span class="bar-value">${getCount(item.current)} casos</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill" style="width:${width}%"></div>
        </div>
        <div class="bar-meta">
          <span>${formatSigned(item.historical.deltaVsMean, 0)} vs su media</span>
          <span class="bar-gap up">${formatNumber(item.historical.zScore, 1)} sigmas</span>
        </div>
        <div class="bar-meta bar-meta-history">
          <span>${comparison5 ? `vs 2019 ${formatSigned(comparison5.delta, 0)}` : 'vs 2019 n/d'}</span>
          <span>${comparison10 ? `vs 2014 ${formatSigned(comparison10.delta, 0)}` : 'vs 2014 n/d'}</span>
        </div>
      </div>
    `;
  }).join('');
}

export function getOffenseRankingMarkup(analysis) {
  const max = Math.max(...analysis.offenseCurrentRanking.map((item) => item.current), 1);

  return analysis.offenseCurrentRanking.map((item) => {
    const width = (item.current / max) * 100;
    const comparison5 = getComparison(item, 5);
    const comparison10 = getComparison(item, 10);

    return `
      <div class="bar-row">
        <div class="bar-topline">
          <span class="bar-name">${item.label}</span>
          <span class="bar-value">${getCount(item.current)} casos</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill neutral" style="width:${width}%"></div>
        </div>
        <div class="bar-meta">
          <span>${deltaArrow(item.deltaYoY)} ${formatSigned(item.deltaYoY, 0)} vs ${item.previous.year}</span>
          <span class="bar-gap ${deltaClass(item.historical.deltaVsMean)}">${formatSigned(item.historical.deltaVsMean, 0)} vs media</span>
        </div>
        <div class="bar-meta bar-meta-history">
          <span>${comparison5 ? `vs 2019 ${formatSigned(comparison5.delta, 0)}` : 'vs 2019 n/d'}</span>
          <span>${comparison10 ? `vs 2014 ${formatSigned(comparison10.delta, 0)}` : 'vs 2014 n/d'}</span>
        </div>
      </div>
    `;
  }).join('');
}

export function getOffenseOutlierMarkup(analysis) {
  return analysis.offenseOutliers.map((item) => {
    return getPatternCardMarkup(
      item.label,
      getCount(item.current),
      'casos',
      `Se mueve ${formatSigned(item.historical.deltaVsMean, 0)} frente a su media y encadena ${getComparisonStrip(item)}.`,
      item.historical.deltaVsMean,
      `${deltaArrow(item.historical.deltaVsMean)} ${formatNumber(Math.abs(item.historical.zScore), 1)} sigmas`
    );
  }).join('');
}

export function getGenderAgeMatrixMarkup(analysis) {
  return getMetricGridMarkup({
    rows: analysis.genderAgeMatrix,
    columns: [
      { key: 'current', label: '2024', kind: 'value' },
      { key: 'delta5', label: 'vs 2019', kind: 'delta' },
      { key: 'delta10', label: 'vs 2014', kind: 'delta' },
      { key: 'deltaMean', label: 'vs media', kind: 'delta' }
    ],
    note: 'La comparación por edad se apoya en la serie 2011-2024 para violencia de género.'
  });
}

export function getDomesticAgeMatrixMarkup(analysis) {
  return getMetricGridMarkup({
    rows: analysis.domesticAgeMatrix,
    columns: [
      { key: 'current', label: '2024', kind: 'value' },
      { key: 'delta5', label: 'vs 2019', kind: 'delta' },
      { key: 'delta10', label: 'vs 2014', kind: 'delta' },
      { key: 'deltaMean', label: 'vs media', kind: 'delta' }
    ],
    note: 'La comparación por edad se apoya en la serie 2011-2024 para violencia doméstica.'
  });
}

export function getInsightsMarkup(analysis) {
  const adult10 = getComparison(analysis.adultTotal, 10);
  const offense = analysis.offenseOutlier;
  const gender10 = getComparison(analysis.genderVictims, 10);
  const domestic10 = getComparison(analysis.domesticVictims, 10);

  const insights = [
    `En ${analysis.adultTotal.latest.year}, los delitos de adultos condenados alcanzan ${getCount(analysis.adultTotal.current)}. La serie del INE arranca en ${analysis.seriesRanges.crimesFrom} y el dato actual queda en ${getHistoricalPositionCopy(analysis.adultTotal)}${adult10 ? `, con ${formatSigned(adult10.delta, 0)} frente a ${adult10.point.year}` : ''}.`,
    `${offense.label} es la tipología más fuera de patrón: se mueve ${formatSigned(offense.historical.deltaVsMean, 0)} respecto a su media histórica y marca ${formatNumber(Math.abs(offense.historical.zScore), 1)} sigmas de separación.`,
    `La violencia de género registra ${getCount(analysis.genderVictims.current)} víctimas en ${analysis.genderVictims.latest.year}. El grupo de ${analysis.genderCoreAge.label.toLowerCase()} concentra ${formatPercent(analysis.genderCoreShare, 1)} del total${gender10 ? ` y el balance frente a ${gender10.point.year} es de ${formatSigned(gender10.delta, 0)}` : ''}.`,
    `La violencia doméstica se sitúa en ${getCount(analysis.domesticVictims.current)} víctimas. Las mujeres representan ${formatPercent(analysis.domesticWomenShare, 1)} del total y los menores de 18 años suponen ${formatPercent(analysis.domesticMinorShare, 1)}${domestic10 ? `; frente a ${domestic10.point.year}, el agregado total cambia ${formatSigned(domestic10.delta, 0)}` : ''}.`,
    `En lectura territorial, ${analysis.crimeTerritoryPositiveOutlier.label} es el territorio más por encima de su trayectoria de delitos; en violencia de género destaca ${analysis.genderTerritoryPositiveOutlier.label} y en violencia doméstica ${analysis.domesticTerritoryPositiveOutlier.label}. Son conteos absolutos del INE, no tasas por población.`
  ];

  return insights.map((text, index) => `
    <div class="insight">
      <span class="insight-index">0${index + 1}</span>
      <p>${text}</p>
    </div>
  `).join('');
}

export function getMethodMarkup(analysis) {
  return `
    <article class="method-card">
      <h3>Qué detecta</h3>
      <div class="method-list">
        <span>Picos frente a la media histórica propia</span>
        <span>Comparativas con 5 y 10 años atrás</span>
        <span>Ausencia explícita de 15 años cuando la serie no existe</span>
        <span>Territorios más desviados sobre su propia trayectoria</span>
        <span>Tipologías y grupos de edad más fuera de patrón</span>
      </div>
    </article>

    <article class="method-card">
      <h3>Límite real del histórico</h3>
      <div class="method-list">
        <span><strong>Delitos adultos:</strong> serie ${analysis.seriesRanges.crimesFrom}-${analysis.latestYear}</span>
        <span><strong>Violencia de género:</strong> serie ${analysis.seriesRanges.genderFrom}-${analysis.latestYear}</span>
        <span><strong>Violencia doméstica:</strong> serie ${analysis.seriesRanges.domesticFrom}-${analysis.latestYear}</span>
        <span>Las celdas a 15 años aparecen como no disponibles cuando el INE no ofrece ese corte</span>
      </div>
    </article>

    <article class="method-card">
      <h3>Fuentes directas</h3>
      <div class="source-list">
        ${SOURCE_LINKS.map((item) => `
          <a class="source-link" href="${item.url}" target="_blank" rel="noreferrer">
            <strong>${item.label}</strong>
            <span>${item.meta}</span>
          </a>
        `).join('')}
      </div>
    </article>
  `;
}
