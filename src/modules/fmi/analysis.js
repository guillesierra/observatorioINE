function buildSignalCards(summary) {
  return [
    {
      label: 'SDDS Plus',
      valueDisplay: summary.adherenceDate,
      delta: 0,
      deltaText: 'Adhesión de España',
      note: 'El informe anual del FMI indica que España se adhirió al estándar SDDS Plus el 12 de febrero de 2015.',
      period: 'Marco del FMI'
    },
    {
      label: 'Sectores',
      valueDisplay: String(summary.sectorCount),
      delta: 0,
      deltaText: 'Real · fiscal · financiero · exterior',
      note: 'La página nacional del INE organiza los indicadores económicos y financieros en cuatro bloques sectoriales con enlaces directos a series y fuentes emisoras.',
      period: 'Cobertura visible'
    },
    {
      label: 'Último corte',
      valueDisplay: summary.latestMonthlyWindow,
      delta: 0,
      deltaText: summary.latestQuarterlyWindow,
      note: 'La ventana visible más reciente en la página es mensual en febrero de 2026, mientras otros bloques siguen publicando cortes de enero de 2026, 4ºT/2025 o 3ºT/2025 según categoría.',
      period: 'Temporalidad mixta'
    },
    {
      label: 'Observancia 2024',
      valueDisplay: summary.observanceBadge,
      delta: 0,
      deltaText: 'Cobertura completa',
      note: 'El informe de observancia 2024 del FMI indica que España cumplió los requisitos de cobertura del SDDS Plus para todas las categorías de datos.',
      period: 'Informe FMI'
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
        label: 'Qué aporta',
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

export function buildFmiDashboard(profile, referenceData) {
  const { summary, accessCards, modules } = referenceData;

  return {
    profile,
    latestPeriod: 'Mensual: feb 2026 · financiero: ene/feb 2026 · real/exterior: 4ºT/2025 · fiscal: 3ºT/2025 y nov 2025',
    coverageCopy: profile.coverageCopy,
    resolutionCopy: profile.resolutionCopy,
    readyStatus: 'Referencia lista · NSDP España y observancia FMI 2024',
    signalCards: buildSignalCards(summary),
    insights: [
      'La página del INE para indicadores económicos y financieros funciona como National Summary Data Page de España dentro del marco DSBB del FMI: reúne datos macroeconómicos publicados con enlaces a la fuente, serie y metadatos.',
      'No conviene leerla como una sola base temporal uniforme: en la misma pantalla conviven datos mensuales, trimestrales y anuales, y además cambia la fuente emisora según categoría entre INE, Banco de España e IGAE.',
      'El informe anual de observancia del FMI añade el plano institucional: España está en SDDS Plus desde el 12 de febrero de 2015, cumplió cobertura en todas las categorías en 2024 y solo dejó incidencias puntuales en algunas categorías de timeliness y punctuality.'
    ],
    toolCards: buildToolCards(accessCards),
    comparisonDecks: buildComparisonDecks(modules),
    usageInsights: [
      'Empieza por la página nacional del INE cuando quieras un barrido rápido de situación macroeconómica con último dato, dato previo y salto directo a la fuente emisora.',
      'Baja al enlace de la fuente cuando el indicador ya esté identificado: muchas categorías remiten al INE, otras al Banco de España y algunas fiscales a la IGAE.',
      'Usa la descarga SDMX cuando necesites explotación más sistemática o automatizable en lugar de lectura visual de la página.',
      'Consulta el informe de observancia 2024 del FMI si la pregunta no es sobre el valor del dato, sino sobre cobertura, periodicidad, timeliness, punctuality, ARC o metadatos del estándar.'
    ],
    quickLinks: buildQuickLinks(profile),
    methodCards: [
      {
        title: 'Qué cubre',
        items: [
          'Página nacional de España para indicadores económicos y financieros del marco DSBB del FMI.',
          'Cuatro sectores visibles: real, fiscal, financiero y exterior.',
          'Informe de observancia SDDS Plus 2024 del FMI para el plano de cumplimiento institucional.'
        ]
      },
      {
        title: 'Cómo leerlo',
        items: [
          'Las tarjetas de señales resumen el estándar, la cobertura y la ventana temporal visible más reciente.',
          'Las fichas del catálogo usan un ejemplo real por sector con el último valor observado en la página oficial consultada.',
          'Los accesos directos apuntan solo a páginas oficiales del INE o del FMI verificadas en esta iteración.'
        ]
      },
      {
        title: 'Límites',
        items: [
          'La pieza no descarga en tiempo real ni replica todas las series DSBB dentro del observatorio.',
          'Los últimos periodos varían por categoría; el hero resume ventanas, no una fecha única de actualización.',
          'El estado de observancia 2024 no implica puntualidad perfecta en todas las categorías, y el propio informe del FMI recoge excepciones concretas.'
        ]
      }
    ]
  };
}
