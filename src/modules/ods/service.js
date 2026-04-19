import { buildOdsDashboard } from './analysis.js';
import { getOdsProfile } from './profiles.js';

const ODS_REFERENCE = {
  summary: {
    objectives: 17,
    targets: 169,
    measurableIndicators: 234,
    globalIndicators: 232,
    euIndicators: 100,
    coveragePercent: 83,
    coveredIndicators: 207,
    availableIndicators: 185,
    subindicators: 532,
    nonApplicableIndicators: 7,
    nonRelevantIndicators: 15
  },
  accessCards: [
    {
      title: 'Portada ODS',
      valueDisplay: '17 objetivos',
      badge: 'Navega',
      note: 'La portada del INE ordena la Agenda 2030 por objetivo y concentra publicaciones recientes, infografías y acceso a indicadores.'
    },
    {
      title: 'Información ODS',
      valueDisplay: '232 / 100',
      badge: 'Marco',
      note: 'La página metodológica separa el marco mundial de 232 indicadores adoptados por la ONU y la selección europea de 100 indicadores propuesta por Eurostat.'
    },
    {
      title: 'Medición 2025',
      valueDisplay: '83%',
      badge: 'Cobertura',
      note: 'El informe Medición del progreso 2025 resume cobertura, disponibilidad y avance por objetivos y metas a partir del año base 2015.'
    },
    {
      title: 'Objetivo 17',
      valueDisplay: '15 / 4 / 5',
      badge: 'Estados',
      note: 'La página del objetivo 17 muestra una mezcla real de 15 indicadores disponibles, 4 no aplicables y 5 en exploración de fuentes de datos.'
    },
    {
      title: 'Indicador 8.5.2',
      valueDisplay: 'Serie + SDMX',
      badge: 'Detalle',
      note: 'La ficha individual verificada expone serie, CCAA, sexo, edad, tablas de resultados, metadatos, fuente y descarga SDMX con últimos periodos entre 2022 y 2024 según subindicador.'
    }
  ],
  modules: [
    {
      family: 'Puerta INE',
      title: 'Plataforma nacional ODS',
      pill: 'Continua',
      scopeValue: '234',
      scopePeriod: 'indicadores medibles en la plataforma',
      accessValue: '17',
      accessPeriod: 'objetivos con navegación propia',
      keyValue: 'Disponible',
      keyPeriod: 'operación incluida en el programa anual vigente',
      useValue: 'Entrada',
      usePeriod: 'objetivos, publicaciones e infografías',
      note: 'La portada del INE se presenta como operación disponible, de periodicidad continua, y sirve como primer punto de entrada a todo el bloque ODS.'
    },
    {
      family: 'Metodología',
      title: 'Información ODS',
      pill: 'Contexto',
      scopeValue: '232',
      scopePeriod: 'indicadores mundiales adoptados por la ONU',
      accessValue: '100',
      accessPeriod: 'indicadores seleccionados por Eurostat para la UE',
      keyValue: 'I / II / III',
      keyPeriod: 'clasificación por desarrollo metodológico y disponibilidad',
      useValue: 'Marco',
      usePeriod: 'ONU, UE y coordinación estadística',
      note: 'La página de información explica el marco global de indicadores, su clasificación por niveles y el papel coordinador del INE dentro del Sistema Estadístico Estatal.'
    },
    {
      family: 'Progreso',
      title: 'Medición del progreso 2025',
      pill: '2025',
      scopeValue: '83%',
      scopePeriod: 'cobertura del marco mundial en diciembre de 2025',
      accessValue: '207',
      accessPeriod: 'indicadores cubiertos',
      keyValue: '185 / 532',
      keyPeriod: 'indicadores disponibles y subindicadores',
      useValue: 'Agregado',
      usePeriod: 'avance por objetivos y metas',
      note: 'El informe 2025 agrega el progreso nacional desde 2015 hasta el último dato disponible y documenta cobertura, disponibilidad y comportamiento comparado entre objetivos.'
    },
    {
      family: 'Objetivo',
      title: 'Objetivo 17 como ejemplo',
      pill: 'Mixto',
      scopeValue: '15',
      scopePeriod: 'indicadores disponibles',
      accessValue: '4',
      accessPeriod: 'no aplicables',
      keyValue: '5',
      keyPeriod: 'explorando fuentes de datos',
      useValue: 'Estado',
      usePeriod: 'lectura objetivo a objetivo',
      note: 'La página del objetivo 17 deja visible que el seguimiento ODS no es binario: en un mismo objetivo conviven indicadores publicados, no aplicables y aún en fase de exploración.'
    },
    {
      family: 'Indicador',
      title: 'Ficha individual 8.5.2',
      pill: 'SDMX',
      scopeValue: 'Serie',
      scopePeriod: 'histórico y dato base 2015',
      accessValue: 'CCAA / sexo / edad',
      accessPeriod: 'desgloses visibles en la ficha verificada',
      keyValue: '2024',
      keyPeriod: 'último periodo visible en varios subindicadores',
      useValue: 'Detalle',
      usePeriod: 'serie, tablas, metadatos y descarga',
      note: 'La ficha del indicador 8.5.2 es una buena muestra del nivel de detalle operativo del portal: varios subindicadores, desgloses temáticos y acceso directo a resultados y metadatos.'
    }
  ]
};

export async function loadOdsDashboard(profileId, { setStatus }) {
  const profile = getOdsProfile(profileId);
  if (!profile) {
    throw new Error(`Perfil no encontrado para ${profileId}`);
  }

  setStatus('Organizando la plataforma oficial ODS del INE...', 'loading');

  return buildOdsDashboard(profile, ODS_REFERENCE);
}
