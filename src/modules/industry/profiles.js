export const INDUSTRY_PROFILES = {
  'industry-energy-dashboard': {
    id: 'industry-energy-dashboard',
    label: 'Industria y energía',
    coverageCopy: '17 territorios autonómicos más España y serie anual 1975-2023 del IPRI por destino de los bienes, con foco en total industria, energía y total sin energía.',
    resolutionCopy: 'La lectura compara el último corte con hace 5, 10 y 15 años para separar rebotes reales, arrastre energético y brechas territoriales persistentes.',
    viewCopy: {
      signalsSummary: 'Señales automáticas sobre producción industrial y energía para detectar territorios que aguantan, se frenan o se desacoplan del pulso nacional.',
      insightsCopy: 'Lectura narrativa del patrón dominante: qué territorios conservan más nivel industrial, dónde pesa más la energía y qué grupos de bienes tiran o frenan.',
      patternsCopy: 'Tarjetas de apoyo para seguir arrastres energéticos, avances acumulados y diferencias difíciles de ver en un listado plano.',
      comparisonSummary: 'La comparativa usa series anuales homogéneas del INE y sitúa el último corte frente a 5, 10 y 15 años atrás sin mezclar bases distintas.',
      trendTitle: 'Trayectoria industrial',
      trendCopy: 'La serie principal enfrenta España con el territorio que más gana a largo plazo y con el que llega más débil al último corte.',
      extremesTitle: 'Picos y rarezas',
      extremesCopy: 'Aquí aparecen los territorios con mayor nivel industrial, mayor arrastre energético y cambios más extremos frente al patrón común.',
      detailTitle: 'Territorio',
      detailSummary: 'La matriz territorial resume nivel industrial actual, cambio reciente, distancia a 15 años y sesgo entre energía y resto de la industria.',
      detailGridTitle: 'Matriz territorial industrial',
      detailGridCopy: 'Cada fila resume el nivel actual, la variación anual y cuánto separa a la energía del pulso del resto de ramas industriales.',
      detailRankingTitle: 'Territorios con mayor nivel industrial',
      detailRankingCopy: 'El ranking ordena por índice actual para separar liderazgo estructural de simple rebote coyuntural.',
      axisTitle: 'Destinos y energía',
      axisSummary: 'Estos ejes condensan qué grupos de bienes sostienen mejor el nivel industrial y dónde la energía amplifica o hunde la señal.',
      axisRankingTitle: 'Grupos con mayor nivel actual',
      axisRankingCopy: 'Ranking nacional de grupos industriales por índice actual, acompañado de su variación anual más reciente.',
      axisCardsTitle: 'Claves industriales',
      axisCardsCopy: 'Lecturas rápidas para seguir motor nacional, freno principal y territorios más expuestos al arrastre energético.',
      methodSummary: 'El submódulo usa solo la tabla oficial del IPRI por comunidad autónoma y describe patrones, no relaciones causales.'
    },
    sources: [
      {
        label: 'IPRI por comunidad autónoma y destino económico',
        title: 'DATOS_TABLA/73710',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/73710'
      }
    ]
  },
  'construction-housing-dashboard': {
    id: 'construction-housing-dashboard',
    label: 'Construcción y vivienda',
    coverageCopy: '19 territorios con serie trimestral 2007T1-2025T3 del IPV y serie anual 2007-2025 de compraventas de vivienda.',
    resolutionCopy: 'La lectura compara el precio actual con hace 5, 10 y 15 años y lo cruza con el ritmo de compraventas para separar calor de precio y calor de mercado.',
    viewCopy: {
      signalsSummary: 'Señales automáticas sobre precios y compraventas para detectar territorios donde sube el precio, donde vuelve el volumen y donde ambas curvas se desacoplan.',
      insightsCopy: 'Lectura narrativa del patrón dominante: quién lidera el encarecimiento, dónde las ventas aceleran más y qué mercados combinan tensión con poca oferta nueva.',
      patternsCopy: 'Tarjetas de apoyo para seguir divergencias entre precio y volumen, peso de la vivienda nueva y trayectorias a medio plazo.',
      comparisonSummary: 'La pieza combina el índice trimestral de precios de vivienda con la serie anual de compraventas para mantener comparativas homogéneas en cada eje.',
      trendTitle: 'Trayectoria del precio de vivienda',
      trendCopy: 'La serie principal sigue el índice general de vivienda en España y en los territorios que hoy se recalientan o se enfrían relativamente más.',
      extremesTitle: 'Precio, volumen y desacople',
      extremesCopy: 'Aquí se distinguen los territorios con mayor crecimiento de precios, mayor pulso de ventas y mayor divergencia entre ambas variables.',
      detailTitle: 'Territorio',
      detailSummary: 'La matriz territorial resume precio actual, crecimiento interanual, compraventas, ritmo de mercado y peso de la vivienda nueva.',
      detailGridTitle: 'Matriz territorial de vivienda',
      detailGridCopy: 'Cada fila cruza precio, volumen y composición del mercado para detectar territorios caros, calientes o simplemente muy activos.',
      detailRankingTitle: 'Territorios con mayor índice de vivienda',
      detailRankingCopy: 'El ranking ordena por nivel actual del índice general y añade la intensidad de ventas para evitar lecturas incompletas.',
      axisTitle: 'Oferta nueva y divergencias',
      axisSummary: 'Estos ejes ayudan a ver dónde pesa más la vivienda nueva y dónde precios y compraventas avanzan a distinta velocidad.',
      axisRankingTitle: 'Mayor peso de vivienda nueva',
      axisRankingCopy: 'Ranking territorial según la cuota de compraventas de vivienda nueva sobre el total anual observado.',
      axisCardsTitle: 'Claves de construcción y vivienda',
      axisCardsCopy: 'Lecturas rápidas para seguir presión sobre precios, calor de mercado y diferencias entre vivienda nueva y usada.',
      methodSummary: 'El submódulo usa exclusivamente las tablas oficiales del INE para describir patrones territoriales de precio y compraventa.'
    },
    sources: [
      {
        label: 'Índice de precios de vivienda por CCAA',
        title: 'DATOS_TABLA/78920',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/78920'
      },
      {
        label: 'Compraventa de viviendas por CCAA',
        title: 'DATOS_TABLA/6155',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/6155'
      }
    ]
  }
};

export function getIndustryProfile(profileId) {
  return INDUSTRY_PROFILES[profileId] ?? null;
}
