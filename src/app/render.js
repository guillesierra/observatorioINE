import {
  getGeneralSubheaderMarkup,
  getHomeOverviewMarkup,
  getModuleSummaryMarkup,
  getPlaceholderMarkup,
  getPrimaryTabsMarkup,
  getSecondaryTabsMarkup,
  getSectionOverviewMarkup
} from './templates.js';

const elements = {
  explorerNav: document.querySelector('.explorer-nav'),
  hero: document.getElementById('home-hero'),
  status: document.getElementById('load-status'),
  latestPeriod: document.getElementById('latest-period'),
  coverageCopy: document.getElementById('coverage-copy'),
  resolutionCopy: document.getElementById('resolution-copy'),
  primaryTabs: document.getElementById('primary-tabs'),
  secondaryTabs: document.getElementById('secondary-tabs'),
  secondaryTabsWrap: document.getElementById('secondary-tabs-wrap'),
  moduleSummary: document.getElementById('module-summary'),
  generalSubheader: document.getElementById('general-subheader'),
  homeView: document.getElementById('home-view'),
  sectionOverviewView: document.getElementById('section-overview-view'),
  placeholderView: document.getElementById('placeholder-view'),
  renderTimestamp: document.getElementById('render-timestamp')
};

function setText(element, value) {
  if (!element) return;
  element.textContent = value ?? '';
}

export function initRevealAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.fade-in').forEach((element) => observer.observe(element));
}

export function setStatus(text, state = 'loading') {
  if (!elements.status) return;

  let dotClass = 'status-dot';

  if (state === 'ok') dotClass = 'status-dot ok';
  if (state === 'error') dotClass = 'status-dot error';
  if (state === 'idle') dotClass = 'status-dot idle';

  elements.status.innerHTML = `<span class="${dotClass}" aria-hidden="true"></span><span>${text}</span>`;
}

export function applyHeroMeta({ latestPeriod, coverageCopy, resolutionCopy, renderTimestamp }) {
  setText(elements.latestPeriod, latestPeriod);
  setText(elements.coverageCopy, coverageCopy);
  setText(elements.resolutionCopy, resolutionCopy);
  setText(elements.renderTimestamp, renderTimestamp);
}

export function renderNavigation(sections, route) {
  const activeSectionId = route.kind === 'home' ? null : route.section.id;
  const activeSubtabId = route.kind === 'subtab' ? route.subtab.id : null;
  const isMutedRoute = route.kind !== 'home' && route.section.tone === 'muted';

  elements.explorerNav.hidden = true;
  elements.hero.hidden = route.kind !== 'home';
  elements.primaryTabs.innerHTML = getPrimaryTabsMarkup(sections, activeSectionId);
  elements.secondaryTabs.innerHTML = route.kind === 'home' ? '' : getSecondaryTabsMarkup(route.section, activeSubtabId);
  elements.secondaryTabsWrap.hidden = route.kind === 'home';
  elements.moduleSummary.hidden = route.kind === 'home';
  elements.moduleSummary.classList.toggle('module-summary-muted', isMutedRoute);
  elements.moduleSummary.innerHTML = getModuleSummaryMarkup(route);
}

export function renderSubheader(route) {
  if (route.kind === 'home') {
    elements.generalSubheader.hidden = true;
    elements.generalSubheader.innerHTML = '';
    return;
  }

  elements.generalSubheader.hidden = false;
  elements.generalSubheader.innerHTML = getGeneralSubheaderMarkup(route);
}

export function showView(activeViewId) {
  document.querySelectorAll('.module-view').forEach((view) => {
    view.hidden = view.id !== activeViewId;
  });
}

export function renderHomeView(sections) {
  showView('home-view');
  elements.homeView.innerHTML = getHomeOverviewMarkup(sections);
}

export function renderSectionOverview(section) {
  showView('section-overview-view');
  elements.sectionOverviewView.innerHTML = getSectionOverviewMarkup(section);
}

export function showPlaceholderView(route) {
  showView('placeholder-view');
  elements.placeholderView.innerHTML = getPlaceholderMarkup(route.section, route.subtab);
}
