export const LABOR_PROFILES = {
  'labor-activity-dashboard': {
    id: 'labor-activity-dashboard',
    label: 'Actividad, ocupación y paro',
    coverageCopy: '19 territorios y serie trimestral EPA 2002T1-2025T4 para actividad, empleo y paro en población total.',
    resolutionCopy: 'La lectura compara el mismo trimestre con hace 5, 10 y 15 años para detectar tensiones donde sube la participación pero no mejora el empleo al mismo ritmo.',
    viewCopy: {
      signalsSummary: 'Señales automáticas sobre actividad, empleo y paro para detectar territorios que lideran, convergen o siguen tensionados pese a mejorar.',
      insightsCopy: 'Lectura narrativa del patrón dominante: quién crea más empleo relativo, dónde cae más el paro y en qué territorios la alta actividad sigue conviviendo con tensión laboral.',
      patternsCopy: 'Tarjetas de apoyo para seguir convergencia, desacoples entre participación y ocupación y mejoras acumuladas difíciles de ver a simple vista.',
      comparisonSummary: 'La comparativa usa el mismo trimestre de la EPA frente a 5, 10 y 15 años para no mezclar estacionalidad con cambio estructural.',
      trendTitle: 'Trayectoria EPA en España',
      trendCopy: 'La serie principal alinea actividad, empleo y paro nacionales para ver cómo se mueve el mercado laboral como sistema.',
      extremesTitle: 'Picos y rarezas',
      extremesCopy: 'Aquí aparecen territorios con mejores niveles actuales, mayores mejoras acumuladas y tensiones persistentes fuera del patrón medio.',
      detailTitle: 'Territorio',
      detailSummary: 'La matriz territorial resume nivel actual de empleo y paro, participación laboral y cambio frente a 5 y 15 años.',
      detailGridTitle: 'Matriz territorial laboral',
      detailGridCopy: 'Cada fila resume actividad, empleo, paro y cuánto mejora o empeora respecto al mismo trimestre de años anteriores.',
      detailRankingTitle: 'Territorios con mayor empleo actual',
      detailRankingCopy: 'El ranking ordena por tasa de empleo para separar buen nivel actual de simple recuperación parcial.',
      axisTitle: 'Tensión y convergencia',
      axisSummary: 'Estos ejes condensan dónde cae más el paro, dónde mejora más el empleo y dónde la tensión laboral sigue siendo alta.',
      axisRankingTitle: 'Mayor mejora del empleo a 15 años',
      axisRankingCopy: 'Ranking territorial por avance de la tasa de empleo frente al mismo trimestre de hace 15 años.',
      axisCardsTitle: 'Claves del mercado laboral',
      axisCardsCopy: 'Lecturas rápidas para seguir tensión persistente, territorios que convergen y comunidades donde la mejora es más sólida.',
      methodSummary: 'El submódulo usa exclusivamente tablas oficiales EPA del INE y presenta relaciones descriptivas entre actividad, empleo y paro.'
    },
    sources: [
      {
        label: 'EPA · Tasas de actividad por CCAA',
        title: 'DATOS_TABLA/65296',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/65296'
      },
      {
        label: 'EPA · Tasas de empleo por CCAA',
        title: 'DATOS_TABLA/65305',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/65305'
      },
      {
        label: 'EPA · Tasas de paro por CCAA',
        title: 'DATOS_TABLA/65334',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/65334'
      }
    ]
  },
  'labor-costs-dashboard': {
    id: 'labor-costs-dashboard',
    label: 'Salarios y costes laborales',
    coverageCopy: '17 territorios autonómicos y serie trimestral 2008T1-2025T4 de coste laboral por trabajador y coste laboral total por hora.',
    resolutionCopy: 'La lectura compara el mismo trimestre con hace 5, 10 y 15 años para separar encarecimiento estructural, presión salarial y primas territoriales del coste laboral.',
    viewCopy: {
      signalsSummary: 'Señales automáticas sobre coste laboral total, coste salarial y coste por hora para detectar presión, primas territoriales y cambios de estructura.',
      insightsCopy: 'Lectura narrativa del patrón dominante: dónde cuesta más emplear, qué territorios aceleran más y dónde el coste horario se separa del coste por trabajador.',
      patternsCopy: 'Tarjetas de apoyo para seguir peso salarial, otros costes y cambios de intensidad menos obvios a simple vista.',
      comparisonSummary: 'La comparativa usa el mismo trimestre frente a 5, 10 y 15 años y añade la cuota salarial dentro del coste total para distinguir qué parte está empujando más.',
      trendTitle: 'Trayectoria indexada de costes en España',
      trendCopy: 'La serie principal normaliza coste total, coste salarial y coste por hora para ver si el encarecimiento viene por volumen salarial o por intensidad horaria.',
      extremesTitle: 'Primas y rarezas',
      extremesCopy: 'Aquí aparecen los territorios más caros, los más intensos por hora y las desviaciones más fuertes frente al patrón común del INE.',
      detailTitle: 'Territorio',
      detailSummary: 'La matriz territorial resume coste total, coste por hora, peso salarial y cambio acumulado frente al mismo trimestre de años anteriores.',
      detailGridTitle: 'Matriz territorial de costes',
      detailGridCopy: 'Cada fila resume nivel actual, intensidad horaria y cuánto del coste total se concentra en salario puro.',
      detailRankingTitle: 'Territorios con mayor coste por trabajador',
      detailRankingCopy: 'El ranking ordena por coste total por trabajador para distinguir liderazgo estructural y aceleraciones recientes.',
      axisTitle: 'Hora, salario y estructura',
      axisSummary: 'Estos ejes ayudan a ver dónde pesa más el coste por hora y dónde la composición salarial o no salarial se aparta del patrón medio.',
      axisRankingTitle: 'Territorios con mayor coste por hora',
      axisRankingCopy: 'Ranking territorial del coste laboral total por hora en el último trimestre disponible.',
      axisCardsTitle: 'Claves salariales',
      axisCardsCopy: 'Lecturas rápidas para seguir presión salarial, intensidad horaria y territorios donde el coste no salarial pesa más.',
      methodSummary: 'La pieza usa únicamente la Encuesta Trimestral de Coste Laboral del INE y describe patrones, no relaciones causales.'
    },
    sources: [
      {
        label: 'ETCL · Coste laboral por trabajador',
        title: 'DATOS_TABLA/6061',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/6061'
      },
      {
        label: 'ETCL · Coste laboral por hora efectiva',
        title: 'DATOS_TABLA/6062',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/6062'
      }
    ]
  },
  'labor-disability-dashboard': {
    id: 'labor-disability-dashboard',
    label: 'Discapacidad y mercado laboral',
    coverageCopy: '18 unidades territoriales con Ceuta y Melilla agrupadas y serie anual 2021-2024 para prevalencia y actividad, complementada con tasas nacionales de actividad, empleo y paro por discapacidad.',
    resolutionCopy: 'La pieza marca explícitamente como no disponible toda comparación a 5, 10 y 15 años cuando el histórico oficial no llega y centra la lectura en brechas estructurales actuales.',
    viewCopy: {
      signalsSummary: 'Señales automáticas sobre prevalencia, actividad y empleo en discapacidad para detectar brechas laborales persistentes y territorios especialmente tensionados.',
      insightsCopy: 'Lectura narrativa del patrón dominante: tamaño relativo de la población con discapacidad, brecha de actividad frente al resto y ritmo reciente del empleo y el paro.',
      patternsCopy: 'Tarjetas de apoyo para seguir brechas por sexo y tipo de área, además de los territorios con más prevalencia o más distancia laboral.',
      comparisonSummary: 'La serie oficial aquí arranca en 2021. El módulo compara el último corte con el inicio disponible y deja 5, 10 y 15 años como n/d cuando corresponde.',
      trendTitle: 'Tasas nacionales en discapacidad',
      trendCopy: 'La serie principal sigue actividad, empleo y paro de las personas con discapacidad en España desde 2021.',
      extremesTitle: 'Brechas y rarezas',
      extremesCopy: 'Aquí se destacan los territorios con mayor prevalencia o mayor distancia de actividad y los bloques nacionales donde la brecha sigue siendo más dura.',
      detailTitle: 'Territorio',
      detailSummary: 'La matriz territorial cruza prevalencia y actividad para ver dónde la presencia de discapacidad es más alta y dónde el mercado laboral absorbe peor.',
      detailGridTitle: 'Matriz territorial de discapacidad',
      detailGridCopy: 'Cada fila resume prevalencia, actividad de las personas con discapacidad, brecha frente al resto y cambio desde el inicio de la serie.',
      detailRankingTitle: 'Territorios con mayor prevalencia',
      detailRankingCopy: 'El ranking ordena por cuota territorial de población con discapacidad en 2024.',
      axisTitle: 'Brecha laboral',
      axisSummary: 'Estos ejes condensan las diferencias por tipo de área y por sexo para no reducir la pieza a una sola lectura territorial.',
      axisRankingTitle: 'Empleo por tipo de área',
      axisRankingCopy: 'Ranking de tasas de empleo de las personas con discapacidad según densidad del área en el último dato disponible.',
      axisCardsTitle: 'Claves de discapacidad',
      axisCardsCopy: 'Lecturas rápidas para seguir brechas de empleo y paro, y diferencias entre hombres y mujeres con discapacidad.',
      methodSummary: 'El submódulo usa solo tablas oficiales del INE sobre empleo de las personas con discapacidad y señala expresamente los límites del histórico.'
    },
    sources: [
      {
        label: 'Relación con la actividad por CCAA',
        title: 'DATOS_TABLA/71961',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/71961'
      },
      {
        label: 'Prevalencia de la discapacidad por CCAA',
        title: 'DATOS_TABLA/71955',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/71955'
      },
      {
        label: 'Tasas de actividad, empleo y paro por sexo',
        title: 'DATOS_TABLA/71965',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/71965'
      },
      {
        label: 'Tasas por tipo de municipio',
        title: 'DATOS_TABLA/71967',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/71967'
      }
    ]
  },
  'labor-other-dashboard': {
    id: 'labor-other-dashboard',
    label: 'Otras operaciones de mercado laboral',
    coverageCopy: '17 territorios autonómicos y serie trimestral 2008T1-2025T4 del coste por hora extraordinaria por comunidad autónoma.',
    resolutionCopy: 'La lectura compara el mismo trimestre con hace 5, 10 y 15 años para detectar primas territoriales de la hora extra, rebotes y rarezas persistentes.',
    viewCopy: {
      signalsSummary: 'Señales automáticas sobre coste por hora extraordinaria para detectar territorios con mayor prima, giros bruscos y diferencias persistentes.',
      insightsCopy: 'Lectura narrativa del patrón dominante: dónde la hora extra es más cara, qué territorios se recalientan y cuáles se mantienen lejos del promedio nacional.',
      patternsCopy: 'Tarjetas de apoyo para seguir volatilidad, rebotes y primas relativas frente a España.',
      comparisonSummary: 'La comparativa usa el mismo trimestre frente a 5, 10 y 15 años para leer bien la prima de la hora extra sin mezclar estacionalidad.',
      trendTitle: 'Trayectoria de la hora extraordinaria',
      trendCopy: 'La serie principal sigue España y los territorios más caros y más baratos del último corte para ver convergencias o aperturas de brecha.',
      extremesTitle: 'Picos y rarezas',
      extremesCopy: 'Aquí aparecen las primas territoriales más altas, los rebotes más intensos y los territorios más estables o más volátiles.',
      detailTitle: 'Territorio',
      detailSummary: 'La matriz territorial resume coste actual, distancia frente a España y cambio frente a 5, 10 y 15 años.',
      detailGridTitle: 'Matriz territorial de hora extra',
      detailGridCopy: 'Cada fila resume la prima actual de la hora extraordinaria y su cambio frente a referencias históricas homogéneas.',
      detailRankingTitle: 'Territorios con hora extra más cara',
      detailRankingCopy: 'El ranking ordena por coste actual por hora extraordinaria para separar prima estructural de repunte puntual.',
      axisTitle: 'Prima y rebote',
      axisSummary: 'Estos ejes ayudan a ver dónde la hora extra se encarece más frente al pasado y dónde persiste un coste relativamente contenido.',
      axisRankingTitle: 'Mayor rebote a 15 años',
      axisRankingCopy: 'Ranking territorial por aumento del coste por hora extraordinaria frente al mismo trimestre de hace 15 años.',
      axisCardsTitle: 'Claves de otras operaciones',
      axisCardsCopy: 'Lecturas rápidas para seguir primas relativas, volatilidad y territorios donde la señal es más estable o más extrema.',
      methodSummary: 'La pieza usa exclusivamente la tabla oficial del INE sobre coste por hora extraordinaria por comunidad autónoma.'
    },
    sources: [
      {
        label: 'Coste por hora extraordinaria por CCAA',
        title: 'DATOS_TABLA/6058',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/6058'
      }
    ]
  }
};

export function getLaborProfile(profileId) {
  return LABOR_PROFILES[profileId] ?? null;
}
