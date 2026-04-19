function buildSignalCards(summary) {
  return [
    {
      label: 'Colecciones HVD',
      valueDisplay: String(summary.collectionsVisible),
      delta: 0,
      deltaText: 'Visibles en el catálogo',
      note: 'El árbol HVD del INE muestra 18 colecciones estadísticas visibles dentro de la categoría de datos de alto valor.',
      period: 'Catálogo del INE'
    },
    {
      label: 'Acceso directo',
      valueDisplay: `${summary.datasetLinks} / ${summary.bulkLinks}`,
      delta: 0,
      deltaText: 'Dataset / bulk',
      note: 'La portada HVD expone 18 accesos tipo dataset y 17 enlaces de bulk download; Producción industrial es la excepción visible sin bulk link en la matriz actual.',
      period: 'Matriz de acceso'
    },
    {
      label: 'Metadata',
      valueDisplay: `${summary.apiMetadataLinks} / ${summary.inventoryLinks}`,
      delta: 0,
      deltaText: 'API / IOE',
      note: 'La columna metadata no es uniforme: en la portada consultada aparecen 15 enlaces a API metadata y 17 a Inventario de Operaciones e informe metodológico.',
      period: 'Cobertura metadata'
    },
    {
      label: 'Marco UE',
      valueDisplay: String(summary.euCategories),
      delta: 0,
      deltaText: 'Categorías temáticas',
      note: 'El Reglamento de Ejecución (UE) 2023/138 organiza los high-value datasets en seis categorías temáticas, entre ellas la categoría estadística donde se sitúa el catálogo del INE.',
      period: 'Reglamento 2023/138'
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

export function buildHvdDashboard(profile, referenceData) {
  const { summary, accessCards, modules } = referenceData;

  return {
    profile,
    latestPeriod: 'Catálogo HVD INE · 18 colecciones visibles · marco UE 2023/138',
    coverageCopy: profile.coverageCopy,
    resolutionCopy: profile.resolutionCopy,
    readyStatus: 'Referencia lista · catálogo HVD y accesos de reutilización',
    signalCards: buildSignalCards(summary),
    insights: [
      'El bloque HVD del INE no es una serie estadística adicional, sino una matriz de reutilización para conjuntos de alto valor en la categoría estadística definida por la normativa europea.',
      'La portada es útil porque deja visible, de un vistazo, qué colecciones tienen dataset navegable, cuáles añaden bulk download y cómo cambia el contenido del menú metadata entre API, inventario y metodología.',
      'La cobertura no es completamente homogénea: en la consulta actual hay 18 filas con dataset, 17 con bulk download y solo 15 con API metadata explícita, así que conviene no asumir que cada colección ofrece exactamente el mismo nivel de acceso.'
    ],
    toolCards: buildToolCards(accessCards),
    comparisonDecks: buildComparisonDecks(modules),
    usageInsights: [
      'Empieza por la portada HVD del INE cuando aún no sabes qué operación concreta necesitas, pero sí sabes que buscas conjuntos estadísticos de alto valor reutilizables.',
      'Usa DATASET si quieres explorar tablas y estructura; usa BULKDATA si necesitas descargar lotes completos; entra por METADATA cuando la pregunta sea técnica o metodológica.',
      'La columna metadata no siempre significa lo mismo: a veces ofrece API metadata, otras Inventario de Operaciones e informe metodológico, y en algunos casos combina varios accesos.',
      'Consulta el reglamento europeo cuando la duda sea de marco de publicación y reutilización, no del contenido estadístico de una operación concreta.'
    ],
    quickLinks: buildQuickLinks(profile),
    methodCards: [
      {
        title: 'Qué cubre',
        items: [
          'Portada HVD del INE con su matriz DATASET, BULKDATA y METADATA.',
          'Árbol INEbase del catálogo HVD con 18 colecciones visibles.',
          'Marco jurídico europeo de high-value datasets según el Reglamento de Ejecución (UE) 2023/138.'
        ]
      },
      {
        title: 'Cómo leerlo',
        items: [
          'Las señales resumen tamaño del catálogo, disponibilidad de bulk y cobertura metadata.',
          'Las fichas del catálogo agrupan colecciones por bloques temáticos para evitar leer 18 filas sueltas sin contexto.',
          'Los accesos directos apuntan solo a páginas oficiales verificadas del INE o de EUR-Lex.'
        ]
      },
      {
        title: 'Límites',
        items: [
          'La pieza no descarga ni replica los ficheros HVD dentro del observatorio.',
          'La homogeneidad de acceso es parcial: no todas las filas muestran bulk download ni API metadata.',
          'El módulo documenta el catálogo HVD del INE dentro de la categoría estadística, no las seis categorías completas del ecosistema HVD europeo.'
        ]
      }
    ]
  };
}
