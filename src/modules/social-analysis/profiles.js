export const SOCIAL_ANALYSIS_PROFILES = {
  'social-analysis-dashboard': {
    id: 'social-analysis-dashboard',
    label: 'Análisis sociales',
    coverageCopy: 'Puerta oficial del INE a la sección Análisis sociales, con síntesis de género, comparación europea, indicadores sociales históricos y referencias de opinión pública.',
    resolutionCopy: 'La pieza organiza una capa de síntesis social del INE y deja explícito que aquí conviven publicaciones vivas, referencias históricas y enlaces a otros organismos, no una única operación homogénea.',
    viewCopy: {
      signalsSummary: 'Señales rápidas para entender qué piezas vivas y qué referencias históricas componen hoy Análisis sociales dentro del INE.',
      insightsCopy: 'Lectura automática del bloque: qué parte funciona como síntesis viva, qué piezas quedan ya como archivo y dónde aparece comparación internacional u opinión pública.',
      toolsTitle: 'Puertas temáticas',
      toolsCopy: 'La sección combina una síntesis de género en actualización continua, una publicación europea, dos referencias históricas del INE y un enlace a barómetros de opinión de otro organismo.',
      catalogSummary: 'Cada ficha resume una pieza visible de Análisis sociales: portada, síntesis de género, retrato europeo, indicadores sociales, hogares y medio ambiente y barómetros de opinión.',
      usageSummary: 'Estas pautas sirven para decidir cuándo esta sección responde mejor como mapa de síntesis social y cuándo conviene bajar ya a una estadística base o a otro organismo.',
      usageTitle: 'Cómo usarlo bien',
      usageCopy: 'La mejor entrada suele ser empezar por la portada del bloque y saltar luego a la pieza adecuada según la pregunta: género en España, comparación UE, archivo social o opinión pública.',
      linksTitle: 'Accesos directos',
      linksCopy: 'Desde aquí puedes abrir la categoría oficial, la síntesis Mujeres y hombres en España, la publicación europea, dos referencias históricas y la ficha IOE de Barómetros de Opinión.',
      methodSummary: 'La pieza usa exclusivamente páginas oficiales del INE y mantiene una lectura documental y de síntesis, no una fusión artificial de resultados heterogéneos.'
    },
    sources: [
      {
        label: 'INE · Análisis sociales',
        title: 'Categoría INEbase',
        url: 'https://www.ine.es/dyngs/INEbase/categoria.htm?c=Estadistica_P&cid=1254735576508'
      },
      {
        label: 'INE · Mujeres y hombres en España',
        title: 'Síntesis en actualización continua',
        url: 'https://www.ine.es/dynt3/inebase/es/index.htm?capsel=2129&padre=2127'
      },
      {
        label: 'INE · Ficha plan 9932',
        title: 'Mujeres y Hombres en España',
        url: 'https://www.ine.es/dyngs/IOE/fichaPlan.htm?cid=1259946128000'
      },
      {
        label: 'INE · Publicaciones',
        title: 'La vida de las mujeres y hombres en Europa',
        url: 'https://www.ine.es/dyngs/PUB/es/index.htm?cid=1446'
      },
      {
        label: 'INE · Indicadores sociales',
        title: 'Resultados de la edición 2011',
        url: 'https://www.ine.es/dyngs/INEbase/operacion.htm?c=Estadistica_C&cid=1254736176825&idp=1254735576508&menu=resultados'
      },
      {
        label: 'INE · Hogares y medio ambiente',
        title: 'Encuesta 2008',
        url: 'https://www.ine.es/dyngs/INEbase/operacion.htm?c=Estadistica_C&cid=1254736176950&idp=1254735576508&menu=resultados'
      },
      {
        label: 'INE · Barómetros de Opinión',
        title: 'Ficha IOE actual 79001',
        url: 'https://www.ine.es/dyngs/IOE/operacion.htm?numinv=79001'
      }
    ]
  }
};

export function getSocialAnalysisProfile(profileId) {
  return SOCIAL_ANALYSIS_PROFILES[profileId] ?? null;
}
