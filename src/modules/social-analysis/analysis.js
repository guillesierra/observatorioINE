function buildSignalCards(summary) {
  return [
    {
      label: 'Operaciones visibles',
      valueDisplay: String(summary.visibleOperations),
      delta: 0,
      deltaText: `${summary.inePeriodicOperations} periódicas INE`,
      note: 'La categoría visible de Análisis sociales reúne cinco accesos verificables: dos operaciones periódicas del INE, dos referencias históricas y un enlace a otro organismo del sistema estadístico.',
      period: 'INEbase'
    },
    {
      label: 'Síntesis de género',
      valueDisplay: `${summary.genderThemes} temas`,
      delta: 0,
      deltaText: 'Actualización continua',
      note: 'Mujeres y hombres en España es la pieza central del bloque y el Plan estadístico vigente la describe como síntesis nacional de indicadores de género construida a partir de diversas fuentes.',
      period: `Actualizada en ${summary.latestGenderUpdateYear}`
    },
    {
      label: 'Europa',
      valueDisplay: String(summary.europeEdition),
      delta: 0,
      deltaText: `${summary.previousEuropeEditions} ediciones previas`,
      note: 'La vida de las mujeres y hombres en Europa mantiene visible la edición 2020 y conserva además las de 2019, 2018 y 2017 en la página oficial de publicaciones.',
      period: 'Publicación Eurostat-INE'
    },
    {
      label: 'Indicadores sociales',
      valueDisplay: String(summary.indicatorsEdition),
      delta: 0,
      deltaText: `${summary.indicatorsDomains} campos · ${summary.indicatorsScopes} escalas`,
      note: 'Indicadores sociales queda visible como referencia histórica amplia y su valor está en condensar varios dominios sociales y varios niveles territoriales en una sola entrada.',
      period: 'Edición histórica'
    },
    {
      label: 'Opinión pública',
      valueDisplay: summary.barometersCadence,
      delta: 0,
      deltaText: 'CIS · nacional',
      note: 'Barómetros de Opinión aporta una capa mensual de valoración subjetiva sobre situación social, política y económica, diferenciada del resto del bloque por organismo y por naturaleza.',
      period: 'Otro organismo'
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

export function buildSocialAnalysisDashboard(profile, referenceData) {
  const { summary, accessCards, modules } = referenceData;

  return {
    profile,
    latestPeriod: 'Portada visible · Mujeres y hombres actualización continua · Europa 2020 · Indicadores sociales 2011 · Hogares y medio ambiente 2008',
    coverageCopy: profile.coverageCopy,
    resolutionCopy: profile.resolutionCopy,
    readyStatus: 'Referencia lista · sección Análisis sociales del INE',
    signalCards: buildSignalCards(summary),
    insights: [
      'Análisis sociales funciona mejor como capa de síntesis que como una única estadística comparable: la propia categoría mezcla una publicación de género en actualización continua, una publicación europea, dos referencias históricas y una puerta a opinión pública externa al INE.',
      'La parte más viva del bloque es Mujeres y hombres en España, porque el INE la mantiene en actualización continua y la ficha del Plan 2025-2028 la define como instrumento para introducir la perspectiva de género en distintos campos de preocupación social.',
      'Indicadores sociales y Hogares y medio ambiente siguen siendo útiles, pero aquí conviene leerlos como archivo metodológico e histórico. Si la pregunta exige dato actual y comparable, normalmente habrá que bajar a la estadística base o salir al organismo responsable.'
    ],
    toolCards: buildToolCards(accessCards),
    comparisonDecks: buildComparisonDecks(modules),
    usageInsights: [
      'Empieza por la portada del bloque cuando la pregunta todavía es amplia y no sabes si el mejor ángulo es desigualdad de género, comparación europea, marco social histórico u opinión pública.',
      'Abre Mujeres y hombres en España cuando la pregunta trate de brechas o diferencias entre mujeres y hombres en empleo, educación, salud, cohesión social o poder de decisión.',
      'Usa La vida de las mujeres y hombres en Europa cuando necesites colocar España dentro de una comparación europea visual y narrativa.',
      'Reserva Indicadores sociales y Hogares y medio ambiente para contexto histórico o documental, y usa Barómetros de Opinión cuando lo que buscas es pulso coyuntural de la opinión pública.'
    ],
    quickLinks: buildQuickLinks(profile),
    methodCards: [
      {
        title: 'Qué cubre',
        items: [
          'Categoría oficial Análisis sociales del INE.',
          'Síntesis de género en España, publicación europea, referencias históricas y barómetros de opinión.',
          'Sólo accesos y rasgos visibles verificados directamente en esta iteración.'
        ]
      },
      {
        title: 'Cómo leerlo',
        items: [
          'Las señales separan operaciones vivas, archivo histórico y enlaces a otros organismos.',
          'Las fichas del catálogo ordenan cada pieza por función real: entrada, síntesis, comparación, archivo o opinión pública.',
          'Los accesos directos apuntan exclusivamente a páginas oficiales del INE verificadas en esta iteración.'
        ]
      },
      {
        title: 'Límites',
        items: [
          'La pieza no fusiona resultados heterogéneos en un ranking único.',
          'No todas las rutas son operaciones periódicas del INE: Barómetros de Opinión depende del CIS y aparece aquí como enlace del sistema estadístico.',
          'Las referencias históricas de 2011 y 2008 sirven como archivo documental, no como seguimiento coyuntural.'
        ]
      }
    ]
  };
}
