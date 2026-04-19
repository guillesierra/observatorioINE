function buildSignalCards(summary) {
  return [
    {
      label: 'Temas visibles',
      valueDisplay: String(summary.topicCount),
      delta: 0,
      deltaText: 'Aplicación',
      note: 'El índice general muestra nueve capítulos temáticos: agricultura, ciencia, demografía, economía, industria, mercado laboral, nivel y condiciones de vida, servicios y sociedad.',
      period: 'Cobertura temática'
    },
    {
      label: 'Vistas',
      valueDisplay: String(summary.viewModes),
      delta: 0,
      deltaText: 'Mapa · Gráficos · Tabla',
      note: 'La navegación observada en la aplicación permite alternar mapa, gráficos y tabla dentro de un mismo indicador territorial.',
      period: 'Modo de exploración'
    },
    {
      label: 'Niveles',
      valueDisplay: String(summary.geoLevels),
      delta: 0,
      deltaText: 'CCAA · Provincias · Municipios',
      note: 'La vista territorial verificada expone selección por comunidades autónomas, provincias y municipios cuando el indicador lo soporta.',
      period: 'Nivel geográfico'
    },
    {
      label: 'Corte reciente',
      valueDisplay: summary.latestVerified,
      delta: 0,
      deltaText: 'Verificado',
      note: 'El capítulo de servicios muestra indicadores con dato visible hasta 2026M02, por ejemplo pernoctaciones y ocupación hotelera.',
      period: 'Máximo observado'
    }
  ];
}

function buildToolCards(navigation) {
  return navigation.map((item) => ({
    title: item.title,
    valueDisplay: item.valueDisplay,
    delta: 0,
    deltaText: item.badge,
    note: item.note
  }));
}

function buildComparisonDecks(themes) {
  return themes.map((theme) => ({
    eyebrow: theme.family,
    title: theme.title,
    pill: theme.pill,
    steps: [
      {
        label: 'Estado',
        valueDisplay: theme.statusValue,
        period: theme.statusPeriod
      },
      {
        label: 'Ejemplos',
        valueDisplay: theme.exampleValue,
        period: theme.examplePeriod
      },
      {
        label: 'Corte',
        valueDisplay: theme.periodValue,
        period: theme.periodPeriod,
        current: true
      },
      {
        label: 'Acceso',
        valueDisplay: theme.accessValue,
        period: theme.accessPeriod
      }
    ],
    note: theme.note
  }));
}

function buildQuickLinks(profile) {
  return profile.sources.map((source) => ({
    label: source.label,
    title: source.title,
    url: source.url
  }));
}

export function buildTerritorialDashboard(profile, referenceData) {
  const { summary, navigation, themes } = referenceData;

  return {
    profile,
    latestPeriod: 'Aplicación territorial del INE · capítulos verificados hasta 2026M02',
    coverageCopy: profile.coverageCopy,
    resolutionCopy: profile.resolutionCopy,
    readyStatus: 'Referencia lista · aplicación territorial del INE',
    signalCards: buildSignalCards(summary),
    insights: [
      'Estadísticas territoriales del INE no es una operación única, sino una aplicación transversal que reordena indicadores de varios dominios para compararlos por territorio desde una misma interfaz.',
      'La diferencia frente a los submódulos del observatorio es el punto de entrada: aquí manda el territorio y el modo de visualización, no la estructura clásica por operación o tabla.',
      'En la comprobación actual aparecen capítulos ya poblados con cortes recientes, como servicios o nivel y condiciones de vida, y otros que muestran mensaje explícito de actualización en curso.'
    ],
    toolCards: buildToolCards(navigation),
    comparisonDecks: buildComparisonDecks(themes),
    usageInsights: [
      'Entra por esta aplicación cuando necesites comparar rápidamente un mismo indicador entre territorios sin reconstruir filtros en varias operaciones distintas.',
      'Usa primero el nivel geográfico: CCAA para panoramas generales, provincias para lectura más fina y municipios cuando el indicador y el secreto estadístico lo permitan.',
      'Si el objetivo ya está resuelto por un submódulo vivo del observatorio, ese submódulo sigue siendo mejor entrada para lectura analítica; la aplicación territorial funciona mejor como explorador transversal.',
      'Cuando un capítulo muestre actualización en curso, conviene volver más tarde o bajar a la operación original del INE para contrastar si el retraso está en la aplicación y no en el dato fuente.'
    ],
    quickLinks: buildQuickLinks(profile),
    methodCards: [
      {
        title: 'Qué cubre',
        items: [
          'Índice general de la aplicación Estadísticas territoriales del INE.',
          'Capítulos temáticos verificados directamente en esta iteración: agricultura, ciencia, demografía, economía, mercado laboral, nivel y condiciones de vida y servicios.',
          'Una vista concreta del capítulo demográfico que confirma navegación por mapa, gráficos, tabla y niveles geográficos.'
        ]
      },
      {
        title: 'Cómo leerlo',
        items: [
          'Cada ficha temática separa estado observado, ejemplos visibles, corte temporal verificado y tipo de acceso disponible.',
          'Las tarjetas de navegación resumen funciones de producto, no una explotación estadística concreta.',
          'Los accesos directos apuntan a la aplicación o a capítulos verificados, no a URLs inventadas.'
        ]
      },
      {
        title: 'Límites',
        items: [
          'La pieza no reconstruye todos los indicadores internos de la aplicación.',
          'Industria y sociedad figuran como temas visibles en el índice general, pero en esta iteración no he verificado sus capítulos concretos uno a uno.',
          'La aplicación puede mostrar capítulos temporalmente en actualización aunque la operación fuente ya tenga datos publicados.'
        ]
      }
    ]
  };
}
