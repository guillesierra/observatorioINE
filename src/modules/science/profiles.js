export const SCIENCE_PROFILES = {
  'science-rd-dashboard': {
    id: 'science-rd-dashboard',
    label: 'Investigación y desarrollo',
    coverageCopy: '19 territorios y serie anual 2000-2024 del gasto en I+D sobre PIB.',
    resolutionCopy: 'La lectura compara el esfuerzo actual en I+D con hace 5, 10 y 15 años, mide convergencia territorial y detecta qué comunidades se salen más de su patrón propio.',
    viewCopy: {
      signalsSummary: 'Señales automáticas sobre gasto en I+D sobre PIB para detectar aceleraciones, brechas territoriales y cambios menos obvios en el mapa autonómico.',
      insightsCopy: 'Resumen narrativo del patrón dominante del esfuerzo en I+D y de los territorios que más se alejan del centro del sistema.',
      patternsCopy: 'Tarjetas de apoyo para seguir convergencia, distancia frente a España y saltos de largo plazo.',
      comparisonSummary: 'La comparación usa una serie anual larga del INE y sitúa el presente frente a 5, 10 y 15 años atrás sin mezclar bases temporales incompatibles.',
      trendTitle: 'Trayectoria del esfuerzo en I+D',
      trendCopy: 'La serie principal enfrenta a España con el territorio líder y el rezagado actual para ver si la brecha se estrecha o se abre.',
      extremesTitle: 'Rarezas y desacoples',
      extremesCopy: 'Aquí aparecen los territorios que hoy están más por encima o por debajo de su propia media histórica.',
      detailTitle: 'Territorio',
      detailSummary: 'La matriz territorial resume intensidad actual, distancia frente a España y saltos frente a 5, 10 y 15 años.',
      detailGridTitle: 'Matriz territorial de I+D',
      detailGridCopy: 'Cada fila resume el esfuerzo actual en I+D, su brecha con España y cuánto ha cambiado respecto a sus referencias históricas.',
      detailRankingTitle: 'Territorios con mayor esfuerzo actual',
      detailRankingCopy: 'El ranking ordena por gasto en I+D sobre PIB para separar liderazgo actual de simple mejora relativa.',
      axisTitle: 'Diferenciales',
      axisSummary: 'Estos ejes muestran quién empuja más el avance de largo plazo y quién se queda más lejos de su propia referencia media.',
      axisRankingTitle: 'Mayores avances a 15 años',
      axisRankingCopy: 'Territorios con mayor ganancia en puntos de PIB frente al corte de hace 15 años, cuando ese dato existe.',
      axisCardsTitle: 'Claves de I+D',
      axisCardsCopy: 'Lecturas rápidas para seguir concentración alta, rezago relativo y movimientos que cambian el mapa innovador.',
      methodSummary: 'El submódulo usa exclusivamente la tabla oficial del INE sobre gasto en I+D respecto al PIB y mantiene la lectura en términos descriptivos, no causales.'
    },
    sources: [
      {
        label: 'I+D sobre PIB',
        title: 'DATOS_TABLA/33615',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/33615'
      }
    ]
  },
  'science-tic-dashboard': {
    id: 'science-tic-dashboard',
    label: 'Nuevas tecnologías de la información y la comunicación',
    coverageCopy: '19 territorios y frecuencia de uso de Internet entre personas de 16 a 74 años en el corte territorial oficial disponible.',
    resolutionCopy: 'La primera versión de TIC lee la intensidad y continuidad del uso de Internet por comunidades autónomas para detectar líderes, rezagos y brechas ocultas.',
    viewCopy: {
      signalsSummary: 'Señales automáticas sobre alcance, continuidad e intensidad de uso de Internet para detectar brechas territoriales que no se ven mirando solo el total.',
      insightsCopy: 'Resumen narrativo del pulso digital territorial: dónde el uso es más masivo, más diario o más intermitente.',
      patternsCopy: 'Tarjetas de apoyo para seguir continuidad de uso, intensidad diaria y distancia frente al dato nacional.',
      comparisonSummary: 'Este primer corte de TIC es transversal: en lugar de una serie larga, compara capas internas de uso para separar alcance, frecuencia e intensidad.',
      trendTitle: 'Mapa estructural de intensidad digital',
      trendCopy: 'La nube de puntos cruza uso reciente y uso diario para separar alcance digital de intensidad real en cada territorio.',
      extremesTitle: 'Brechas y rarezas digitales',
      extremesCopy: 'Aquí se distinguen los territorios más intensivos, los más rezagados y los que muestran más fricción entre uso ocasional y uso diario.',
      detailTitle: 'Territorio',
      detailSummary: 'La matriz territorial resume el uso reciente, el uso diario y las brechas internas de continuidad e intensidad del consumo digital.',
      detailGridTitle: 'Matriz territorial TIC',
      detailGridCopy: 'Cada fila resume uso en los últimos 3 meses, uso diario, uso varias veces al día y distancia frente a España.',
      detailRankingTitle: 'Territorios con mayor pulso digital',
      detailRankingCopy: 'El ranking combina alcance reciente, uso diario e intensidad alta para ordenar el pulso digital del territorio.',
      axisTitle: 'Continuidad e intensidad',
      axisSummary: 'Estos ejes ayudan a ver si un territorio destaca por alcance masivo, por hábito diario o por un uso muy concentrado varias veces al día.',
      axisRankingTitle: 'Uso varias veces al día',
      axisRankingCopy: 'Ranking territorial del tramo de mayor intensidad de uso dentro del conjunto observado.',
      axisCardsTitle: 'Claves TIC',
      axisCardsCopy: 'Lecturas rápidas para seguir continuidad de uso, estabilidad y brechas más ocultas del módulo.',
      methodSummary: 'La primera versión usa únicamente el corte territorial oficial de frecuencia de uso de Internet del INE y deja explícito que no fuerza histórico largo cuando la API JSON no lo ofrece homogéneamente en una sola tabla.'
    },
    sources: [
      {
        label: 'Uso de Internet por CCAA',
        title: 'DATOS_TABLA/76600',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/76600'
      }
    ]
  }
};

export function getScienceProfile(profileId) {
  return SCIENCE_PROFILES[profileId] ?? null;
}
