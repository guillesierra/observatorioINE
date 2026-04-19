export const EUROPE_PROFILES = {
  'european-statistics-dashboard': {
    id: 'european-statistics-dashboard',
    label: 'Información estadística europea',
    coverageCopy: 'Puerta del INE hacia Eurostat, el Sistema Estadístico Europeo, soporte ESDS, base de datos, calendario y contenidos divulgativos traducidos al español.',
    resolutionCopy: 'La pieza organiza acceso, contexto institucional y fuentes oficiales europeas sin forzar una serie única donde en realidad existe un ecosistema de productos y servicios.',
    viewCopy: {
      signalsSummary: 'Señales rápidas para entender cuántos contenidos destacados ofrece el INE en esta puerta europea, cómo se accede a Eurostat y qué piezas institucionales conviene tener a mano.',
      insightsCopy: 'Lectura automática de la sección europea del INE: qué curación hace en español, dónde empieza la búsqueda de datos y qué soportes ayudan a navegar el sistema estadístico europeo.',
      toolsTitle: 'Acceso y soporte',
      toolsCopy: 'Eurostat aporta base de datos, calendario y guías; el INE añade acceso en español, soporte ESDS y contexto sobre el marco jurídico y la red institucional.',
      catalogSummary: 'Cada ficha resume una pieza clave del acceso europeo: portal curado, datos, ayuda, red de oficinas, marco jurídico y compromiso de calidad.',
      usageSummary: 'Estas pautas sirven para decidir cuándo entrar por el INE, cuándo saltar a Eurostat y cuándo apoyarte en soporte, normativa o guías metodológicas.',
      usageTitle: 'Cómo usarla bien',
      usageCopy: 'La mejor secuencia suele ser empezar por la puerta del INE si necesitas contexto en español y pasar a Eurostat cuando ya sabes qué base, calendario o guía necesitas.',
      linksTitle: 'Accesos directos',
      linksCopy: 'Desde aquí puedes abrir la curación del INE, las páginas de servicio y los puntos de entrada principales de Eurostat y del SEE.',
      methodSummary: 'La pieza usa exclusivamente páginas oficiales del INE y de Eurostat ya publicadas y mantiene una lectura documental de acceso y gobernanza.'
    },
    sources: [
      {
        label: 'INE · Información europea',
        title: 'Información estadística europea',
        url: 'https://www.ine.es/dyngs/INE/index.htm?cid=545'
      },
      {
        label: 'INE · Datos europeos',
        title: 'Datos europeos',
        url: 'https://www.ine.es/ss/Satellite?L=es_ES&c=Page&cid=1259926818337&p=1259926818337&pagename=ProductosYServicios%2FPYSLayout'
      },
      {
        label: 'INE · Infoeuropea',
        title: 'Servicio de atención y enlaces',
        url: 'https://www.ine.es/dyngs/SER/index.htm?cid=1624'
      },
      {
        label: 'INE · Servidores UE',
        title: 'Servidores estadísticos de la UE',
        url: 'https://www.ine.es/dyngs/INE/es/index.htm?cid=606'
      },
      {
        label: 'INE · Marco jurídico',
        title: 'Marco jurídico del SEE',
        url: 'https://www.ine.es/dyngs/INE/es/index.htm?cid=543'
      },
      {
        label: 'INE · Calidad',
        title: 'Código de Buenas Prácticas',
        url: 'https://www.ine.es/dyngs/INE/index.htm?cid=544'
      },
      {
        label: 'Eurostat · Home',
        title: 'Portal principal',
        url: 'https://ec.europa.eu/eurostat/web/main/home'
      },
      {
        label: 'Eurostat · Database',
        title: 'Base de datos',
        url: 'https://ec.europa.eu/eurostat/data/database'
      },
      {
        label: 'Eurostat · Statistics Explained',
        title: 'Guía de estadísticas europeas',
        url: 'https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Main_Page'
      },
      {
        label: 'Eurostat · Release calendar',
        title: 'Calendario de publicaciones',
        url: 'https://ec.europa.eu/eurostat/news/release-calendar'
      },
      {
        label: 'Eurostat · ESS',
        title: 'European Statistical System',
        url: 'https://ec.europa.eu/eurostat/about-us/european-statistical-system'
      }
    ]
  }
};

export function getEuropeProfile(profileId) {
  return EUROPE_PROFILES[profileId] ?? null;
}
