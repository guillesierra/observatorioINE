function buildSignalCards(summary) {
  return [
    {
      label: 'Actualización',
      valueDisplay: summary.updateDate,
      delta: 0,
      deltaText: 'IOE actual',
      note: 'La portada del IOE consultada muestra como fecha de última actualización el 1 de abril de 2026.',
      period: 'Inventario actual'
    },
    {
      label: 'Filtros',
      valueDisplay: String(summary.currentFilters),
      delta: 0,
      deltaText: '+ 2 rutas extra',
      note: 'El inventario actual ofrece nueve ejes de consulta y añade dos puertas complementarias: búsqueda avanzada y consulta histórica.',
      period: 'Entradas de consulta'
    },
    {
      label: 'Organismos',
      valueDisplay: String(summary.responsibleBodies),
      delta: 0,
      deltaText: 'INE · ministerios · BE · CGPJ',
      note: 'La portada del IOE indica que el repertorio cubre operaciones del INE, los ministerios, el Banco de España y el Consejo General del Poder Judicial.',
      period: 'Cobertura institucional'
    },
    {
      label: 'Fichas ejemplo',
      valueDisplay: `${summary.sampleIneCode} / ${summary.sampleOtherCode}`,
      delta: 0,
      deltaText: 'INE / ministerial',
      note: 'Las fichas 30052 y 29086 muestran bien el valor del IOE: describir responsable, metodología, periodicidad, plan, programa y legislación de cada operación.',
      period: 'Contraste operativo'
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

export function buildIoeDashboard(profile, referenceData) {
  const { summary, accessCards, modules } = referenceData;

  return {
    profile,
    latestPeriod: 'IOE actualizado a 1 abril 2026 · 9 filtros actuales · búsqueda avanzada e histórico',
    coverageCopy: profile.coverageCopy,
    resolutionCopy: profile.resolutionCopy,
    readyStatus: 'Referencia lista · inventario IOE y fichas operativas',
    signalCards: buildSignalCards(summary),
    insights: [
      'El IOE no es un repositorio de resultados, sino la cartografía institucional y metodológica de las operaciones estadísticas que alimentan el sistema estadístico oficial.',
      'La portada ya resuelve la primera decisión de navegación: nueve filtros del inventario actual para búsquedas estables, más búsqueda avanzada e inventarios históricos cuando el problema no encaja en un único eje.',
      'Las fichas 30052 y 29086 enseñan el valor diferencial del IOE: un mismo esquema documental sirve tanto para operaciones INE con legislación europea como para síntesis ministeriales sin encaje UE.'
    ],
    toolCards: buildToolCards(accessCards),
    comparisonDecks: buildComparisonDecks(modules),
    usageInsights: [
      'Empieza por un filtro simple del inventario actual cuando la pregunta tenga un eje claro: organismo, sector, clase, metodología, nivel, forma, tipo, plan o legislación UE.',
      'Usa búsqueda avanzada si necesitas combinar varios criterios y consulta histórica cuando la operación o el encaje programático pueda haber cambiado entre inventarios.',
      'Baja a la ficha individual cuando la pregunta ya sea operativa: responsable, unidad ejecutora, objetivo general, periodicidad, tipo de difusión o figura en plan y programa.',
      'El IOE es especialmente útil para detectar si una operación es coyuntural, sujeta a legislación de la UE o llevada por un organismo distinto del INE antes de buscar sus resultados.'
    ],
    quickLinks: buildQuickLinks(profile),
    methodCards: [
      {
        title: 'Qué cubre',
        items: [
          'Portada del IOE actual con nueve filtros de consulta.',
          'Búsqueda avanzada y consulta histórica del inventario.',
          'Dos fichas operativas reales para contrastar una operación INE y una ministerial.'
        ]
      },
      {
        title: 'Cómo leerlo',
        items: [
          'Las señales resumen actualización, entradas de consulta, cobertura institucional y ejemplos de ficha.',
          'Las fichas del catálogo separan la puerta general del inventario y la anatomía de una operación concreta.',
          'Los accesos directos apuntan solo a páginas oficiales del INE verificadas en esta iteración.'
        ]
      },
      {
        title: 'Límites',
        items: [
          'La pieza no lista masivamente todas las operaciones del inventario dentro del observatorio.',
          'Los ejemplos 30052 y 29086 ilustran el funcionamiento del IOE, pero no agotan la variedad de clases y organismos presentes.',
          'El IOE sirve para localizar y contextualizar operaciones; los resultados estadísticos viven en sus páginas de difusión y no en el inventario.'
        ]
      }
    ]
  };
}
