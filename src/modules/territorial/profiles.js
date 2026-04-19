export const TERRITORIAL_PROFILES = {
  'territorial-statistics-dashboard': {
    id: 'territorial-statistics-dashboard',
    label: 'Estadísticas territoriales',
    coverageCopy: 'Aplicación territorial oficial del INE con nueve temas visibles y navegación por mapa, gráficos y tabla para distintos niveles geográficos.',
    resolutionCopy: 'La pieza funciona como puerta transversal a la aplicación territorial del INE y no duplica los submódulos analíticos ya conectados en el observatorio.',
    viewCopy: {
      signalsSummary: 'Señales rápidas para entender qué cubre la aplicación territorial del INE, qué niveles geográficos expone y qué cortes recientes aparecen hoy en sus capítulos verificados.',
      insightsCopy: 'Lectura automática del producto territorial del INE: qué lo hace distinto del resto del observatorio, cómo se navega y qué capítulos muestran actividad visible o actualización en curso.',
      toolsTitle: 'Vistas y navegación',
      toolsCopy: 'La aplicación combina mapa, gráficos, tabla, selección temática y descarga directa para explorar indicadores territoriales sin rehacer búsquedas operación por operación.',
      catalogSummary: 'Cada ficha resume un tema visible en la aplicación territorial, su estado observado y algunos indicadores o cortes comprobados en esta iteración.',
      usageSummary: 'Estas pautas sirven para decidir cuándo entrar por la aplicación territorial en lugar de por un submódulo específico del observatorio.',
      usageTitle: 'Cómo usarla bien',
      usageCopy: 'La mejor entrada no es la operación aislada, sino el cruce entre tema, nivel geográfico y modo de vista que necesitas para comparar territorios.',
      linksTitle: 'Accesos directos',
      linksCopy: 'Desde aquí puedes abrir el índice general y los capítulos territoriales que sí he verificado de forma directa en esta iteración.',
      methodSummary: 'La pieza usa únicamente páginas oficiales del INE ya publicadas y mantiene una lectura de orientación documental sobre la aplicación territorial.'
    },
    sources: [
      {
        label: 'INE · Índice general',
        title: 'Estadísticas territoriales',
        url: 'https://www.ine.es/dynInfo/Infografia/Territoriales/index.html'
      },
      {
        label: 'INE · Agricultura',
        title: 'Capítulo territorial 4332',
        url: 'https://www.ine.es/dynInfo/Infografia/Territoriales/galeriaCapitulo.html?capitulo=4332'
      },
      {
        label: 'INE · Ciencia y tecnología',
        title: 'Capítulo territorial 4333',
        url: 'https://www.ine.es/dynInfo/Infografia/Territoriales/galeriaCapitulo.html?capitulo=4333'
      },
      {
        label: 'INE · Demografía',
        title: 'Capítulo territorial 4334',
        url: 'https://www.ine.es/dynInfo/Infografia/Territoriales/galeriaCapitulo.html?capitulo=4334'
      },
      {
        label: 'INE · Economía',
        title: 'Capítulo territorial 4335',
        url: 'https://www.ine.es/dynInfo/Infografia/Territoriales/galeriaCapitulo.html?capitulo=4335'
      },
      {
        label: 'INE · Mercado laboral',
        title: 'Capítulo territorial 4337',
        url: 'https://www.ine.es/dynInfo/Infografia/Territoriales/galeriaCapitulo.html?capitulo=4337'
      },
      {
        label: 'INE · Nivel y condiciones de vida',
        title: 'Capítulo territorial 4338',
        url: 'https://www.ine.es/dynInfo/Infografia/Territoriales/galeriaCapitulo.html?capitulo=4338'
      },
      {
        label: 'INE · Servicios',
        title: 'Capítulo territorial 4339',
        url: 'https://www.ine.es/dynInfo/Infografia/Territoriales/galeriaCapitulo.html?capitulo=4339'
      },
      {
        label: 'INE · Vista de ejemplo',
        title: 'Capítulo gráfico con mapa, gráficos y tabla',
        url: 'https://www.ine.es/dynInfo/Infografia/Territoriales/capituloGraficos.html?capitulo=4334&indicador=2663961&periodo=28~2018&tipodato=2663972'
      }
    ]
  }
};

export function getTerritorialProfile(profileId) {
  return TERRITORIAL_PROFILES[profileId] ?? null;
}
