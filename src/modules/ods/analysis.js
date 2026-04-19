function buildSignalCards(summary) {
  return [
    {
      label: 'Agenda 2030',
      valueDisplay: String(summary.objectives),
      delta: 0,
      deltaText: `${summary.targets} metas`,
      note: 'La operación del INE se organiza sobre los 17 Objetivos de Desarrollo Sostenible y sus 169 metas oficiales.',
      period: 'Marco general'
    },
    {
      label: 'Plataforma',
      valueDisplay: String(summary.measurableIndicators),
      delta: 0,
      deltaText: 'Indicadores medibles',
      note: 'La portada ODS del INE indica que 234 indicadores pueden medirse a través de los datos recogidos y presenta la operación con disponibilidad continua.',
      period: 'Portada del INE'
    },
    {
      label: 'Cobertura 2025',
      valueDisplay: `${summary.coveragePercent}%`,
      delta: 0,
      deltaText: `${summary.coveredIndicators} indicadores`,
      note: 'El informe Medición del progreso 2025 fija una cobertura del 83% del marco mundial a diciembre de 2025, con 207 indicadores cubiertos, 185 disponibles y 532 subindicadores.',
      period: 'Seguimiento agregado'
    },
    {
      label: 'Marco ONU / UE',
      valueDisplay: `${summary.globalIndicators} / ${summary.euIndicators}`,
      delta: 0,
      deltaText: 'Global / europeo',
      note: 'La página de información distingue 232 indicadores mundiales finalmente adoptados por la ONU y 100 indicadores propuestos por Eurostat para el seguimiento en la UE.',
      period: 'Contexto metodológico'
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

export function buildOdsDashboard(profile, referenceData) {
  const { summary, accessCards, modules } = referenceData;

  return {
    profile,
    latestPeriod: 'Plataforma ODS 2026 · medición del progreso 2025 · ejemplo de indicador con dato 2024',
    coverageCopy: profile.coverageCopy,
    resolutionCopy: profile.resolutionCopy,
    readyStatus: 'Referencia lista · plataforma ODS y medición 2025',
    signalCards: buildSignalCards(summary),
    insights: [
      'El bloque ODS del INE no es solo una colección de indicadores: mezcla portal por objetivos, contexto metodológico, informe agregado de progreso y fichas individuales con desgloses y descarga.',
      'Conviene distinguir tres números oficiales que no significan lo mismo: 232 indicadores del marco mundial adoptado por Naciones Unidas, 234 indicadores medibles en la plataforma nacional del INE y 207 indicadores cubiertos en la medición del progreso 2025.',
      'En el informe 2025 los objetivos con mejor puntuación son el ODS 7 (4,0), el ODS 17 (3,8) y el ODS 15 (3,7); el peor comportamiento observado aparece en el ODS 16 (-1,1), seguido por el ODS 11 (0,9) y el ODS 10 (1,0).'
    ],
    toolCards: buildToolCards(accessCards),
    comparisonDecks: buildComparisonDecks(modules),
    usageInsights: [
      'Empieza por la portada ODS cuando aún no sabes si necesitas una visión por objetivo, una publicación reciente o una ficha concreta de indicador.',
      'Usa la página de información cuando necesites distinguir el marco mundial de Naciones Unidas, la selección europea de Eurostat y el papel coordinador del INE dentro del sistema estadístico estatal.',
      'Pasa al informe Medición del progreso 2025 cuando la pregunta sea agregada: cobertura, disponibilidad, evolución desde 2015 o comparación entre objetivos y metas.',
      'Baja a la página de objetivo o al indicador individual cuando la pregunta ya es operativa: estado disponible o explorando, serie temporal, CCAA, sexo, tablas de resultados, metadatos o descarga SDMX.'
    ],
    quickLinks: buildQuickLinks(profile),
    methodCards: [
      {
        title: 'Qué cubre',
        items: [
          'Portada oficial ODS del INE con navegación por objetivos y publicaciones visibles.',
          'Contexto metodológico sobre el marco mundial ONU, el seguimiento europeo y la operación estadística del INE.',
          'Informe agregado Medición del progreso 2025 y ejemplos verificables de página de objetivo e indicador individual.'
        ]
      },
      {
        title: 'Cómo leerlo',
        items: [
          'Las tarjetas de señales separan tamaño del marco, capacidad de medición en la plataforma y cobertura efectiva del seguimiento 2025.',
          'Las fichas del catálogo distinguen acceso institucional, metodología, progreso agregado y explotación puntual de un indicador.',
          'Los accesos directos apuntan siempre a páginas oficiales del INE verificadas en esta iteración.'
        ]
      },
      {
        title: 'Límites',
        items: [
          'La pieza no replica todas las series ODS ni sustituye a la navegación objetivo por objetivo del portal oficial.',
          'Los conteos 232, 234 y 207 responden a marcos distintos y no deben leerse como un único inventario cerrado.',
          'El último dato visible depende del indicador concreto; el ejemplo verificado del indicador 8.5.2 muestra subindicadores con último periodo entre 2022 y 2024.'
        ]
      }
    ]
  };
}
