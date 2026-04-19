function getLiveCount(section) {
  return section.subtabs.filter((subtab) => subtab.live).length;
}

function getToneClass(item) {
  return item?.tone === 'muted' ? 'muted' : '';
}

export function getPrimaryTabsMarkup(sections, activeSectionId) {
  return sections.map((section) => {
    const isActive = section.id === activeSectionId;
    const toneClass = getToneClass(section);

    return `
      <button
        class="primary-tab ${toneClass} ${isActive ? 'active' : ''}"
        type="button"
        data-section-id="${section.id}"
        aria-pressed="${isActive ? 'true' : 'false'}"
      >
        <span class="primary-tab-label">${section.label}</span>
        <span class="primary-tab-meta">
          <span>${section.summary}</span>
          <span class="primary-tab-count">${section.subtabs.length}</span>
        </span>
      </button>
    `;
  }).join('');
}

export function getSecondaryTabsMarkup(section, activeSubtabId) {
  if (!section) return '';

  return section.subtabs.map((subtab) => {
    const isActive = subtab.id === activeSubtabId;
    const toneClass = getToneClass(subtab) || getToneClass(section);

    return `
      <button
        class="secondary-tab ${toneClass} ${isActive ? 'active' : ''}"
        type="button"
        data-section-id="${section.id}"
        data-subtab-id="${subtab.id}"
        aria-pressed="${isActive ? 'true' : 'false'}"
      >
        ${subtab.label}
      </button>
    `;
  }).join('');
}

export function getModuleSummaryMarkup(route) {
  if (route.kind === 'home') {
    return `
      <div class="module-summary-top">
        <div>
          <p class="module-summary-label">Página principal</p>
          <h2>Todos los módulos del observatorio</h2>
        </div>
        <div class="module-pills">
          <span class="module-pill live">Arquitectura modular</span>
        </div>
      </div>
      <p>Empieza por un módulo padre para ver sus submódulos. Desde cualquier vista podrás volver a esta portada o subir al nivel inmediatamente superior.</p>
    `;
  }

  if (route.kind === 'section') {
    return `
      <div class="module-summary-top">
        <div>
          <p class="module-summary-label">Módulo padre</p>
          <h2>${route.section.label}</h2>
        </div>
        <div class="module-pills">
          <span class="module-pill live">${route.section.subtabs.length} submódulos</span>
          <span class="module-pill ${getLiveCount(route.section) ? 'live' : 'pending'}">${getLiveCount(route.section)} conectados</span>
        </div>
      </div>
      <p>${route.section.summary}</p>
    `;
  }

  const summary = route.subtab.summary || route.section.summary;
  const isLive = Boolean(route.subtab.live);
  const pillClass = isLive ? 'live' : 'pending';
  const pillLabel = isLive ? 'Módulo conectado' : 'Módulo preparado';

  return `
    <div class="module-summary-top">
      <div>
        <p class="module-summary-label">${route.section.label}</p>
        <h2>${route.subtab.label}</h2>
      </div>
      <div class="module-pills">
        <span class="module-pill ${pillClass}">${pillLabel}</span>
      </div>
    </div>
    <p>${summary}</p>
  `;
}

export function getGeneralSubheaderMarkup(route) {
  if (route.kind === 'home') {
    return '';
  }

  const crumbs = [
    `
      <button class="breadcrumb-link" type="button" data-route-home="true">
        Página principal
      </button>
    `
  ];

  if (route.kind === 'section') {
    crumbs.push(`<span class="breadcrumb-current">${route.section.label}</span>`);
  }

  if (route.kind === 'subtab') {
    crumbs.push(`
      <button class="breadcrumb-link" type="button" data-section-id="${route.section.id}">
        ${route.section.label}
      </button>
    `);
    crumbs.push(`<span class="breadcrumb-current">${route.subtab.label}</span>`);
  }

  return `
    <div class="general-subheader-shell">
      <div class="general-subheader-copy">
        <p class="section-title">Navegación general</p>
        <div class="breadcrumb-row">
          ${crumbs.join('<span class="breadcrumb-separator">/</span>')}
        </div>
      </div>
    </div>
  `;
}

