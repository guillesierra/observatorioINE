import { getScatterChartMarkup } from './charts.js';
import { deltaClass, formatNumber, formatSigned } from '../../utils/format.js';

function getMetricValue(value, digits = 1, fallback = 'n/d') {
  if (!Number.isFinite(value)) return fallback;
  return formatNumber(value, digits);
}

function getMetricSignedValue(value, digits = 1, fallback = 'n/d') {
  if (!Number.isFinite(value)) return fallback;
  return formatSigned(value, digits);
}

function getCorrelationText(correlation) {
  if (!Number.isFinite(correlation)) return 'n/d';
  return `${correlation >= 0 ? '+' : ''}${formatNumber(correlation, 2)}`;
}

function getSupportCopy(relation) {
  if (!relation?.supportTerritories?.length) {
    return 'No hay territorios claramente alineados en esta relación.';
  }

  return relation.supportTerritories.map((item) => `${item.label} (${item.mode})`).join(' · ');
}

function getSignalCardMarkup(card) {
  return `
    <article class="card">
      <div>
        <div class="pattern-card-head">
          <p class="card-label">${card.label}</p>
          <span class="delta-badge ${deltaClass(card.delta ?? 0)}">${card.deltaText ?? ''}</span>
        </div>
        <div class="card-value">${card.valueDisplay ?? getMetricValue(card.value, card.digits, card.fallback)}<span class="card-unit">${card.unit ?? ''}</span></div>
        <p class="card-note">${card.note ?? ''}</p>
      </div>
      <div>
        <p class="card-period">${card.period ?? ''}</p>
      </div>
    </article>
  `;
}

function getPatternCardMarkup(card) {
  return `
    <article class="pattern-card">
      <div class="pattern-card-head">
        <p class="card-label">${card.title}</p>
        <span class="delta-badge ${deltaClass(card.delta ?? 0)}">${card.deltaText ?? ''}</span>
      </div>
      <div class="pattern-card-value">${card.valueDisplay ?? getMetricValue(card.value, card.digits, card.fallback)}<span class="card-unit">${card.unit ?? ''}</span></div>
      <p class="pattern-card-note">${card.note ?? ''}</p>
    </article>
  `;
}

function getRelationCardMarkup(relation) {
  return getPatternCardMarkup({
    title: `${relation.leftLabel} vs ${relation.rightLabel}`,
    valueDisplay: getCorrelationText(relation.correlation),
    unit: 'r',
    note: `${relation.leftDomainLabel} vs ${relation.rightDomainLabel}. Territorios que más la sostienen: ${getSupportCopy(relation)}.`,
    delta: relation.correlation,
    deltaText: `${relation.sampleSize} territorios`
  });
}

