import {
  getComparisonMarkup,
  getErrorMarkup,
  getInsightsMarkup,
  getLoadingMarkup,
  getMethodMarkup,
  getPatternCardsMarkup,
  getSignalCardsMarkup
} from '../environment/templates.js';

const elements = {
  signalsSummary: document.getElementById('social-analysis-signals-summary'),
  insightsCopy: document.getElementById('social-analysis-insights-copy'),
  toolsTitle: document.getElementById('social-analysis-tools-title'),
  toolsCopy: document.getElementById('social-analysis-tools-copy'),
  catalogSummary: document.getElementById('social-analysis-catalog-summary'),
  usageSummary: document.getElementById('social-analysis-usage-summary'),
  usageTitle: document.getElementById('social-analysis-usage-title'),
  usageCopy: document.getElementById('social-analysis-usage-copy'),
  linksTitle: document.getElementById('social-analysis-links-title'),
  linksCopy: document.getElementById('social-analysis-links-copy'),
  methodSummary: document.getElementById('social-analysis-method-summary'),
  signalCards: document.getElementById('social-analysis-signal-cards'),
  insights: document.getElementById('social-analysis-insights'),
  toolCards: document.getElementById('social-analysis-tool-cards'),
  catalog: document.getElementById('social-analysis-catalog'),
  usageInsights: document.getElementById('social-analysis-usage-insights'),
  links: document.getElementById('social-analysis-links'),
  method: document.getElementById('social-analysis-method')
};

function getRenderTimestamp() {
  return `Render local: ${new Date().toLocaleString('es-ES', { dateStyle: 'medium', timeStyle: 'short' })}`;
}

function getSourceLinksMarkup(links) {
  return links.map((link) => `
    <a class="source-link" href="${link.url}" target="_blank" rel="noreferrer">
      <strong>${link.label}</strong>
      <span>${link.title}</span>
    </a>
  `).join('');
}

function applyViewCopy(viewCopy) {
  elements.signalsSummary.textContent = viewCopy.signalsSummary;
  elements.insightsCopy.textContent = viewCopy.insightsCopy;
  elements.toolsTitle.textContent = viewCopy.toolsTitle;
  elements.toolsCopy.textContent = viewCopy.toolsCopy;
  elements.catalogSummary.textContent = viewCopy.catalogSummary;
  elements.usageSummary.textContent = viewCopy.usageSummary;
  elements.usageTitle.textContent = viewCopy.usageTitle;
  elements.usageCopy.textContent = viewCopy.usageCopy;
  elements.linksTitle.textContent = viewCopy.linksTitle;
  elements.linksCopy.textContent = viewCopy.linksCopy;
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
    coverageCopy: `No se pudo preparar ${profile.label}.`,
    resolutionCopy: 'Recarga la página para reintentar el montaje de la sección Análisis sociales del INE.',
    renderTimestamp: 'Sin datos renderizados'
  };
}

export function renderLoading(profile) {
  applyViewCopy(profile.viewCopy);

  elements.signalCards.innerHTML = getLoadingMarkup('Montando la sección Análisis sociales...');
  elements.insights.innerHTML = getLoadingMarkup('Resumiendo síntesis, archivo y opinión pública...');
  elements.toolCards.innerHTML = getLoadingMarkup('Preparando rutas temáticas...');
  elements.catalog.innerHTML = getLoadingMarkup('Ordenando el catálogo visible...');
  elements.usageInsights.innerHTML = getLoadingMarkup('Escribiendo pautas de uso...');
  elements.links.innerHTML = getLoadingMarkup('Montando accesos directos...');
  elements.method.innerHTML = getLoadingMarkup('Documentando alcance y fuentes oficiales...');
}

export function renderDashboard(analysis) {
  applyViewCopy(analysis.profile.viewCopy);

  elements.signalCards.innerHTML = getSignalCardsMarkup(analysis.signalCards);
  elements.insights.innerHTML = getInsightsMarkup(analysis.insights);
  elements.toolCards.innerHTML = getPatternCardsMarkup(analysis.toolCards);
  elements.catalog.innerHTML = getComparisonMarkup(analysis.comparisonDecks);
  elements.usageInsights.innerHTML = getInsightsMarkup(analysis.usageInsights);
  elements.links.innerHTML = getSourceLinksMarkup(analysis.quickLinks);
  elements.method.innerHTML = getMethodMarkup(analysis.methodCards, analysis.profile.sources);
}

export function renderError(profile, message) {
  applyViewCopy(profile.viewCopy);

  const markup = getErrorMarkup(message);
  elements.signalCards.innerHTML = markup;
  elements.insights.innerHTML = markup;
  elements.toolCards.innerHTML = markup;
  elements.catalog.innerHTML = markup;
  elements.usageInsights.innerHTML = markup;
  elements.links.innerHTML = markup;
  elements.method.innerHTML = markup;
}
