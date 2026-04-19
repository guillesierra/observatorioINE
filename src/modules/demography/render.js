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
  signalsSummary: document.getElementById('demography-signals-summary'),
  insightsTitle: document.getElementById('demography-insights-title'),
  insightsCopy: document.getElementById('demography-insights-copy'),
  patternsTitle: document.getElementById('demography-patterns-title'),
  patternsCopy: document.getElementById('demography-patterns-copy'),
  comparisonSummary: document.getElementById('demography-comparison-summary'),
  trendTitle: document.getElementById('demography-trend-title'),
  trendCopy: document.getElementById('demography-trend-copy'),
  extremesTitle: document.getElementById('demography-extremes-title'),
  extremesCopy: document.getElementById('demography-extremes-copy'),
  detailTitle: document.getElementById('demography-detail-title'),
  detailSummary: document.getElementById('demography-detail-summary'),
  detailGridTitle: document.getElementById('demography-detail-grid-title'),
  detailGridCopy: document.getElementById('demography-detail-grid-copy'),
  detailRankingTitle: document.getElementById('demography-detail-ranking-title'),
  detailRankingCopy: document.getElementById('demography-detail-ranking-copy'),
  axisTitle: document.getElementById('demography-axis-title'),
  axisSummary: document.getElementById('demography-axis-summary'),
  axisRankingTitle: document.getElementById('demography-axis-ranking-title'),
  axisRankingCopy: document.getElementById('demography-axis-ranking-copy'),
  axisCardsTitle: document.getElementById('demography-axis-cards-title'),
  axisCardsCopy: document.getElementById('demography-axis-cards-copy'),
  methodSummary: document.getElementById('demography-method-summary'),
  signalCards: document.getElementById('demography-signal-cards'),
  insights: document.getElementById('demography-insights'),
  patternCards: document.getElementById('demography-pattern-cards'),
  comparison: document.getElementById('demography-comparison'),
  trendChart: document.getElementById('demography-trend-chart'),
  extremes: document.getElementById('demography-extremes'),
  detailGrid: document.getElementById('demography-detail-grid'),
  detailRanking: document.getElementById('demography-detail-ranking'),
  axisRanking: document.getElementById('demography-axis-ranking'),
  axisCards: document.getElementById('demography-axis-cards'),
  method: document.getElementById('demography-method')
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
