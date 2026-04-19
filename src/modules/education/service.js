import { buildEducationCultureDashboard } from './analysis.js';
import { getEducationProfile } from './profiles.js';

const EDUCATION_REFERENCE = {
  summary: {
    visibleRoutes: 8,
    latestLearningYear: 2022,
    latestHouseholdCourse: '2023-2024',
    latestPrivateCourse: '2020-2021',
    latestLibrariesYear: 2018,
    latestBooksYear: 2019,
    territorialRoutes: 2
  },
  accessCards: [
    {
      title: 'Portada temática',
      valueDisplay: '8 rutas',
      badge: 'Mapa',
      note: 'La portada visible de Educación y cultura abre ocho accesos verificables a operaciones o cursos publicados en esta sección temática del INE.'
    },
    {
      title: 'Aprendizaje adulto',
      valueDisplay: '2022',
      badge: 'Formación',
      note: 'La encuesta sobre participación de la población adulta en actividades de aprendizaje muestra resultados detallados para 2016 y 2022.'
    },
    {
      title: 'Gasto de hogares',
      valueDisplay: '2023-2024',
      badge: 'Hogares',
      note: 'La última edición visible del gasto de los hogares en educación corresponde al curso 2023-2024 y abre resultados globales y por comunidades autónomas.'
    },
    {
      title: 'Enseñanza privada',
      valueDisplay: '2020-2021',
      badge: 'Centros',
      note: 'La operación de financiación y gastos de la enseñanza privada muestra una edición visible 2020-2021 y conserva además las de 2014-2015 y 2009-2010.'
    },
    {
      title: 'Cultura documental',
      valueDisplay: '2018 / 2019',
      badge: 'Fondos',
      note: 'Las referencias visibles de bibliotecas y producción editorial de libros remiten a resultados detallados de 2018 y 2019 respectivamente.'
    }
  ],
  modules: [
    {
      family: 'Puerta INEbase',
      title: 'Educación y cultura',
      pill: 'Visible',
      scopeValue: '8',
      scopePeriod: 'rutas visibles verificadas',
      accessValue: 'INEbase',
      accessPeriod: 'portada temática',
      keyValue: 'Educación + cultura',
      keyPeriod: 'aprendizaje, gasto y producción cultural',
      useValue: 'Entrada',
      usePeriod: 'localizar la operación adecuada',
      note: 'La portada temática sirve como mapa de entrada y deja juntas operaciones sociales y culturales que en la API no aparecen como una sola base homogénea.'
    },
    {
      family: 'Aprendizaje',
      title: 'Participación de adultos en actividades de aprendizaje',
      pill: '2022',
      scopeValue: '2016 / 2022',
      scopePeriod: 'dos cortes detallados visibles',
      accessValue: 'Resultados',
      accessPeriod: 'nacionales y por CCAA',
      keyValue: 'Aprendizaje formal y no formal',
      keyPeriod: 'participación y barreras',
      useValue: 'Formación',
      usePeriod: 'seguir participación y acceso',
      note: 'Esta operación es la mejor puerta para preguntas de educación continua porque la propia navegación visible separa el corte 2022 y abre resultados nacionales y autonómicos.'
    },
    {
      family: 'Hogares',
      title: 'Gasto de los hogares en educación',
      pill: '2023-2024',
      scopeValue: 'Curso',
      scopePeriod: 'última edición visible',
      accessValue: 'Global + CCAA',
      accessPeriod: 'dos rutas de resultados',
      keyValue: 'Coste educativo',
      keyPeriod: 'esfuerzo de gasto familiar',
      useValue: 'Demanda',
      usePeriod: 'presión económica en educación',
      note: 'La edición 2023-2024 se presenta como la entrada más reciente para estudiar cuánto gastan los hogares y cómo se reparte ese esfuerzo entre territorios.'
    },
    {
      family: 'Oferta',
      title: 'Financiación y gastos de la enseñanza privada',
      pill: '2020-2021',
      scopeValue: '3',
      scopePeriod: 'ediciones visibles en portada',
      accessValue: 'Resultados generales',
      accessPeriod: 'operación publicada',
      keyValue: 'Centros privados',
      keyPeriod: 'financiación y estructura de gasto',
      useValue: 'Oferta',
      usePeriod: 'costes de provisión educativa',
      note: 'La operación de enseñanza privada aporta la cara de la oferta: no el gasto del hogar, sino la estructura de financiación y gasto de los centros privados.'
    },
    {
      family: 'Cultura',
      title: 'Bibliotecas y producción editorial de libros',
      pill: '2018 / 2019',
      scopeValue: '2 frentes',
      scopePeriod: 'equipamiento cultural y edición',
      accessValue: 'Resultados detallados',
      accessPeriod: 'años visibles en portada',
      keyValue: 'Bibliotecas + libros',
      keyPeriod: 'infraestructura y producción cultural',
      useValue: 'Cultura',
      usePeriod: 'mapear base documental',
      note: 'Estos dos accesos dibujan el extremo cultural del bloque: bibliotecas como infraestructura y producción editorial de libros como salida del sistema cultural.'
    }
  ]
};

export async function loadEducationCultureDashboard(profileId, { setStatus }) {
  const profile = getEducationProfile(profileId);
  if (!profile) {
    throw new Error(`Perfil no encontrado para ${profileId}`);
  }

  setStatus('Organizando la sección oficial Educación y cultura del INE...');

  return buildEducationCultureDashboard(profile, EDUCATION_REFERENCE);
}
