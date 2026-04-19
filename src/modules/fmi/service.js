import { buildFmiDashboard } from './analysis.js';
import { getFmiProfile } from './profiles.js';

const FMI_REFERENCE = {
  summary: {
    adherenceDate: '12/02/2015',
    sectorCount: 4,
    latestMonthlyWindow: 'Feb/2026',
    latestQuarterlyWindow: 'Ene/2026 · 4ºT/2025 · 3ºT/2025',
    observanceBadge: 'SDDS Plus'
  },
  accessCards: [
    {
      title: 'NSDP España',
      valueDisplay: 'Portal',
      badge: 'INE',
      note: 'La página nacional del INE muestra último dato, dato previo, enlaces a la fuente, series temporales y más información para cada categoría.'
    },
    {
      title: 'SDMX',
      valueDisplay: 'Descarga',
      badge: 'DSBB',
      note: 'La propia portada indica que toda la información nacional publicada siguiendo el estándar DSBB está disponible para descarga en formato SDMX.'
    },
    {
      title: 'Fuentes',
      valueDisplay: 'INE · BE · IGAE',
      badge: 'Emisor',
      note: 'La página centraliza indicadores que remiten al INE, al Banco de España y, en el frente fiscal, a la IGAE según la categoría consultada.'
    },
    {
      title: 'DSBB',
      valueDisplay: 'SDDS Plus',
      badge: 'FMI',
      note: 'El marco institucional es el Dissemination Standards Bulletin Board del FMI, que fija cobertura, periodicidad, timeliness, ARC, metadatos e integridad.'
    },
    {
      title: 'Observancia 2024',
      valueDisplay: 'Cobertura total',
      badge: 'FMI',
      note: 'El informe anual 2024 del FMI indica cumplimiento de cobertura para todas las categorías, sin flexibilidad de periodicidad y con incidencias puntuales en algunas categorías de timeliness y punctuality.'
    }
  ],
  modules: [
    {
      family: 'Sector Real',
      title: 'Actividad, empleo y precios',
      pill: '4ºT/2025 · Feb/2026',
      scopeValue: 'PIB',
      scopePeriod: '450.529 M€ en 4ºT/2025',
      accessValue: 'Paro',
      accessPeriod: '9,93% en 4ºT/2025',
      keyValue: 'IPC',
      keyPeriod: '101,261 en feb/2026',
      useValue: 'INE',
      usePeriod: 'cuentas, empleo, salarios, precios y población',
      note: 'El bloque real concentra cuentas nacionales, empleo, paro, costes laborales, IPC, IPRI y población, con ventanas recientes entre 4ºT/2025 y 1ºT/2026.'
    },
    {
      family: 'Sector Fiscal',
      title: 'AA.PP., ingresos y financiación',
      pill: '3ºT/2025 · Nov/2025',
      scopeValue: 'Financiación',
      scopePeriod: '15.096 M€ en 3ºT/2025',
      accessValue: 'Ingresos',
      accessPeriod: '188.841 M€ en 3ºT/2025',
      keyValue: 'Impuestos',
      keyPeriod: '112.901 M€ en 3ºT/2025',
      useValue: 'IGAE / BE',
      usePeriod: 'operaciones públicas y deuda del Estado',
      note: 'El frente fiscal mezcla operaciones trimestrales y anuales de las AA.PP. con operaciones del Estado y deuda pública, apoyándose en Banco de España e IGAE.'
    },
    {
      family: 'Sector Financiero',
      title: 'Dinero, crédito y tipos',
      pill: 'Ene/2026 · Feb/2026',
      scopeValue: 'M3',
      scopePeriod: '1.739.245 M€ en ene/2026',
      accessValue: 'Crédito interno',
      accessPeriod: '2.330.611 M€ en ene/2026',
      keyValue: 'Préstamos hogares',
      keyPeriod: '3,78% en ene/2026',
      useValue: 'BE',
      usePeriod: 'sector bancario, banco central y tipos',
      note: 'El bloque financiero reúne agregados monetarios, crédito, balance del banco central, otras sociedades financieras, deuda y tipos de interés con predominio de fuente Banco de España.'
    },
    {
      family: 'Sector Exterior',
      title: 'Balanza de pagos y reservas',
      pill: '4ºT/2025 · Feb/2026',
      scopeValue: 'Export. bienes',
      scopePeriod: '98.278 M€ en 4ºT/2025',
      accessValue: 'Import. bienes',
      accessPeriod: '110.397 M€ en 4ºT/2025',
      keyValue: 'Reservas',
      keyPeriod: '115.044 M€ en feb/2026',
      useValue: 'BE',
      usePeriod: 'balanza, reservas, IIP y deuda externa',
      note: 'El sector exterior combina balanza de pagos, activos de reserva, plantilla de reservas, posición de reserva en el FMI, posición de inversión internacional y deuda externa.'
    },
    {
      family: 'Observancia',
      title: 'SDDS Plus 2024',
      pill: 'FMI',
      scopeValue: 'Cobertura',
      scopePeriod: 'cumplida en todas las categorías',
      accessValue: 'Periodicidad',
      accessPeriod: 'sin flexibilidad; excede deuda central y población',
      keyValue: '2 / 5',
      keyPeriod: 'incidencias de timeliness y punctuality',
      useValue: 'NSDP · ARC',
      usePeriod: 'marco de acceso, metadatos y calidad',
      note: 'El informe del FMI para 2024 señala cobertura completa y ausencia de flexibilidad en periodicidad, pero registra excepciones en timeliness para depository corporations survey y official reserve assets, y en punctuality para cinco categorías concretas.'
    }
  ]
};

export async function loadFmiDashboard(profileId, { setStatus }) {
  const profile = getFmiProfile(profileId);
  if (!profile) {
    throw new Error(`Perfil no encontrado para ${profileId}`);
  }

  setStatus('Organizando la página nacional del marco FMI...', 'loading');

  return buildFmiDashboard(profile, FMI_REFERENCE);
}
