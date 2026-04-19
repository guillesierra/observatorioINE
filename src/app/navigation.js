import { NAVIGATION_SECTIONS } from '../config/navigation.js';

function getSection(sectionId) {
  return NAVIGATION_SECTIONS.find((section) => section.id === sectionId);
}

function getSubtab(section, subtabId) {
  return section?.subtabs.find((subtab) => subtab.id === subtabId);
}

function getHashForRoute(route) {
  if (route.kind === 'home') return '#home';
  if (route.kind === 'section') return `#${route.section.id}`;
  return `#${route.section.id}/${route.subtab.id}`;
}

function resolveRouteFromHash(hash) {
  const cleaned = String(hash || '').replace(/^#/, '').trim();

  if (!cleaned || cleaned === 'home') {
    return { kind: 'home' };
  }

  const [sectionId, subtabId] = cleaned.split('/');
  const section = getSection(sectionId);

  if (!section) {
    return { kind: 'home' };
  }

  if (!subtabId) {
    return { kind: 'section', section };
  }

  const subtab = getSubtab(section, subtabId);
  if (!subtab) {
    return { kind: 'section', section };
  }

  return {
    kind: 'subtab',
    section,
    subtab
  };
}

export function initNavigation({ onRouteChange }) {
  let currentRoute = null;

  function applyRoute(route, { syncHash = true } = {}) {
    currentRoute = route;

    if (syncHash) {
      const nextHash = getHashForRoute(route);
      if (window.location.hash !== nextHash) {
        history.replaceState(null, '', nextHash);
      }
    }

    onRouteChange(route, NAVIGATION_SECTIONS);
  }

  function goHome() {
    applyRoute({ kind: 'home' });
  }

  function setSection(sectionId) {
    const section = getSection(sectionId);
    if (!section) {
      goHome();
      return;
    }

    applyRoute({ kind: 'section', section });
  }

  function setSubtab(sectionId, subtabId) {
    const section = getSection(sectionId)
      || (currentRoute?.kind !== 'home' ? currentRoute.section : null);

    if (!section) {
      goHome();
      return;
    }

    const subtab = getSubtab(section, subtabId);
    if (!subtab) {
      setSection(section.id);
      return;
    }

    applyRoute({ kind: 'subtab', section, subtab });
  }

  document.addEventListener('click', (event) => {
    const home = event.target.closest('[data-route-home]');
    if (home) {
      event.preventDefault();
      goHome();
      return;
    }

    const primary = event.target.closest('[data-section-id]:not([data-subtab-id])');
    if (primary) {
      event.preventDefault();
      setSection(primary.dataset.sectionId);
      return;
    }

    const secondary = event.target.closest('[data-section-id][data-subtab-id]');
    if (secondary) {
      event.preventDefault();
      setSubtab(secondary.dataset.sectionId, secondary.dataset.subtabId);
    }
  });

  window.addEventListener('hashchange', () => {
    applyRoute(resolveRouteFromHash(window.location.hash), { syncHash: false });
  });

  applyRoute(resolveRouteFromHash(window.location.hash));
}
