import {
  getErrorMarkup,
  getInsightsMarkup,
  getLoadingMarkup,
  getMethodMarkup,
  getNegativeChartMarkup,
  getObservationsMarkup,
  getPatternCardsMarkup,
  getPositiveChartMarkup,
  getRelationCardsMarkup,
  getSignalCardsMarkup,
  getTerritoryMatrixMarkup,
  getTerritoryRankingMarkup
} from '../synthesis/templates.js';

const elements = {
  observations: document.getElementById('experimental-cross-observations'),
  signalCards: document.getElementById('experimental-cross-signal-cards'),
  insights: document.getElementById('experimental-cross-insights'),
  patternCards: document.getElementById('experimental-cross-pattern-cards'),
  relationCards: document.getElementById('experimental-cross-relation-cards'),
  positiveChart: document.getElementById('experimental-cross-positive-chart'),
  negativeChart: document.getElementById('experimental-cross-negative-chart'),
  territoryMatrix: document.getElementById('experimental-cross-territory-grid'),
  territoryRanking: document.getElementById('experimental-cross-territory-ranking'),
  method: document.getElementById('experimental-cross-method')
};

function getRenderTimestamp() {
  return `Render local: ${new Date().toLocaleString('es-ES', { dateStyle: 'medium', timeStyle: 'short' })}`;
}

export function getLoadingHeroMeta() {
  return {
    latestPeriod: 'Cargando filtro experimental...',
    coverageCopy: 'Preparando la pasada experimental sobre el snapshot multivariable generado desde la base SQLite local.',
    resolutionCopy: 'La síntesis experimental penaliza varias relaciones demasiado evidentes y deja solo cruces menos directos pero todavía sólidos.',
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
    coverageCopy: 'No se pudo cargar la síntesis estadística experimental derivada de la base inicial.',
    resolutionCopy: 'Comprueba que el fetch inicial haya regenerado el snapshot experimental o recarga la página para reintentar la lectura.',
    renderTimestamp: 'Sin datos renderizados'
  };
}

export function renderLoading() {
  elements.observations.innerHTML = getLoadingMarkup('Redactando observaciones menos directas del cruce...');
  elements.signalCards.innerHTML = getLoadingMarkup('Filtrando relaciones experimentales del snapshot...');
  elements.insights.innerHTML = getLoadingMarkup('Resumiendo patrones menos obvios...');
  elements.patternCards.innerHTML = getLoadingMarkup('Midiendo diversidad temática y cobertura...');
  elements.relationCards.innerHTML = getLoadingMarkup('Ordenando relaciones menos previsibles...');
  elements.positiveChart.innerHTML = getLoadingMarkup('Dibujando la relación experimental positiva...');
  elements.negativeChart.innerHTML = getLoadingMarkup('Buscando la inversión menos directa...');
  elements.territoryMatrix.innerHTML = getLoadingMarkup('Montando la huella territorial del filtro experimental...');
  elements.territoryRanking.innerHTML = getLoadingMarkup('Ordenando los territorios que más repiten patrón...');
  elements.method.innerHTML = getLoadingMarkup('Documentando reglas del filtro experimental...');
}

export function renderDashboard(analysis) {
  elements.observations.innerHTML = getObservationsMarkup(analysis);
  elements.signalCards.innerHTML = getSignalCardsMarkup(analysis);
  elements.insights.innerHTML = getInsightsMarkup(analysis);
  elements.patternCards.innerHTML = getPatternCardsMarkup(analysis);
  elements.relationCards.innerHTML = getRelationCardsMarkup(analysis);
  elements.positiveChart.innerHTML = getPositiveChartMarkup(analysis);
  elements.negativeChart.innerHTML = getNegativeChartMarkup(analysis);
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
  elements.positiveChart.innerHTML = markup;
  elements.negativeChart.innerHTML = markup;
  elements.territoryMatrix.innerHTML = markup;
  elements.territoryRanking.innerHTML = markup;
  elements.method.innerHTML = markup;
}
