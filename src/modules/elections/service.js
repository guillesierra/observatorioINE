import { buildElectoralProcessesDashboard } from './analysis.js';
import { getElectoralProcessesProfile } from './profiles.js';

const ELECTORAL_PROCESSES_REFERENCE = {
  summary: {
    visibleOperations: 1,
    latestPublishedPeriod: 'Febrero 2026',
    latestPublishedDate: '16/03/2026',
    latestPublishedProcess: 'Elecciones a las Cortes de Aragón de 8 de febrero de 2026',
    previousPublishedPeriod: 'Diciembre 2025',
    previousPublishedDate: '16/02/2026',
    previousPublishedProcess: 'Elecciones a la Asamblea de Extremadura de 21 de diciembre de 2025',
    publications: 7,
    competencies: 6,
    voteByMailModes: 3,
    cerSeriesStart: 2002,
    cerSeriesEnd: 2026,
    euSeriesStart: 2021,
    euSeriesEnd: 2026,
    activePortalProcessA: 'Elecciones a las Cortes de Castilla y León de 15 de marzo de 2026',
    activePortalProcessB: 'Elecciones al Parlamento de Andalucía de 17 de mayo de 2026'
  },
  accessCards: [
    {
      title: 'Categoría INEbase',
      valueDisplay: '1 operación',
      badge: 'INEbase',
      note: 'Dentro de Sociedad, el bloque Procesos electorales expone hoy una única operación periódica del INE: Actuaciones de la Oficina del Censo Electoral.'
    },
    {
      title: 'Último resultado publicado',
      valueDisplay: 'Febrero 2026',
      badge: 'Aragón',
      note: 'La última salida publicada en INEbase corresponde a las elecciones a las Cortes de Aragón de 8 de febrero de 2026 y figura como publicada el 16 de marzo de 2026.'
    },
    {
      title: 'Portal operativo 2026',
      valueDisplay: 'Primavera 2026',
      badge: 'Censo',
      note: 'El portal Censo Electoral mantiene además páginas operativas para convocatorias recientes o en curso, incluyendo Castilla y León del 15 de marzo de 2026 y Andalucía del 17 de mayo de 2026.'
    },
    {
      title: 'Competencias OCE',
      valueDisplay: '6 bloques',
      badge: 'Procedimiento',
      note: 'La guía de procesos electorales resume competencias sobre secciones y mesas, censo vigente, tarjetas censales, voto por correo, copias del censo y certificaciones específicas.'
    },
    {
      title: 'Cifras de electores',
      valueDisplay: '2002-2026',
      badge: 'Series',
      note: 'La página de cifras de electores mantiene series anuales para CER y CERA desde 2002 hasta 2026 y para ciudadanos de la UE residentes en España desde 2021 hasta 2026.'
    },
    {
      title: 'Publicaciones completas',
      valueDisplay: '7 descargas',
      badge: 'PDF',
      note: 'La sección Más información enlaza siete familias de publicaciones completas por tipo de elección: Cortes Generales, Andalucía, Cataluña, Galicia, País Vasco, Parlamento Europeo y municipales/autonómicas.'
    }
  ],
  modules: [
    {
      family: 'Puerta INEbase',
      title: 'Procesos electorales',
      pill: 'Visible',
      scopeValue: '1',
      scopePeriod: 'operación periódica visible',
      accessValue: 'INEbase',
      accessPeriod: 'categoría temática',
      keyValue: 'Actuaciones OCE',
      keyPeriod: 'censo y procedimiento',
      useValue: 'Entrada',
      usePeriod: 'localizar convocatoria o recurso',
      note: 'El bloque electoral del INE está concentrado en una sola operación visible y se complementa con el portal Censo Electoral para la parte más operativa.'
    },
    {
      family: 'Resultados',
      title: 'Actuaciones de la Oficina del Censo Electoral',
      pill: 'Febrero 2026',
      scopeValue: '2026',
      scopePeriod: 'último año visible',
      accessValue: 'Aragón',
      accessPeriod: 'publicado 16/03/2026',
      keyValue: 'Convocatorias',
      keyPeriod: 'censo, voto por correo y edad/sexo',
      useValue: 'Consulta',
      usePeriod: 'seguir una elección concreta',
      note: 'La página de resultados ordena cada convocatoria por proceso electoral y no por escrutinio político: su foco son el censo, el voto por correo y la estructura demográfica del electorado.'
    },
    {
      family: 'Portal operativo',
      title: 'Competencias en procesos electorales',
      pill: '2026',
      scopeValue: '6',
      scopePeriod: 'bloques de competencias',
      accessValue: '3',
      accessPeriod: 'modalidades de voto por correo',
      keyValue: 'Procedimiento',
      keyPeriod: 'reglas y plazos',
      useValue: 'Trámite',
      usePeriod: 'entender qué hace la OCE',
      note: 'Aquí está la explicación funcional de la OCE en campaña: delimitación de secciones y mesas, censo vigente, reclamaciones, tarjetas censales, voto por correo y certificaciones.'
    },
    {
      family: 'Series',
      title: 'Cifras de electores',
      pill: '2002-2026',
      scopeValue: 'CER y CERA',
      scopePeriod: 'provincias, municipios y más',
      accessValue: '2021-2026',
      accessPeriod: 'UE residente en España',
      keyValue: 'Stock electoral',
      keyPeriod: 'series anuales',
      useValue: 'Base',
      usePeriod: 'seguir evolución del censo',
      note: 'La ruta de cifras de electores es la mejor entrada cuando la pregunta no es una convocatoria concreta sino el tamaño y la distribución del censo electoral.'
    },
    {
      family: 'Documentación',
      title: 'Publicaciones completas por elección',
      pill: '7',
      scopeValue: '7',
      scopePeriod: 'familias de descarga',
      accessValue: 'PDF',
      accessPeriod: 'publicaciones completas',
      keyValue: 'Archivo',
      keyPeriod: 'documentación por convocatoria',
      useValue: 'Descarga',
      usePeriod: 'material completo',
      note: 'La sección Más información concentra la descarga de publicaciones completas y sirve como archivo ordenado por tipo de elección.'
    }
  ]
};

export async function loadElectoralProcessesDashboard(profileId, { setStatus }) {
  const profile = getElectoralProcessesProfile(profileId);
  if (!profile) {
    throw new Error(`Perfil no encontrado para ${profileId}`);
  }

  setStatus('Organizando la sección oficial Procesos electorales del INE...');

  return buildElectoralProcessesDashboard(profile, ELECTORAL_PROCESSES_REFERENCE);
}
