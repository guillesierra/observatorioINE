export const ECONOMY_PROFILES = {
  'economy-accounts-dashboard': {
    id: 'economy-accounts-dashboard',
    label: 'Cuentas económicas',
    coverageCopy: '19 territorios y series anuales 2000-2024 del PIB real y del empleo por ramas de actividad.',
    resolutionCopy: 'La lectura detecta territorios que aceleran, se frenan o desacoplan producción y empleo, comparando el presente con hace 5, 10 y 15 años.',
    viewCopy: {
      signalsSummary: 'Señales automáticas sobre PIB y empleo territorial para detectar rebotes fuertes, frenazos y cambios estructurales menos evidentes.',
      insightsCopy: 'Lectura narrativa del patrón dominante: quién acelera más, quién se descuelga y dónde la producción y el empleo se mueven de forma desigual.',
      patternsCopy: 'Tarjetas de apoyo para seguir motores sectoriales, dispersión territorial y desacoples acumulados.',
      comparisonSummary: 'La comparativa usa series anuales largas del INE y sitúa el último corte frente a 5, 10 y 15 años atrás sin mezclar bases incompatibles.',
      trendTitle: 'Trayectoria del PIB real',
      trendCopy: 'La serie principal enfrenta el promedio territorial con el territorio más expansivo y el más rezagado a largo plazo.',
      extremesTitle: 'Picos y rarezas',
      extremesCopy: 'Aquí aparecen los territorios con mayor aceleración actual, peor ritmo y mayor desacople entre actividad y empleo.',
      detailTitle: 'Territorio',
      detailSummary: 'La matriz territorial resume ritmo actual, nivel acumulado y distancia entre la evolución del PIB y la del empleo.',
      detailGridTitle: 'Matriz territorial económica',
      detailGridCopy: 'Cada fila resume crecimiento reciente, nivel de PIB real, salto a 15 años y si el empleo acompaña o no al avance de la producción.',
      detailRankingTitle: 'Territorios con mayor pulso actual',
      detailRankingCopy: 'El ranking ordena por crecimiento anual del PIB real para separar liderazgo coyuntural de simple tamaño.',
      axisTitle: 'Motores y desacoples',
      axisSummary: 'Estos ejes condensan qué ramas empujan más el mapa actual y dónde el rebote económico ha sido menos intensivo en empleo.',
      axisRankingTitle: 'Ramas con mayor tracción media',
      axisRankingCopy: 'Ranking de ramas por crecimiento medio actual en el conjunto territorial observado.',
      axisCardsTitle: 'Claves de cuentas económicas',
      axisCardsCopy: 'Lecturas rápidas para seguir el motor sectorial dominante, el rezago principal y los desacoples más llamativos.',
      methodSummary: 'El submódulo usa únicamente tablas oficiales del INE y presenta relaciones descriptivas entre producción, ramas y empleo.'
    },
    sources: [
      {
        label: 'PIB y VAB por ramas y territorio',
        title: 'DATOS_TABLA/76924',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/76924'
      },
      {
        label: 'Empleo y remuneración por ramas y territorio',
        title: 'DATOS_TABLA/76925',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/76925'
      }
    ]
  },
  'economy-business-dashboard': {
    id: 'economy-business-dashboard',
    label: 'Empresas',
    coverageCopy: '19 territorios y serie anual 2020-2025 del tejido empresarial por tamaño de asalariados.',
    resolutionCopy: 'La lectura mide atomización, capacidad de escalado y cambio reciente del tejido empresarial dejando explícito cuando no existe histórico a 10 o 15 años.',
    viewCopy: {
      signalsSummary: 'Señales automáticas sobre el número y la estructura empresarial para detectar territorios más atomizados, más escalables o más frágiles.',
      insightsCopy: 'Lectura narrativa del patrón dominante: crecimiento del tejido, peso de los negocios sin asalariados y presencia relativa de empresas medianas y grandes.',
      patternsCopy: 'Tarjetas de apoyo para seguir cambios de composición y distinguir crecimiento total de verdadero crecimiento con empleo.',
      comparisonSummary: 'La serie disponible aquí es corta. El módulo compara el último corte con 2020 y marca 10 y 15 años como no disponibles cuando toca.',
      trendTitle: 'Tejido empresarial indexado',
      trendCopy: 'La trayectoria principal normaliza 2020 = 100 para comparar el avance del tejido total sin que el tamaño absoluto distorsione la lectura.',
      extremesTitle: 'Atomización y escala',
      extremesCopy: 'Aquí aparecen los territorios con mayor peso de negocios sin asalariados, mayor presencia de empresas de 20 o más empleados y mayores giros recientes.',
      detailTitle: 'Territorio',
      detailSummary: 'La matriz territorial resume tamaño, crecimiento reciente y estructura por escalones empresariales.',
      detailGridTitle: 'Matriz territorial de empresas',
      detailGridCopy: 'Cada fila resume el tejido actual, su cambio desde 2020 y la tensión entre atomización y capacidad de escalado.',
      detailRankingTitle: 'Territorios con más empresas',
      detailRankingCopy: 'El ranking ordena por tejido empresarial actual para separar tamaño del sistema y composición relativa.',
      axisTitle: 'Escala empresarial',
      axisSummary: 'Estos ejes ayudan a ver qué tamaños dominan el mapa nacional y en qué territorios la estructura resulta más o menos escalable.',
      axisRankingTitle: 'Tamaños con mayor peso nacional',
      axisRankingCopy: 'Ranking de estratos empresariales por peso dentro del conjunto nacional actual.',
      axisCardsTitle: 'Claves del tejido empresarial',
      axisCardsCopy: 'Lecturas rápidas para seguir atomización, recuperación con empleo y peso de las empresas de mayor tamaño.',
      methodSummary: 'La pieza usa exclusivamente la tabla oficial del DIRCE filtrada a Total CNAE y mantiene la lectura en términos descriptivos.'
    },
    sources: [
      {
        label: 'Empresas por CCAA y estrato de asalariados',
        title: 'DATOS_TABLA/39372?tv=393:23092',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/39372?tv=393:23092'
      }
    ]
  },
  'economy-finance-dashboard': {
    id: 'economy-finance-dashboard',
    label: 'Estadísticas financieras y monetarias',
    coverageCopy: '19 territorios y serie mensual larga de hipotecas sobre vivienda, con número de operaciones e importe medio.',
    resolutionCopy: 'La lectura compara el mes actual con el mismo mes de hace 5, 10 y 15 años para separar volumen, intensidad financiera y rarezas territoriales sin mezclar estacionalidad.',
    viewCopy: {
      signalsSummary: 'Señales automáticas sobre hipotecas de vivienda para detectar repuntes, enfriamientos y diferencias territoriales entre volumen y ticket medio.',
      insightsCopy: 'Lectura narrativa del patrón dominante: dónde se firman más hipotecas, dónde son más caras y qué territorios se separan del pulso nacional.',
      patternsCopy: 'Tarjetas de apoyo para seguir aceleración hipotecaria, intensidad financiera y diferencias menos obvias entre cantidad e importe.',
      comparisonSummary: 'La comparativa toma siempre el mismo mes de referencia frente a 5, 10 y 15 años atrás para evitar que la estacionalidad sesgue la lectura.',
      trendTitle: 'Trayectoria mensual de hipotecas',
      trendCopy: 'La serie principal sigue el número de hipotecas sobre vivienda en España y en los territorios con mayor aceleración y mayor enfriamiento reciente.',
      extremesTitle: 'Volumen y ticket',
      extremesCopy: 'Aquí se distinguen los territorios más calientes por número de operaciones y los más intensos por importe medio.',
      detailTitle: 'Territorio',
      detailSummary: 'La matriz territorial resume operaciones actuales, cambio interanual, cambio a 5 años e importe medio por hipoteca.',
      detailGridTitle: 'Matriz territorial hipotecaria',
      detailGridCopy: 'Cada fila resume el pulso hipotecario actual y cuánto se separa del nivel nacional o de su propio pasado comparable.',
      detailRankingTitle: 'Territorios con más hipotecas',
      detailRankingCopy: 'El ranking ordena por número actual de hipotecas sobre vivienda para separar volumen de intensidad financiera.',
      axisTitle: 'Importe y tensión',
      axisSummary: 'Estos ejes ayudan a ver dónde pesa más el ticket medio y dónde el volumen se mueve con mayor fuerza o debilidad.',
      axisRankingTitle: 'Ticket medio por territorio',
      axisRankingCopy: 'Ranking territorial del importe medio por hipoteca en el último mes disponible.',
      axisCardsTitle: 'Claves financieras',
      axisCardsCopy: 'Lecturas rápidas para seguir intensidad financiera, rebote hipotecario y territorios fuera de patrón.',
      methodSummary: 'La primera versión usa únicamente la serie oficial de hipotecas sobre viviendas del INE y compara meses homogéneos para mantener una lectura limpia.'
    },
    sources: [
      {
        label: 'Hipotecas sobre viviendas por CCAA',
        title: 'DATOS_TABLA/76316?tv=240:12365',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/76316?tv=240:12365'
      }
    ]
  }
};

export function getEconomyProfile(profileId) {
  return ECONOMY_PROFILES[profileId] ?? null;
}
