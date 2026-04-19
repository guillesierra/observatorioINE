import {
  getErrorMarkup,
  getInsightsMarkup,
  getLoadingMarkup,
  getMethodMarkup,
  getObservationsMarkup,
  getPatternCardsMarkup,
  getSignalCardsMarkup,
  getTerritoryMatrixMarkup,
  getTerritoryRankingMarkup
} from '../synthesis/templates.js';
import { getScatterChartMarkup } from '../synthesis/charts.js';
import { deltaClass, formatNumber } from '../../utils/format.js';

const elements = {
  observations: document.getElementById('security-experimental-observations'),
  signalCards: document.getElementById('security-experimental-signal-cards'),
  insights: document.getElementById('security-experimental-insights'),
  patternCards: document.getElementById('security-experimental-pattern-cards'),
  relationCards: document.getElementById('security-experimental-relation-cards'),
  menChart: document.getElementById('security-experimental-men-chart'),
  womenChart: document.getElementById('security-experimental-women-chart'),
  territoryMatrix: document.getElementById('security-experimental-territory-grid'),
  territoryRanking: document.getElementById('security-experimental-territory-ranking'),
  method: document.getElementById('security-experimental-method')
};

function getRenderTimestamp() {
  return `Render local: ${new Date().toLocaleString('es-ES', { dateStyle: 'medium', timeStyle: 'short' })}`;
}

function getNationalRelationCardsMarkup(analysis) {
  return (analysis.relations ?? []).map((relation) => `
    <article class="pattern-card">
      <div class="pattern-card-head">
        <p class="card-label">${relation.leftLabel} vs ${relation.rightLabel}</p>
        <span class="delta-badge ${deltaClass(relation.correlation ?? 0)}">${relation.sampleSize} años</span>
      </div>
      <div class="pattern-card-value">${relation.correlation >= 0 ? '+' : ''}${formatNumber(relation.correlation ?? 0, 2)}<span class="card-unit">r</span></div>
      <p class="pattern-card-note">Serie nacional ${analysis.baseYear}-${analysis.latestYear}. ${relation.leftLabel} frente a ${relation.rightLabel}.</p>
    </article>
  `).join('');
}

export function getLoadingHeroMeta() {
  return {
  latestPeriod: 'Cargando comparativa normalizada nacionales / extranjeros...',
  coverageCopy: 'Descargando delitos por nacionalidad y padrón para calcular tasas por 100.000 habitantes de cada grupo.',
  resolutionCopy: 'La comparativa prioriza tasas /100k (muestra equivalente) y deja las cuotas como contexto.',
    renderTimestamp: getRenderTimestamp()
  };
}

export function getHeroMeta(analysis) {
  return {
    latestPeriod: analysis.latestPeriod,
    coverageCopy: analysis.coverageCopy,
    resolutionCopy: analysis.resolutionCopy,
    renderTimestamp: getRenderTimestamp()
  };
}

export function getErrorHeroMeta() {
  return {
    latestPeriod: 'Error de carga',
  coverageCopy: 'No se pudo completar la comparativa normalizada nacionales vs. extranjeros.',
    resolutionCopy: 'Comprueba la conexión con la API del INE o recarga la página para reintentar la lectura.',
    renderTimestamp: 'Sin datos renderizados'
  };
}

export function renderLoading() {
  elements.observations.innerHTML = getLoadingMarkup('Calculando tasas /100k para igualar muestra nacionales vs. extranjeros...');
  elements.signalCards.innerHTML = getLoadingMarkup('Construyendo comparativas normalizadas...');
  elements.insights.innerHTML = getLoadingMarkup('Resumiendo ratios y diferencias principales...');
  elements.patternCards.innerHTML = getLoadingMarkup('Midiendo sangre, asesinato y lesiones con tasas comparativas...');
  elements.relationCards.innerHTML = getLoadingMarkup('Ordenando relaciones entre tasas de ambos grupos...');
  elements.menChart.innerHTML = getLoadingMarkup('Dibujando dispersión de tasas en delitos totales...');
  elements.womenChart.innerHTML = getLoadingMarkup('Dibujando dispersión de tasas en delitos de sangre...');
  elements.territoryMatrix.innerHTML = getLoadingMarkup('Montando la matriz anual de tasas y ratios...');
  elements.territoryRanking.innerHTML = getLoadingMarkup('Ordenando categorías por ratio de tasas...');
  elements.method.innerHTML = getLoadingMarkup('Documentando la igualdad de muestra y fuentes INE...');
}

export function renderDashboard(analysis) {
  elements.observations.innerHTML = getObservationsMarkup(analysis);
  elements.signalCards.innerHTML = getSignalCardsMarkup(analysis);
  elements.insights.innerHTML = getInsightsMarkup(analysis);
  elements.patternCards.innerHTML = getPatternCardsMarkup(analysis);
  elements.relationCards.innerHTML = getNationalRelationCardsMarkup(analysis);
  elements.menChart.innerHTML = getScatterChartMarkup(analysis.menRelation);
  elements.womenChart.innerHTML = getScatterChartMarkup(analysis.womenRelation);
  elements.territoryMatrix.innerHTML = getTerritoryMatrixMarkup(analysis);
  elements.territoryRanking.innerHTML = getTerritoryRankingMarkup(analysis);
  elements.method.innerHTML = getMethodMarkup(analysis);
}

export function renderError(message) {
  const markup = getErrorMarkup(message);

  elements.observations.innerHTML = markup;
  elements.signalCards.innerHTML = markup;
  elements.insights.innerHTML = markup;
  elements.patternCards.innerHTML = markup;
  elements.relationCards.innerHTML = markup;
  elements.menChart.innerHTML = markup;
  elements.womenChart.innerHTML = markup;
  elements.territoryMatrix.innerHTML = markup;
  elements.territoryRanking.innerHTML = markup;
  elements.method.innerHTML = markup;
}
