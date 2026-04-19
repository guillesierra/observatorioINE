import { getSparklineMarkup, getTrendChartMarkup, heatColor, heatTextColor } from './charts.js';
import { deltaArrow, deltaClass, formatNumber, formatSigned } from '../../utils/format.js';

function getMetricValue(value, digits = 1, fallback = 'n/d') {
  if (!Number.isFinite(value)) return fallback;
  return formatNumber(value, digits);
}

function getMetricSignedValue(value, digits = 1, fallback = 'n/d') {
  if (!Number.isFinite(value)) return fallback;
  return formatSigned(value, digits);
}

function getSignalCardMarkup(card) {
  const value = card.valueDisplay ?? getMetricValue(card.value, card.digits, card.fallback);
  const sparkline = card.sparklineValues?.length ? `<div class="sparkline-wrap">${getSparklineMarkup(card.sparklineValues, card.sparklineColor ?? '#c43b2b')}</div>` : '';

  return `
    <article class="card">
      <div>
        <div class="pattern-card-head">
          <p class="card-label">${card.label}</p>
          <span class="delta-badge ${deltaClass(card.delta ?? 0)}">${card.deltaText}</span>
        </div>
        <div class="card-value">${value}<span class="card-unit">${card.unit ?? ''}</span></div>
        <p class="card-note">${card.note}</p>
      </div>
      <div>
        ${sparkline}
        <p class="card-period">${card.period ?? ''}</p>
      </div>
    </article>
  `;
}

function getPatternCardMarkup(card) {
  const value = card.valueDisplay ?? getMetricValue(card.value, card.digits, card.fallback);
  return `
    <article class="pattern-card">
      <div class="pattern-card-head">
        <p class="card-label">${card.title}</p>
        <span class="delta-badge ${deltaClass(card.delta ?? 0)}">${card.deltaText}</span>
      </div>
      <div class="pattern-card-value">${value}<span class="card-unit">${card.unit ?? ''}</span></div>
      <p class="pattern-card-note">${card.note}</p>
    </article>
  `;
}

export function getLoadingMarkup(message) {
  return `<div class="loading-block">${message}</div>`;
}

export function getErrorMarkup(message) {
  return `<div class="loading-block">${message}</div>`;
}

export function getSignalCardsMarkup(cards) {
  return cards.map(getSignalCardMarkup).join('');
}

export function getInsightsMarkup(insights) {
  return insights.map((text, index) => `
    <div class="insight">
      <span class="insight-index">0${index + 1}</span>
      <p>${text}</p>
    </div>
  `).join('');
}

export function getPatternCardsMarkup(cards) {
  return cards.map(getPatternCardMarkup).join('');
}

export function getComparisonMarkup(decks) {
  return decks.map((deck) => `
    <article class="comparison-deck">
      <div class="comparison-deck-head">
        <div>
          <p class="module-summary-label">${deck.eyebrow}</p>
          <h3>${deck.title}</h3>
        </div>
        <div class="module-pills">
          <span class="module-pill live">${deck.pill}</span>
        </div>
      </div>
      <div class="historical-snapshot">
        ${deck.steps.map((step) => {
          const value = step.valueDisplay ?? getMetricValue(step.value, step.digits, step.fallback);
          return `
            <div class="historical-step ${step.current ? 'current' : ''} ${step.unavailable ? 'na' : ''}">
              <p class="historical-step-label">${step.label}</p>
              <div class="historical-step-value">${value}${step.unit ? `<span class="card-unit">${step.unit}</span>` : ''}</div>
              <p class="historical-step-period">${step.period}</p>
            </div>
          `;
        }).join('')}
      </div>
      <p class="comparison-note">${deck.note}</p>
    </article>
  `).join('');
}

export function getTrendMarkup(chart) {
  return getTrendChartMarkup(chart);
}

export function getExtremesMarkup(cards) {
  return `<div class="pattern-grid">${cards.map(getPatternCardMarkup).join('')}</div>`;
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

export function getMatrixMarkup(matrix) {
  if (!matrix?.rows?.length) {
    return '<div class="loading-block">No hay detalle suficiente para montar la matriz comparada.</div>';
  }

  const columns = matrix.columns;
  const template = `grid-template-columns: 220px repeat(${columns.length}, minmax(96px, 1fr));`;
  const heat = Object.fromEntries(columns.map((column) => [column.key, getColumnDeviation(matrix.rows, column.key)]));

  return `
    <div class="metric-grid">
      <div class="metric-grid-header" style="${template}">
        <div class="metric-grid-label">${matrix.labelColumn}</div>
        ${columns.map((column) => `<div class="metric-grid-cell">${column.label}</div>`).join('')}
      </div>
      ${matrix.rows.map((row) => `
        <div class="metric-grid-row" style="${template}">
          <div class="metric-grid-label">${row.label}</div>
          ${columns.map((column) => {
            const raw = row[column.key];
            const deviation = Number.isFinite(raw) ? raw - heat[column.key].mean : NaN;
            const background = heatColor(deviation, heat[column.key].limit);
            const color = heatTextColor(deviation, heat[column.key].limit);

            return `
              <div
                class="metric-grid-cell"
                style="background:${background}; color:${color};"
                title="${row.label} · ${column.label} · ${column.signed ? getMetricSignedValue(raw, column.digits) : getMetricValue(raw, column.digits)}"
              >
                ${column.signed ? getMetricSignedValue(raw, column.digits) : getMetricValue(raw, column.digits)}
              </div>
            `;
          }).join('')}
        </div>
      `).join('')}
    </div>
    <p class="metric-grid-note">${matrix.note}</p>
  `;
}

export function getRankingMarkup(ranking) {
  if (!ranking?.items?.length) {
    return '<div class="loading-block">No hay ranking suficiente para esta sección.</div>';
  }

  const max = Math.max(...ranking.items.map((item) => item.value).filter((value) => Number.isFinite(value)), 1);

  return ranking.items.map((item) => {
    const width = (Math.max(item.value, 0) / max) * 100;
    const valueDisplay = item.valueDisplay ?? getMetricValue(item.value, item.digits, item.fallback);

    return `
      <div class="bar-row">
        <div class="bar-topline">
          <span class="bar-name">${item.label}</span>
          <span class="bar-value">${valueDisplay}${item.unit ? ` ${item.unit}` : ''}</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill ${item.fillMode === 'neutral' ? 'neutral' : ''}" style="width:${width}%"></div>
        </div>
        <div class="bar-meta">
          <span>${item.metaPrimary ?? ''}</span>
          <span>${item.metaSecondary ?? ''}</span>
        </div>
        ${item.metaTertiary || item.metaQuaternary ? `
          <div class="bar-meta bar-meta-history">
            <span>${item.metaTertiary ?? ''}</span>
            <span>${item.metaQuaternary ?? ''}</span>
          </div>
        ` : ''}
      </div>
    `;
  }).join('');
}

export function getMethodMarkup(cards, sources) {
  const methodCards = cards.map((card) => `
    <article class="method-card">
      <h3>${card.title}</h3>
      <div class="method-list">
        ${card.items.map((item) => `<span>${item}</span>`).join('')}
      </div>
    </article>
  `).join('');

  const sourceCard = `
    <article class="method-card">
      <h3>Fuentes directas</h3>
      <div class="source-list">
        ${sources.map((source) => `
          <a class="source-link" href="${source.url}" target="_blank" rel="noreferrer">
            <strong>${source.label}</strong>
            <span>${source.title}</span>
          </a>
        `).join('')}
      </div>
    </article>
  `;

  return `${methodCards}${sourceCard}`;
}
