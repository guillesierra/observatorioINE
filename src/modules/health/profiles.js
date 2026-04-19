export const HEALTH_PROFILES = {
  'health-dashboard': {
    id: 'health-dashboard',
    label: 'Salud',
    coverageCopy: 'Comunidades y ciudades autónomas con histórico anual de esperanza de vida al nacer por sexo y mortalidad en 0 años.',
    resolutionCopy: 'La lectura cruza longevidad total, diferencia entre hombres y mujeres y mortalidad infantil para separar mejoras estructurales de brechas territoriales persistentes.',
    viewCopy: {
      signalsSummary: 'Señales automáticas sobre esperanza de vida al nacer y mortalidad en 0 años para detectar mejoras, tensiones territoriales y diferencias por sexo.',
      insightsCopy: 'Resumen narrativo del patrón dominante: dónde se vive más, dónde la brecha por sexo es mayor y qué territorios sostienen peores señales al inicio de la vida.',
      patternsCopy: 'Tarjetas de apoyo para seguir avances de fondo, rezagos territoriales y rarezas en longevidad o mortalidad infantil.',
      comparisonSummary: 'La comparación usa el mismo año frente a 5, 10 y 15 años para separar rebote puntual, ruido anual y mejora sanitaria realmente acumulada.',
      trendTitle: 'Trayectoria anual de la esperanza de vida',
      trendCopy: 'La serie principal sigue España total, hombres y mujeres para ver si la mejora sanitaria sube de forma equilibrada o si la brecha por sexo cambia de tamaño.',
      extremesTitle: 'Picos y rarezas',
      extremesCopy: 'Aquí aparecen los territorios con mayor y menor longevidad y las señales más extremas de mortalidad infantil.',
      detailTitle: 'Territorio',
      detailSummary: 'La matriz territorial resume esperanza de vida total, por sexo, brecha y mortalidad infantil para localizar dónde la salud pública deja mejores o peores resultados observables.',
      detailGridTitle: 'Matriz territorial de salud',
      detailGridCopy: 'Cada fila cruza longevidad, diferencia por sexo y mortalidad en 0 años en el último corte disponible.',
      detailRankingTitle: 'Territorios con mayor esperanza de vida',
      detailRankingCopy: 'El ranking ordena por esperanza de vida total al nacer para separar liderazgo sanitario sostenido de posiciones más rezagadas.',
      axisTitle: 'Brecha y resiliencia',
      axisSummary: 'Estos ejes ayudan a ver dónde la ventaja femenina es más amplia, dónde la brecha se estrecha y dónde la mejora acumulada de la longevidad es más fuerte o más débil.',
      axisRankingTitle: 'Mayores brechas mujeres-hombres',
      axisRankingCopy: 'El ranking ordena por diferencia actual entre esperanza de vida femenina y masculina.',
      axisCardsTitle: 'Claves de salud',
      axisCardsCopy: 'Lecturas rápidas para seguir brechas por sexo, mejora histórica y territorios con peor arranque vital.',
      methodSummary: 'La pieza usa exclusivamente las Tablas de Mortalidad del INE y mantiene una lectura descriptiva, no causal, sobre longevidad y mortalidad infantil.'
    },
    sources: [
      {
        label: 'TM · Esperanza de vida nacional',
        title: 'DATOS_TABLA/67233',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/67233'
      },
      {
        label: 'TM · Esperanza de vida por CCAA',
        title: 'DATOS_TABLA/67234',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/67234'
      }
    ]
  }
};

export function getHealthProfile(profileId) {
  return HEALTH_PROFILES[profileId] ?? null;
}
