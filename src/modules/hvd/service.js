import { buildHvdDashboard } from './analysis.js';
import { getHvdProfile } from './profiles.js';

const HVD_REFERENCE = {
  summary: {
    collectionsVisible: 18,
    datasetLinks: 18,
    bulkLinks: 17,
    apiMetadataLinks: 15,
    inventoryLinks: 17,
    methodologyLinks: 17,
    euCategories: 6,
    tourismOperations: 6
  },
  accessCards: [
    {
      title: 'DATASET',
      valueDisplay: '18',
      badge: 'Visible',
      note: 'Las 18 colecciones visibles del catálogo HVD del INE muestran acceso directo a tablas o resultados navegables.'
    },
    {
      title: 'BULKDATA',
      valueDisplay: '17',
      badge: 'Masivo',
      note: 'El bulk download aparece en 17 filas visibles; la fila de Producción industrial no muestra ese enlace en la matriz actual.'
    },
    {
      title: 'API metadata',
      valueDisplay: '15',
      badge: 'API',
      note: 'Quince filas visibles enlazan de forma explícita a la metadata de operaciones en `wstempus`.'
    },
    {
      title: 'IOE / metodología',
      valueDisplay: '17 / 17',
      badge: 'Contexto',
      note: 'En 17 filas el menú metadata ofrece tanto Inventario de Operaciones como informe metodológico.'
    },
    {
      title: 'Reglamento UE',
      valueDisplay: '2023/138',
      badge: 'Marco',
      note: 'El reglamento europeo fija seis categorías HVD, exige publicación en formato legible por máquina vía API y, cuando proceda, también por bulk download.'
    }
  ],
  modules: [
    {
      family: 'Industria y ventas',
      title: 'Producción, precios y volumen de ventas',
      pill: '3 colecciones',
      scopeValue: '3',
      scopePeriod: 'producción industrial, IPRI y volumen de ventas',
      accessValue: 'EIP / IPRI / ICM-IPSS',
      accessPeriod: 'dataset y metadata según fila',
      keyValue: '17/15',
      keyPeriod: 'bulk y API no son universales',
      useValue: 'Coyuntura',
      usePeriod: 'actividad industrial y servicios',
      note: 'Este bloque abre el catálogo por el frente más operativo: una fila de producción industrial con dataset y metadata, y dos filas adicionales con bulk y enlaces API a precios y ventas.'
    },
    {
      family: 'Turismo',
      title: 'Flujos turísticos en Europa',
      pill: '1 colección',
      scopeValue: '6',
      scopePeriod: 'operaciones visibles en metadata',
      accessValue: 'FRONTUR',
      accessPeriod: 'fronteras y entradas',
      keyValue: 'EOH + EOAP + EOAC + EOTR + ETR',
      keyPeriod: 'ocupación y residentes',
      useValue: 'Turismo',
      usePeriod: 'flujos, pernoctaciones y residentes',
      note: 'La fila de turismo es la más compuesta del catálogo: desde un único acceso HVD despliega seis operaciones estadísticas visibles en el menú metadata.'
    },
    {
      family: 'Macromagnitudes',
      title: 'Precios y cuentas nacionales',
      pill: '4 colecciones',
      scopeValue: 'IPCA',
      scopePeriod: 'precios armonizados',
      accessValue: 'PIB',
      accessPeriod: 'principales agregados',
      keyValue: 'Empresas / hogares',
      keyPeriod: 'indicadores sectoriales',
      useValue: 'Macro',
      usePeriod: 'precios y agregados nacionales',
      note: 'Aquí se agrupan el IPCA, los principales agregados del PIB y dos bloques de indicadores sobre empresas y hogares dentro de la contabilidad nacional.'
    },
    {
      family: 'Sector público',
      title: 'Gastos públicos y cuentas ambientales',
      pill: '2 colecciones',
      scopeValue: 'AA.PP.',
      scopePeriod: 'gastos e ingresos públicos',
      accessValue: 'Ambiental',
      accessPeriod: 'cuentas y estadísticas medioambientales',
      keyValue: 'Dataset + bulk',
      keyPeriod: 'acceso documental y descarga',
      useValue: 'Fiscal / verde',
      usePeriod: 'finanzas públicas y cuentas ambientales',
      note: 'El catálogo HVD del INE también incorpora el frente fiscal y ambiental, útil para reutilización transversal más allá de la estadística coyuntural clásica.'
    },
    {
      family: 'Demografía y bienestar',
      title: 'Población, fecundidad, mortalidad, pobreza y desigualdad',
      pill: '5 colecciones',
      scopeValue: '5',
      scopePeriod: 'demografía y condiciones de vida',
      accessValue: 'IDB / TM / ECV',
      accessPeriod: 'operaciones visibles en metadata',
      keyValue: 'Población + ECV',
      keyPeriod: 'estructura, fecundidad, mortalidad y renta',
      useValue: 'Social',
      usePeriod: 'demografía y bienestar',
      note: 'Este bloque junta indicadores demográficos básicos, tablas de mortalidad y la ECV para cubrir población, natalidad, mortalidad, pobreza y desigualdad.'
    },
    {
      family: 'Mercado laboral',
      title: 'Empleo, desempleo y mano de obra potencial',
      pill: '3 colecciones',
      scopeValue: 'EPA',
      scopePeriod: 'empleo y desempleo',
      accessValue: '293',
      accessPeriod: 'API metadata compartida visible',
      keyValue: 'Mano de obra potencial',
      keyPeriod: 'fila propia en el catálogo',
      useValue: 'Laboral',
      usePeriod: 'oferta efectiva y potencial de trabajo',
      note: 'Las tres filas laborales pivotan sobre la EPA y amplían el foco desde empleo y desempleo observados hasta la mano de obra potencial.'
    },
    {
      family: 'Marco UE',
      title: 'High-value datasets según la UE',
      pill: '2023/138',
      scopeValue: '6',
      scopePeriod: 'categorías temáticas europeas',
      accessValue: 'APIs',
      accessPeriod: 'obligación mínima de difusión',
      keyValue: 'Bulk download',
      keyPeriod: 'cuando el anexo lo indique',
      useValue: 'Norma',
      usePeriod: 'reutilización y publicación',
      note: 'El Reglamento de Ejecución (UE) 2023/138 define seis categorías HVD, exige publicación en formatos legibles por máquina vía API y añade bulk download cuando el anexo lo requiere.'
    }
  ]
};

export async function loadHvdDashboard(profileId, { setStatus }) {
  const profile = getHvdProfile(profileId);
  if (!profile) {
    throw new Error(`Perfil no encontrado para ${profileId}`);
  }

  setStatus('Organizando el catálogo oficial HVD del INE...', 'loading');

  return buildHvdDashboard(profile, HVD_REFERENCE);
}