export function getHomeOverviewMarkup(sections) {
  return `
    <section class="home-shell fade-in visible">
      <div class="section-head">
        <div>
          <p class="section-title">Portada de módulos</p>
        </div>
      </div>
      <div class="home-grid">
        ${sections.map((section) => `
          <button class="overview-card ${getToneClass(section)}" type="button" data-section-id="${section.id}">
            <div class="overview-card-top">
              <p class="module-summary-label">Módulo padre</p>
              <span class="module-pill ${getLiveCount(section) ? 'live' : 'pending'}">
                ${getLiveCount(section) ? `${getLiveCount(section)} conectado` : 'Preparado'}
              </span>
            </div>
            <h3>${section.label}</h3>
            <p>${section.summary}</p>
            <div class="overview-meta">
              <span>${section.subtabs.length} submódulos</span>
              <span>Entrar</span>
            </div>
          </button>
        `).join('')}
      </div>
    </section>
  `;
}

export function getSectionOverviewMarkup(section) {
  const toneClass = getToneClass(section);

  return `
    <section class="section-overview-shell fade-in visible">
      <div class="section-head">
        <div>
          <p class="section-title">Módulo padre</p>
        </div>
        <p class="section-summary">
          ${section.summary}
        </p>
      </div>

      <p class="placeholder-lead">
        Este nivel actúa como portada del módulo <strong>${section.label}</strong>. Desde aquí puedes entrar a cualquiera de sus
        submódulos y volver después a esta vista o a la portada general.
      </p>

      <div class="placeholder-grid">
        ${section.subtabs.map((subtab) => `
          <button
            class="submodule-card ${toneClass}"
            type="button"
            data-section-id="${section.id}"
            data-subtab-id="${subtab.id}"
          >
            <div class="overview-card-top">
              <p class="module-summary-label">Submódulo</p>
              <span class="module-pill ${subtab.live ? 'live' : 'pending'}">
                ${subtab.live ? 'Conectado' : 'Preparado'}
              </span>
            </div>
            <h3>${subtab.label}</h3>
            <p>${subtab.summary || section.summary}</p>
            <div class="overview-meta">
              <span>${subtab.live ? 'Abrir análisis' : 'Abrir contenedor'}</span>
              <span>Entrar</span>
            </div>
          </button>
        `).join('')}
      </div>
    </section>
  `;
}

export function getPlaceholderMarkup(section, subtab) {
  const siblingList = section.subtabs.map((item) => {
    const activeMark = item.id === subtab.id ? 'Actual' : 'Disponible';
    return `<span><strong>${activeMark}:</strong> ${item.label}</span>`;
  }).join('');

  return `
    <section class="placeholder-shell fade-in visible">
      <div class="section-head">
        <div>
          <p class="section-title">Submódulo en preparación</p>
        </div>
        <p class="section-summary">
          La navegación de esta subárea ya está lista, pero todavía no hemos conectado sus operaciones y visualizaciones.
        </p>
      </div>

      <p class="placeholder-lead">
        <strong>${subtab.label}</strong> pertenece a <strong>${section.label}</strong>. Este contenedor ya está listo para que
        añadas fetches, transformaciones y visualizaciones específicas sin tocar la estructura global de la app.
      </p>

      <div class="placeholder-grid">
        <article class="placeholder-card">
          <h3>Estado</h3>
          <p>Submódulo registrado y navegable.</p>
          <div class="placeholder-list">
            <span>Ruteo jerárquico activo</span>
            <span>Subheader general con vuelta a portada</span>
            <span>Preparado para conectar nuevas llamadas al INE</span>
          </div>
        </article>

        <article class="placeholder-card">
          <h3>Siguiente paso</h3>
          <p>Crear un módulo paralelo al de IPC dentro de <code>src/modules/</code> y su servicio en <code>src/services/</code>.</p>
          <div class="placeholder-list">
            <span>Definir tabla(s) o serie(s) del INE</span>
            <span>Construir análisis y render propio</span>
            <span>Marcar esta subpestaña como conectada</span>
          </div>
        </article>

        <article class="placeholder-card">
          <h3>Submódulos de esta sección</h3>
          <p>Puedes ir activándolos uno a uno dentro del mismo marco de navegación.</p>
          <div class="placeholder-list">
            ${siblingList}
          </div>
        </article>
      </div>
    </section>
  `;
}
