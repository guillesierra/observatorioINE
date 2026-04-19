import {
  getComparisonMarkup,
  getErrorMarkup,
  getExtremesMarkup,
  getInsightsMarkup,
  getLoadingMarkup,
  getMatrixMarkup,
  getMethodMarkup,
  getPatternCardsMarkup,
  getRankingMarkup,
  getSignalCardsMarkup,
  getTrendMarkup
} from '../environment/templates.js';

const elements = {
  signalsSummary: document.getElementById('experimental-signals-summary'),
  insightsCopy: document.getElementById('experimental-insights-copy'),
  patternsCopy: document.getElementById('experimental-patterns-copy'),
  comparisonSummary: document.getElementById('experimental-comparison-summary'),
  trendTitle: document.getElementById('experimental-trend-title'),
  trendCopy: document.getElementById('experimental-trend-copy'),
  extremesTitle: document.getElementById('experimental-extremes-title'),
  extremesCopy: document.getElementById('experimental-extremes-copy'),
  detailTitle: document.getElementById('experimental-detail-title'),
  detailSummary: document.getElementById('experimental-detail-summary'),
  detailGridTitle: document.getElementById('experimental-detail-grid-title'),
  detailGridCopy: document.getElementById('experimental-detail-grid-copy'),
  detailRankingTitle: document.getElementById('experimental-detail-ranking-title'),
  detailRankingCopy: document.getElementById('experimental-detail-ranking-copy'),
  axisTitle: document.getElementById('experimental-axis-title'),
  axisSummary: document.getElementById('experimental-axis-summary'),
  axisRankingTitle: document.getElementById('experimental-axis-ranking-title'),
  axisRankingCopy: document.getElementById('experimental-axis-ranking-copy'),
  axisCardsTitle: document.getElementById('experimental-axis-cards-title'),
  axisCardsCopy: document.getElementById('experimental-axis-cards-copy'),
  methodSummary: document.getElementById('experimental-method-summary'),
  signalCards: document.getElementById('experimental-signal-cards'),
  insights: document.getElementById('experimental-insights'),
  patternCards: document.getElementById('experimental-pattern-cards'),
  comparison: document.getElementById('experimental-comparison'),
  trendChart: document.getElementById('experimental-trend-chart'),
  extremes: document.getElementById('experimental-extremes'),
  detailGrid: document.getElementById('experimental-detail-grid'),
  detailRanking: document.getElementById('experimental-detail-ranking'),
  axisRanking: document.getElementById('experimental-axis-ranking'),
  axisCards: document.getElementById('experimental-axis-cards'),
  method: document.getElementById('experimental-method')
};

function getRenderTimestamp() {
  return `Render local: ${new Date().toLocaleString('es-ES', { dateStyle: 'medium', timeStyle: 'short' })}`;
}

function applyViewCopy(viewCopy) {
  elements.signalsSummary.textContent = viewCopy.signalsSummary;
  elements.insightsCopy.textContent = viewCopy.insightsCopy;
  elements.patternsCopy.textContent = viewCopy.patternsCopy;
  elements.comparisonSummary.textContent = viewCopy.comparisonSummary;
  elements.trendTitle.textContent = viewCopy.trendTitle;
  elements.trendCopy.textContent = viewCopy.trendCopy;
  elements.extremesTitle.textContent = viewCopy.extremesTitle;
  elements.extremesCopy.textContent = viewCopy.extremesCopy;
  elements.detailTitle.textContent = viewCopy.detailTitle;
  elements.detailSummary.textContent = viewCopy.detailSummary;
  elements.detailGridTitle.textContent = viewCopy.detailGridTitle;
  elements.detailGridCopy.textContent = viewCopy.detailGridCopy;
  elements.detailRankingTitle.textContent = viewCopy.detailRankingTitle;
  elements.detailRankingCopy.textContent = viewCopy.detailRankingCopy;
  elements.axisTitle.textContent = viewCopy.axisTitle;
  elements.axisSummary.textContent = viewCopy.axisSummary;
  elements.axisRankingTitle.textContent = viewCopy.axisRankingTitle;
  elements.axisRankingCopy.textContent = viewCopy.axisRankingCopy;
  elements.axisCardsTitle.textContent = viewCopy.axisCardsTitle;
  elements.axisCardsCopy.textContent = viewCopy.axisCardsCopy;
  elements.methodSummary.textContent = viewCopy.methodSummary;
}

