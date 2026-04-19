export const EXPERIMENTAL_PROFILES = {
  'experimental-tourist-housing-dashboard': {
    id: 'experimental-tourist-housing-dashboard',
    label: 'Viviendas turísticas en España',
    coverageCopy: 'Comunidades y ciudades autónomas con serie mensual experimental de viviendas turísticas, plazas, densidad y peso sobre el parque residencial.',
    resolutionCopy: 'La lectura cruza volumen, capacidad, densidad y cuota residencial para separar concentración turística real, cambios recientes y territorios más expuestos.',
    viewCopy: {
      signalsSummary: 'Señales automáticas sobre viviendas turísticas, plazas y cuota sobre el parque residencial para detectar concentración territorial, expansión y ajustes recientes.',
      insightsCopy: 'Resumen narrativo del patrón dominante: dónde se concentra la oferta, qué territorios pesan más sobre el parque residencial y dónde el stock cambia con mayor intensidad.',
      patternsCopy: 'Tarjetas de apoyo para seguir presión residencial, capacidad turística y densidad de plazas por vivienda.',
      comparisonSummary: 'La comparación usa horizontes de 12, 24 y 36 meses para no confundir estacionalidad mensual con un cambio de fondo en una serie experimental corta.',
      trendTitle: 'Cuota turística sobre el parque residencial',
      trendCopy: 'La serie principal sigue el porcentaje de viviendas turísticas sobre el parque censado en España y en los territorios con mayor presión relativa.',
      extremesTitle: 'Picos y rarezas',
      extremesCopy: 'Aquí aparecen los territorios con mayor y menor presión residencial y aquellos donde el stock experimental cambia más a corto plazo.',
      detailTitle: 'Territorio',
      detailSummary: 'La matriz territorial resume viviendas, plazas, densidad y peso sobre el parque residencial para localizar dónde la oferta turística residencial es más intensa.',
      detailGridTitle: 'Matriz territorial experimental',
      detailGridCopy: 'Cada fila cruza stock de viviendas, capacidad, densidad y cambio reciente en el último corte experimental disponible.',
      detailRankingTitle: 'Territorios con mayor peso turístico residencial',
      detailRankingCopy: 'El ranking ordena por porcentaje de viviendas turísticas sobre el parque residencial censado para separar volumen absoluto de presión relativa.',
      axisTitle: 'Densidad e intensidad',
      axisSummary: 'Estos ejes ayudan a ver dónde cada vivienda concentra más plazas, dónde la presión relativa es mayor y dónde el stock se mueve con más fuerza.',
      axisRankingTitle: 'Mayor densidad de plazas',
      axisRankingCopy: 'El ranking ordena por plazas por vivienda turística en el último corte disponible.',
      axisCardsTitle: 'Claves experimentales',
      axisCardsCopy: 'Lecturas rápidas para seguir densidad, presión residencial y movimientos recientes del stock experimental.',
      methodSummary: 'La pieza usa exclusivamente la operación experimental Viviendas turísticas en España del INE y mantiene una lectura descriptiva, no causal.'
    },
    sources: [
      {
        label: 'VTE · Tablas de la operación',
        title: 'TABLAS_OPERACION/410',
        url: 'https://servicios.ine.es/wstempus/js/ES/TABLAS_OPERACION/410?det=2'
      },
      {
        label: 'VTE · Metadatos de la tabla',
        title: 'GRUPOS_TABLA/46141',
        url: 'https://servicios.ine.es/wstempus/js/ES/GRUPOS_TABLA/46141'
      },
      {
        label: 'VTE · Datos por CCAA y España',
        title: 'DATOS_TABLA/46141',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/46141'
      }
    ]
  }
};

export function getExperimentalProfile(profileId) {
  return EXPERIMENTAL_PROFILES[profileId] ?? null;
}
