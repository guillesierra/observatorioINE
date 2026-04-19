function buildSignalCards(summary) {
  return [
    {
      label: 'Operaciones visibles',
      valueDisplay: String(summary.visibleOperations),
      delta: 0,
      deltaText: 'Sociedad · INEbase',
      note: 'Dentro de Sociedad, el bloque Procesos electorales expone hoy una única operación periódica del INE: Actuaciones de la Oficina del Censo Electoral.',
      period: 'Categoría actual'
    },
    {
      label: 'Último publicado',
      valueDisplay: summary.latestPublishedPeriod,
      delta: 0,
      deltaText: '16/03/2026',
      note: 'La última salida estadística publicada en INEbase corresponde a las elecciones a las Cortes de Aragón de 8 de febrero de 2026.',
      period: 'Aragón 2026'
    },
    {
      label: 'Portal operativo',
      valueDisplay: '2026',
      delta: 0,
      deltaText: 'Castilla y León / Andalucía',
      note: 'La parte operativa del censo ya mostraba en abril de 2026 páginas específicas para Castilla y León del 15 de marzo de 2026 y para Andalucía del 17 de mayo de 2026.',
      period: 'Censo Electoral'
    },
    {
      label: 'Series de electores',
      valueDisplay: `${summary.cerSeriesStart}-${summary.cerSeriesEnd}`,
      delta: 0,
      deltaText: `UE ${summary.euSeriesStart}-${summary.euSeriesEnd}`,
      note: 'La página de cifras de electores mantiene series anuales para CER y CERA desde 2002 y para electores comunitarios residentes en España desde 2021.',
      period: 'Series anuales'
    },
    {
      label: 'Competencias OCE',
      valueDisplay: String(summary.competencies),
      delta: 0,
      deltaText: `${summary.voteByMailModes} vías de voto por correo`,
      note: 'La guía funcional del censo electoral resume seis bloques de trabajo y detalla tres modalidades diferenciadas de voto por correo.',
      period: 'Procedimiento'
    }
  ];
}

function buildToolCards(accessCards) {
  return accessCards.map((item) => ({
    title: item.title,
    valueDisplay: item.valueDisplay,
    delta: 0,
    deltaText: item.badge,
    note: item.note
  }));
}

function buildComparisonDecks(modules) {
  return modules.map((item) => ({
    eyebrow: item.family,
    title: item.title,
    pill: item.pill,
    steps: [
      {
        label: 'Cobertura',
        valueDisplay: item.scopeValue,
        period: item.scopePeriod
      },
      {
        label: 'Acceso',
        valueDisplay: item.accessValue,
        period: item.accessPeriod
      },
      {
        label: 'Clave',
        valueDisplay: item.keyValue,
        period: item.keyPeriod,
        current: true
      },
      {
        label: 'Uso típico',
        valueDisplay: item.useValue,
        period: item.usePeriod
      }
    ],
    note: item.note
  }));
}

function buildQuickLinks(profile) {
  return profile.sources.map((source) => ({
    label: source.label,
    title: source.title,
    url: source.url
  }));
}

export function buildElectoralProcessesDashboard(profile, referenceData) {
  const { summary, accessCards, modules } = referenceData;

  return {
    profile,
    latestPeriod: 'INEbase: febrero 2026 · portal Censo Electoral: primavera 2026 · series de electores: 2002-2026',
    coverageCopy: profile.coverageCopy,
    resolutionCopy: profile.resolutionCopy,
    readyStatus: 'Referencia lista · sección Procesos electorales del INE',
    signalCards: buildSignalCards(summary),
    insights: [
      'Procesos electorales en el INE no funciona como un panel de resultados de partidos o escaños. La propia operación visible se centra en las actuaciones de la Oficina del Censo Electoral: censo, voto por correo, distribución por edad y sexo y documentación de cada convocatoria.',
      `A fecha de 4 de abril de 2026, el último resultado estadístico publicado en INEbase era ${summary.latestPublishedPeriod}, publicado el ${summary.latestPublishedDate}, para ${summary.latestPublishedProcess}. En paralelo, el portal operativo del censo ya mostraba recursos para convocatorias posteriores de marzo y mayo de 2026.`,
      'La mejor capa estructural del bloque está en cifras de electores y competencias de la OCE: ahí se ve la serie anual del censo y qué trámites o responsabilidades corresponden realmente al INE en período electoral.'
    ],
    toolCards: buildToolCards(accessCards),
    comparisonDecks: buildComparisonDecks(modules),
    usageInsights: [
      'Abre resultados de la OCE cuando la pregunta sea sobre una convocatoria concreta y necesites censo electoral, voto por correo o distribución demográfica de electores.',
      'Abre el portal de competencias cuando la duda sea procedimental: reclamaciones, tarjetas censales, voto por correo, listas de votación o certificaciones censales.',
      'Usa cifras de electores cuando quieras series anuales del tamaño del censo y no una elección concreta.',
      'No uses este módulo como sustituto de un escrutinio político: aquí la unidad de análisis es el censo electoral y la operativa asociada, no el reparto de votos por candidatura.'
    ],
    quickLinks: buildQuickLinks(profile),
    methodCards: [
      {
        title: 'Qué cubre',
        items: [
          'Categoría oficial Procesos electorales del INE.',
          'Resultados de la Oficina del Censo Electoral, competencias, cifras de electores y publicaciones completas.',
          'Sólo rasgos y fechas verificadas directamente en páginas oficiales del INE en esta iteración.'
        ]
      },
      {
        title: 'Cómo leerlo',
        items: [
          'Las señales separan resultados publicados en INEbase y actividad operativa visible en el portal del censo.',
          'Las fichas del catálogo distinguen entre convocatoria concreta, procedimiento, series anuales y archivo documental.',
          'Los accesos directos apuntan exclusivamente a páginas oficiales del INE verificadas en esta iteración.'
        ]
      },
      {
        title: 'Límites',
        items: [
          'La pieza no ofrece escrutinio por partidos, escaños ni resultados políticos finales.',
          'El portal operativo puede ir por delante de la página de resultados publicados; por eso se distinguen explícitamente ambas capas.',
          'Los datos aquí resumidos son de navegación y estructura documental, no una base tabular homogénea comparable con módulos coyunturales.'
        ]
      }
    ]
  };
}
