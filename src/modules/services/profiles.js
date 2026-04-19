export const SERVICES_PROFILES = {
  'services-global-dashboard': {
    id: 'services-global-dashboard',
    label: 'Encuestas globales del sector servicios',
    coverageCopy: '17 territorios autonómicos y serie mensual 2005-2026 de cifra de negocio y personal ocupado en el total servicios.',
    resolutionCopy: 'La lectura compara negocio y empleo del sector servicios frente al mismo mes de hace 5, 10 y 15 años para separar pulso real, estacionalidad y desacoples.',
    viewCopy: {
      signalsSummary: 'Señales automáticas sobre cifra de negocio y personal ocupado para detectar aceleraciones, frenazos y desacoples territoriales dentro del total servicios.',
      insightsCopy: 'Resumen narrativo del patrón dominante: dónde se acelera más la facturación, dónde el empleo acompaña y qué comunidades se apartan del pulso nacional.',
      patternsCopy: 'Tarjetas de apoyo para seguir brechas entre negocio y empleo, intensidad del rebote y territorios que se enfrían más.',
      comparisonSummary: 'La comparación usa el mismo mes frente a 5, 10 y 15 años para no mezclar estacionalidad con cambio estructural dentro de los indicadores del sector servicios del INE.',
      trendTitle: 'Trayectoria mensual de negocio y empleo',
      trendCopy: 'La serie principal sigue las variaciones anuales de España para ver si la tracción del sector servicios se concentra en ventas, en empleo o en ambos a la vez.',
      extremesTitle: 'Picos y rarezas',
      extremesCopy: 'Aquí aparecen los territorios con mayor crecimiento, mayor enfriamiento y mayor desacople entre facturación y ocupación.',
      detailTitle: 'Territorio',
      detailSummary: 'La matriz territorial resume nivel actual, variación anual y avance acumulado de negocio y empleo para localizar dónde el sector mantiene más tracción.',
      detailGridTitle: 'Matriz territorial de servicios',
      detailGridCopy: 'Cada fila cruza crecimiento anual, variación acumulada e intensidad del índice general en negocio y ocupación.',
      detailRankingTitle: 'Territorios con mayor crecimiento de negocio',
      detailRankingCopy: 'El ranking ordena por variación anual de la cifra de negocio para separar territorios que siguen empujando de los que ya pierden ritmo.',
      axisTitle: 'Desacople y tracción',
      axisSummary: 'Estos ejes ayudan a ver dónde la facturación crece muy por encima del empleo, dónde el empleo resiste mejor y dónde el pulso se mueve de forma coordinada.',
      axisRankingTitle: 'Mayores desacoples venta-empleo',
      axisRankingCopy: 'El ranking ordena por distancia absoluta entre la variación anual del negocio y la del empleo en el último corte.',
      axisCardsTitle: 'Claves del sector servicios',
      axisCardsCopy: 'Lecturas rápidas para seguir tensión positiva, enfriamientos y territorios donde ventas y empleo dejan señales divergentes.',
      methodSummary: 'La pieza usa exclusivamente las tablas territoriales de los Indicadores de Actividad del Sector Servicios del INE y mantiene una lectura descriptiva, no causal.'
    },
    sources: [
      {
        label: 'IAS · Cifra de negocio por CCAA',
        title: 'DATOS_TABLA/60294',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/60294'
      },
      {
        label: 'IAS · Personal ocupado por CCAA',
        title: 'DATOS_TABLA/60296',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/60296'
      }
    ]
  },
  'services-commerce-dashboard': {
    id: 'services-commerce-dashboard',
    label: 'Comercio',
    coverageCopy: 'Comunidades y ciudades autónomas con serie mensual reciente de ventas minoristas y empleo comercial en el índice general del comercio al por menor.',
    resolutionCopy: 'La lectura compara ventas y empleo comercial frente al mismo mes de hace 5, 10 y 15 años para distinguir pulso de consumo, base histórica y desacoples territoriales.',
    viewCopy: {
      signalsSummary: 'Señales automáticas sobre ventas minoristas y empleo comercial para detectar aceleraciones, frenazos y territorios donde consumo y ocupación dejan mensajes distintos.',
      insightsCopy: 'Resumen narrativo del patrón dominante: dónde empujan más las ventas, dónde el empleo acompaña y qué comunidades se separan del pulso medio del comercio minorista.',
      patternsCopy: 'Tarjetas de apoyo para seguir rebotes, enfriamientos y territorios donde la tracción comercial no se reparte igual entre ventas y ocupación.',
      comparisonSummary: 'La comparación usa el mismo mes frente a 5, 10 y 15 años para no mezclar estacionalidad de consumo con cambio estructural dentro del comercio al por menor.',
      trendTitle: 'Trayectoria mensual de ventas y empleo comercial',
      trendCopy: 'La serie principal sigue las variaciones anuales de España para ver si el pulso del comercio minorista se apoya más en ventas, en empleo o en ambos a la vez.',
      extremesTitle: 'Picos y rarezas',
      extremesCopy: 'Aquí aparecen los territorios con mayor crecimiento, mayor enfriamiento y mayor desacople entre ventas minoristas y empleo comercial.',
      detailTitle: 'Territorio',
      detailSummary: 'La matriz territorial resume nivel actual, variación anual y avance acumulado de ventas y empleo para localizar dónde el comercio mantiene más tracción.',
      detailGridTitle: 'Matriz territorial de comercio',
      detailGridCopy: 'Cada fila cruza crecimiento anual, variación acumulada e intensidad del índice general en ventas y ocupación.',
      detailRankingTitle: 'Territorios con mayor crecimiento de ventas',
      detailRankingCopy: 'El ranking ordena por variación anual de la cifra de negocio para separar territorios donde el consumo sigue empujando de los que ya pierden ritmo.',
      axisTitle: 'Desacople y tracción',
      axisSummary: 'Estos ejes ayudan a ver dónde las ventas crecen mucho más que el empleo, dónde el empleo resiste mejor y dónde el pulso del comercio se mueve de forma coordinada.',
      axisRankingTitle: 'Mayores desacoples venta-empleo',
      axisRankingCopy: 'El ranking ordena por distancia absoluta entre la variación anual de ventas y la del empleo en el último corte.',
      axisCardsTitle: 'Claves del comercio',
      axisCardsCopy: 'Lecturas rápidas para seguir tensión positiva, enfriamientos y territorios donde ventas y empleo comercial dejan señales divergentes.',
      methodSummary: 'La pieza usa exclusivamente las tablas territoriales de los Índices de Comercio al por Menor del INE y mantiene una lectura descriptiva, no causal.'
    },
    sources: [
      {
        label: 'ICM · Cifra de negocio por CCAA',
        title: 'DATOS_TABLA/60110',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/60110'
      },
      {
        label: 'ICM · Personal ocupado por CCAA',
        title: 'DATOS_TABLA/60120',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/60120'
      }
    ]
  },
  'services-tourism-dashboard': {
    id: 'services-tourism-dashboard',
    label: 'Hostelería y turismo',
    coverageCopy: 'Comunidades y ciudades autónomas con serie mensual hotelera de viajeros, pernoctaciones, ADR y RevPAR.',
    resolutionCopy: 'La lectura cruza volumen, precio y rentabilidad hotelera en el mismo mes para separar tirón turístico, estancia media y presión de ingresos por habitación.',
    viewCopy: {
      signalsSummary: 'Señales automáticas sobre viajeros, pernoctaciones y rentabilidad hotelera para detectar tracción real, estancias más largas y tensión de precios por territorio.',
      insightsCopy: 'Resumen narrativo del patrón dominante: cuánto turismo entra, dónde se concentran más noches y qué comunidades convierten mejor ese flujo en ADR y RevPAR.',
      patternsCopy: 'Tarjetas de apoyo para seguir volumen, presión de precios, liderazgo hotelero y comunidades donde la rentabilidad no acompaña al mismo ritmo que las pernoctaciones.',
      comparisonSummary: 'La comparación usa el mismo mes frente a 5, 10 y 15 años para no mezclar estacionalidad turística con cambio estructural del negocio hotelero.',
      trendTitle: 'Trayectoria mensual de volumen y rentabilidad hotelera',
      trendCopy: 'El gráfico sigue la variación anual de viajeros, pernoctaciones, ADR y RevPAR de España para distinguir tirón de demanda, precio medio y monetización efectiva.',
      extremesTitle: 'Picos y rarezas',
      extremesCopy: 'Aquí aparecen los territorios con más crecimiento turístico, más presión de precios y señales de rentabilidad hotelera fuera del patrón común.',
      detailTitle: 'Territorio',
      detailSummary: 'La matriz territorial resume tracción hotelera, precio medio, ingreso por habitación y estancia media para localizar dónde el turismo deja más huella operativa.',
      detailGridTitle: 'Matriz territorial de hostelería y turismo',
      detailGridCopy: 'Cada fila cruza variación anual de viajeros y pernoctaciones con ADR, RevPAR y estancia media en el último corte oficial.',
      detailRankingTitle: 'Territorios con más pernoctaciones hoteleras',
      detailRankingCopy: 'El ranking ordena por volumen actual de pernoctaciones para separar destinos dominantes de territorios con escalas mucho menores.',
      axisTitle: 'Dependencia exterior y monetización',
      axisSummary: 'Estos ejes ayudan a ver dónde pesa más el visitante extranjero, dónde la estancia media es más larga y dónde el RevPAR convierte mejor la presión de precios.',
      axisRankingTitle: 'Mayor peso de pernoctación extranjera',
      axisRankingCopy: 'El ranking ordena por la proporción de pernoctaciones de residentes en el extranjero sobre el total hotelero del territorio.',
      axisCardsTitle: 'Claves de la coyuntura hotelera',
      axisCardsCopy: 'Lecturas rápidas para seguir especialización exterior, estancia media y la distancia entre ADR y RevPAR como proxy de ocupación.',
      methodSummary: 'La pieza usa exclusivamente las tablas hoteleras oficiales del INE y mantiene una lectura descriptiva de demanda y rentabilidad, no causal.'
    },
    sources: [
      {
        label: 'EOH · Viajeros y pernoctaciones por CCAA',
        title: 'DATOS_TABLA/2941',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/2941'
      },
      {
        label: 'IRSH · ADR por CCAA',
        title: 'DATOS_TABLA/2059',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/2059'
      },
      {
        label: 'IRSH · RevPAR por CCAA',
        title: 'DATOS_TABLA/2057',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/2057'
      }
    ]
  },
  'services-transport-dashboard': {
    id: 'services-transport-dashboard',
    label: 'Transporte',
    coverageCopy: 'Comunidades y ciudades autónomas con serie mensual de autobús urbano y contexto nacional del transporte de viajeros por modo.',
    resolutionCopy: 'La lectura combina detalle territorial del autobús urbano con el pulso nacional de total viajeros, metro y aéreo interior para separar volumen, cuota y aceleración.',
    viewCopy: {
      signalsSummary: 'Señales automáticas sobre transporte de viajeros para detectar tracción nacional, presión urbana y territorios donde el autobús urbano acelera o se enfría más.',
      insightsCopy: 'Resumen narrativo del patrón dominante: cuánto se mueve el transporte nacional, qué peso conserva el autobús urbano y qué comunidades se apartan del pulso medio.',
      patternsCopy: 'Tarjetas de apoyo para seguir crecimiento, enfriamientos, cuota territorial y distancia frente al patrón nacional del autobús urbano.',
      comparisonSummary: 'La comparación usa el mismo mes frente a 5, 10 y 15 años para no mezclar estacionalidad con cambio estructural dentro del transporte de viajeros del INE.',
      trendTitle: 'Trayectoria mensual de viajeros por modo',
      trendCopy: 'El gráfico sigue las variaciones anuales del total nacional, el autobús urbano, el metro y el transporte aéreo interior para detectar qué modo tira del sistema.',
      extremesTitle: 'Picos y rarezas',
      extremesCopy: 'Aquí aparecen los territorios con mayor volumen, mayor crecimiento, mayor enfriamiento y mayor distancia respecto al patrón nacional del autobús urbano.',
      detailTitle: 'Territorio',
      detailSummary: 'La matriz territorial resume viajeros, variación anual, variación acumulada, cuota sobre España y avance frente a hace 10 años en autobús urbano.',
      detailGridTitle: 'Matriz territorial de transporte urbano por autobús',
      detailGridCopy: 'Cada fila cruza volumen publicado por el INE, variación anual, media acumulada, cuota territorial y cambio estructural frente al mismo mes de hace 10 años.',
      detailRankingTitle: 'Territorios con mayor volumen de viajeros',
      detailRankingCopy: 'El ranking ordena por viajeros publicados por el INE en autobús urbano para separar escalas grandes de territorios con redes mucho más pequeñas.',
      axisTitle: 'Cuota y desacople frente a España',
      axisSummary: 'Estos ejes ayudan a ver qué territorios pesan más dentro del autobús urbano nacional y dónde la variación anual se separa con más fuerza del promedio de España.',
      axisRankingTitle: 'Mayores gaps anuales frente a España',
      axisRankingCopy: 'El ranking ordena por distancia absoluta entre la variación anual territorial y la nacional del autobús urbano.',
      axisCardsTitle: 'Claves del transporte',
      axisCardsCopy: 'Lecturas rápidas para seguir cuota territorial, liderazgo de crecimiento y territorios que se quedan más lejos del pulso nacional.',
      methodSummary: 'La pieza usa exclusivamente tablas oficiales del INE y mantiene separadas la lectura territorial del autobús urbano y la lectura nacional por modos.'
    },
    sources: [
      {
        label: 'TV · Transporte urbano por autobús por CCAA',
        title: 'DATOS_TABLA/49360',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/49360'
      },
      {
        label: 'TV · Total nacional por modo',
        title: 'DATOS_TABLA/49359',
        url: 'https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/49359'
      }
    ]
  }
};

export function getServicesProfile(profileId) {
  return SERVICES_PROFILES[profileId] ?? null;
}