function getColumnDeviation(rows, columnKey) {
  const values = rows.map((row) => row[columnKey]).filter((value) => Number.isFinite(value));
  if (!values.length) {
    return { mean: 0, limit: 0 };
  }

  const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
  const limit = Math.max(...values.map((value) => Math.abs(value - mean)), 1);

  return { mean, limit };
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

export function getLoadingMarkup(message) {
  return `<div class="loading-block">${message}</div>`;
}

export function getErrorMarkup(message) {
  return `<div class="loading-block">${message}</div>`;
}

export function getSignalCardsMarkup(analysis) {
  return (analysis.signalCards ?? []).map(getSignalCardMarkup).join('');
}

export function getObservationsMarkup(analysis) {
  return (analysis.observations ?? []).map((text, index) => `
    <div class="insight">
      <span class="insight-index">${String(index + 1).padStart(2, '0')}</span>
      <p>${text}</p>
    </div>
  `).join('');
}

export function getPatternCardsMarkup(analysis) {
  return (analysis.patternCards ?? []).map(getPatternCardMarkup).join('');
}

export function getInsightsMarkup(analysis) {
  return (analysis.insights ?? []).map((text, index) => `
    <div class="insight">
      <span class="insight-index">${String(index + 1).padStart(2, '0')}</span>
      <p>${text}</p>
    </div>
  `).join('');
}

export function getRelationCardsMarkup(analysis) {
  return (analysis.relations ?? []).slice(0, 4).map(getRelationCardMarkup).join('');
}

export function getPositiveChartMarkup(analysis) {
  return getScatterChartMarkup(analysis.strongestPositive ?? analysis.strongestRelation);
}

export function getNegativeChartMarkup(analysis) {
  if (!analysis.strongestNegative) {
    return '<div class="loading-block">No hay una relación inversa con soporte suficiente en el snapshot actual.</div>';
  }

  return getScatterChartMarkup(analysis.strongestNegative);
}

export function getTerritoryMatrixMarkup(analysis) {
  const matrix = analysis.territoryMatrix;
  if (!matrix?.rows?.length) {
    return '<div class="loading-block">No hay matriz territorial suficiente para esta vista.</div>';
  }

  const columns = matrix.columns ?? [];
  const template = `grid-template-columns: 220px repeat(${columns.length}, minmax(96px, 1fr));`;
  const heat = Object.fromEntries(columns.map((column) => [column.key, getColumnDeviation(matrix.rows, column.key)]));

  return `
    <div class="metric-grid">
      <div class="metric-grid-header" style="${template}">
        <div class="metric-grid-label">${matrix.labelColumn ?? 'Territorio'}</div>
        ${columns.map((column) => `<div class="metric-grid-cell">${column.label}</div>`).join('')}
      </div>
      ${matrix.rows.map((row) => `
        <div class="metric-grid-row" style="${template}">
          <div class="metric-grid-label">${row.label}</div>
          ${columns.map((column) => {
            const raw = row[column.key];
            const deviation = Number.isFinite(raw) ? raw - heat[column.key].mean : NaN;
            const background = metricHeatColor(deviation, heat[column.key].limit);
            const color = metricHeatTextColor(deviation, heat[column.key].limit);
            const display = column.signed
              ? getMetricSignedValue(raw, column.digits, 'n/d')
              : getMetricValue(raw, column.digits, 'n/d');

            return `
              <div
                class="metric-grid-cell"
                style="background:${background}; color:${color};"
                title="${row.label} · ${column.label} · ${display}"
              >
                ${display}
              </div>
            `;
          }).join('')}
        </div>
      `).join('')}
    </div>
    <p class="metric-grid-note">${matrix.note ?? ''}</p>
  `;
}

export function getTerritoryRankingMarkup(analysis) {
  const rows = (analysis.territoryRanking ?? []).slice(0, 10);
  if (!rows.length) {
    return '<div class="loading-block">No hay ranking territorial suficiente para esta vista.</div>';
  }

  const max = Math.max(...rows.map((item) => item.score).filter((value) => Number.isFinite(value)), 1);

  return rows.map((item) => {
    const width = (Math.max(item.score, 0) / max) * 100;
    return `
      <div class="bar-row">
        <div class="bar-topline">
          <span class="bar-name">${item.label}</span>
          <span class="bar-value">${formatNumber(item.score, 2)}</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill" style="width:${width}%"></div>
        </div>
        <div class="bar-meta">
          <span>${item.meta?.[0] ?? ''}</span>
          <span>${item.meta?.[1] ?? ''}</span>
        </div>
      </div>
    `;
  }).join('');
}

export function getMethodMarkup(analysis) {
  const coverageCard = `
    <article class="method-card">
      <h3>Cobertura</h3>
      <div class="method-list">
        <span>${analysis.coverage.datasetCount} datasets cuantitativos reutilizados.</span>
        <span>${analysis.coverage.featureCount} features analíticas y ${analysis.coverage.metricCount} observaciones territorio-métrica.</span>
        <span>${analysis.coverage.territoryCount} territorios comparables en la base final.</span>
      </div>
    </article>
  `;

  const healthCard = analysis.pipelineHealth ? `
    <article class="method-card">
      <h3>Salud de Ingesta</h3>
      <div class="method-list">
        <span>${analysis.pipelineHealth.okCount} datasets útiles sobre ${analysis.pipelineHealth.totalDatasets} intentados.</span>
        <span>${analysis.pipelineHealth.emptyCount} vacíos y ${analysis.pipelineHealth.errorCount} con error en la última ejecución.</span>
        <span>${analysis.pipelineHealth.weakestDatasets?.length ? `Cobertura más débil: ${analysis.pipelineHealth.weakestDatasets.map((entry) => `${entry.datasetLabel} (${entry.territoryCount})`).join(' · ')}.` : 'Sin datasets débiles destacados en la última ejecución.'}</span>
      </div>
    </article>
  ` : '';

  const warningCard = analysis.warnings?.length ? `
    <article class="method-card">
      <h3>Advertencias</h3>
      <div class="method-list">
        ${analysis.warnings.map((warning) => `<span>${warning}</span>`).join('')}
      </div>
    </article>
  ` : '';

  const methodCards = (analysis.methodCards ?? []).map((card) => `
    <article class="method-card">
      <h3>${card.title}</h3>
      <div class="method-list">
        ${(card.items ?? []).map((item) => `<span>${item}</span>`).join('')}
      </div>
    </article>
  `).join('');

  return `${coverageCard}${healthCard}${warningCard}${methodCards}`;
}
