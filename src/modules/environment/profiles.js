export const ENVIRONMENT_PROFILES = {
  'agriculture-dashboard': {
    id: 'agriculture-dashboard',
    label: 'Agricultura',
    latestPeriodLabel: 'Censo Agrario 2020',
    coverageCopy: '19 territorios y métricas estructurales del Censo Agrario 2020 sobre explotaciones con SAU de cultivos herbáceos y barbechos.',
    resolutionCopy: 'La lectura usa una foto estructural oficial del Censo Agrario 2020 para detectar concentración, fragmentación y tamaño medio de explotación por territorio.',
    viewCopy: {
      signalsSummary: 'Señales calculadas sobre la foto estructural agraria disponible para detectar concentración de superficie y contraste entre número de explotaciones y tamaño medio.',
      insightsCopy: 'Resumen narrativo del patrón agrario dominante y de los territorios que más se apartan de la estructura media.',
      patternsCopy: 'Tarjetas de apoyo para seguir concentración, fragmentación y diferencias entre peso territorial y tamaño medio de explotación.',
      comparisonSummary: 'En agricultura la lectura es estructural: no se fuerza una serie larga cuando la operación publicada es una foto censal.',
      trendTitle: 'Mapa estructural',
      trendCopy: 'La nube de puntos separa territorios con muchas explotaciones pequeñas de los que concentran más superficie por explotación.',
      extremesTitle: 'Outliers estructurales',
      extremesCopy: 'Aquí se distinguen los territorios que combinan mucho peso superficial con pocas explotaciones o, al revés, mucha fragmentación.',
      detailTitle: 'Territorio',
      detailSummary: 'La matriz territorial deja ver dónde se concentra la tierra y dónde domina una estructura agraria más fragmentada.',
      detailGridTitle: 'Matriz territorial agraria',
      detailGridCopy: 'Cada fila resume explotaciones, superficie, tamaño medio y desequilibrio entre peso en superficie y peso en explotaciones.',
      detailRankingTitle: 'Territorios con mayor tamaño medio',
      detailRankingCopy: 'El ranking ordena por hectáreas medias por explotación para separar tamaño estructural de simple volumen de explotaciones.',
      axisTitle: 'Concentración',
      axisSummary: 'Estos ejes muestran qué territorios pesan más en el mapa agrario y cuáles aparecen más fragmentados.',
      axisRankingTitle: 'Peso superficial',
      axisRankingCopy: 'Territorios con mayor cuota sobre la superficie agraria agregada del conjunto observado.',
      axisCardsTitle: 'Claves agrarias',
      axisCardsCopy: 'Lecturas rápidas para seguir concentración, fragmentación y desequilibrios estructurales del submódulo.',
      methodSummary: 'La primera versión de agricultura trabaja con una foto estructural oficial del Censo Agrario 2020 y no inventa histórico donde la propia operación no lo ofrece.'
    },
    sources: [
      {
        label: 'Agricultura',
        title: 'DATOS_TABLA/75472',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/75472?tip=AM'
      }
    ]
  },
  'water-dashboard': {
    id: 'water-dashboard',
    label: 'Agua',
    latestPeriodLabel: 'Último año disponible',
    coverageCopy: '19 territorios y principales indicadores de abastecimiento, distribución y pérdidas reales del agua.',
    resolutionCopy: 'La página cruza pérdidas reales, agua no registrada y agua distribuida a hogares para detectar territorios con más ineficiencia o mejora.',
    viewCopy: {
      signalsSummary: 'Señales automáticas sobre pérdidas reales, agua no registrada y distribución a hogares para detectar ineficiencias difíciles de ver a simple vista.',
      insightsCopy: 'Resumen narrativo del patrón dominante del agua urbana y de los territorios que más se separan de la media.',
      patternsCopy: 'Tarjetas de apoyo para seguir pérdidas, mejoras y contrastes entre abastecimiento total y agua realmente distribuida.',
      comparisonSummary: 'La comparación se ancla en el último año publicado y busca referencias históricas cercanas cuando la serie es bienal.',
      trendTitle: 'Pérdidas reales',
      trendCopy: 'La trayectoria principal enfrenta el porcentaje nacional de pérdidas reales con el territorio que hoy muestra más presión.',
      extremesTitle: 'Rarezas del ciclo del agua',
      extremesCopy: 'Territorios que más se desvían de su patrón propio en pérdidas reales o que muestran mejoras poco habituales.',
      detailTitle: 'Territorio',
      detailSummary: 'La matriz territorial resume dónde se concentran hoy las pérdidas y cómo se comparan con el agua no registrada y el agua distribuida a hogares.',
      detailGridTitle: 'Matriz territorial del agua',
      detailGridCopy: 'Cada fila resume pérdidas reales, agua no registrada, distribución a hogares y desvío frente al patrón histórico del propio territorio.',
      detailRankingTitle: 'Territorios con más pérdidas',
      detailRankingCopy: 'Ordenación de las comunidades y ciudades autónomas con mayor porcentaje de pérdidas reales en el último dato disponible.',
      axisTitle: 'Indicadores',
      axisSummary: 'Aquí se separa el volumen total del agua de la parte que realmente llega a hogares y de la que se pierde o no queda registrada.',
      axisRankingTitle: 'Distribución a hogares',
      axisRankingCopy: 'Territorios con mayores valores del indicador de agua registrada y distribuida a los hogares.',
      axisCardsTitle: 'Claves del agua',
      axisCardsCopy: 'Lecturas rápidas para seguir fugas, mejoras y tensiones de abastecimiento dentro del submódulo.',
      methodSummary: 'El módulo usa únicamente los indicadores oficiales del INE de suministro y pérdidas reales, y marca explícitamente cuándo las referencias largas son aproximadas por la propia periodicidad de la serie.'
    },
    sources: [
      {
        label: 'Agua',
        title: 'DATOS_TABLA/53454',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/53454?tip=AM'
      }
    ]
  },
  'waste-dashboard': {
    id: 'waste-dashboard',
    label: 'Residuos y Protección ambiental',
    latestPeriodLabel: 'Último año disponible',
    coverageCopy: '19 territorios, tipos de residuo y serie anual de recogida municipal para separar volumen y recogida separada.',
    resolutionCopy: 'La lectura cruza el total recogido y la recogida separada para detectar territorios con más presión de residuos y menor capacidad de separación.',
    viewCopy: {
      signalsSummary: 'Señales automáticas sobre volumen total de residuos y peso de la recogida separada para detectar patrones territoriales menos obvios.',
      insightsCopy: 'Resumen narrativo del patrón principal del módulo: dónde pesa más el residuo total y dónde la separación gana o se queda atrás.',
      patternsCopy: 'Tarjetas de apoyo para seguir mejoras en separación, dependencia del residuo mezclado y corrientes fuera de patrón.',
      comparisonSummary: 'La comparación combina el total recogido y la cuota de recogida separada para no confundir tamaño absoluto con calidad de separación.',
      trendTitle: 'Volumen nacional',
      trendCopy: 'La trayectoria principal enfrenta la evolución nacional del total de residuos y de la recogida separada comparable.',
      extremesTitle: 'Picos y rarezas de residuos',
      extremesCopy: 'Aquí se ve qué territorios o tipos de residuo se apartan más de su comportamiento habitual.',
      detailTitle: 'Territorio',
      detailSummary: 'La matriz territorial resume el total recogido, la cuota de separación y su cambio frente a años anteriores.',
      detailGridTitle: 'Matriz territorial de residuos',
      detailGridCopy: 'Cada fila resume el volumen total, la recogida separada, la cuota separada y la desviación del territorio frente a su propio patrón.',
      detailRankingTitle: 'Mayor cuota separada',
      detailRankingCopy: 'Territorios mejor posicionados en peso de la recogida separada comparable sobre el total observado.',
      axisTitle: 'Corrientes de residuo',
      axisSummary: 'El detalle por tipo ayuda a ver qué flujos siguen pesando más y cuáles están creciendo o cayendo con mayor intensidad.',
      axisRankingTitle: 'Tipos más voluminosos',
      axisRankingCopy: 'Ranking nacional de las corrientes de residuo con mayor peso en el último año disponible.',
      axisCardsTitle: 'Claves de residuos',
      axisCardsCopy: 'Lecturas rápidas para seguir separación, dependencia del mezclado y movimientos poco visibles del agregado.',
      methodSummary: 'La pieza usa solo la serie oficial de recogida de residuos municipales del INE y separa explícitamente el volumen total de la capacidad de recogida separada.'
    },
    sources: [
      {
        label: 'Residuos',
        title: 'DATOS_TABLA/67547',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/67547?tip=AM'
      }
    ]
  },
  'environmental-accounts-dashboard': {
    id: 'environmental-accounts-dashboard',
    label: 'Cuentas ambientales',
    latestPeriodLabel: 'Último año disponible',
    coverageCopy: 'Clases de impuesto y ramas de actividad para leer la presión ambiental agregada y su reparto sectorial.',
    resolutionCopy: 'La página trabaja con la cuenta de impuestos ambientales del INE para detectar cambios de peso entre energía, transporte y contaminación, y qué sectores cargan más presión.',
    viewCopy: {
      signalsSummary: 'Señales automáticas sobre impuestos ambientales para separar el tamaño agregado del reparto por clase de impuesto y por sector económico.',
      insightsCopy: 'Resumen narrativo del patrón fiscal ambiental dominante y de los sectores donde la presión se acelera más.',
      patternsCopy: 'Tarjetas de apoyo para seguir qué parte del total viene de energía, transporte o contaminación y recursos.',
      comparisonSummary: 'La comparación se apoya en la serie anual de la cuenta de impuestos ambientales y en la jerarquía interna de clases y sectores.',
      trendTitle: 'Clases de impuesto',
      trendCopy: 'La trayectoria principal pone en paralelo el total y las tres clases que estructuran el reparto fiscal ambiental.',
      extremesTitle: 'Sectores fuera de patrón',
      extremesCopy: 'Aquí se señalan las ramas que más se alejan de su trayectoria media o que más intensifican su carga ambiental.',
      detailTitle: 'Sectores',
      detailSummary: 'La matriz sectorial permite ver quién soporta más carga ambiental y cómo cambia frente a sus referencias históricas.',
      detailGridTitle: 'Matriz sectorial',
      detailGridCopy: 'Cada fila resume el peso actual del sector, su variación frente a referencias históricas y su cuota sobre el total agregado.',
      detailRankingTitle: 'Sectores con mayor carga',
      detailRankingCopy: 'Ordenación de las ramas con mayor volumen actual de impuestos ambientales.',
      axisTitle: 'Clases fiscales',
      axisSummary: 'Este bloque separa energía, transporte y contaminación para ver qué palanca explica mejor el cambio agregado.',
      axisRankingTitle: 'Clases líderes',
      axisRankingCopy: 'Ranking actual de las clases de impuesto ambiental con mayor peso dentro del total.',
      axisCardsTitle: 'Claves de cuentas',
      axisCardsCopy: 'Lecturas rápidas para seguir cambios de composición dentro del agregado ambiental.',
      methodSummary: 'El módulo usa la cuenta oficial de impuestos ambientales del INE y mantiene la lectura en plano descriptivo, no causal.'
    },
    sources: [
      {
        label: 'Cuentas ambientales',
        title: 'DATOS_TABLA/53476',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/53476?tip=AM'
      }
    ]
  },
  'other-environment-dashboard': {
    id: 'other-environment-dashboard',
    label: 'Otras operaciones medioambientales',
    latestPeriodLabel: 'Último año disponible',
    coverageCopy: '19 territorios, ámbitos de protección ambiental e inversión industrial total en la serie oficial del INE.',
    resolutionCopy: 'La lectura cruza la inversión total en protección ambiental con sus ámbitos internos para detectar qué territorios y qué focos concentran más esfuerzo.',
    viewCopy: {
      signalsSummary: 'Señales automáticas sobre inversión ambiental industrial para detectar territorios y ámbitos donde el esfuerzo se acelera más.',
      insightsCopy: 'Resumen narrativo del patrón principal de inversión ambiental y de los territorios más alejados de su referencia media.',
      patternsCopy: 'Tarjetas de apoyo para seguir cambios de intensidad, focos temáticos y desacoples territoriales.',
      comparisonSummary: 'La comparación usa la inversión total y los principales ámbitos ambientales para situar el último dato frente a la propia trayectoria de la operación.',
      trendTitle: 'Inversión total',
      trendCopy: 'La trayectoria principal enfrenta el total nacional con el ámbito que hoy más pesa dentro del bloque.',
      extremesTitle: 'Territorios y ámbitos fuera de patrón',
      extremesCopy: 'Aquí se distinguen el puro tamaño de la inversión y los cambios más raros frente a la historia disponible.',
      detailTitle: 'Territorio',
      detailSummary: 'La matriz territorial resume inversión total, cambios frente a 5, 10 y 15 años y peso de los ámbitos más relevantes.',
      detailGridTitle: 'Matriz territorial ambiental',
      detailGridCopy: 'Cada fila resume inversión total, variación frente a referencias históricas y señales de concentración temática.',
      detailRankingTitle: 'Territorios con mayor inversión',
      detailRankingCopy: 'Ordenación por inversión ambiental total observada en el último año disponible.',
      axisTitle: 'Ámbitos de protección',
      axisSummary: 'El detalle por ámbito muestra si el esfuerzo se concentra en aire y clima, biodiversidad, residuos u otras actividades ambientales.',
      axisRankingTitle: 'Ámbitos líderes',
      axisRankingCopy: 'Ranking nacional de ámbitos medioambientales por volumen de inversión en el último corte.',
      axisCardsTitle: 'Claves medioambientales',
      axisCardsCopy: 'Lecturas rápidas para seguir ámbitos dominantes y crecimientos menos evidentes.',
      methodSummary: 'La primera versión filtra la tabla oficial del INE a inversión total y total de actividades para no mezclar sectores y tipos de inversión incompatibles.'
    },
    sources: [
      {
        label: 'Otras operaciones',
        title: 'DATOS_TABLA/71706',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/71706?tip=AM'
      }
    ]
  }
};

export function getEnvironmentProfile(profileId) {
  return ENVIRONMENT_PROFILES[profileId] ?? null;
}
