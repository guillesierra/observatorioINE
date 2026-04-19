import {
  getDomesticAgeMatrixMarkup,
  getErrorMarkup,
  getGenderAgeMatrixMarkup,
  getHistoricalComparisonMarkup,
  getHistoricalExtremesMarkup,
  getHistoricalTrendMarkup,
  getInsightsMarkup,
  getLoadingMarkup,
  getMethodMarkup,
  getOffenseOutlierMarkup,
  getOffenseRankingMarkup,
  getPatternCardsMarkup,
  getSignalCardsMarkup,
  getTerritoryMatrixMarkup,
  getTerritoryRankingMarkup
} from './templates.js';
import { formatPeriod } from '../../utils/format.js';

const elements = {
  signalCards: document.getElementById('security-signal-cards'),
  patternCards: document.getElementById('security-pattern-cards'),
  insights: document.getElementById('security-insights'),
  historicalComparison: document.getElementById('security-historical-comparison'),
  trendChart: document.getElementById('security-trend-chart'),
  extremes: document.getElementById('security-extremes'),
  territoryMatrix: document.getElementById('security-territory-matrix'),
  territoryRanking: document.getElementById('security-territory-ranking'),
  offenseRanking: document.getElementById('security-offense-ranking'),
  offenseOutliers: document.getElementById('security-offense-outliers'),
  genderAgeGrid: document.getElementById('security-gender-age-grid'),
  domesticAgeGrid: document.getElementById('security-domestic-age-grid'),
  method: document.getElementById('security-method')
};

function getRenderTimestamp() {
  return `Render local: ${new Date().toLocaleString('es-ES', { dateStyle: 'medium', timeStyle: 'short' })}`;
}

export function getLoadingHeroMeta() {
  return {
    latestPeriod: 'Cargando...',
    coverageCopy: 'Delitos de adultos desde 2013 y violencia de género/doméstica desde 2011, comparados con el histórico disponible.',
    resolutionCopy: 'El módulo cruza cinco tablas del INE para detectar picos, rarezas y comparativas a 5, 10 y 15 años; cuando no existe ese corte largo, se marca como no disponible.',
    renderTimestamp: getRenderTimestamp()
  };
}

export function getHeroMeta(analysis) {
  return {
    latestPeriod: formatPeriod(analysis.adultTotal.latest),
    coverageCopy: '19 territorios, tipologías delictivas nacionales y series anuales desde 2011/2013 según operación.',
    resolutionCopy: 'La página usa solo DATOS_TABLA de la API del INE, compara el presente con 5 y 10 años atrás y mide desvíos frente a la trayectoria propia de cada serie.',
    renderTimestamp: getRenderTimestamp()
  };
}

export function getErrorHeroMeta() {
  return {
    latestPeriod: 'Error de carga',
    coverageCopy: 'No se pudo completar la descarga de Seguridad y justicia.',
    resolutionCopy: 'Comprueba la conexión con la API oficial del INE o recarga la página para volver a intentar la consulta.',
    renderTimestamp: 'Sin datos renderizados'
  };
}

export function renderLoading() {
  elements.signalCards.innerHTML = getLoadingMarkup('Leyendo las tablas oficiales del INE...');
  elements.patternCards.innerHTML = getLoadingMarkup('Resumiendo denunciados, menores y composición...');
  elements.insights.innerHTML = getLoadingMarkup('Redactando una lectura automática...');
  elements.historicalComparison.innerHTML = getLoadingMarkup('Buscando cortes comparables a 5, 10 y 15 años...');
  elements.trendChart.innerHTML = getLoadingMarkup('Montando trayectorias indexadas...');
  elements.extremes.innerHTML = getLoadingMarkup('Calculando rarezas y extremos...');
  elements.territoryMatrix.innerHTML = getLoadingMarkup('Preparando la matriz territorial...');
  elements.territoryRanking.innerHTML = getLoadingMarkup('Ordenando territorios...');
  elements.offenseRanking.innerHTML = getLoadingMarkup('Agrupando tipologías delictivas...');
  elements.offenseOutliers.innerHTML = getLoadingMarkup('Midiendo tipologías fuera de patrón...');
  elements.genderAgeGrid.innerHTML = getLoadingMarkup('Cruce por edades en violencia de género...');
  elements.domesticAgeGrid.innerHTML = getLoadingMarkup('Cruce por edades en violencia doméstica...');
  elements.method.innerHTML = getLoadingMarkup('Documentando método y fuentes...');
}

export function renderDashboard(analysis) {
  elements.signalCards.innerHTML = getSignalCardsMarkup(analysis);
  elements.patternCards.innerHTML = getPatternCardsMarkup(analysis);
  elements.insights.innerHTML = getInsightsMarkup(analysis);
  elements.historicalComparison.innerHTML = getHistoricalComparisonMarkup(analysis);
  elements.trendChart.innerHTML = getHistoricalTrendMarkup(analysis);
  elements.extremes.innerHTML = getHistoricalExtremesMarkup(analysis);
  elements.territoryMatrix.innerHTML = getTerritoryMatrixMarkup(analysis);
  elements.territoryRanking.innerHTML = getTerritoryRankingMarkup(analysis);
  elements.offenseRanking.innerHTML = getOffenseRankingMarkup(analysis);
  elements.offenseOutliers.innerHTML = getOffenseOutlierMarkup(analysis);
  elements.genderAgeGrid.innerHTML = getGenderAgeMatrixMarkup(analysis);
  elements.domesticAgeGrid.innerHTML = getDomesticAgeMatrixMarkup(analysis);
  elements.method.innerHTML = getMethodMarkup(analysis);
}

export function renderError(message) {
  const markup = getErrorMarkup(message);

  elements.signalCards.innerHTML = markup;
  elements.patternCards.innerHTML = markup;
  elements.insights.innerHTML = markup;
  elements.historicalComparison.innerHTML = markup;
  elements.trendChart.innerHTML = markup;
  elements.extremes.innerHTML = markup;
  elements.territoryMatrix.innerHTML = markup;
  elements.territoryRanking.innerHTML = markup;
  elements.offenseRanking.innerHTML = markup;
  elements.offenseOutliers.innerHTML = markup;
  elements.genderAgeGrid.innerHTML = markup;
  elements.domesticAgeGrid.innerHTML = markup;
  elements.method.innerHTML = markup;
}