export function getLoadingHeroMeta(profile) {
  return {
    latestPeriod: 'Cargando...',
    coverageCopy: profile.coverageCopy,
    resolutionCopy: profile.resolutionCopy,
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

export function getErrorHeroMeta(profile) {
  return {
    latestPeriod: 'Error de carga',
    coverageCopy: `No se pudo completar la descarga de ${profile.label}.`,
    resolutionCopy: 'Comprueba la conexión con la API oficial del INE o recarga la página para reintentar la lectura.',
    renderTimestamp: 'Sin datos renderizados'
  };
}

export function renderLoading(profile) {
  applyViewCopy(profile.viewCopy);

  elements.signalCards.innerHTML = getLoadingMarkup('Leyendo tablas oficiales del INE...');
  elements.insights.innerHTML = getLoadingMarkup('Redactando una lectura automática...');
  elements.patternCards.innerHTML = getLoadingMarkup('Preparando señales complementarias...');
  elements.comparison.innerHTML = getLoadingMarkup('Montando cortes comparativos...');
  elements.trendChart.innerHTML = getLoadingMarkup('Dibujando la trayectoria principal...');
  elements.extremes.innerHTML = getLoadingMarkup('Calculando rarezas y extremos...');
  elements.detailGrid.innerHTML = getLoadingMarkup('Montando la matriz principal...');
  elements.detailRanking.innerHTML = getLoadingMarkup('Ordenando el ranking principal...');
  elements.axisRanking.innerHTML = getLoadingMarkup('Preparando el ranking de ejes...');
  elements.axisCards.innerHTML = getLoadingMarkup('Resumiendo claves de lectura...');
  elements.method.innerHTML = getLoadingMarkup('Documentando método y fuentes oficiales...');
}

export function renderDashboard(analysis) {
  applyViewCopy(analysis.profile.viewCopy);

  elements.signalCards.innerHTML = getSignalCardsMarkup(analysis.signalCards);
  elements.insights.innerHTML = getInsightsMarkup(analysis.insights);
  elements.patternCards.innerHTML = getPatternCardsMarkup(analysis.patternCards);
  elements.comparison.innerHTML = getComparisonMarkup(analysis.comparisonDecks);
  elements.trendChart.innerHTML = getTrendMarkup(analysis.trendChart);
  elements.extremes.innerHTML = getExtremesMarkup(analysis.extremesCards);
  elements.detailGrid.innerHTML = getMatrixMarkup(analysis.detailSection.matrix);
  elements.detailRanking.innerHTML = getRankingMarkup(analysis.detailSection.ranking);
  elements.axisRanking.innerHTML = getRankingMarkup(analysis.axisSection.ranking);
  elements.axisCards.innerHTML = getPatternCardsMarkup(analysis.axisSection.cards);
  elements.method.innerHTML = getMethodMarkup(analysis.methodCards, analysis.profile.sources);
}

export function renderError(profile, message) {
  applyViewCopy(profile.viewCopy);

  const markup = getErrorMarkup(message);
  elements.signalCards.innerHTML = markup;
  elements.insights.innerHTML = markup;
  elements.patternCards.innerHTML = markup;
  elements.comparison.innerHTML = markup;
  elements.trendChart.innerHTML = markup;
  elements.extremes.innerHTML = markup;
  elements.detailGrid.innerHTML = markup;
  elements.detailRanking.innerHTML = markup;
  elements.axisRanking.innerHTML = markup;
  elements.axisCards.innerHTML = markup;
  elements.method.innerHTML = markup;
}
