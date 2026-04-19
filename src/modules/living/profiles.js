export const LIVING_CONDITIONS_PROFILES = {
  'living-conditions-dashboard': {
    id: 'living-conditions-dashboard',
    label: 'Condiciones de vida',
    coverageCopy: '19 territorios y series anuales 2008-2025 de renta, pobreza y desigualdad, con AROPE objetivo 2030 desde 2014.',
    resolutionCopy: 'La lectura cruza renta media, pobreza, AROPE, carencia material severa y Gini para detectar mejoras reales, brechas persistentes y tensiones territoriales.',
    viewCopy: {
      signalsSummary: 'Señales automáticas sobre renta, pobreza, desigualdad y privación para detectar territorios que mejoran, convergen o siguen tensionados.',
      insightsCopy: 'Resumen narrativo del patrón dominante: quién lidera la renta ajustada al hogar, dónde persiste más pobreza y qué territorios combinan presión social con desigualdad elevada.',
      patternsCopy: 'Tarjetas de apoyo para seguir cambios de renta, caídas de pobreza y casos donde la mejora media no elimina la presión material.',
      comparisonSummary: 'La comparativa usa el mismo año de la ECV frente a 5, 10 y 15 años cuando el histórico oficial lo permite. Si no llega, se marca como no disponible.',
      trendTitle: 'Trayectoria nacional del AROPE',
      trendCopy: 'La serie principal sigue el indicador AROPE en España para resumir la evolución conjunta del riesgo de pobreza o exclusión social.',
      extremesTitle: 'Picos y rarezas',
      extremesCopy: 'Aquí aparecen los territorios con mayor tensión actual en pobreza, privación o desigualdad, junto con los casos que conservan mejor equilibrio relativo.',
      detailTitle: 'Territorio',
      detailSummary: 'La matriz territorial resume nivel actual de renta, pobreza, AROPE y desigualdad para ver qué comunidades concentran más presión social.',
      detailGridTitle: 'Matriz territorial de condiciones de vida',
      detailGridCopy: 'Cada fila cruza renta ajustada, renta por hogar, pobreza, AROPE y Gini en el último corte oficial del INE.',
      detailRankingTitle: 'Territorios con mayor renta media ajustada',
      detailRankingCopy: 'El ranking ordena por renta media por unidad de consumo para separar liderazgo estructural de simple tamaño del hogar.',
      axisTitle: 'Ejes de presión',
      axisSummary: 'Estos ejes condensan qué componentes explican mejor la tensión del territorio: exclusión social, carencia severa, desigualdad o baja intensidad laboral.',
      axisRankingTitle: 'Territorios con mayor AROPE actual',
      axisRankingCopy: 'Ranking territorial del riesgo de pobreza o exclusión social con apoyo en carencia severa y baja intensidad laboral.',
      axisCardsTitle: 'Claves de presión material',
      axisCardsCopy: 'Tarjetas para seguir dónde se acumulan privación severa, baja intensidad laboral y desigualdad, incluso cuando la renta media mejora.',
      methodSummary: 'La pieza usa exclusivamente la ECV en la API JSON oficial del INE y mantiene una lectura descriptiva, no causal, sobre renta y vulnerabilidad.'
    },
    sources: [
      {
        label: 'ECV · Renta por persona y unidad de consumo por CCAA',
        title: 'DATOS_TABLA/49145',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/49145'
      },
      {
        label: 'ECV · Renta por hogar por CCAA',
        title: 'DATOS_TABLA/49146',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/49146'
      },
      {
        label: 'ECV · Tasa de riesgo de pobreza por CCAA',
        title: 'DATOS_TABLA/49148',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/49148'
      },
      {
        label: 'ECV · Desigualdad en la distribución de ingresos por CCAA',
        title: 'DATOS_TABLA/67246',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/67246'
      },
      {
        label: 'ECV · AROPE y componentes por CCAA',
        title: 'DATOS_TABLA/67989',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/67989'
      }
    ]
  }
};

export function getLivingConditionsProfile(profileId) {
  return LIVING_CONDITIONS_PROFILES[profileId] ?? null;
}
