export const DEMOGRAPHY_PROFILES = {
  'demography-padron-dashboard': {
    id: 'demography-padron-dashboard',
    label: 'Padrón',
    coverageCopy: 'Población por comunidades y ciudades autónomas, tres grandes grupos de edad y nacionalidad, con serie anual larga del padrón.',
    resolutionCopy: 'La lectura cruza tamaño, envejecimiento y peso extranjero para comparar el presente con hace 5, 10 y 15 años sin salir de la fuente oficial del INE.',
    viewCopy: {
      signalsSummary: 'Señales automáticas sobre estructura del padrón para detectar crecimiento, envejecimiento y cambios de composición difíciles de ver en una tabla larga.',
      insightsCopy: 'Lectura narrativa del patrón dominante: dónde crece la población, dónde envejece más rápido y qué territorios se salen del patrón nacional.',
      patternsCopy: 'Tarjetas de apoyo para seguir brechas entre mayores y menores, convergencia con España y giros de largo plazo.',
      comparisonSummary: 'La comparativa usa la serie oficial del padrón y coloca el dato actual frente a 5, 10 y 15 años atrás, separando tamaño, envejecimiento y peso extranjero.',
      trendTitle: 'Envejecimiento comparado',
      trendCopy: 'La trayectoria principal enfrenta a España con el territorio más envejecido y el más joven para ver si la brecha estructural se abre o se estrecha.',
      extremesTitle: 'Picos y rarezas',
      extremesCopy: 'Aquí aparecen los territorios que más concentran población mayor, más peso extranjero o más cambio acumulado frente a 15 años.',
      detailTitle: 'Territorio',
      detailSummary: 'La matriz resume tamaño actual, cambio demográfico, composición por edad y distancia estructural frente al conjunto nacional.',
      detailGridTitle: 'Matriz territorial del padrón',
      detailGridCopy: 'Cada fila resume población actual, cambio frente a 15 años y la tensión entre envejecimiento, juventud y peso extranjero.',
      detailRankingTitle: 'Territorios con más población actual',
      detailRankingCopy: 'El ranking ordena por tamaño actual del padrón para separar volumen absoluto de cambio relativo.',
      axisTitle: 'Ejes demográficos',
      axisSummary: 'Estos ejes muestran quién crece más a largo plazo y qué territorios se apartan más de la estructura media de España.',
      axisRankingTitle: 'Mayores cambios a 15 años',
      axisRankingCopy: 'Territorios con mayor cambio relativo de población frente al corte de hace 15 años.',
      axisCardsTitle: 'Claves del padrón',
      axisCardsCopy: 'Lecturas rápidas para seguir envejecimiento, atracción exterior y equilibrio relativo entre generaciones.',
      methodSummary: 'El submódulo usa exclusivamente la tabla oficial del padrón del INE y mantiene una lectura descriptiva, no causal.'
    },
    sources: [
      {
        label: 'Población por CCAA, edad, nacionalidad y sexo',
        title: 'DATOS_TABLA/t20/e245/p08/l0/02001.px',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/t20/e245/p08/l0/02001.px'
      }
    ]
  },
  'demography-census-dashboard': {
    id: 'demography-census-dashboard',
    label: 'Cifras de población y Censos demográficos',
    coverageCopy: 'Población por comunidad autónoma y tamaño del municipio, con serie anual reciente 2021-2025.',
    resolutionCopy: 'La lectura mide concentración urbana, peso metropolitano y huella rural dejando explícito cuando no existe ventana suficiente para 5, 10 o 15 años.',
    viewCopy: {
      signalsSummary: 'Señales automáticas sobre concentración territorial de la población para detectar urbanización, dispersión y cambios recientes en el tamaño del municipio.',
      insightsCopy: 'Lectura narrativa del patrón dominante: qué territorios concentran más población en grandes municipios y cuáles siguen más apoyados en la red local pequeña.',
      patternsCopy: 'Tarjetas de apoyo para seguir concentración metropolitana, ruralidad persistente y cambios desde el arranque de la serie.',
      comparisonSummary: 'La serie oficial disponible aquí es corta. El módulo compara el corte actual con el inicio observable y deja 5, 10 y 15 años como no disponibles cuando toca.',
      trendTitle: 'Concentración urbana comparada',
      trendCopy: 'La trayectoria principal sigue el peso de los municipios de más de 100.000 habitantes en España, el territorio más urbano y el más disperso.',
      extremesTitle: 'Concentración y dispersión',
      extremesCopy: 'Aquí aparecen los territorios más metropolitanos, más rurales y los que más han cambiado desde 2021.',
      detailTitle: 'Territorio',
      detailSummary: 'La matriz resume volumen, concentración urbana, peso metropolitano y ruralidad relativa en el último corte oficial.',
      detailGridTitle: 'Matriz territorial de concentración',
      detailGridCopy: 'Cada fila resume cuánta población vive hoy en municipios grandes, cuánta sigue en los pequeños y cómo ha cambiado desde el inicio de la serie.',
      detailRankingTitle: 'Territorios más urbanos',
      detailRankingCopy: 'El ranking ordena por concentración en municipios de más de 100.000 habitantes.',
      axisTitle: 'Ejes de concentración',
      axisSummary: 'Estos ejes ayudan a separar metropolización, equilibrio intermedio y persistencia rural dentro del mapa territorial.',
      axisRankingTitle: 'Mayor urbanización reciente',
      axisRankingCopy: 'Territorios que más aumentan el peso de los municipios grandes desde 2021.',
      axisCardsTitle: 'Claves censales',
      axisCardsCopy: 'Lecturas rápidas para seguir concentración urbana, dispersión y equilibrio relativo frente al promedio nacional.',
      methodSummary: 'La pieza usa exclusivamente la tabla oficial del INE sobre población por tamaño del municipio y no fuerza histórico largo cuando la serie aún no lo ofrece.'
    },
    sources: [
      {
        label: 'Población por tamaño del municipio',
        title: 'DATOS_TABLA/68202',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/68202'
      }
    ]
  },
  'demography-events-dashboard': {
    id: 'demography-events-dashboard',
    label: 'Fenómenos demográficos',
    coverageCopy: 'Indicadores territoriales de crecimiento, saldo vegetativo, migración exterior y nacidos por cada 1000 defunciones.',
    resolutionCopy: 'La lectura cruza dinámica total y componentes demográficos para detectar dónde el crecimiento se sostiene por migración, dónde pesa más el saldo natural y cómo cambia el patrón a 5, 10 y 15 años.',
    viewCopy: {
      signalsSummary: 'Señales automáticas sobre crecimiento, saldo vegetativo y migración exterior para detectar tensiones demográficas menos evidentes que un solo indicador aislado.',
      insightsCopy: 'Lectura narrativa del patrón dominante: crecimiento apoyado en migración, deterioro natural y diferencias fuertes entre territorios.',
      patternsCopy: 'Tarjetas de apoyo para seguir compensación migratoria, debilidad natural y rebotes de largo plazo.',
      comparisonSummary: 'La comparativa coloca el último dato frente a 5, 10 y 15 años atrás y deja ver qué parte del cambio reciente es compatible con un deterioro natural persistente.',
      trendTitle: 'Trayectoria demográfica de España',
      trendCopy: 'La serie principal enfrenta crecimiento total, saldo vegetativo y saldo de migración con el extranjero sobre la misma escala por mil habitantes.',
      extremesTitle: 'Tensiones y desacoples',
      extremesCopy: 'Aquí aparecen los territorios con mejor crecimiento, peor saldo natural y mayor apoyo migratorio relativo.',
      detailTitle: 'Territorio',
      detailSummary: 'La matriz territorial resume crecimiento actual, saldo natural, migración exterior y la relación entre nacimientos y defunciones.',
      detailGridTitle: 'Matriz territorial demográfica',
      detailGridCopy: 'Cada fila resume el pulso demográfico actual y cuánto cambia frente a 15 años atrás cuando la serie lo permite.',
      detailRankingTitle: 'Territorios con mayor crecimiento actual',
      detailRankingCopy: 'El ranking ordena por crecimiento demográfico actual para separar expansión, estancamiento y retroceso.',
      axisTitle: 'Compensación migratoria',
      axisSummary: 'Estos ejes ayudan a ver dónde la migración exterior compensa el desgaste natural y dónde ni siquiera eso basta para sostener la dinámica.',
      axisRankingTitle: 'Mayor compensación migratoria',
      axisRankingCopy: 'Territorios donde el saldo migratorio exterior más supera al déficit vegetativo actual.',
      axisCardsTitle: 'Claves demográficas',
      axisCardsCopy: 'Lecturas rápidas para seguir dependencia migratoria, equilibrio natural y rebotes o deterioros de largo plazo.',
      methodSummary: 'El submódulo usa únicamente indicadores oficiales del INE y presenta relaciones descriptivas entre componentes demográficos, no inferencias causales.'
    },
    sources: [
      {
        label: 'Crecimiento de la población',
        title: 'DATOS_TABLA/5225',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/5225'
      },
      {
        label: 'Saldo vegetativo',
        title: 'DATOS_TABLA/1450',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/1450'
      },
      {
        label: 'Saldo de migración con el extranjero 2008-2020',
        title: 'DATOS_TABLA/5228',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/5228'
      },
      {
        label: 'Saldo de migración con el extranjero 2021-2024',
        title: 'DATOS_TABLA/61770',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/61770'
      },
      {
        label: 'Nacidos por cada 1000 defunciones',
        title: 'DATOS_TABLA/1728',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/1728'
      }
    ]
  }
};

export function getDemographyProfile(profileId) {
  return DEMOGRAPHY_PROFILES[profileId] ?? null;
}
