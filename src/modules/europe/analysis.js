function buildSignalCards(summary) {
  return [
    {
      label: 'Publicaciones',
      valueDisplay: String(summary.featuredPublications),
      delta: 0,
      deltaText: 'Traducidas',
      note: 'La página del INE agrupa siete infografías y publicaciones europeas destacadas accesibles desde el bloque en español.',
      period: 'Curación del INE'
    },
    {
      label: 'Actualidad',
      valueDisplay: String(summary.currentAccessPoints),
      delta: 0,
      deltaText: 'Eurostat',
      note: 'La puerta del INE enlaza cuatro entradas de actualidad: noticias, ODS, estadísticas experimentales y novedades en Statistics Explained.',
      period: 'Entradas rápidas'
    },
    {
      label: 'Red UE',
      valueDisplay: summary.serverNetwork,
      delta: 0,
      deltaText: 'Oficinas + Eurostat',
      note: 'La página de servidores enlaza 26 oficinas nacionales visibles más Eurostat como oficina estadística de la UE.',
      period: 'Red institucional'
    },
    {
      label: 'Marco SEE',
      valueDisplay: summary.legalUpdate,
      delta: 0,
      deltaText: 'Última modificación',
      note: 'El marco jurídico del SEE indica fecha última de modificación de 5 de agosto de 2025 para las normas de la Unión Europea que afectan a la producción estadística estatal.',
      period: 'Gobernanza'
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

export function buildEuropeanStatisticsDashboard(profile, referenceData) {
  const { summary, accessCards, modules } = referenceData;

  return {
    profile,
    latestPeriod: 'Eurostat 2026 · SEE 2021-2027 · marco jurídico actualizado a 5 agosto 2025',
    coverageCopy: profile.coverageCopy,
    resolutionCopy: profile.resolutionCopy,
    readyStatus: 'Referencia lista · acceso europeo y soporte SEE',
    signalCards: buildSignalCards(summary),
    insights: [
      'Información estadística europea en el INE no es un repositorio de datos propio, sino una puerta de entrada en español al ecosistema de Eurostat, del SEE y de varios recursos de navegación y soporte.',
      'La lógica práctica es doble: el INE simplifica el acceso con una selección de contenidos divulgativos y enlaces de contexto, mientras Eurostat concentra la base de datos, el calendario, las noticias y las guías metodológicas.',
      'Para trabajar bien con estadísticas europeas conviene separar tres planos: acceso al dato, apoyo al usuario y marco institucional; esta pieza deja esos tres planos visibles sin mezclarlos.'
    ],
    toolCards: buildToolCards(accessCards),
    comparisonDecks: buildComparisonDecks(modules),
    usageInsights: [
      'Empieza por la página del INE si necesitas orientación en español, una selección divulgativa o un puente rápido hacia Eurostat sin saber aún qué producto usar.',
      'Pasa a la base de datos de Eurostat cuando ya tengas claro el dominio o el indicador; ahí la navegación se organiza en 9 temas y se actualiza dos veces al día a las 11:00 y 23:00 CET.',
      'Usa Infoeuropea o la red ESDS cuando la duda no sea de lectura sino de acceso, búsqueda, producto o soporte en tu propio idioma.',
      'Si necesitas seguridad metodológica, comparabilidad o contexto institucional, revisa primero el marco jurídico del SEE, el Código de Buenas Prácticas y la página del European Statistical System.'
    ],
    quickLinks: buildQuickLinks(profile),
    methodCards: [
      {
        title: 'Qué cubre',
        items: [
          'Curación del INE sobre información estadística europea, servicios de acceso y soporte.',
          'Puntos de entrada principales de Eurostat: Home, Database, Statistics Explained, Release calendar y ESS.',
          'Marco jurídico, calidad y red institucional del Sistema Estadístico Europeo.'
        ]
      },
      {
        title: 'Cómo leerlo',
        items: [
          'Las tarjetas de señales resumen alcance, número de entradas y fecha jurídica observada.',
          'Las fichas del catálogo distinguen acceso al dato, soporte al usuario, red de oficinas y gobernanza.',
          'Los accesos directos apuntan siempre a páginas oficiales del INE o de Eurostat verificadas en esta iteración.'
        ]
      },
      {
        title: 'Límites',
        items: [
          'La pieza no replica tablas europeas ni extrae datos armonizados dentro del observatorio.',
          'No sustituye a la base de datos de Eurostat ni a sus herramientas de descarga o visualización.',
          'El contenido de actualidad de Eurostat puede cambiar con frecuencia; aquí se documenta la estructura de acceso, no una captura completa y permanente de las noticias.'
        ]
      }
    ]
  };
}
