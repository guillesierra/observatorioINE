import { initNavigation } from './navigation.js';
import {
  applyHeroMeta,
  initRevealAnimations,
  renderHomeView,
  renderNavigation,
  renderSectionOverview,
  renderSubheader,
  setStatus,
  showPlaceholderView,
  showView
} from './render.js';
import { getModuleDefinition } from '../modules/index.js';

const moduleState = new Map();
let currentRoute = null;

function getRenderTimestamp() {
  return `Render local: ${new Date().toLocaleString('es-ES', { dateStyle: 'medium', timeStyle: 'short' })}`;
}

function getHomeHeroMeta(sections) {
  const submodules = sections.reduce((sum, section) => sum + section.subtabs.length, 0);
  const live = sections.reduce((sum, section) => sum + section.subtabs.filter((subtab) => subtab.live).length, 0);

  return {
    latestPeriod: 'Portada general',
    coverageCopy: `${sections.length} módulos padre y ${submodules} submódulos registrados. ${live} conectado ahora mismo.`,
    resolutionCopy: 'La portada agrupa todas las áreas del observatorio. Desde aquí puedes entrar a un módulo padre, bajar a un submódulo y volver atrás desde el subheader general.',
    renderTimestamp: getRenderTimestamp()
  };
}

function getSectionHeroMeta(section) {
  const live = section.subtabs.filter((subtab) => subtab.live).length;

  return {
    latestPeriod: section.label,
    coverageCopy: `${section.subtabs.length} submódulos dentro de esta área. ${live} conectado en esta iteración.`,
    resolutionCopy: 'Esta vista padre funciona como portada del módulo. Sirve para organizar sus submódulos antes de entrar al análisis específico de cada uno.',
    renderTimestamp: getRenderTimestamp()
  };
}

function getPlaceholderHeroMeta(route) {
  return {
    latestPeriod: 'Pendiente de conectar',
    coverageCopy: `Submódulo ${route.subtab.label} dentro de ${route.section.label}.`,
    resolutionCopy: 'La arquitectura ya separa portada, módulo padre, submódulo, servicios, análisis y render para añadir esta pieza sin tocar el resto.',
    renderTimestamp: getRenderTimestamp()
  };
}

function isRouteActive(route) {
  if (!currentRoute || currentRoute.kind !== route.kind) return false;
  if (route.kind === 'home') return true;
  if (route.kind === 'section') return currentRoute.section.id === route.section.id;

  return currentRoute.section.id === route.section.id && currentRoute.subtab.id === route.subtab.id;
}

function getModuleStore(moduleId) {
  if (!moduleState.has(moduleId)) {
    moduleState.set(moduleId, {
      data: null,
      promise: null
    });
  }

  return moduleState.get(moduleId);
}

export async function initDashboard() {
  initRevealAnimations();
  initNavigation({
    onRouteChange: handleRouteChange
  });
}

async function handleRouteChange(route, sections) {
  currentRoute = route;
  renderNavigation(sections, route);
  renderSubheader(route);

  if (route.kind === 'home') {
    renderHomeView(sections);
    applyHeroMeta(getHomeHeroMeta(sections));
    setStatus('Portada general lista', 'idle');
    return;
  }

  if (route.kind === 'section') {
    const moduleDefinition = getModuleDefinition(route.section.sectionModule);
    const shouldRenderOverview = route.section.subtabs.length > 1;

    if (shouldRenderOverview) {
      renderSectionOverview(route.section);
      applyHeroMeta(getSectionHeroMeta(route.section));
      setStatus(`Vista padre lista · ${route.section.label}`, 'idle');
      return;
    }

    if (moduleDefinition) {
      await ensureModuleLoaded(route, moduleDefinition);
      return;
    }

    renderSectionOverview(route.section);
    applyHeroMeta(getSectionHeroMeta(route.section));
    setStatus(`Vista padre lista · ${route.section.label}`, 'idle');
    return;
  }

  const moduleDefinition = getModuleDefinition(route.subtab.module);

  if (!moduleDefinition) {
    showPlaceholderView(route);
    applyHeroMeta(getPlaceholderHeroMeta(route));
    setStatus(`Submódulo preparado · ${route.subtab.label}`, 'idle');
    return;
  }

  await ensureModuleLoaded(route, moduleDefinition);
}

async function ensureModuleLoaded(route, moduleDefinition) {
  const store = getModuleStore(moduleDefinition.id);
  showView(moduleDefinition.viewId);

  if (store.data) {
    if (isRouteActive(route)) {
      moduleDefinition.render(store.data);
      applyHeroMeta(moduleDefinition.getHeroMeta(store.data));
      setStatus(moduleDefinition.getReadyStatus(store.data), 'ok');
    }
    return;
  }

  if (!store.promise) {
    moduleDefinition.renderLoading();
    applyHeroMeta(moduleDefinition.getLoadingHeroMeta());
    store.promise = moduleDefinition.load({ setStatus })
      .then((data) => {
        store.data = data;
        return data;
      })
      .finally(() => {
        store.promise = null;
      });
  }

  try {
    const data = await store.promise;
    if (isRouteActive(route)) {
      moduleDefinition.render(data);
      applyHeroMeta(moduleDefinition.getHeroMeta(data));
      setStatus(moduleDefinition.getReadyStatus(data), 'ok');
    }
  } catch (error) {
    console.error(error);
    if (isRouteActive(route)) {
      moduleDefinition.renderError('Error al cargar la fuente oficial del INE. Comprueba conexión, disponibilidad del servicio o recarga la página.');
      applyHeroMeta(moduleDefinition.getErrorHeroMeta());
      setStatus(moduleDefinition.getErrorStatus(), 'error');
    }
  }
}
