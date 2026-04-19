function buildSignalCards(summary) {
  return [
    {
      label: 'Rutas visibles',
      valueDisplay: String(summary.visibleRoutes),
      delta: 0,
      deltaText: 'Portada temática',
      note: 'La portada oficial visible de Educación y cultura reúne ocho accesos verificables a operaciones o cursos publicados por el INE.',
      period: 'INEbase'
    },
    {
      label: 'Aprendizaje adulto',
      valueDisplay: String(summary.latestLearningYear),
      delta: 0,
      deltaText: '2016 y 2022',
      note: 'La operación sobre aprendizaje adulto mantiene visibles dos cortes detallados: 2016 y 2022.',
      period: 'Resultados detallados'
    },
    {
      label: 'Gasto hogares',
      valueDisplay: summary.latestHouseholdCourse,
      delta: 0,
      deltaText: `${summary.territorialRoutes} rutas`,
      note: 'La edición más reciente del gasto de los hogares en educación corresponde al curso 2023-2024 y abre resultados globales y por comunidades autónomas.',
      period: 'Curso visible'
    },
    {
      label: 'Cultura documental',
      valueDisplay: `${summary.latestLibrariesYear} / ${summary.latestBooksYear}`,
      delta: 0,
      deltaText: 'Bibliotecas / libros',
      note: 'Las referencias visibles de bibliotecas y producción editorial de libros apuntan a resultados detallados de 2018 y 2019.',
      period: 'Últimos años visibles'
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

export function buildEducationCultureDashboard(profile, referenceData) {
  const { summary, accessCards, modules } = referenceData;

  return {
    profile,
    latestPeriod: 'Sección visible · aprendizaje 2022 · gasto hogares 2023-2024 · bibliotecas 2018 · libros 2019',
    coverageCopy: profile.coverageCopy,
    resolutionCopy: profile.resolutionCopy,
    readyStatus: 'Referencia lista · sección Educación y cultura del INE',
    signalCards: buildSignalCards(summary),
    insights: [
      'Educación y cultura funciona mejor como puerta temática que como una sola serie comparable: la propia portada mezcla aprendizaje adulto, financiación educativa, gasto de hogares y estadísticas culturales documentales.',
      'La zona más reciente y reutilizable del bloque visible está en aprendizaje adulto 2022 y gasto de los hogares en educación 2023-2024, porque ambas rutas abren resultados identificables y al menos una de ellas muestra además desglose por comunidades autónomas.',
      'Las operaciones de bibliotecas, producción editorial y enseñanza privada siguen siendo valiosas, pero aquí conviene leerlas como piezas documentales con cortes propios, no como una batería homogénea de indicadores coyunturales.'
    ],
    toolCards: buildToolCards(accessCards),
    comparisonDecks: buildComparisonDecks(modules),
    usageInsights: [
      'Empieza por la portada temática cuando la pregunta todavía es amplia y no sabes si el mejor ángulo es participación educativa, esfuerzo económico del hogar, financiación de centros o infraestructura cultural.',
      'Abre aprendizaje adulto cuando la pregunta trate de educación formal, no formal, aprendizaje informal o barreras de acceso en población adulta.',
      'Abre gasto de los hogares en educación cuando la pregunta sea económica y necesite una lectura de coste o esfuerzo familiar, especialmente si hace falta contraste por comunidades autónomas.',
      'Usa enseñanza privada para la cara de oferta institucional y bibliotecas o libros para el extremo cultural y documental del bloque.'
    ],
    quickLinks: buildQuickLinks(profile),
    methodCards: [
      {
        title: 'Qué cubre',
        items: [
          'Portada temática Educación y cultura del INE.',
          'Aprendizaje adulto, gasto de hogares, enseñanza privada, bibliotecas y producción editorial.',
          'Cortes y accesos visibles verificados directamente en esta iteración.'
        ]
      },
      {
        title: 'Cómo leerlo',
        items: [
          'Las señales resumen cuántas rutas visibles tiene la sección y qué cortes recientes aparecen en el bloque.',
          'Las fichas del catálogo separan las piezas por función: entrada temática, aprendizaje, gasto, oferta educativa y cultura documental.',
          'Los accesos directos apuntan solo a páginas oficiales del INE verificadas en esta iteración.'
        ]
      },
      {
        title: 'Límites',
        items: [
          'La pieza no fusiona resultados heterogéneos en un único ranking artificial.',
          'Los años visibles no son homogéneos entre operaciones: cada una conserva su propio calendario de publicación.',
          'El módulo actúa como mapa documental del bloque y no como un panel único de indicadores comparables.'
        ]
      }
    ]
  };
}
