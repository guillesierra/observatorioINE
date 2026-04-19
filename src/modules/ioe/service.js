import { buildIoeDashboard } from './analysis.js';
import { getIoeProfile } from './profiles.js';

const IOE_REFERENCE = {
  summary: {
    updateDate: '01/04/2026',
    currentFilters: 9,
    extraRoutes: 2,
    responsibleBodies: 4,
    sampleIneCode: '30052',
    sampleOtherCode: '29086'
  },
  accessCards: [
    {
      title: 'Inventario actual',
      valueDisplay: '9 filtros',
      badge: 'Base',
      note: 'La portada del IOE abre el inventario actual por organismo, sector, clase, metodología, nivel, forma, tipo, plan vigente y legislación de la UE.'
    },
    {
      title: 'Búsqueda avanzada',
      valueDisplay: 'Combinable',
      badge: 'Precisa',
      note: 'La búsqueda avanzada sirve cuando un solo eje no basta y necesitas acotar operaciones con varios criterios simultáneos.'
    },
    {
      title: 'Consulta histórica',
      valueDisplay: 'Inventarios',
      badge: 'Temporal',
      note: 'La consulta histórica permite seguir operaciones en inventarios anteriores y detectar cambios de código, programa o encaje temático.'
    },
    {
      title: 'Fichas IOE',
      valueDisplay: 'Plan + programa',
      badge: 'Operativa',
      note: 'Las fichas individuales muestran organismo, unidad ejecutora, clase, sector, metodología, periodicidad, tipo de difusión y encaje en plan y programa.'
    },
    {
      title: 'Cobertura institucional',
      valueDisplay: '4',
      badge: 'Sistema',
      note: 'La portada declara cobertura sobre operaciones del INE, ministerios, Banco de España y Consejo General del Poder Judicial.'
    }
  ],
  modules: [
    {
      family: 'Portada',
      title: 'Inventario actual',
      pill: '01/04/2026',
      scopeValue: '9',
      scopePeriod: 'filtros de consulta estables',
      accessValue: 'IOE actual',
      accessPeriod: 'portada y listados enlazados',
      keyValue: 'PEN',
      keyPeriod: 'punto de partida del Plan Estadístico Nacional',
      useValue: 'Entrada',
      usePeriod: 'localizar operaciones y su encaje',
      note: 'La portada del IOE explica que el inventario es instrumento fundamental de coordinación y planificación estadística y punto de partida para formular el Plan Estadístico Nacional.'
    },
    {
      family: 'Consulta',
      title: 'Búsqueda avanzada e histórica',
      pill: '2 rutas',
      scopeValue: 'Avanzada',
      scopePeriod: 'combinación de criterios',
      accessValue: 'Histórica',
      accessPeriod: 'inventarios anteriores',
      keyValue: 'Más allá del filtro',
      keyPeriod: 'cuando un solo eje no basta',
      useValue: 'Rastreo',
      usePeriod: 'cambios y búsquedas complejas',
      note: 'Estas dos rutas cubren los casos donde la navegación por un único filtro del inventario actual se queda corta o donde la operación debe seguirse en el tiempo.'
    },
    {
      family: 'Ficha INE',
      title: '30052 · Índices de Cifras de Negocios en la Industria',
      pill: 'INE',
      scopeValue: 'Autonómico',
      scopePeriod: 'nivel de desagregación',
      accessValue: 'Mensual',
      accessPeriod: 'difusión y recogida',
      keyValue: 'Sí UE / sí PEN / sí programa',
      keyPeriod: 'encaje programático y europeo',
      useValue: 'Coyuntural',
      usePeriod: 'minería e industria',
      note: 'La ficha 30052 muestra una operación INE clásica: mensual, coyuntural, autonómica, con plan 2025-2028, programa 2026 y legislación de la Unión Europea.'
    },
    {
      family: 'Ficha ministerial',
      title: '29086 · Indicadores Sintéticos de la Economía Española',
      pill: 'Ministerio',
      scopeValue: 'Nacional',
      scopePeriod: 'nivel de desagregación',
      accessValue: 'Mensual',
      accessPeriod: 'difusión coyuntural',
      keyValue: 'No UE / sí PEN / sí programa',
      keyPeriod: 'síntesis derivada de otras fuentes',
      useValue: 'Coyuntural',
      usePeriod: 'seguimiento económico agregado',
      note: 'La ficha 29086 contrasta bien con la anterior: depende del Ministerio de Economía, se construye a partir de otros resultados estadísticos y no figura como operación afectada por legislación de la UE.'
    },
    {
      family: 'Campos de ficha',
      title: 'Plan, programa y legislación UE',
      pill: 'Programático',
      scopeValue: 'Plan 2025-2028',
      scopePeriod: 'ficha de plan cuando aplica',
      accessValue: 'Programa 2026',
      accessPeriod: 'ficha anual y calendario',
      keyValue: 'UE',
      keyPeriod: 'sí o no, según operación',
      useValue: 'Gobernanza',
      usePeriod: 'prioridad, obligación y calendario',
      note: 'Las fichas IOE sirven también para leer el estatuto programático de una operación: si está en el plan, si entra en el programa anual y si la cubre legislación europea.'
    }
  ]
};

export async function loadIoeDashboard(profileId, { setStatus }) {
  const profile = getIoeProfile(profileId);
  if (!profile) {
    throw new Error(`Perfil no encontrado para ${profileId}`);
  }

  setStatus('Organizando el Inventario de Operaciones Estadísticas...', 'loading');

  return buildIoeDashboard(profile, IOE_REFERENCE);
}
