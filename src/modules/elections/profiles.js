export const ELECTORAL_PROCESSES_PROFILES = {
  'electoral-processes-dashboard': {
    id: 'electoral-processes-dashboard',
    label: 'Procesos electorales',
    coverageCopy: 'Puerta oficial del INE a las actuaciones de la Oficina del Censo Electoral, con resultados por convocatoria, series de electores, competencias y documentación electoral.',
    resolutionCopy: 'La pieza organiza el bloque electoral del INE como capa documental y operativa del censo, no como un panel de escrutinio de partidos o escaños.',
    viewCopy: {
      signalsSummary: 'Señales rápidas para entender qué publica hoy el INE sobre procesos electorales y qué parte del trabajo real de la Oficina del Censo Electoral vive en el portal operativo.',
      insightsCopy: 'Lectura automática del bloque: qué parte son resultados ya publicados, qué parte sigue como servicio operativo del censo electoral y dónde están las series útiles.',
      toolsTitle: 'Puertas temáticas',
      toolsCopy: 'La sección combina una operación estadística visible en INEbase con rutas del portal Censo Electoral para competencias, cifras de electores y documentación por convocatoria.',
      catalogSummary: 'Cada ficha resume una pieza visible de Procesos electorales: categoría INEbase, resultados de la OCE, competencias, cifras de electores y publicaciones por convocatoria.',
      usageSummary: 'Estas pautas sirven para decidir cuándo este bloque responde preguntas de censo y procedimiento electoral y cuándo no conviene confundirlo con un panel de escrutinio político.',
      usageTitle: 'Cómo usarlo bien',
      usageCopy: 'La mejor entrada suele ser empezar por los resultados de la OCE si buscas una convocatoria concreta y saltar al portal del censo cuando la pregunta sea de trámites, competencias o series anuales de electores.',
      linksTitle: 'Accesos directos',
      linksCopy: 'Desde aquí puedes abrir la categoría oficial, los resultados de la OCE, las competencias electorales, las cifras de electores y las publicaciones descargables por tipo de elección.',
      methodSummary: 'La pieza usa exclusivamente páginas oficiales del INE y separa resultados publicados, información operativa del censo y series de electores para no mezclar naturalezas distintas.'
    },
    sources: [
      {
        label: 'INE · Procesos electorales',
        title: 'Categoría INEbase',
        url: 'https://www.ine.es/dyngs/INEbase/categoria.htm?c=Estadistica_P&cid=1254735576529'
      },
      {
        label: 'INE · Resultados OCE',
        title: 'Actuaciones de la Oficina del Censo Electoral',
        url: 'https://www.ine.es/dyngs/INEbase/es/operacion.htm?c=Estadistica_C&cid=1254736176828&idp=1254735576529&menu=resultados'
      },
      {
        label: 'INE · Competencias electorales',
        title: 'Procesos Electorales en Censo Electoral',
        url: 'https://www.ine.es/dyngs/CEL/es/index.htm?cid=53'
      },
      {
        label: 'INE · Cifras de electores',
        title: 'Series CER, CERA y UE residente en España',
        url: 'https://www.ine.es/dyngs/CEL/index.htm?cid=77'
      },
      {
        label: 'INE · Más información OCE',
        title: 'Descarga de publicaciones completas',
        url: 'https://www.ine.es/dyngs/INEbase/operacion.htm?c=Estadistica_C&cid=1254736176828&idp=1254735576529&menu=enlaces'
      }
    ]
  }
};

export function getElectoralProcessesProfile(profileId) {
  return ELECTORAL_PROCESSES_PROFILES[profileId] ?? null;
}
