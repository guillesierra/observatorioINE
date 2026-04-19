import { buildEuropeanStatisticsDashboard } from './analysis.js';
import { getEuropeProfile } from './profiles.js';

const EUROPE_REFERENCE = {
  summary: {
    featuredPublications: 7,
    currentAccessPoints: 4,
    serverNetwork: '26+1',
    legalUpdate: '05/08/2025'
  },
  accessCards: [
    {
      title: 'Eurostat',
      valueDisplay: 'Portal',
      badge: 'Dato',
      note: 'Eurostat se presenta como la casa de las estadísticas y datos de alta calidad sobre Europa y concentra acceso a datos, noticias, publicaciones y ayuda.'
    },
    {
      title: 'Database',
      valueDisplay: '9 temas',
      badge: 'Base',
      note: 'La base de datos organiza conjuntos detallados y seleccionados en 9 temas estadísticos y actualiza el árbol dos veces al día a las 11:00 y 23:00 CET.'
    },
    {
      title: 'Statistics Explained',
      valueDisplay: 'Guía',
      badge: 'Lectura',
      note: 'Statistics Explained se presenta como la guía para las estadísticas europeas y sirve para contexto, definiciones y narrativa metodológica.'
    },
    {
      title: 'Infoeuropea',
      valueDisplay: 'ESDS',
      badge: 'Soporte',
      note: 'El servicio del INE dirige a la red ESDS coordinada por Eurostat para atender consultas en la propia lengua del usuario.'
    },
    {
      title: 'Release calendar',
      valueDisplay: 'CET/CEST',
      badge: 'Agenda',
      note: 'El calendario de publicaciones de Eurostat usa la zona horaria Europe/Luxembourg y centraliza próximas difusiones.'
    }
  ],
  modules: [
    {
      family: 'Puerta INE',
      title: 'Información estadística europea',
      pill: 'Disponible',
      scopeValue: 'Curación',
      scopePeriod: 'contenidos divulgativos y enlaces',
      accessValue: 'INE',
      accessPeriod: 'entrada en español',
      keyValue: '7 + 4',
      keyPeriod: 'publicaciones destacadas y accesos de actualidad',
      useValue: 'Orientación',
      usePeriod: 'primer punto de entrada',
      note: 'La página del INE reúne siete publicaciones o infografías destacadas en español y cuatro enlaces rápidos a actualidad de Eurostat.'
    },
    {
      family: 'Servicio',
      title: 'Datos europeos',
      pill: 'Disponible',
      scopeValue: 'Datos',
      scopePeriod: 'tablas predefinidas y bases comparables',
      accessValue: 'Libre',
      accessPeriod: 'uso gratuito',
      keyValue: 'Registro inmediato',
      keyPeriod: 'para alertas, bulk download y personalización',
      useValue: 'Consulta',
      usePeriod: 'acceso al dato armonizado',
      note: 'La página del INE explica que el uso de la información de Eurostat es libre y gratuito, aunque el registro abre funciones adicionales como alertas, descargas masivas o personalización.'
    },
    {
      family: 'Soporte',
      title: 'Infoeuropea y ESDS',
      pill: 'Disponible',
      scopeValue: 'Ayuda',
      scopePeriod: 'servicio de consulta y apoyo',
      accessValue: 'ESDS',
      accessPeriod: 'red coordinada por Eurostat',
      keyValue: 'Tu idioma',
      keyPeriod: 'atención en la lengua del usuario',
      useValue: 'Soporte',
      usePeriod: 'dudas de acceso, búsqueda o producto',
      note: 'El INE remite a la red de centros ESDS para atender dudas relacionadas con información estadística europea en la propia lengua del usuario.'
    },
    {
      family: 'Red',
      title: 'Servidores estadísticos de la UE',
      pill: 'Disponible',
      scopeValue: 'Enlaces',
      scopePeriod: 'oficinas estadísticas nacionales y Eurostat',
      accessValue: '26+1',
      accessPeriod: 'oficinas nacionales visibles más Eurostat',
      keyValue: 'Red SEE',
      keyPeriod: 'puerta a institutos homólogos',
      useValue: 'Contraste',
      usePeriod: 'fuentes nacionales comparables',
      note: 'La página de servidores del INE funciona como directorio rápido de oficinas estadísticas nacionales de la UE y de Eurostat.'
    },
    {
      family: 'Gobernanza',
      title: 'Marco jurídico del SEE',
      pill: 'Actualizado',
      scopeValue: 'Normativa',
      scopePeriod: 'SEE y SEBC con marcos independientes',
      accessValue: '223/2009',
      accessPeriod: 'reglamento de estadística europea',
      keyValue: '2021/690',
      keyPeriod: 'Programa Estadístico Europeo 2021-2027',
      useValue: 'Contexto',
      usePeriod: 'base legal y obligaciones',
      note: 'El marco jurídico del SEE del INE destaca el Reglamento 223/2009, el Programa Estadístico Europeo 2021-2027 y una fecha última de modificación de 5 de agosto de 2025 para las normas de la UE que afectan a la producción estadística estatal.'
    },
    {
      family: 'Calidad',
      title: 'Código de Buenas Prácticas',
      pill: 'Disponible',
      scopeValue: 'Calidad',
      scopePeriod: 'principios de independencia, fiabilidad y comparabilidad',
      accessValue: 'CBP',
      accessPeriod: 'marco común del SEE',
      keyValue: 'Comité consultivo',
      keyPeriod: 'control independiente del SEE',
      useValue: 'Garantía',
      usePeriod: 'credibilidad y calidad estadística',
      note: 'La página del INE sobre calidad explica el papel del Código de Buenas Prácticas, del comité consultivo europeo para la gobernanza estadística y del marco de garantía de calidad del ESS.'
    }
  ]
};

export async function loadEuropeanStatisticsDashboard(profileId, { setStatus }) {
  const profile = getEuropeProfile(profileId);
  if (!profile) {
    throw new Error(`Perfil no encontrado para ${profileId}`);
  }

  setStatus('Organizando accesos oficiales del INE y Eurostat...', 'loading');

  return buildEuropeanStatisticsDashboard(profile, EUROPE_REFERENCE);
}
