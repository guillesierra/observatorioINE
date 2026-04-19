function buildSignalCards(classifications, tools) {
  return [
    ...classifications.map((item) => ({
      label: item.shortLabel,
      valueDisplay: item.signalValue,
      delta: 0,
      deltaText: item.signalBadge,
      note: item.signalNote,
      period: item.signalPeriod
    })),
    {
      label: 'Herramientas',
      valueDisplay: String(tools.length),
      delta: 0,
      deltaText: 'Oficiales',
      note: 'GESCLA y AYUDACOD completan el catálogo para consulta, correspondencias y ayuda a la codificación.',
      period: 'Soporte de consulta'
    }
  ];
}

function buildComparisonDecks(classifications) {
  return classifications.map((item) => ({
    eyebrow: item.family,
    title: item.title,
    pill: item.pill,
    steps: [
      {
        label: 'Qué clasifica',
        valueDisplay: item.scopeValue,
        period: item.scopePeriod
      },
      {
        label: 'Versión',
        valueDisplay: item.versionValue,
        period: item.versionPeriod,
        current: true
      },
      {
        label: 'Alineación',
        valueDisplay: item.alignmentValue,
        period: item.alignmentPeriod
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

function buildToolCards(tools) {
  return tools.map((tool) => ({
    title: tool.title,
    valueDisplay: tool.valueDisplay,
    delta: 0,
    deltaText: tool.badge,
    note: tool.note
  }));
}

function buildQuickLinks(profile) {
  return profile.sources.map((source) => ({
    label: source.label,
    title: source.title,
    url: source.url
  }));
}

export function buildNationalClassificationsDashboard(profile, referenceData) {
  const { classifications, tools } = referenceData;

  return {
    profile,
    latestPeriod: 'Municipios 2026 · CNAE-2025 · CNO-11 · CNED-2014 · CPA 2.1',
    coverageCopy: profile.coverageCopy,
    resolutionCopy: profile.resolutionCopy,
    readyStatus: 'Referencia lista · municipios 2026 y clasificaciones vigentes',
    signalCards: buildSignalCards(classifications, tools),
    insights: [
      'El bloque de Clasificaciones nacionales del INE funciona como infraestructura semántica del observatorio: no aporta una serie estadística propia, sino la nomenclatura que hace comparables las demás operaciones.',
      'Las piezas troncales se reparten por unidad de análisis: municipios para codificación territorial, CNAE para actividad económica, CNO para ocupaciones, CNED para educación y CPA para productos.',
      'GESCLA y AYUDACOD cubren el trabajo operativo que suele quedar fuera de los dashboards: consultar estructuras, buscar correspondencias y convertir un literal en un código oficial.'
    ],
    toolCards: buildToolCards(tools),
    comparisonDecks: buildComparisonDecks(classifications),
    usageInsights: [
      'Usa la relación municipal cuando necesites joins, controles de calidad o diccionarios territoriales a nivel provincia, isla o municipio.',
      'Usa la CNAE-2025 para etiquetar actividad principal de empresas, establecimientos o ramas en estadísticas económicas y registros.',
      'Usa la CNO-11 para empleo y ocupación; usa la CNED-2014 para programas, titulaciones, niveles formativos o sectores de estudio; usa la CPA 2.1 para productos según la actividad de origen.',
      'Si estás migrando versiones o dudando entre categorías cercanas, entra primero por GESCLA; si partes de un literal libre, AYUDACOD es la puerta más directa.'
    ],
    quickLinks: buildQuickLinks(profile),
    methodCards: [
      {
        title: 'Qué cubre',
        items: [
          'Cinco referencias visibles en INEbase: municipios, CNAE, CNO, CNED y CPA.',
          'Dos aplicaciones oficiales del INE: GESCLA y AYUDACOD.',
          'Acceso directo a fichas, estructuras y páginas de referencia sin depender de fuentes externas.'
        ]
      },
      {
        title: 'Cómo leerlo',
        items: [
          'El valor principal de cada tarjeta resume la versión o referencia visible en la ficha oficial.',
          'Las fichas del catálogo separan objeto clasificado, alineación metodológica y uso típico.',
          'Los accesos directos están pensados para pasar del resumen a la página oficial en un clic.'
        ]
      },
      {
        title: 'Límites',
        items: [
          'No es una serie temporal ni una explotación de microdatos.',
          'No inventa equivalencias ni jerarquías que no estén publicadas por el INE.',
          'Las versiones y fechas se muestran tal como aparecen en las fichas oficiales consultadas.'
        ]
      }
    ]
  };
}
