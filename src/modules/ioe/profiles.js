export const IOE_PROFILES = {
  'ioe-dashboard': {
    id: 'ioe-dashboard',
    label: 'Inventario de Operaciones Estadísticas (IOE)',
    coverageCopy: 'Puerta oficial del INE al Inventario de Operaciones Estadísticas, con filtros de consulta, búsqueda avanzada, fichas operativas y acceso histórico.',
    resolutionCopy: 'La pieza organiza el IOE como inventario navegable y programático, no como una base de resultados estadísticos, porque su valor real está en clasificar, localizar y contextualizar operaciones.',
    viewCopy: {
      signalsSummary: 'Señales rápidas para entender cuándo se actualizó el IOE, cuántas rutas ofrece el inventario actual y qué organismos cubre la coordinación estadística visible en la portada.',
      insightsCopy: 'Lectura automática del IOE: cómo se entra al inventario actual, qué añade la búsqueda avanzada, qué aporta la consulta histórica y qué se aprende de una ficha operativa real.',
      toolsTitle: 'Puertas de consulta',
      toolsCopy: 'El IOE combina filtros del inventario actual, búsqueda avanzada, consulta histórica y fichas individuales con información sobre organismo, metodología, plan, programa y legislación UE.',
      catalogSummary: 'Cada ficha resume una pieza clave del IOE: portada, filtros actuales, búsqueda avanzada, consulta histórica y dos ejemplos reales de fichas operativas.',
      usageSummary: 'Estas pautas sirven para decidir cuándo usar el IOE como brújula del sistema estadístico y cuándo bajar ya a una operación o a su marco programático.',
      usageTitle: 'Cómo usarlo bien',
      usageCopy: 'La mejor entrada suele ser empezar por el filtro más estable del inventario actual y pasar a la ficha individual cuando ya necesitas responsable, metodología, periodicidad o encaje en plan y programa.',
      linksTitle: 'Accesos directos',
      linksCopy: 'Desde aquí puedes abrir la portada del IOE, la búsqueda avanzada, la consulta histórica y dos fichas operativas reales contrastadas.',
      methodSummary: 'La pieza usa exclusivamente páginas oficiales del INE ya publicadas y mantiene una lectura documental del inventario actual y de las fichas operativas.'
    },
    sources: [
      {
        label: 'INE · IOE',
        title: 'Portada del Inventario de Operaciones Estadísticas',
        url: 'https://www.ine.es/dyngs/IOE/es/index.htm'
      },
      {
        label: 'INE · Búsqueda avanzada',
        title: 'Buscador del IOE',
        url: 'https://www.ine.es/dyngs/IOE/busquedaAvan.htm'
      },
      {
        label: 'INE · Consulta histórica',
        title: 'Inventarios anteriores',
        url: 'https://www.ine.es/dyngs/IOE/inicioHist.htm'
      },
      {
        label: 'INE · Ficha 30052',
        title: 'Índices de Cifras de Negocios en la Industria',
        url: 'https://www.ine.es/dyngs/IOE/operacion.htm?id=1259931057766'
      },
      {
        label: 'INE · Ficha 29086',
        title: 'Indicadores Sintéticos de la Economía Española',
        url: 'https://www.ine.es/dyngs/IOE/operacion.htm?id=1259931145542'
      }
    ]
  }
};

export function getIoeProfile(profileId) {
  return IOE_PROFILES[profileId] ?? null;
}
