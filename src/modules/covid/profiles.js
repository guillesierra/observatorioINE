export const COVID_PROFILES = {
  'covid-mobility-dashboard': {
    id: 'covid-mobility-dashboard',
    label: 'Movilidad COVID19',
    coverageCopy: 'Comunidades y ciudades autónomas con serie diaria experimental del porcentaje de población que sale de su área y población de referencia 2020.',
    resolutionCopy: 'La lectura compara movilidad prepandemia, mínimo pandémico y cierre de 2021 para separar recuperación real, rezagos y diferencias territoriales persistentes.',
    viewCopy: {
      signalsSummary: 'Señales automáticas sobre la movilidad COVID19 del INE para medir colapso inicial, recuperación posterior y distancia final frente al punto prepandemia.',
      insightsCopy: 'Resumen narrativo del patrón dominante: qué pasó durante el confinamiento, cuánto shock se recuperó y qué territorios cerraron 2021 con mayor déficit relativo y absoluto frente al nivel anterior a la pandemia.',
      patternsCopy: 'Tarjetas de apoyo para seguir niveles finales, intensidad del desplome, recuperación del shock y déficits absolutos de movilidad.',
      comparisonSummary: 'La comparación usa tres hitos fijos para no mezclar periodos heterogéneos: 18 de noviembre de 2019, el mínimo observado de la serie y 28 de diciembre de 2021.',
      trendTitle: 'Trayectoria diaria de la movilidad',
      trendCopy: 'La serie principal sigue el porcentaje de población que sale del área para ver el colapso de marzo-abril de 2020 y la recuperación parcial hasta diciembre de 2021.',
      extremesTitle: 'Picos y rarezas',
      extremesCopy: 'Aquí aparecen los territorios con mayor movilidad final, menor movilidad final y mayores distancias frente al nivel prepandemia.',
      detailTitle: 'Territorio',
      detailSummary: 'La matriz territorial resume nivel final, mínimo pandémico, recuperación acumulada, porcentaje del shock recuperado, brecha frente al punto prepandemia y personas fuera del área para localizar diferencias persistentes.',
      detailGridTitle: 'Matriz territorial de movilidad COVID19',
      detailGridCopy: 'Cada fila cruza el nivel final de movilidad con su mínimo, su rebote posterior, el porcentaje del shock recuperado y su distancia al punto prepandemia.',
      detailRankingTitle: 'Territorios con mayor movilidad final',
      detailRankingCopy: 'El ranking ordena por el porcentaje de población que sale del área al cierre del 28 de diciembre de 2021.',
      axisTitle: 'Recuperación y brecha',
      axisSummary: 'Estos ejes ayudan a ver qué territorios recuperaron una mayor parte del shock inicial, cuáles quedaron más cerca del nivel prepandemia y dónde persiste el mayor déficit absoluto.',
      axisRankingTitle: 'Mayor recuperación del shock',
      axisRankingCopy: 'El ranking ordena por el porcentaje del desplome recuperado entre el mínimo observado durante la pandemia y el 28 de diciembre de 2021.',
      axisCardsTitle: 'Claves COVID19',
      axisCardsCopy: 'Lecturas rápidas para seguir recuperación, cercanía al nivel prepandemia y brechas territoriales persistentes.',
      methodSummary: 'La pieza usa exclusivamente la operación experimental Movilidad COVID19 del INE y mantiene una lectura descriptiva, no causal.'
    },
    sources: [
      {
        label: 'MMOV · Tablas de la operación',
        title: 'TABLAS_OPERACION/402',
        url: 'https://servicios.ine.es/wstempus/js/ES/TABLAS_OPERACION/402?det=2'
      },
      {
        label: 'MMOV · Movilidad por CCAA',
        title: 'DATOS_TABLA/48252',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/48252?tv=70:&tv=349:16473'
      },
      {
        label: 'MMOV · Población de referencia',
        title: 'DATOS_TABLA/48254',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/48254?tv=70:&tv=349:16473'
      }
    ]
  }
};

export function getCovidProfile(profileId) {
  return COVID_PROFILES[profileId] ?? null;
}
