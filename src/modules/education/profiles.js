export const EDUCATION_PROFILES = {
  'education-culture-dashboard': {
    id: 'education-culture-dashboard',
    label: 'Educación y cultura',
    coverageCopy: 'Puerta oficial del INE a la sección Educación y cultura, con operaciones visibles sobre aprendizaje, gasto educativo, enseñanza privada, bibliotecas y libros.',
    resolutionCopy: 'La pieza organiza la sección temática como mapa documental del INE y deja explícito que no existe aquí una única tabla homogénea comparable como en módulos coyunturales.',
    viewCopy: {
      signalsSummary: 'Señales rápidas para entender qué operaciones visibles abre hoy la sección, qué cortes recientes aparecen y dónde existen desgloses nacionales o por comunidades autónomas.',
      insightsCopy: 'Lectura automática de la sección: cómo se reparte entre educación formal, gasto, enseñanza privada y cultura documental, y qué rutas conviene abrir según la pregunta.',
      toolsTitle: 'Puertas temáticas',
      toolsCopy: 'La sección combina una portada general y operaciones concretas con distintos horizontes temporales: aprendizaje adulto, gasto educativo, enseñanza privada, bibliotecas y producción editorial.',
      catalogSummary: 'Cada ficha resume una pieza visible de Educación y cultura: portada temática, aprendizaje adulto, gasto de hogares, enseñanza privada y dos frentes culturales documentales.',
      usageSummary: 'Estas pautas sirven para decidir cuándo esta sección funciona como mapa de entrada y cuándo ya toca bajar a una operación concreta o a un resultado territorial.',
      usageTitle: 'Cómo usarlo bien',
      usageCopy: 'La mejor entrada suele ser empezar por la portada temática y saltar luego a la operación que mejor encaja con la pregunta: participación, gasto, financiación o infraestructura cultural.',
      linksTitle: 'Accesos directos',
      linksCopy: 'Desde aquí puedes abrir la sección general y cinco operaciones oficiales del INE ya verificadas para esta primera iteración.',
      methodSummary: 'La pieza usa exclusivamente páginas oficiales del INE y mantiene una lectura documental de acceso temático, no una fusión artificial de resultados heterogéneos.'
    },
    sources: [
      {
        label: 'INE · Educación y cultura',
        title: 'Portada temática INEbase',
        url: 'https://ine.es/dynt3/inebase/index.htm?capsel=10290&padre=4147'
      },
      {
        label: 'INE · Aprendizaje adulto',
        title: 'Resultados detallados. Año 2022',
        url: 'https://ine.es/dynt3/inebase/index.htm?padre=4147&capsel=10074'
      },
      {
        label: 'INE · Gasto de hogares',
        title: 'Encuesta sobre el Gasto de los Hogares en Educación. Curso 2023-2024',
        url: 'https://ine.es/dynt3/inebase/index.htm?padre=4147&capsel=12748'
      },
      {
        label: 'INE · Enseñanza privada',
        title: 'Encuesta de financiación y gastos de la enseñanza privada. Curso 2020-2021',
        url: 'https://ine.es/dynt3/inebase/index.htm?padre=4147&capsel=8876'
      },
      {
        label: 'INE · Bibliotecas',
        title: 'Estadística de bibliotecas',
        url: 'https://ine.es/dynt3/inebase/index.htm?padre=4147&capsel=6135'
      },
      {
        label: 'INE · Producción editorial',
        title: 'Estadística de producción editorial de libros',
        url: 'https://ine.es/dynt3/inebase/index.htm?padre=4147&capsel=6188'
      }
    ]
  }
};

export function getEducationProfile(profileId) {
  return EDUCATION_PROFILES[profileId] ?? null;
}
