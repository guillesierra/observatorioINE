export const NATIONAL_CLASSIFICATIONS_PROFILES = {
  'national-classifications-dashboard': {
    id: 'national-classifications-dashboard',
    label: 'Clasificaciones nacionales',
    coverageCopy: 'Cinco referencias troncales del INE para codificación territorial, actividad económica, ocupación, educación y productos, más las herramientas oficiales de consulta y ayuda.',
    resolutionCopy: 'La pieza no fuerza series temporales inexistentes: organiza las clasificaciones nacionales vigentes y sus accesos oficiales para normalizar datos con la referencia correcta.',
    viewCopy: {
      signalsSummary: 'Señales rápidas para identificar qué clasificación usar según la unidad estadística que quieras normalizar: territorio, actividad, ocupación, educación o producto.',
      insightsCopy: 'Lectura automática del mapa oficial de clasificaciones nacionales del INE y de las herramientas que resuelven consultas, correspondencias y codificación.',
      toolsTitle: 'Herramientas oficiales',
      toolsCopy: 'GESCLA y AYUDACOD cubren consulta, correspondencias y ayuda a la codificación sin salir del ecosistema oficial del INE.',
      catalogSummary: 'Cada ficha resume objeto de clasificación, versión visible, alineación externa y uso típico para evitar mezclar nomenclaturas distintas.',
      usageSummary: 'Estas pautas sirven para decidir rápido qué referencia usar en integraciones, limpiezas, etiquetado de microdatos o documentación metodológica.',
      usageTitle: 'Cuándo usar cada una',
      usageCopy: 'La clave es elegir la clasificación por la unidad que quieres codificar, no por el dominio estadístico donde termina usándose.',
      linksTitle: 'Accesos directos',
      linksCopy: 'Desde aquí puedes saltar a la categoría base, a cada ficha oficial y a las aplicaciones de consulta y codificación del INE.',
      methodSummary: 'La pieza usa únicamente páginas oficiales del INE ya publicadas y mantiene una lectura de referencia documental, no analítica ni temporal.'
    },
    sources: [
      {
        label: 'INEbase · Categoría',
        title: 'Clasificaciones nacionales',
        url: 'https://www.ine.es/dyngs/INEbase/categoria.htm?c=Estadistica_P&cid=1254735976614'
      },
      {
        label: 'INEbase · Municipios',
        title: 'Relación de municipios y sus códigos por provincias',
        url: 'https://www.ine.es/dyngs/INEbase/operacion.htm?c=Estadistica_C&cid=1254736177031&idp=1254735976614&menu=ultiDatos'
      },
      {
        label: 'INEbase · CNAE',
        title: 'Clasificación Nacional de Actividades Económicas. CNAE',
        url: 'https://www.ine.es/dyngs/INEbase/operacion.htm?c=Estadistica_C&cid=1254736177032&idp=1254735976614&menu=ultiDatos'
      },
      {
        label: 'INEbase · CNO',
        title: 'Clasificación Nacional de Ocupaciones. CNO',
        url: 'https://www.ine.es/dyngs/INEbase/operacion.htm?c=Estadistica_C&cid=1254736177033&idp=1254735976614&menu=ultiDatos'
      },
      {
        label: 'INEbase · CNED',
        title: 'Clasificación Nacional de Educación. CNED',
        url: 'https://www.ine.es/dyngs/INEbase/operacion.htm?c=Estadistica_C&cid=1254736177034&idp=1254735976614&menu=ultiDatos'
      },
      {
        label: 'INEbase · CPA',
        title: 'Clasificación de Productos por Actividades. CPA',
        url: 'https://www.ine.es/dyngs/INEbase/operacion.htm?c=Estadistica_C&cid=1254736177035&idp=1254735976614&menu=ultiDatos'
      },
      {
        label: 'INE · GESCLA',
        title: 'Gestión de clasificaciones estadísticas',
        url: 'https://ine.es/Gescla/'
      },
      {
        label: 'INE · AYUDACOD',
        title: 'Ayuda a la codificación',
        url: 'https://ine.es/Ayudacod/'
      }
    ]
  }
};

export function getNationalClassificationsProfile(profileId) {
  return NATIONAL_CLASSIFICATIONS_PROFILES[profileId] ?? null;
}
