import {
  getCategoryPatternCardsMarkup,
  getCategoryRankingMarkup,
  getDivergenceMarkup,
  getErrorMarkup,
  getHeatmapMarkup,
  getHistoricalExtremesMarkup,
  getHistoricalSnapshotMarkup,
  getHistoricalTrendMarkup,
  getInsightsMarkup,
  getLoadingMarkup,
  getPatternCardsMarkup,
  getSignalCardsMarkup,
  getTerritoryRankingMarkup
} from './templates.js';
import { formatPeriod } from '../../utils/format.js';

const elements = {
  signalCards: document.getElementById('signal-cards'),
  patternCards: document.getElementById('ipc-pattern-cards'),
  historicalSnapshot: document.getElementById('historical-snapshot'),
  historicalChart: document.getElementById('historical-chart'),
  historicalExtremes: document.getElementById('historical-extremes'),
  divergenceChart: document.getElementById('divergence-chart'),
  heatmap: document.getElementById('heatmap'),
  territoryRanking: document.getElementById('territory-ranking'),
  categoryRanking: document.getElementById('category-ranking'),
  categoryPatternCards: document.getElementById('ipc-category-pattern-cards'),
  insights: document.getElementById('insights')
};

function getRenderTimestamp() {
  return `Render local: ${new Date().toLocaleString('es-ES', { dateStyle: 'medium', timeStyle: 'short' })}`;
}

export function getLoadingHeroMeta() {
  return {
    latestPeriod: 'Cargando...',
    coverageCopy: '19 territorios, 13 grupos del IPC y 15 años de histórico mensual comparado.',
    resolutionCopy: 'La página resuelve metadatos del INE, descarga histórico largo y detecta rarezas, picos y tendencias frente a 5, 10 y 15 años.',
    renderTimestamp: getRenderTimestamp()
  };
}

export function getHeroMeta(analysis) {
  return {
    latestPeriod: formatPeriod(analysis.latestNational),
    coverageCopy: '19 territorios, 13 grupos del IPC y 15 años de histórico mensual comparado.',
    resolutionCopy: 'La página usa GRUPOS_TABLA, VALORES_GRUPOSTABLA y DATOS_TABLA para construir filtros oficiales, persistir caché local y comparar el dato actual con hace 5, 10 y 15 años.',
    renderTimestamp: getRenderTimestamp()
  };
}

export function getErrorHeroMeta() {
  return {
    latestPeriod: 'Error de carga',
    coverageCopy: 'No se pudo completar la descarga del histórico del IPC.',
    resolutionCopy: 'Comprueba la conexión con la API oficial del INE o recarga la página para volver a intentar la consulta.',
    renderTimestamp: 'Sin datos renderizados'
  };
}

export function renderLoading() {
  elements.signalCards.innerHTML = getLoadingMarkup('Leyendo la API oficial del INE...');
  elements.patternCards.innerHTML = getLoadingMarkup('Resumiendo señales complementarias...');
  elements.historicalSnapshot.innerHTML = getLoadingMarkup('Buscando cortes comparables a 5, 10 y 15 años...');
  elements.historicalChart.innerHTML = getLoadingMarkup('Montando trayectoria histórica...');
  elements.historicalExtremes.innerHTML = getLoadingMarkup('Midiendo rarezas frente a la historia del IPC...');
  elements.divergenceChart.innerHTML = getLoadingMarkup('Preparando serie comparada...');
  elements.heatmap.innerHTML = getLoadingMarkup('Montando matriz territorial...');
  elements.territoryRanking.innerHTML = getLoadingMarkup('Ordenando territorios...');
  elements.categoryRanking.innerHTML = getLoadingMarkup('Leyendo grupos ECOICOP...');
  elements.categoryPatternCards.innerHTML = getLoadingMarkup('Resumiendo señales de componentes...');
  elements.insights.innerHTML = getLoadingMarkup('Redactando lectura automática...');
}

export function renderDashboard(analysis) {
  elements.signalCards.innerHTML = getSignalCardsMarkup(analysis);
  elements.patternCards.innerHTML = getPatternCardsMarkup(analysis);
  elements.historicalSnapshot.innerHTML = getHistoricalSnapshotMarkup(analysis);
  elements.historicalChart.innerHTML = getHistoricalTrendMarkup(analysis);
  elements.historicalExtremes.innerHTML = getHistoricalExtremesMarkup(analysis);
  elements.divergenceChart.innerHTML = getDivergenceMarkup(analysis);
  elements.heatmap.innerHTML = getHeatmapMarkup(analysis);
  elements.territoryRanking.innerHTML = getTerritoryRankingMarkup(analysis);
  elements.categoryRanking.innerHTML = getCategoryRankingMarkup(analysis);
  elements.categoryPatternCards.innerHTML = getCategoryPatternCardsMarkup(analysis);
  elements.insights.innerHTML = getInsightsMarkup(analysis);
}

export function renderError(message) {
  const markup = getErrorMarkup(message);

  elements.signalCards.innerHTML = markup;
  elements.patternCards.innerHTML = markup;
  elements.historicalSnapshot.innerHTML = markup;
  elements.historicalChart.innerHTML = markup;
  elements.historicalExtremes.innerHTML = markup;
  elements.divergenceChart.innerHTML = markup;
  elements.heatmap.innerHTML = markup;
  elements.territoryRanking.innerHTML = markup;
  elements.categoryRanking.innerHTML = markup;
  elements.categoryPatternCards.innerHTML = markup;
  elements.insights.innerHTML = markup;
}
