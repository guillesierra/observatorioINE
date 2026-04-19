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
} from './templates.js';

const elements = {
  observations: document.getElementById('cross-observations'),
  signalCards: document.getElementById('cross-signal-cards'),
  insights: document.getElementById('cross-insights'),
  patternCards: document.getElementById('cross-pattern-cards'),
  relationCards: document.getElementById('cross-relation-cards'),
  positiveChart: document.getElementById('cross-positive-chart'),
  negativeChart: document.getElementById('cross-negative-chart'),
  territoryMatrix: document.getElementById('cross-territory-grid'),
  territoryRanking: document.getElementById('cross-territory-ranking'),
  method: document.getElementById('cross-method')
};

function getRenderTimestamp() {
  return `Render local: ${new Date().toLocaleString('es-ES', { dateStyle: 'medium', timeStyle: 'short' })}`;
}

export function getLoadingHeroMeta() {
  return {
    latestPeriod: 'Cargando base analítica...',
    coverageCopy: 'Preparando el snapshot multivariable generado desde el fetch inicial y la base SQLite local.',
    resolutionCopy: 'La síntesis estadística ordena correlaciones, ejes latentes y anomalías territoriales sobre la base cuantitativa ya poblada.',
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
    coverageCopy: 'No se pudo cargar la síntesis estadística derivada de la base inicial.',
    resolutionCopy: 'Comprueba que el fetch inicial haya generado el snapshot analítico o recarga la página para reintentar la lectura.',
    renderTimestamp: 'Sin datos renderizados'
  };
}

export function renderLoading() {
  elements.observations.innerHTML = getLoadingMarkup('Redactando las 30 observaciones más útiles del cruce...');
  elements.signalCards.innerHTML = getLoadingMarkup('Leyendo señales multivariables del snapshot generado...');
  elements.insights.innerHTML = getLoadingMarkup('Resumiendo relaciones y anomalías detectadas...');
  elements.patternCards.innerHTML = getLoadingMarkup('Sintetizando ejes latentes y cobertura útil...');
  elements.relationCards.innerHTML = getLoadingMarkup('Ordenando correlaciones entre datasets...');
  elements.positiveChart.innerHTML = getLoadingMarkup('Dibujando la relación positiva líder...');
  elements.negativeChart.innerHTML = getLoadingMarkup('Buscando la mejor relación inversa...');
  elements.territoryMatrix.innerHTML = getLoadingMarkup('Montando la matriz territorial por dominios...');
  elements.territoryRanking.innerHTML = getLoadingMarkup('Ordenando anomalías territoriales...');
  elements.method.innerHTML = getLoadingMarkup('Documentando ingesta, algoritmos y límites...');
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
