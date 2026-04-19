import { buildTerritorialDashboard } from './analysis.js';
import { getTerritorialProfile } from './profiles.js';

const TERRITORIAL_REFERENCE = {
  summary: {
    topicCount: 9,
    viewModes: 3,
    geoLevels: 3,
    latestVerified: '2026M02'
  },
  navigation: [
    {
      title: 'Mapa',
      valueDisplay: 'Visual',
      badge: 'Vista',
      note: 'La aplicación permite comparar el indicador territorial en mapa con selección dinámica de periodo y nivel geográfico.'
    },
    {
      title: 'Gráficos',
      valueDisplay: 'Ranking',
      badge: 'Vista',
      note: 'La vista de gráficos habilita rankings y cambios de territorio desde barras, leyendas y sectores según el indicador.'
    },
    {
      title: 'Tabla',
      valueDisplay: 'Detalle',
      badge: 'Vista',
      note: 'La tabla completa la lectura visual cuando necesitas contraste exacto o revisar territorios no visibles en el gráfico.'
    },
    {
      title: 'Temas',
      valueDisplay: '9',
      badge: 'Índice',
      note: 'El índice general agrupa nueve capítulos temáticos bajo una sola aplicación territorial.'
    },
    {
      title: 'Descarga',
      valueDisplay: 'PNG',
      badge: 'Salida',
      note: 'La vista gráfica verificada del INE ofrece descarga directa en formato PNG para reutilización rápida.'
    }
  ],
  themes: [
    {
      family: 'Tema visible',
      title: 'Agricultura y medio ambiente',
      pill: 'Actualizando',
      statusValue: 'En curso',
      statusPeriod: 'capítulo observado',
      exampleValue: 'Sin detalle',
      examplePeriod: 'la página muestra actualización',
      periodValue: 'n/d',
      periodPeriod: 'sin corte visible hoy',
      accessValue: 'Capítulo',
      accessPeriod: '4332',
      note: 'El capítulo territorial de Agricultura y medio ambiente muestra el aviso de actualización de indicadores en el momento de la comprobación.'
    },
    {
      family: 'Tema visible',
      title: 'Ciencia y tecnología',
      pill: 'Disponible',
      statusValue: 'Activo',
      statusPeriod: 'capítulo observado',
      exampleValue: 'I+D + TIC',
      examplePeriod: 'gasto en I+D y digitalización empresarial',
      periodValue: '2024',
      periodPeriod: 'últimos ejemplos visibles',
      accessValue: 'Capítulo',
      accessPeriod: '4333',
      note: 'La página verificada muestra gasto e investigadores en I+D, biotecnología y varios indicadores TIC empresariales con corte visible en 2024.'
    },
    {
      family: 'Tema visible',
      title: 'Demografía y población',
      pill: 'Actualizando',
      statusValue: 'En curso',
      statusPeriod: 'capítulo observado',
      exampleValue: 'Demografía',
      examplePeriod: 'esperanza de vida, población y migración en la vista gráfica',
      periodValue: 'Variable',
      periodPeriod: 'según indicador y nivel',
      accessValue: 'Capítulo',
      accessPeriod: '4334',
      note: 'El capítulo general muestra mensaje de actualización, pero la vista gráfica verificada confirma indicadores demográficos, navegación por mapa, gráficos y tabla, y selección de CCAA, provincias y municipios.'
    },
    {
      family: 'Tema visible',
      title: 'Economía',
      pill: 'Disponible',
      statusValue: 'Activo',
      statusPeriod: 'capítulo observado',
      exampleValue: 'Empresas',
      examplePeriod: 'mercantiles y deudores concursados',
      periodValue: '2024-2025M07',
      periodPeriod: 'últimos ejemplos visibles',
      accessValue: 'Capítulo',
      accessPeriod: '4335',
      note: 'La página económica verificada muestra empresas en 2024 y series mensuales de sociedades mercantiles creadas, disueltas y que amplían capital en 2025M07.'
    },
    {
      family: 'Tema visible',
      title: 'Industria, energía y construcción',
      pill: 'Índice',
      statusValue: 'Visible',
      statusPeriod: 'índice general',
      exampleValue: 'Tema listado',
      examplePeriod: 'sin inspección directa del capítulo',
      periodValue: 'n/d',
      periodPeriod: 'no verificado en esta iteración',
      accessValue: 'Índice',
      accessPeriod: 'entrada general',
      note: 'El índice general de Estadísticas territoriales incluye este tema, pero en esta iteración no he validado su capítulo territorial individual para no inventar cortes o indicadores.'
    },
    {
      family: 'Tema visible',
      title: 'Mercado laboral',
      pill: 'Disponible',
      statusValue: 'Activo',
      statusPeriod: 'capítulo observado',
      exampleValue: 'EPA + costes',
      examplePeriod: 'ocupación, paro y costes laborales',
      periodValue: '2025T4 / 2025T3',
      periodPeriod: 'últimos ejemplos visibles',
      accessValue: 'Capítulo',
      accessPeriod: '4337',
      note: 'La página verificada de mercado laboral muestra población ocupada y parada, tasas de actividad y paro en 2025T4, junto a costes laborales en 2025T3 y salarios en 2023.'
    },
    {
      family: 'Tema visible',
      title: 'Nivel y condiciones de vida',
      pill: 'Disponible',
      statusValue: 'Activo',
      statusPeriod: 'capítulo observado',
      exampleValue: 'IPC + renta',
      examplePeriod: 'precios, renta, gasto y equipamiento TIC',
      periodValue: '2026M02 / 2025 / 2024',
      periodPeriod: 'últimos ejemplos visibles',
      accessValue: 'Capítulo',
      accessPeriod: '4338',
      note: 'La página verificada cruza IPC 2026M02, índice de precios de vivienda 2025T4, renta y pobreza 2025, gasto 2024 y varios indicadores TIC y de sinhogarismo.'
    },
    {
      family: 'Tema visible',
      title: 'Servicios',
      pill: 'Disponible',
      statusValue: 'Activo',
      statusPeriod: 'capítulo observado',
      exampleValue: 'Servicios + turismo + transporte',
      examplePeriod: 'servicios, comercio, alojamiento y autobús urbano',
      periodValue: '2026M01 / 2026M02',
      periodPeriod: 'últimos ejemplos visibles',
      accessValue: 'Capítulo',
      accessPeriod: '4339',
      note: 'La página verificada de servicios llega a 2026M01 en varios bloques y a 2026M02 en hotelería, integrando actividad, turismo y transporte en una sola lectura territorial.'
    },
    {
      family: 'Tema visible',
      title: 'Sociedad',
      pill: 'Índice',
      statusValue: 'Visible',
      statusPeriod: 'índice general',
      exampleValue: 'Tema listado',
      examplePeriod: 'sin inspección directa del capítulo',
      periodValue: 'n/d',
      periodPeriod: 'no verificado en esta iteración',
      accessValue: 'Índice',
      accessPeriod: 'entrada general',
      note: 'El índice general incluye Sociedad como capítulo de la aplicación territorial, pero aquí no afirmo cortes concretos porque no he validado su página temática completa.'
    }
  ]
};

export async function loadTerritorialDashboard(profileId, { setStatus }) {
  const profile = getTerritorialProfile(profileId);
  if (!profile) {
    throw new Error(`Perfil no encontrado para ${profileId}`);
  }

  setStatus('Organizando la aplicación territorial oficial del INE...', 'loading');

  return buildTerritorialDashboard(profile, TERRITORIAL_REFERENCE);
}
