import { buildSocialAnalysisDashboard } from './analysis.js';
import { getSocialAnalysisProfile } from './profiles.js';

const SOCIAL_ANALYSIS_REFERENCE = {
  summary: {
    visibleOperations: 5,
    inePeriodicOperations: 2,
    archivedOperations: 2,
    externalOperations: 1,
    genderThemes: 8,
    latestGenderUpdateYear: 2025,
    europeEdition: 2020,
    previousEuropeEditions: 3,
    indicatorsEdition: 2011,
    indicatorsDomains: 10,
    indicatorsScopes: 3,
    householdsYear: 2008,
    barometersCadence: 'Mensual'
  },
  accessCards: [
    {
      title: 'Portada temática',
      valueDisplay: '5 accesos',
      badge: 'Mapa',
      note: 'La categoría visible de Análisis sociales reúne cinco puertas verificables: dos operaciones periódicas del INE, dos referencias históricas y un enlace a otro organismo del sistema estadístico.'
    },
    {
      title: 'Mujeres y hombres en España',
      valueDisplay: 'Continua',
      badge: 'Género',
      note: 'La categoría la presenta como actualización continua y la ficha del Plan 2025-2028 la describe como síntesis de indicadores de género construida a partir de diversas fuentes.'
    },
    {
      title: 'Europa',
      valueDisplay: '2020',
      badge: 'UE',
      note: 'La publicación La vida de las mujeres y hombres en Europa mantiene visible su edición 2020 y conserva además ediciones anteriores de 2019, 2018 y 2017.'
    },
    {
      title: 'Indicadores sociales',
      valueDisplay: '2011',
      badge: 'Archivo',
      note: 'Indicadores sociales aparece como referencia histórica del bloque y funciona mejor como compendio documental que como panel coyuntural vivo.'
    },
    {
      title: 'Hogares y medio ambiente',
      valueDisplay: '2008',
      badge: 'Legado',
      note: 'La Encuesta de hogares y medio ambiente 2008 queda visible como operación sin periodicidad establecida y aporta contexto histórico sobre hábitos y entorno.'
    },
    {
      title: 'Barómetros de Opinión',
      valueDisplay: 'Mensual',
      badge: 'CIS',
      note: 'El bloque también enlaza a Barómetros de Opinión, operación nacional mensual del CIS incluida en el IOE y útil para preguntas de opinión pública.'
    }
  ],
  modules: [
    {
      family: 'Puerta INEbase',
      title: 'Análisis sociales',
      pill: 'Visible',
      scopeValue: '5',
      scopePeriod: 'accesos verificables',
      accessValue: 'INEbase',
      accessPeriod: 'categoría temática',
      keyValue: 'Síntesis social',
      keyPeriod: 'género, Europa, archivo y opinión',
      useValue: 'Entrada',
      usePeriod: 'localizar la pieza correcta',
      note: 'La portada no agrupa una única estadística: ordena publicaciones y operaciones con naturalezas distintas dentro de una misma capa de análisis social.'
    },
    {
      family: 'Género',
      title: 'Mujeres y hombres en España',
      pill: 'Continua',
      scopeValue: '8',
      scopePeriod: 'temas visibles en la ficha metodológica',
      accessValue: 'España',
      accessPeriod: 'ámbito nacional',
      keyValue: 'Indicadores de género',
      keyPeriod: 'síntesis multifuente',
      useValue: 'Seguimiento',
      usePeriod: 'desigualdades y brechas',
      note: 'Es la pieza más viva del bloque porque el INE la mantiene en actualización continua y la usa para introducir perspectiva de género en la información estadística social.'
    },
    {
      family: 'Comparación UE',
      title: 'La vida de las mujeres y hombres en Europa',
      pill: '2020',
      scopeValue: '2020',
      scopePeriod: 'última edición visible',
      accessValue: 'UE',
      accessPeriod: 'comparación europea',
      keyValue: 'Retrato estadístico',
      keyPeriod: 'visual e interactivo',
      useValue: 'Benchmark',
      usePeriod: 'España frente a Europa',
      note: 'La publicación de Eurostat con colaboración del INE funciona como comparador europeo y la versión en español añade referencias específicas a la sociedad española.'
    },
    {
      family: 'Archivo social',
      title: 'Indicadores sociales',
      pill: '2011',
      scopeValue: '10',
      scopePeriod: 'campos sociales clásicos',
      accessValue: '3 escalas',
      accessPeriod: 'nacional, CCAA/provincias y UE',
      keyValue: 'Compendio',
      keyPeriod: 'lectura transversal',
      useValue: 'Histórico',
      usePeriod: 'marco social amplio',
      note: 'Indicadores sociales sigue siendo útil como marco transversal porque condensa población, trabajo, renta, protección social, salud, medio ambiente y cultura en una sola pieza histórica.'
    },
    {
      family: 'Legado',
      title: 'Encuesta de hogares y medio ambiente 2008',
      pill: '2008',
      scopeValue: '2008',
      scopePeriod: 'último año visible',
      accessValue: 'Hogares',
      accessPeriod: 'hábitos y entorno',
      keyValue: 'Medio ambiente',
      keyPeriod: 'relación hogar-entorno',
      useValue: 'Contexto',
      usePeriod: 'serie ya cerrada',
      note: 'Conviene tratarla como referencia histórica de comportamiento y entorno doméstico, no como una fuente periódica en seguimiento.'
    },
    {
      family: 'Opinión pública',
      title: 'Barómetros de Opinión',
      pill: 'Mensual',
      scopeValue: 'CIS',
      scopePeriod: 'otro organismo',
      accessValue: 'Mensual',
      accessPeriod: 'difusión y recogida',
      keyValue: 'Pulso social',
      keyPeriod: 'situación política y económica',
      useValue: 'Opinión',
      usePeriod: 'actualidad y valoración subjetiva',
      note: 'Esta ficha sirve para separar claramente el análisis social estructural del bloque INE y el seguimiento mensual de opinión pública que recae en el CIS.'
    }
  ]
};

export async function loadSocialAnalysisDashboard(profileId, { setStatus }) {
  const profile = getSocialAnalysisProfile(profileId);
  if (!profile) {
    throw new Error(`Perfil no encontrado para ${profileId}`);
  }

  setStatus('Organizando la sección oficial Análisis sociales del INE...');

  return buildSocialAnalysisDashboard(profile, SOCIAL_ANALYSIS_REFERENCE);
}
