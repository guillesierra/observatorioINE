export const ODS_PROFILES = {
  'ods-dashboard': {
    id: 'ods-dashboard',
    label: 'ODS. Indicadores Agenda 2030',
    coverageCopy: 'Puerta oficial del INE para los Indicadores de la Agenda 2030, con navegación por objetivos, contexto metodológico, fichas de indicador y publicaciones de seguimiento.',
    resolutionCopy: 'La pieza combina acceso documental y resumen cuantitativo del seguimiento 2025 sin fingir una sola serie homogénea para todos los ODS.',
    viewCopy: {
      signalsSummary: 'Señales rápidas para entender el tamaño del marco ODS, la cobertura publicada por el INE y la diferencia entre el marco mundial, la selección europea y la plataforma nacional.',
      insightsCopy: 'Lectura automática del bloque ODS del INE: qué se puede seguir en la plataforma, dónde mirar el progreso agregado y cómo pasar del resumen institucional al indicador individual.',
      toolsTitle: 'Piezas de acceso',
      toolsCopy: 'La plataforma combina portada por objetivos, contexto metodológico, informe de progreso, páginas por objetivo y fichas individuales con descarga y metadatos.',
      catalogSummary: 'Cada ficha resume una pieza clave del ecosistema ODS del INE: plataforma, metodología, informe agregado, página de objetivo y ficha de indicador.',
      usageSummary: 'Estas pautas sirven para entrar por la página correcta según necesites contexto general, progreso agregado o detalle puntual de un indicador.',
      usageTitle: 'Cómo usarla bien',
      usageCopy: 'La mejor secuencia suele ser empezar por la portada ODS, bajar al informe 2025 para lectura agregada y terminar en la ficha individual cuando ya necesitas serie, desgloses o metadatos.',
      linksTitle: 'Accesos directos',
      linksCopy: 'Desde aquí puedes abrir la portada ODS del INE, su contexto metodológico, el informe 2025 y ejemplos reales de navegación por objetivo e indicador.',
      methodSummary: 'La pieza usa exclusivamente páginas oficiales del INE ya publicadas y mantiene una lectura híbrida: portal documental más síntesis cuantitativa del seguimiento ODS.'
    },
    sources: [
      {
        label: 'INE · Plataforma ODS',
        title: 'Inicio de Indicadores Agenda 2030',
        url: 'https://www.ine.es/dyngs/ODS/es/index.htm'
      },
      {
        label: 'INE · Información ODS',
        title: 'Metodología y marco ONU / UE',
        url: 'https://www.ine.es/dyngs/ODS/es/info.htm'
      },
      {
        label: 'INE · Medición 2025',
        title: 'Medición del progreso de la Agenda 2030',
        url: 'https://www.ine.es/ods/medicion_ods_2025.pdf'
      },
      {
        label: 'INE · Objetivo 17',
        title: 'Estados observables por indicador',
        url: 'https://www.ine.es/dyngs/ODS/es/objetivo.htm?id=5141'
      },
      {
        label: 'INE · Indicador 8.5.2',
        title: 'Ejemplo de ficha individual con series y descargas',
        url: 'https://www.ine.es/dyngs/ODS/indicador.htm?id=4894'
      }
    ]
  }
};

export function getOdsProfile(profileId) {
  return ODS_PROFILES[profileId] ?? null;
}
