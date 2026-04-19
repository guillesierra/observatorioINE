import { spawnSync } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadDemographyDashboard } from '../src/modules/demography/service.js';
import { loadEconomyDashboard } from '../src/modules/economy/service.js';
import { loadEnvironmentDashboard } from '../src/modules/environment/service.js';
import { loadExperimentalDashboard } from '../src/modules/experimental/service.js';
import { loadHealthDashboard } from '../src/modules/health/service.js';
import { loadIndustryDashboard } from '../src/modules/industry/service.js';
import { loadIpcDashboard } from '../src/modules/ipc/service.js';
import { loadLaborDashboard } from '../src/modules/labor/service.js';
import { loadLivingConditionsDashboard } from '../src/modules/living/service.js';
import { loadScienceDashboard } from '../src/modules/science/service.js';
import { loadSecurityDashboard } from '../src/modules/security/service.js';
import { loadServicesDashboard } from '../src/modules/services/service.js';
import { average, normalizeText } from '../src/utils/format.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const dataDir = path.join(projectRoot, 'data');
const generatedDir = path.join(projectRoot, 'src', 'generated');
const metricsJsonPath = path.join(dataDir, 'initial-fetch-metrics.json');
const analysisJsonPath = path.join(dataDir, 'synthesis-analysis.json');
const generatedModulePath = path.join(generatedDir, 'synthesis-dataset.js');
const databasePath = path.join(dataDir, 'observatory.sqlite');
const dbScriptPath = path.join(__dirname, 'build_synthesis_db.py');
const validationScriptPath = path.join(__dirname, 'validate_synthesis_artifacts.py');

const MIN_RELATION_SAMPLE = 12;
const MIN_FEATURE_COVERAGE = 12;
const MAX_RELATIONS = 12;
const MAX_EXPERIMENTAL_RELATIONS = 12;
const MAX_EXPERIMENTAL_RELATIONS_PER_PAIR = 2;
const MAX_EXPERIMENTAL_RELATIONS_PER_FEATURE = 1;

const DIRECT_EXPERIMENTAL_DOMAIN_PAIRS = new Set([
  'bienestar|seguridad',
  'bienestar|trabajo',
  'seguridad|trabajo'
]);

const RELATED_EXPERIMENTAL_DOMAIN_PAIRS = new Set([
  'bienestar|economia',
  'demografia|economia',
  'demografia|trabajo',
  'economia|trabajo'
]);

const EXPERIMENTAL_OBVIOUS_FEATURE_TOKENS = [
  'arope',
  'coste',
  'delitos',
  'empleo',
  'gini',
  'paro',
  'pobreza',
  'renta',
  'salari',
  'violencia'
];

const DOMAIN_LABELS = {
  precios: 'Precios',
  bienestar: 'Bienestar',
  seguridad: 'Seguridad',
  demografia: 'Demografía',
  economia: 'Economía',
  trabajo: 'Mercado laboral',
  servicios: 'Servicios',
  ciencia: 'Ciencia y digital',
  medioambiente: 'Medio ambiente'
};

const FEATURE_HUMAN_LABELS = {
  'living-conditions.incomeCurrent': 'la renta por persona',
  'living-conditions.householdCurrent': 'la renta por hogar',
  'living-conditions.povertyCurrent': 'la pobreza',
  'living-conditions.aropeCurrent': 'el riesgo de exclusión social',
  'living-conditions.giniCurrent': 'la desigualdad',
  'labor-costs.totalCurrent': 'el coste laboral por trabajador',
  'labor-costs.hourCurrent': 'el coste laboral por hora',
  'labor-costs.totalDelta5': 'el aumento reciente del coste laboral',
  'labor-costs.totalDelta15': 'el aumento del coste laboral a largo plazo',
  'labor-activity.unemploymentCurrent': 'el paro',
  'labor-activity.employmentCurrent': 'el empleo',
  'economy-accounts.delta15': 'el crecimiento económico de los últimos 15 años',
  'economy-accounts.employment15': 'el avance del empleo en los últimos 15 años',
  'demography-padron.foreignShare': 'el peso de la población extranjera',
  'demography-padron.seniorShare': 'el peso de las personas mayores',
  'demography-padron.seniorYouthGap': 'la distancia entre mayores y jóvenes',
  'demography-padron.growth15Pct': 'el crecimiento de la población en los últimos 15 años',
  'demography-padron.youthShare': 'el peso de niños y adolescentes',
  'demography-census.populationDeltaPct': 'el crecimiento reciente de la población',
  'construction-housing.priceIndex': 'la presión de la vivienda',
  'health.totalLifeCurrent': 'la esperanza de vida total',
  'health.maleLifeCurrent': 'la esperanza de vida de los hombres',
  'health.femaleLifeCurrent': 'la esperanza de vida de las mujeres',
  'health.gapCurrent': 'la brecha entre hombres y mujeres en esperanza de vida',
  'health.infantRateCurrent': 'la mortalidad infantil',
  'security.crimeDelta5Pct': 'el cambio reciente de los delitos',
  'labor-disability.prevalenceCurrent': 'el peso de la discapacidad',
  'science-rd.current': 'el esfuerzo en I+D',
  'science-rd.gapVsNational': 'la distancia en I+D frente a España',
  'science-rd.deltaVsMean': 'la distancia de la I+D frente a su nivel habitual',
  'science-tic.last3': 'el uso reciente de internet',
  'science-tic.daily': 'el uso diario de internet',
  'science-tic.severalDaily': 'el uso intensivo de internet',
  'science-tic.gapVsSpain': 'la ventaja digital frente a España',
  'science-tic.recencyGap': 'la distancia entre uso reciente y uso diario de internet',
  'science-tic.intensityGap': 'la distancia entre uso diario y uso muy frecuente de internet',
  'economy-accounts.indexCurrent': 'el nivel del PIB real',
  'economy-accounts.growthCurrent': 'el crecimiento económico actual',
  'economy-accounts.gap15': 'la distancia entre PIB y empleo a 15 años',
  'economy-finance.ticket': 'el ticket medio hipotecario',
  'economy-finance.ticketGap': 'la distancia del ticket hipotecario frente a España',
  'construction-housing.priceIndex': 'la presión de precios de la vivienda',
  'construction-housing.priceYoY': 'la subida reciente del precio de la vivienda',
  'construction-housing.salesYoY': 'el pulso reciente de las compraventas',
  'services-tourism.adrCurrent': 'el precio medio por habitación',
  'services-tourism.revparCurrent': 'el ingreso por habitación disponible',
  'services-tourism.avgStayCurrent': 'la estancia media hotelera',
  'services-tourism.travelersYoYCurrent': 'el cambio reciente de viajeros hoteleros',
  'services-tourism.overnightsYoYCurrent': 'el cambio reciente de las pernoctaciones hoteleras',
  'water.nonRegisteredShare': 'el agua no registrada',
  'water.lossesCurrent': 'las pérdidas reales de agua',
  'water.householdShare': 'el peso del agua que llega a los hogares',
  'waste.shareCurrent': 'la recogida separada de residuos',
  'other-environment.delta5Pct': 'el aumento reciente de la inversión ambiental',
  'other-environment.delta15Pct': 'el aumento de la inversión ambiental a largo plazo',
  'other-environment.dominantScopeShare': 'el peso del principal ámbito ambiental',
  'experimental-tourist-housing.shareCurrent': 'el peso de la vivienda turística',
  'experimental-tourist-housing.ratioCurrent': 'las plazas por vivienda turística',
  'experimental-tourist-housing.homesDelta12': 'el cambio reciente del stock de vivienda turística'
};

const FEATURE_AXIS_LABELS = {
  'ipc.gapVsSpain': 'Brecha del IPC frente a España',
  'ipc.delta5': 'Cambio del IPC a 5 años',
  'ipc.delta10': 'Cambio del IPC a 10 años',
  'ipc.historicalZ': 'Desviación del IPC frente a su media',
  'ipc.avgGap12': 'Brecha reciente media del IPC',
  'ipc.aboveCount': 'Meses recientes por encima de España',
  'living-conditions.incomeCurrent': 'Renta por persona',
  'living-conditions.householdCurrent': 'Renta por hogar',
  'living-conditions.povertyCurrent': 'Riesgo de pobreza',
  'living-conditions.aropeCurrent': 'AROPE',
  'living-conditions.giniCurrent': 'Índice de Gini',
  'health.totalLifeCurrent': 'Esperanza de vida total',
  'health.maleLifeCurrent': 'Esperanza de vida de los hombres',
  'health.femaleLifeCurrent': 'Esperanza de vida de las mujeres',
  'health.gapCurrent': 'Brecha de esperanza de vida',
  'health.infantRateCurrent': 'Mortalidad infantil',
  'security.crimeZ': 'Desviación de delitos frente a su media',
  'security.crimeDelta5Pct': 'Cambio de delitos a 5 años',
  'security.genderZ': 'Desviación de violencia de género frente a su media',
  'security.genderDelta5Pct': 'Cambio de violencia de género a 5 años',
  'security.domesticZ': 'Desviación de violencia doméstica frente a su media',
  'security.domesticDelta5Pct': 'Cambio de violencia doméstica a 5 años',
  'demography-padron.growth15Pct': 'Cambio de población a 15 años',
  'demography-padron.foreignShare': 'Peso de población extranjera',
  'demography-padron.seniorShare': 'Peso de población de 65 y más',
  'demography-padron.youthShare': 'Peso de población de 0 a 15 años',
  'demography-padron.seniorYouthGap': 'Brecha entre mayores y jóvenes',
  'demography-census.urbanShare': 'Peso urbano',
  'demography-census.metroShare': 'Peso metropolitano',
  'demography-census.ruralShare': 'Peso rural',
  'demography-census.urbanDelta': 'Cambio de urbanización',
  'demography-census.populationDeltaPct': 'Cambio reciente de población',
  'demography-events.growth': 'Crecimiento demográfico',
  'demography-events.natural': 'Saldo vegetativo',
  'demography-events.migration': 'Saldo migratorio exterior',
  'demography-events.birthDeath': 'Nacidos por 1000 defunciones',
  'demography-events.buffer': 'Compensación migratoria',
  'demography-events.growth15': 'Cambio del crecimiento a 15 años',
  'economy-accounts.growthCurrent': 'Crecimiento del PIB',
  'economy-accounts.indexCurrent': 'Índice de PIB real',
  'economy-accounts.delta15': 'Cambio del PIB a 15 años',
  'economy-accounts.employment15': 'Cambio del empleo a 15 años',
  'economy-accounts.gap15': 'Brecha PIB-empleo a 15 años',
  'economy-business.change5': 'Cambio del tejido empresarial a 5 años',
  'economy-business.soloShare': 'Peso de empresas sin asalariados',
  'economy-business.scaleShare': 'Peso de empresas de 20 o más',
  'economy-business.salaried5': 'Cambio de empresas con empleo a 5 años',
  'economy-finance.yoy': 'Variación interanual de hipotecas',
  'economy-finance.change5': 'Cambio de hipotecas a 5 años',
  'economy-finance.ticket': 'Ticket medio hipotecario',
  'economy-finance.ticketGap': 'Brecha del ticket hipotecario frente a España',
  'industry-energy.indexCurrent': 'Índice industrial actual',
  'industry-energy.variationCurrent': 'Variación industrial actual',
  'industry-energy.delta15': 'Cambio industrial a 15 años',
  'industry-energy.gapVsSpain': 'Brecha industrial frente a España',
  'industry-energy.energyGap': 'Brecha energética',
  'construction-housing.priceIndex': 'Índice del precio de la vivienda',
  'construction-housing.priceYoY': 'Variación del precio de la vivienda',
  'construction-housing.salesYoY': 'Variación de compraventas',
  'construction-housing.newShare': 'Peso de vivienda nueva',
  'labor-activity.employmentCurrent': 'Tasa de empleo',
  'labor-activity.unemploymentCurrent': 'Tasa de paro',
  'labor-activity.activityCurrent': 'Tasa de actividad',
  'labor-activity.employmentDelta5': 'Cambio del empleo a 5 años',
  'labor-activity.unemploymentDelta15': 'Cambio del paro a 15 años',
  'labor-costs.totalCurrent': 'Coste laboral por trabajador',
  'labor-costs.hourCurrent': 'Coste laboral por hora',
  'labor-costs.salaryShareCurrent': 'Peso salarial del coste laboral',
  'labor-costs.totalDelta5': 'Cambio del coste laboral a 5 años',
  'labor-costs.totalDelta15': 'Cambio del coste laboral a 15 años',
  'labor-disability.prevalenceCurrent': 'Prevalencia de la discapacidad',
  'labor-disability.activityDisabledCurrent': 'Actividad en discapacidad',
  'labor-disability.activityGapCurrent': 'Brecha de actividad en discapacidad',
  'labor-disability.prevalenceDeltaStart': 'Cambio de la prevalencia de discapacidad',
  'labor-other.current': 'Coste por hora extraordinaria',
  'labor-other.delta5': 'Cambio de la hora extra a 5 años',
  'labor-other.delta10': 'Cambio de la hora extra a 10 años',
  'labor-other.delta15': 'Cambio de la hora extra a 15 años',
  'labor-other.volatility': 'Volatilidad de la hora extra',
  'services-global.turnoverAnnualCurrent': 'Variación anual de negocio en servicios',
  'services-global.employmentAnnualCurrent': 'Variación anual de empleo en servicios',
  'services-global.turnoverYtdCurrent': 'Variación acumulada de negocio en servicios',
  'services-global.employmentYtdCurrent': 'Variación acumulada de empleo en servicios',
  'services-global.gapAnnual': 'Brecha anual entre negocio y empleo en servicios',
  'services-commerce.turnoverAnnualCurrent': 'Variación anual de ventas en comercio',
  'services-commerce.employmentAnnualCurrent': 'Variación anual de empleo en comercio',
  'services-commerce.turnoverYtdCurrent': 'Variación acumulada de ventas en comercio',
  'services-commerce.employmentYtdCurrent': 'Variación acumulada de empleo en comercio',
  'services-commerce.gapAnnual': 'Brecha anual entre ventas y empleo en comercio',
  'services-tourism.travelersYoYCurrent': 'Variación de viajeros hoteleros',
  'services-tourism.overnightsYoYCurrent': 'Variación de pernoctaciones hoteleras',
  'services-tourism.adrCurrent': 'ADR hotelero',
  'services-tourism.revparCurrent': 'RevPAR hotelero',
  'services-tourism.avgStayCurrent': 'Estancia media hotelera',
  'services-transport.annualCurrent': 'Variación anual del transporte',
  'services-transport.ytdCurrent': 'Variación acumulada del transporte',
  'services-transport.shareCurrent': 'Cuota del transporte',
  'services-transport.delta10': 'Cambio del transporte a 10 años',
  'science-rd.current': 'Gasto en I+D',
  'science-rd.gapVsNational': 'Brecha de I+D frente a España',
  'science-rd.delta5': 'Cambio de I+D a 5 años',
  'science-rd.delta10': 'Cambio de I+D a 10 años',
  'science-rd.delta15': 'Cambio de I+D a 15 años',
  'science-rd.deltaVsMean': 'Brecha de I+D frente a su media',
  'science-tic.last3': 'Uso reciente de internet',
  'science-tic.daily': 'Uso diario de internet',
  'science-tic.severalDaily': 'Uso intensivo de internet',
  'science-tic.gapVsSpain': 'Brecha digital frente a España',
  'science-tic.recencyGap': 'Distancia entre uso reciente y uso diario',
  'science-tic.intensityGap': 'Distancia entre uso diario y uso muy frecuente',
  'agriculture.averageSizeCurrent': 'Tamaño medio de explotación',
  'agriculture.imbalance': 'Desequilibrio entre superficie y explotaciones',
  'water.lossesCurrent': 'Pérdidas reales de agua',
  'water.nonRegisteredShare': 'Agua no registrada',
  'water.householdShare': 'Peso del agua distribuida a hogares',
  'water.zScore': 'Desviación del agua frente a su media',
  'waste.shareCurrent': 'Recogida separada de residuos',
  'waste.shareDelta5': 'Cambio de recogida separada a 5 años',
  'other-environment.delta5Pct': 'Cambio ambiental a 5 años',
  'other-environment.delta15Pct': 'Cambio ambiental a 15 años',
  'other-environment.dominantScopeShare': 'Peso del principal ámbito ambiental',
  'experimental-tourist-housing.shareCurrent': 'Peso de vivienda turística',
  'experimental-tourist-housing.ratioCurrent': 'Plazas por vivienda turística',
  'experimental-tourist-housing.homesDelta12': 'Cambio anual de viviendas turísticas'
};

const CANONICAL_TERRITORIES = [
  { id: 'andalucia', label: 'Andalucía' },
  { id: 'aragon', label: 'Aragón' },
  { id: 'asturias', label: 'Asturias, Principado de' },
  { id: 'balears', label: 'Balears, Illes' },
  { id: 'canarias', label: 'Canarias' },
  { id: 'cantabria', label: 'Cantabria' },
  { id: 'castilla-la-mancha', label: 'Castilla - La Mancha' },
  { id: 'castilla-y-leon', label: 'Castilla y León' },
  { id: 'cataluna', label: 'Cataluña' },
  { id: 'ceuta', label: 'Ceuta' },
  { id: 'comunitat-valenciana', label: 'Comunitat Valenciana' },
  { id: 'extremadura', label: 'Extremadura' },
  { id: 'galicia', label: 'Galicia' },
  { id: 'madrid', label: 'Madrid, Comunidad de' },
  { id: 'melilla', label: 'Melilla' },
  { id: 'murcia', label: 'Murcia, Región de' },
  { id: 'navarra', label: 'Navarra, Comunidad Foral de' },
  { id: 'pais-vasco', label: 'País Vasco' },
  { id: 'la-rioja', label: 'Rioja, La' }
];

const DATASET_CONFIGS = [
  {
    id: 'ipc',
    label: 'IPC',
    domainId: 'precios',
    load: (setStatus) => loadIpcDashboard({ setStatus }),
    extract: extractIpcMetrics
  },
  {
    id: 'living-conditions',
    label: 'Condiciones de vida',
    domainId: 'bienestar',
    load: (setStatus) => loadLivingConditionsDashboard('living-conditions-dashboard', { setStatus }),
    extract: extractMatrixMetrics
  },
  {
    id: 'health',
    label: 'Salud',
    domainId: 'bienestar',
    load: (setStatus) => loadHealthDashboard('health-dashboard', { setStatus }),
    extract: extractMatrixMetrics
  },
  {
    id: 'security',
    label: 'Seguridad y justicia',
    domainId: 'seguridad',
    load: (setStatus) => loadSecurityDashboard({ setStatus }),
    extract: extractSecurityMetrics
  },
  {
    id: 'demography-padron',
    label: 'Padrón',
    domainId: 'demografia',
    load: (setStatus) => loadDemographyDashboard('demography-padron-dashboard', { setStatus }),
    extract: extractMatrixMetrics
  },
  {
    id: 'demography-census',
    label: 'Censos',
    domainId: 'demografia',
    load: (setStatus) => loadDemographyDashboard('demography-census-dashboard', { setStatus }),
    extract: extractMatrixMetrics
  },
  {
    id: 'demography-events',
    label: 'Fenómenos demográficos',
    domainId: 'demografia',
    load: (setStatus) => loadDemographyDashboard('demography-events-dashboard', { setStatus }),
    extract: extractMatrixMetrics
  },
  {
    id: 'economy-accounts',
    label: 'Cuentas económicas',
    domainId: 'economia',
    load: (setStatus) => loadEconomyDashboard('economy-accounts-dashboard', { setStatus }),
    extract: extractMatrixMetrics
  },
  {
    id: 'economy-business',
    label: 'Empresas',
    domainId: 'economia',
    load: (setStatus) => loadEconomyDashboard('economy-business-dashboard', { setStatus }),
    extract: extractMatrixMetrics
  },
  {
    id: 'economy-finance',
    label: 'Finanzas y vivienda',
    domainId: 'economia',
    load: (setStatus) => loadEconomyDashboard('economy-finance-dashboard', { setStatus }),
    extract: extractMatrixMetrics
  },
  {
    id: 'industry-energy',
    label: 'Industria y energía',
    domainId: 'economia',
    load: (setStatus) => loadIndustryDashboard('industry-energy-dashboard', { setStatus }),
    extract: extractMatrixMetrics
  },
  {
    id: 'construction-housing',
    label: 'Construcción y vivienda',
    domainId: 'economia',
    load: (setStatus) => loadIndustryDashboard('construction-housing-dashboard', { setStatus }),
    extract: extractMatrixMetrics
  },
  {
    id: 'labor-activity',
    label: 'Actividad, empleo y paro',
    domainId: 'trabajo',
    load: (setStatus) => loadLaborDashboard('labor-activity-dashboard', { setStatus }),
    extract: extractMatrixMetrics
  },
  {
    id: 'labor-costs',
    label: 'Costes laborales',
    domainId: 'trabajo',
    load: (setStatus) => loadLaborDashboard('labor-costs-dashboard', { setStatus }),
    extract: extractMatrixMetrics
  },
  {
    id: 'labor-disability',
    label: 'Discapacidad y empleo',
    domainId: 'trabajo',
    load: (setStatus) => loadLaborDashboard('labor-disability-dashboard', { setStatus }),
    extract: extractMatrixMetrics
  },
  {
    id: 'labor-other',
    label: 'Hora extra',
    domainId: 'trabajo',
    load: (setStatus) => loadLaborDashboard('labor-other-dashboard', { setStatus }),
    extract: extractMatrixMetrics
  },
  {
    id: 'services-global',
    label: 'Servicios globales',
    domainId: 'servicios',
    load: (setStatus) => loadServicesDashboard('services-global-dashboard', { setStatus }),
    extract: extractMatrixMetrics
  },
  {
    id: 'services-commerce',
    label: 'Comercio',
    domainId: 'servicios',
    load: (setStatus) => loadServicesDashboard('services-commerce-dashboard', { setStatus }),
    extract: extractMatrixMetrics
  },
  {
    id: 'services-tourism',
    label: 'Turismo',
    domainId: 'servicios',
    load: (setStatus) => loadServicesDashboard('services-tourism-dashboard', { setStatus }),
    extract: extractMatrixMetrics
  },
  {
    id: 'services-transport',
    label: 'Transporte',
    domainId: 'servicios',
    load: (setStatus) => loadServicesDashboard('services-transport-dashboard', { setStatus }),
    extract: extractMatrixMetrics
  },
  {
    id: 'science-rd',
    label: 'I+D',
    domainId: 'ciencia',
    load: (setStatus) => loadScienceDashboard('science-rd-dashboard', { setStatus }),
    extract: extractMatrixMetrics
  },
  {
    id: 'science-tic',
    label: 'TIC',
    domainId: 'ciencia',
    load: (setStatus) => loadScienceDashboard('science-tic-dashboard', { setStatus }),
    extract: extractMatrixMetrics
  },
  {
    id: 'agriculture',
    label: 'Agricultura',
    domainId: 'medioambiente',
    load: (setStatus) => loadEnvironmentDashboard('agriculture-dashboard', { setStatus }),
    extract: extractMatrixMetrics
  },
  {
    id: 'water',
    label: 'Agua',
    domainId: 'medioambiente',
    load: (setStatus) => loadEnvironmentDashboard('water-dashboard', { setStatus }),
    extract: extractMatrixMetrics
  },
  {
    id: 'waste',
    label: 'Residuos',
    domainId: 'medioambiente',
    load: (setStatus) => loadEnvironmentDashboard('waste-dashboard', { setStatus }),
    extract: extractMatrixMetrics
  },
  {
    id: 'environmental-accounts',
    label: 'Cuentas ambientales',
    domainId: 'medioambiente',
    includeInSynthesis: false,
    skipReason: 'La lectura disponible es sectorial y no permite comparacion territorial homogénea.',
    load: (setStatus) => loadEnvironmentDashboard('environmental-accounts-dashboard', { setStatus }),
    extract: extractMatrixMetrics
  },
  {
    id: 'other-environment',
    label: 'Inversión ambiental',
    domainId: 'medioambiente',
    load: (setStatus) => loadEnvironmentDashboard('other-environment-dashboard', { setStatus }),
    extract: extractMatrixMetrics
  },
  {
    id: 'experimental-tourist-housing',
    label: 'Vivienda turística experimental',
    domainId: 'servicios',
    load: (setStatus) => loadExperimentalDashboard('experimental-tourist-housing-dashboard', { setStatus }),
    extract: extractMatrixMetrics
  }
];

const ANALYSIS_KEYS = {
  ipc: ['gapVsSpain', 'delta5', 'delta10', 'historicalZ', 'avgGap12', 'aboveCount'],
  'living-conditions': ['incomeCurrent', 'householdCurrent', 'povertyCurrent', 'aropeCurrent', 'giniCurrent'],
  health: ['totalLifeCurrent', 'maleLifeCurrent', 'femaleLifeCurrent', 'gapCurrent', 'infantRateCurrent'],
  security: ['crimeZ', 'crimeDelta5Pct', 'genderZ', 'genderDelta5Pct', 'domesticZ', 'domesticDelta5Pct'],
  'demography-padron': ['growth15Pct', 'foreignShare', 'seniorShare', 'youthShare', 'seniorYouthGap'],
  'demography-census': ['urbanShare', 'metroShare', 'ruralShare', 'urbanDelta', 'populationDeltaPct'],
  'demography-events': ['growth', 'natural', 'migration', 'birthDeath', 'buffer', 'growth15'],
  'economy-accounts': ['growthCurrent', 'indexCurrent', 'delta15', 'employment15', 'gap15'],
  'economy-business': ['change5', 'soloShare', 'scaleShare', 'salaried5'],
  'economy-finance': ['yoy', 'change5', 'ticket', 'ticketGap'],
  'industry-energy': ['indexCurrent', 'variationCurrent', 'delta15', 'gapVsSpain', 'energyGap'],
  'construction-housing': ['priceIndex', 'priceYoY', 'salesYoY', 'newShare'],
  'labor-activity': ['employmentCurrent', 'unemploymentCurrent', 'activityCurrent', 'employmentDelta5', 'unemploymentDelta15'],
  'labor-costs': ['totalCurrent', 'hourCurrent', 'salaryShareCurrent', 'totalDelta5', 'totalDelta15'],
  'labor-disability': ['prevalenceCurrent', 'activityDisabledCurrent', 'activityGapCurrent', 'prevalenceDeltaStart'],
  'labor-other': ['current', 'delta5', 'delta10', 'delta15', 'volatility'],
  'services-global': ['turnoverAnnualCurrent', 'employmentAnnualCurrent', 'turnoverYtdCurrent', 'employmentYtdCurrent', 'gapAnnual'],
  'services-commerce': ['turnoverAnnualCurrent', 'employmentAnnualCurrent', 'turnoverYtdCurrent', 'employmentYtdCurrent', 'gapAnnual'],
  'services-tourism': ['travelersYoYCurrent', 'overnightsYoYCurrent', 'adrCurrent', 'revparCurrent', 'avgStayCurrent'],
  'services-transport': ['annualCurrent', 'ytdCurrent', 'shareCurrent', 'delta10'],
  'science-rd': ['current', 'gapVsNational', 'delta5', 'delta10', 'delta15', 'deltaVsMean'],
  'science-tic': ['last3', 'daily', 'severalDaily', 'gapVsSpain', 'recencyGap', 'intensityGap'],
  agriculture: ['averageSizeCurrent', 'imbalance'],
  water: ['lossesCurrent', 'nonRegisteredShare', 'householdShare', 'zScore'],
  waste: ['shareCurrent', 'shareDelta5'],
  'other-environment': ['delta5Pct', 'delta15Pct', 'dominantScopeShare'],
  'experimental-tourist-housing': ['shareCurrent', 'ratioCurrent', 'homesDelta12']
};

function getCanonicalTerritory(rawLabel) {
  const label = normalizeText(rawLabel)
    .replace(/[()]/g, ' ')
    .replace(/,/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!label || label.includes('espana') || label.includes('total nacional') || label === 'nacional') {
    return null;
  }

  if (label.includes('castilla y leon')) return CANONICAL_TERRITORIES[7];
  if (label.includes('castilla') && label.includes('mancha')) return CANONICAL_TERRITORIES[6];
  if (label.includes('comunitat valenciana') || label.includes('valencia')) return CANONICAL_TERRITORIES[10];
  if (label.includes('madrid')) return CANONICAL_TERRITORIES[13];
  if (label.includes('balears')) return CANONICAL_TERRITORIES[3];
  if (label.includes('rioja')) return CANONICAL_TERRITORIES[18];
  if (label.includes('murcia')) return CANONICAL_TERRITORIES[15];
  if (label.includes('asturias')) return CANONICAL_TERRITORIES[2];
  if (label.includes('navarra')) return CANONICAL_TERRITORIES[16];
  if (label.includes('pais vasco') || label.includes('euskadi')) return CANONICAL_TERRITORIES[17];
  if (label.includes('andalucia')) return CANONICAL_TERRITORIES[0];
  if (label.includes('aragon')) return CANONICAL_TERRITORIES[1];
  if (label.includes('canarias')) return CANONICAL_TERRITORIES[4];
  if (label.includes('cantabria')) return CANONICAL_TERRITORIES[5];
  if (label.includes('cataluna')) return CANONICAL_TERRITORIES[8];
  if (label.includes('ceuta')) return CANONICAL_TERRITORIES[9];
  if (label.includes('extremadura')) return CANONICAL_TERRITORIES[11];
  if (label.includes('galicia')) return CANONICAL_TERRITORIES[12];
  if (label.includes('melilla')) return CANONICAL_TERRITORIES[14];

  return null;
}

function getDatasetSummary(config, analysis, metrics) {
  const territories = new Set(metrics.map((metric) => metric.territoryId));
  const featureKeys = new Set(metrics.map((metric) => metric.metricId));

  return {
    datasetId: config.id,
    datasetLabel: config.label,
    domainId: config.domainId,
    domainLabel: DOMAIN_LABELS[config.domainId],
    latestPeriod: analysis.latestPeriod ?? metrics[0]?.latestPeriod ?? analysis.readyStatus ?? '',
    territoryCount: territories.size,
    featureCount: featureKeys.size,
    metricCount: metrics.length
  };
}

function getDatasetWarnings(summary) {
  const warnings = [];

  if (summary.metricCount === 0) {
    warnings.push('No aporta métricas reutilizables en esta ejecución.');
  }
  if (summary.territoryCount > 0 && summary.territoryCount < 15) {
    warnings.push(`Cobertura territorial limitada: ${summary.territoryCount} territorios.`);
  }
  if (summary.featureCount > 0 && summary.featureCount < 4) {
    warnings.push(`Cobertura de features limitada: ${summary.featureCount}.`);
  }

  return warnings;
}

function createIngestionEntry(config, summary, warnings, error = null) {
  return {
    datasetId: config.id,
    datasetLabel: config.label,
    domainId: config.domainId,
    domainLabel: DOMAIN_LABELS[config.domainId],
    status: error ? 'error' : summary.metricCount > 0 ? 'ok' : 'empty',
    latestPeriod: summary.latestPeriod ?? '',
    territoryCount: summary.territoryCount ?? 0,
    featureCount: summary.featureCount ?? 0,
    metricCount: summary.metricCount ?? 0,
    warningCount: warnings.length,
    warnings,
    error: error ? String(error.message ?? error) : null,
    skipReason: null
  };
}

function createSkippedIngestionEntry(config) {
  return {
    datasetId: config.id,
    datasetLabel: config.label,
    domainId: config.domainId,
    domainLabel: DOMAIN_LABELS[config.domainId],
    status: 'skipped',
    latestPeriod: '',
    territoryCount: 0,
    featureCount: 0,
    metricCount: 0,
    warningCount: 0,
    warnings: [],
    error: null,
    skipReason: config.skipReason ?? 'Dataset omitido de la síntesis inicial.'
  };
}

function joinNaturalList(items) {
  const filtered = items.filter(Boolean);
  if (!filtered.length) return '';
  if (filtered.length === 1) return filtered[0];
  if (filtered.length === 2) return `${filtered[0]} y ${filtered[1]}`;
  return `${filtered.slice(0, -1).join(', ')} y ${filtered[filtered.length - 1]}`;
}

function stripLeadingArticle(text) {
  return String(text).replace(/^(la|el|los|las)\s+/iu, '');
}

function getNarrativeTerritoryLabel(label) {
  const key = normalizeText(label);

  if (key.includes('madrid')) return 'Madrid';
  if (key.includes('navarra')) return 'Navarra';
  if (key.includes('asturias')) return 'Asturias';
  if (key.includes('murcia')) return 'Murcia';
  if (key.includes('rioja')) return 'La Rioja';
  if (key.includes('balears')) return 'Baleares';
  if (key.includes('castilla') && key.includes('mancha')) return 'Castilla-La Mancha';

  return label;
}

function getHumanFeatureLabel(featureId, fallbackLabel) {
  return FEATURE_HUMAN_LABELS[featureId] ?? String(fallbackLabel || '')
    .replace(/^.*·\s*/u, '')
    .toLowerCase();
}

function getHumanDomainPosition(domain) {
  const intensity = Math.abs(domain.score) >= 0.8 ? 'muy ' : '';
  return `${intensity}${domain.score >= 0 ? 'arriba' : 'abajo'} en ${domain.domainLabel.toLowerCase()}`;
}

function inferFeatureAxisUnit(feature) {
  const featureId = feature.featureId;
  const metricKey = feature.metricKey;
  const metricLabel = normalizeText(feature.metricLabel);

  if (featureId.startsWith('science-rd.')) return '% del PIB';
  if (featureId.startsWith('science-tic.')) {
    return metricKey === 'gapVsSpain' || metricKey === 'recencyGap' || metricKey === 'intensityGap'
      ? 'puntos'
      : '%';
  }
  if (featureId === 'health.totalLifeCurrent' || featureId === 'health.maleLifeCurrent' || featureId === 'health.femaleLifeCurrent' || featureId === 'health.gapCurrent') {
    return 'años';
  }
  if (featureId === 'health.infantRateCurrent') return 'por 1.000 nacidos';
  if (featureId === 'economy-accounts.indexCurrent' || featureId === 'construction-housing.priceIndex' || featureId === 'industry-energy.indexCurrent') {
    return 'índice';
  }
  if (featureId === 'economy-finance.ticket' || featureId === 'economy-finance.ticketGap') return 'miles de €';
  if (featureId === 'labor-costs.totalCurrent' || featureId === 'labor-costs.hourCurrent' || featureId === 'labor-other.current') return '€';
  if (featureId === 'services-tourism.adrCurrent' || featureId === 'services-tourism.revparCurrent') return '€';
  if (featureId === 'services-tourism.avgStayCurrent') return 'noches';
  if (featureId === 'experimental-tourist-housing.ratioCurrent') return 'plazas/vivienda';
  if (featureId === 'experimental-tourist-housing.shareCurrent') return '% del parque';
  if (featureId === 'water.lossesCurrent') return 'hm3';
  if (featureId === 'water.zScore' || featureId === 'ipc.historicalZ') return 'desv. típicas';
  if (featureId === 'agriculture.averageSizeCurrent') return 'ha';
  if (featureId === 'demography-events.birthDeath') return 'por 1.000 defunciones';
  if (featureId === 'demography-events.growth' || featureId === 'demography-events.natural' || featureId === 'demography-events.migration' || featureId === 'demography-events.buffer' || featureId === 'demography-events.growth15') {
    return '‰';
  }
  if (featureId === 'labor-disability.activityGapCurrent' || featureId === 'demography-census.urbanDelta' || featureId === 'economy-accounts.gap15' || featureId === 'industry-energy.gapVsSpain' || featureId === 'industry-energy.energyGap') {
    return 'puntos';
  }
  if (featureId === 'ipc.gapVsSpain' || featureId === 'ipc.delta5' || featureId === 'ipc.delta10' || featureId === 'ipc.avgGap12') {
    return 'puntos';
  }
  if (featureId === 'ipc.aboveCount') return 'meses';
  if (metricKey === 'delta15' || metricKey === 'delta10' || metricKey === 'delta5' || metricKey === 'change5' || metricKey === 'salesYoY' || metricKey === 'priceYoY' || metricKey === 'yoy' || metricKey === 'growth15Pct' || metricKey === 'populationDeltaPct' || metricKey === 'employment15' || metricKey === 'homesDelta12' || metricKey === 'annualCurrent' || metricKey === 'ytdCurrent' || metricKey === 'shareCurrent') {
    return '%';
  }
  if (metricLabel.includes('%')) return '%';
  if (metricLabel.includes('arope') || metricLabel.includes('pobreza') || metricLabel.includes('extranj') || metricLabel.includes('65+') || metricLabel.includes('0-15') || metricLabel.includes('paro') || metricLabel.includes('empleo') || metricLabel.includes('actividad') || metricLabel.includes('prevalencia')) {
    return '%';
  }
  if (metricLabel.includes('gini')) return 'puntos';
  if (metricLabel.includes('indice')) return 'índice';
  if (metricLabel.includes('ipc')) return 'puntos';
  return feature.signed ? 'puntos' : 'valor';
}

function getFeatureAxisLabel(feature) {
  const baseLabel = FEATURE_AXIS_LABELS[feature.featureId] ?? feature.metricLabel;
  const unit = inferFeatureAxisUnit(feature);
  return unit ? `${baseLabel} (${unit})` : baseLabel;
}

function tokenizeExperimentalLabel(text) {
  return normalizeText(text)
    .split(/\s+/u)
    .map((token) => token.replace(/[^a-z0-9+]/gu, ''))
    .filter((token) => token.length >= 3 && !['con', 'del', 'los', 'las', 'por', 'una', 'unos', 'unas', 'media', 'frente'].includes(token));
}

function getRelationDomainPairKey(leftDomainId, rightDomainId) {
  return [leftDomainId, rightDomainId].sort().join('|');
}

function countCommonTokens(leftLabel, rightLabel) {
  const leftTokens = new Set(tokenizeExperimentalLabel(leftLabel));
  const rightTokens = new Set(tokenizeExperimentalLabel(rightLabel));
  return [...leftTokens].filter((token) => rightTokens.has(token)).length;
}

function isExperimentallyObviousFeature(feature) {
  const normalized = normalizeText(`${feature.featureId} ${feature.metricLabel}`);
  return EXPERIMENTAL_OBVIOUS_FEATURE_TOKENS.some((token) => normalized.includes(token));
}

function getExperimentalRelationScore(relation) {
  const domainPairKey = getRelationDomainPairKey(relation.leftDomainId, relation.rightDomainId);
  const sameFeatureFamilyPenalty = countCommonTokens(relation.leftMetricLabel, relation.rightMetricLabel) * 0.12;
  const obviousFeatureCount = Number(isExperimentallyObviousFeature({
    featureId: relation.leftFeatureId,
    metricLabel: relation.leftMetricLabel
  })) + Number(isExperimentallyObviousFeature({
    featureId: relation.rightFeatureId,
    metricLabel: relation.rightMetricLabel
  }));
  let penalty = sameFeatureFamilyPenalty;

  if (DIRECT_EXPERIMENTAL_DOMAIN_PAIRS.has(domainPairKey)) {
    penalty += 0.75;
  } else if (RELATED_EXPERIMENTAL_DOMAIN_PAIRS.has(domainPairKey)) {
    penalty += 0.22;
  }

  if (obviousFeatureCount >= 2) {
    penalty += 0.42;
  } else if (obviousFeatureCount === 1) {
    penalty += 0.12;
  }

  if (relation.leftMetricLabel === relation.rightMetricLabel) {
    penalty += 0.25;
  }

  const domainBonus = relation.leftDomainId === relation.rightDomainId ? 0 : 0.35;
  const coverageBonus = 1 + Math.min(relation.sampleSize - MIN_RELATION_SAMPLE, 7) * 0.03;
  const directionBonus = relation.direction === 'negative' ? 0.04 : 0;

  return (Math.abs(relation.correlation) * (1 + domainBonus) * coverageBonus) + directionBonus - penalty;
}

function selectExperimentalRelations(relations) {
  const scored = relations
    .filter((relation) => relation.leftDomainId !== relation.rightDomainId)
    .filter((relation) => Math.abs(relation.correlation) >= 0.55)
    .map((relation) => ({
      ...relation,
      surpriseScore: getExperimentalRelationScore(relation)
    }))
    .filter((relation) => relation.surpriseScore >= 0.68)
    .sort((left, right) => right.surpriseScore - left.surpriseScore || Math.abs(right.correlation) - Math.abs(left.correlation));

  const selected = [];
  const pairCounts = new Map();
  const featureCounts = new Map();

  scored.forEach((relation) => {
    if (selected.length >= MAX_EXPERIMENTAL_RELATIONS) {
      return;
    }

    const pairKey = getRelationDomainPairKey(relation.leftDomainId, relation.rightDomainId);
    const leftCount = featureCounts.get(relation.leftFeatureId) ?? 0;
    const rightCount = featureCounts.get(relation.rightFeatureId) ?? 0;
    const pairCount = pairCounts.get(pairKey) ?? 0;

    if (
      pairCount >= MAX_EXPERIMENTAL_RELATIONS_PER_PAIR
      || leftCount >= MAX_EXPERIMENTAL_RELATIONS_PER_FEATURE
      || rightCount >= MAX_EXPERIMENTAL_RELATIONS_PER_FEATURE
    ) {
      return;
    }

    selected.push(relation);
    pairCounts.set(pairKey, pairCount + 1);
    featureCounts.set(relation.leftFeatureId, leftCount + 1);
    featureCounts.set(relation.rightFeatureId, rightCount + 1);
  });

  if (selected.length < Math.min(6, MAX_EXPERIMENTAL_RELATIONS)) {
    scored.forEach((relation) => {
      if (selected.length >= MAX_EXPERIMENTAL_RELATIONS) {
        return;
      }
      if (!selected.some((item) => item.id === relation.id)) {
        selected.push(relation);
      }
    });
  }

  const domainPairSummary = [...selected.reduce((map, relation) => {
    const key = getRelationDomainPairKey(relation.leftDomainId, relation.rightDomainId);
    const current = map.get(key) ?? {
      key,
      label: [relation.leftDomainLabel, relation.rightDomainLabel].sort().join(' · '),
      count: 0
    };
    current.count += 1;
    map.set(key, current);
    return map;
  }, new Map()).values()].sort((left, right) => right.count - left.count);

  const strongestPositive = selected
    .filter((relation) => relation.correlation > 0.08)
    .sort((left, right) => right.surpriseScore - left.surpriseScore || right.correlation - left.correlation)[0] ?? null;

  const strongestNegative = selected
    .filter((relation) => relation.correlation < -0.08)
    .sort((left, right) => right.surpriseScore - left.surpriseScore || left.correlation - right.correlation)[0] ?? null;

  const strongestOverall = [...selected]
    .sort((left, right) => right.surpriseScore - left.surpriseScore || Math.abs(right.correlation) - Math.abs(left.correlation))[0] ?? null;

  return {
    totalCandidates: scored.length,
    strongestOverall,
    strongestPositive: strongestPositive ?? strongestOverall,
    strongestNegative,
    relations: selected,
    domainPairSummary
  };
}

function buildMetricRecord({ config, territory, metricKey, metricLabel, value, digits = 1, signed = false, latestPeriod }) {
  if (!territory || !Number.isFinite(value)) {
    return null;
  }

  return {
    datasetId: config.id,
    datasetLabel: config.label,
    domainId: config.domainId,
    domainLabel: DOMAIN_LABELS[config.domainId],
    metricId: `${config.id}.${metricKey}`,
    metricKey,
    metricLabel,
    digits,
    signed,
    territoryId: territory.id,
    territoryLabel: territory.label,
    latestPeriod: latestPeriod ?? '',
    value
  };
}

function extractMatrixMetrics(analysis, config) {
  const matrix = analysis.detailSection?.matrix;
  if (!matrix?.rows?.length || !matrix?.columns?.length) {
    throw new Error(`El dataset ${config.id} no expone detailSection.matrix reutilizable.`);
  }

  const metrics = [];

  matrix.rows.forEach((row) => {
    const territory = getCanonicalTerritory(row.label);
    if (!territory) return;

    matrix.columns.forEach((column) => {
      const metric = buildMetricRecord({
        config,
        territory,
        metricKey: column.key,
        metricLabel: column.label,
        value: Number(row[column.key]),
        digits: column.digits ?? 1,
        signed: Boolean(column.signed),
        latestPeriod: analysis.latestPeriod
      });

      if (metric) {
        metrics.push(metric);
      }
    });
  });

  return metrics;
}

function findComparison(entry, yearsBack) {
  return entry?.historical?.comparisons?.find((comparison) => comparison.yearsBack === yearsBack) ?? null;
}

function extractIpcMetrics(analysis, config) {
  return analysis.regions.flatMap((region) => {
    const territory = getCanonicalTerritory(region.label);
    if (!territory) return [];

    const metrics = [
      buildMetricRecord({
        config,
        territory,
        metricKey: 'current',
        metricLabel: 'IPC actual',
        value: region.current,
        digits: 1,
        latestPeriod: analysis.latestNational?.key ?? analysis.latestPeriod
      }),
      buildMetricRecord({
        config,
        territory,
        metricKey: 'gapVsSpain',
        metricLabel: 'IPC vs España',
        value: region.current - analysis.nationalCurrent,
        digits: 1,
        signed: true,
        latestPeriod: analysis.latestNational?.key ?? analysis.latestPeriod
      }),
      buildMetricRecord({
        config,
        territory,
        metricKey: 'delta5',
        metricLabel: 'Cambio IPC 5 años',
        value: findComparison(region, 5)?.delta ?? NaN,
        digits: 1,
        signed: true,
        latestPeriod: analysis.latestNational?.key ?? analysis.latestPeriod
      }),
      buildMetricRecord({
        config,
        territory,
        metricKey: 'delta10',
        metricLabel: 'Cambio IPC 10 años',
        value: findComparison(region, 10)?.delta ?? NaN,
        digits: 1,
        signed: true,
        latestPeriod: analysis.latestNational?.key ?? analysis.latestPeriod
      }),
      buildMetricRecord({
        config,
        territory,
        metricKey: 'historicalZ',
        metricLabel: 'IPC vs su media histórica',
        value: region.historical?.zScore ?? NaN,
        digits: 2,
        signed: true,
        latestPeriod: analysis.latestNational?.key ?? analysis.latestPeriod
      }),
      buildMetricRecord({
        config,
        territory,
        metricKey: 'avgGap12',
        metricLabel: 'Brecha media reciente vs España',
        value: region.avgGap,
        digits: 2,
        signed: true,
        latestPeriod: analysis.latestNational?.key ?? analysis.latestPeriod
      }),
      buildMetricRecord({
        config,
        territory,
        metricKey: 'aboveCount',
        metricLabel: 'Meses recientes sobre España',
        value: region.aboveCount,
        digits: 0,
        latestPeriod: analysis.latestNational?.key ?? analysis.latestPeriod
      })
    ];

    return metrics.filter(Boolean);
  });
}

function extractSecurityMetrics(analysis, config) {
  const crimeMap = new Map();
  const genderMap = new Map();
  const domesticMap = new Map();

  analysis.crimeTerritories.forEach((entry) => {
    const territory = getCanonicalTerritory(entry.label);
    if (territory) crimeMap.set(territory.id, { territory, entry });
  });
  analysis.genderTerritories.forEach((entry) => {
    const territory = getCanonicalTerritory(entry.label);
    if (territory) genderMap.set(territory.id, { territory, entry });
  });
  analysis.domesticTerritories.forEach((entry) => {
    const territory = getCanonicalTerritory(entry.label);
    if (territory) domesticMap.set(territory.id, { territory, entry });
  });

  const ids = [...crimeMap.keys()].filter((id) => genderMap.has(id) && domesticMap.has(id));

  return ids.flatMap((territoryId) => {
    const { territory } = crimeMap.get(territoryId);
    const crime = crimeMap.get(territoryId).entry;
    const gender = genderMap.get(territoryId).entry;
    const domestic = domesticMap.get(territoryId).entry;

    return [
      buildMetricRecord({
        config,
        territory,
        metricKey: 'crimeCurrent',
        metricLabel: 'Delitos actuales',
        value: crime.current,
        digits: 0,
        latestPeriod: String(analysis.latestYear)
      }),
      buildMetricRecord({
        config,
        territory,
        metricKey: 'crimeZ',
        metricLabel: 'Delitos vs su media',
        value: crime.historical?.zScore ?? NaN,
        digits: 2,
        signed: true,
        latestPeriod: String(analysis.latestYear)
      }),
      buildMetricRecord({
        config,
        territory,
        metricKey: 'crimeDelta5Pct',
        metricLabel: 'Delitos 5 años %',
        value: findComparison(crime, 5)?.pctChange ?? NaN,
        digits: 1,
        signed: true,
        latestPeriod: String(analysis.latestYear)
      }),
      buildMetricRecord({
        config,
        territory,
        metricKey: 'genderCurrent',
        metricLabel: 'Violencia de género actual',
        value: gender.current,
        digits: 0,
        latestPeriod: String(analysis.latestYear)
      }),
      buildMetricRecord({
        config,
        territory,
        metricKey: 'genderZ',
        metricLabel: 'Violencia de género vs su media',
        value: gender.historical?.zScore ?? NaN,
        digits: 2,
        signed: true,
        latestPeriod: String(analysis.latestYear)
      }),
      buildMetricRecord({
        config,
        territory,
        metricKey: 'genderDelta5Pct',
        metricLabel: 'Violencia de género 5 años %',
        value: findComparison(gender, 5)?.pctChange ?? NaN,
        digits: 1,
        signed: true,
        latestPeriod: String(analysis.latestYear)
      }),
      buildMetricRecord({
        config,
        territory,
        metricKey: 'domesticCurrent',
        metricLabel: 'Violencia doméstica actual',
        value: domestic.current,
        digits: 0,
        latestPeriod: String(analysis.latestYear)
      }),
      buildMetricRecord({
        config,
        territory,
        metricKey: 'domesticZ',
        metricLabel: 'Violencia doméstica vs su media',
        value: domestic.historical?.zScore ?? NaN,
        digits: 2,
        signed: true,
        latestPeriod: String(analysis.latestYear)
      }),
      buildMetricRecord({
        config,
        territory,
        metricKey: 'domesticDelta5Pct',
        metricLabel: 'Violencia doméstica 5 años %',
        value: findComparison(domestic, 5)?.pctChange ?? NaN,
        digits: 1,
        signed: true,
        latestPeriod: String(analysis.latestYear)
      })
    ].filter(Boolean);
  });
}

function rankValues(values) {
  const sorted = values
    .map((value, index) => ({ value, index }))
    .sort((left, right) => left.value - right.value);

  const ranks = new Array(values.length).fill(0);
  let cursor = 0;
  while (cursor < sorted.length) {
    let next = cursor + 1;
    while (next < sorted.length && sorted[next].value === sorted[cursor].value) {
      next += 1;
    }

    const averageRank = (cursor + next - 1) / 2 + 1;
    for (let index = cursor; index < next; index += 1) {
      ranks[sorted[index].index] = averageRank;
    }
    cursor = next;
  }

  return ranks;
}

function standardDeviation(values) {
  const filtered = values.filter((value) => Number.isFinite(value));
  if (filtered.length < 2) return 0;
  const mean = average(filtered);
  const variance = filtered.reduce((sum, value) => sum + (value - mean) ** 2, 0) / filtered.length;
  return Math.sqrt(variance);
}

function pearsonCorrelation(valuesX, valuesY) {
  if (valuesX.length !== valuesY.length || valuesX.length < 3) {
    return 0;
  }

  const meanX = average(valuesX);
  const meanY = average(valuesY);
  const numerator = valuesX.reduce((sum, value, index) => {
    return sum + (value - meanX) * (valuesY[index] - meanY);
  }, 0);

  const denominatorX = Math.sqrt(valuesX.reduce((sum, value) => sum + (value - meanX) ** 2, 0));
  const denominatorY = Math.sqrt(valuesY.reduce((sum, value) => sum + (value - meanY) ** 2, 0));
  const denominator = denominatorX * denominatorY;

  if (!denominator) {
    return 0;
  }

  return numerator / denominator;
}

function spearmanCorrelation(valuesX, valuesY) {
  return pearsonCorrelation(rankValues(valuesX), rankValues(valuesY));
}

function zScore(values) {
  const mean = average(values);
  const std = standardDeviation(values);
  return values.map((value) => (std ? (value - mean) / std : 0));
}

function getStrengthLabel(correlation) {
  const absolute = Math.abs(correlation);
  if (absolute >= 0.7) return 'muy fuerte';
  if (absolute >= 0.55) return 'fuerte';
  if (absolute >= 0.4) return 'moderada';
  if (absolute >= 0.25) return 'débil';
  return 'muy débil';
}

function getStrengthCopy(correlation) {
  const direction = correlation > 0.08 ? 'positiva' : correlation < -0.08 ? 'inversa' : 'plana';
  const strength = getStrengthLabel(correlation);
  if (direction === 'plana') {
    return `${strength}, sin dirección clara`;
  }
  return `${strength} y ${direction}`;
}

function buildFeatureCatalog(metricRows) {
  const featureMap = new Map();

  metricRows.forEach((metric) => {
    const allowedKeys = ANALYSIS_KEYS[metric.datasetId];
    if (allowedKeys && !allowedKeys.includes(metric.metricKey)) {
      return;
    }

    const feature = featureMap.get(metric.metricId) ?? {
      featureId: metric.metricId,
      datasetId: metric.datasetId,
      datasetLabel: metric.datasetLabel,
      domainId: metric.domainId,
      domainLabel: metric.domainLabel,
      metricKey: metric.metricKey,
      metricLabel: metric.metricLabel,
      latestPeriod: metric.latestPeriod,
      digits: metric.digits,
      signed: metric.signed,
      values: new Map()
    };

    feature.values.set(metric.territoryId, metric.value);
    featureMap.set(metric.metricId, feature);
  });

  return [...featureMap.values()].map((feature) => {
    const values = [...feature.values.values()];
    const mean = average(values);
    const std = standardDeviation(values);
    return {
      ...feature,
      coverageCount: feature.values.size,
      mean,
      std
    };
  }).filter((feature) => feature.coverageCount >= MIN_FEATURE_COVERAGE && feature.std > 0);
}

function serializeFeatureCatalog(features) {
  return features.map((feature) => ({
    featureId: feature.featureId,
    datasetId: feature.datasetId,
    datasetLabel: feature.datasetLabel,
    domainId: feature.domainId,
    domainLabel: feature.domainLabel,
    metricKey: feature.metricKey,
    metricLabel: feature.metricLabel,
    latestPeriod: feature.latestPeriod,
    digits: feature.digits,
    signed: feature.signed,
    coverageCount: feature.coverageCount,
    mean: feature.mean,
    std: feature.std
  }));
}

function buildRelation(leftFeature, rightFeature) {
  const commonTerritories = [...leftFeature.values.keys()].filter((territoryId) => rightFeature.values.has(territoryId));
  if (commonTerritories.length < MIN_RELATION_SAMPLE) {
    return null;
  }

  const points = commonTerritories.map((territoryId) => ({
    territoryId,
    label: CANONICAL_TERRITORIES.find((territory) => territory.id === territoryId)?.label ?? territoryId,
    x: leftFeature.values.get(territoryId),
    y: rightFeature.values.get(territoryId)
  })).filter((point) => Number.isFinite(point.x) && Number.isFinite(point.y));

  if (points.length < MIN_RELATION_SAMPLE) {
    return null;
  }

  const xValues = points.map((point) => point.x);
  const yValues = points.map((point) => point.y);
  const correlation = spearmanCorrelation(xValues, yValues);
  const xZ = zScore(xValues);
  const yZ = zScore(yValues);
  const direction = correlation > 0.08 ? 'positive' : correlation < -0.08 ? 'negative' : 'flat';

  const decoratedPoints = points.map((point, index) => ({
    ...point,
    xz: xZ[index],
    yz: yZ[index]
  }));

  const supportTerritories = decoratedPoints
    .map((point) => {
      const aligned = direction === 'positive'
        ? point.xz * point.yz
        : direction === 'negative'
          ? -(point.xz * point.yz)
          : -Math.abs(point.xz * point.yz);
      const intensity = (Math.abs(point.xz) + Math.abs(point.yz)) / 2;

      return {
        label: point.label,
        score: aligned * intensity,
        mode: direction === 'positive'
          ? (point.xz >= 0 && point.yz >= 0 ? 'alto-alto' : 'bajo-bajo')
          : direction === 'negative'
            ? (point.xz >= 0 && point.yz < 0 ? 'alto-bajo' : 'bajo-alto')
            : 'sin patrón'
      };
    })
    .filter((item) => item.score > 0)
    .sort((left, right) => right.score - left.score)
    .slice(0, 4);

  return {
    id: `${leftFeature.featureId}__${rightFeature.featureId}`,
    leftFeatureId: leftFeature.featureId,
    rightFeatureId: rightFeature.featureId,
    leftDatasetId: leftFeature.datasetId,
    rightDatasetId: rightFeature.datasetId,
    leftDomainId: leftFeature.domainId,
    rightDomainId: rightFeature.domainId,
    leftLabel: `${leftFeature.datasetLabel} · ${leftFeature.metricLabel}`,
    rightLabel: `${rightFeature.datasetLabel} · ${rightFeature.metricLabel}`,
    leftMetricLabel: leftFeature.metricLabel,
    rightMetricLabel: rightFeature.metricLabel,
    leftDomainLabel: leftFeature.domainLabel,
    rightDomainLabel: rightFeature.domainLabel,
    xLabel: getFeatureAxisLabel(leftFeature),
    yLabel: getFeatureAxisLabel(rightFeature),
    correlation,
    direction,
    strengthLabel: getStrengthLabel(correlation),
    strengthCopy: getStrengthCopy(correlation),
    sampleSize: points.length,
    xDigits: leftFeature.digits,
    yDigits: rightFeature.digits,
    digits: Math.max(leftFeature.digits ?? 1, rightFeature.digits ?? 1),
    points: decoratedPoints,
    supportTerritories
  };
}

function buildSelectedRelations(features) {
  const relations = [];

  for (let leftIndex = 0; leftIndex < features.length; leftIndex += 1) {
    for (let rightIndex = leftIndex + 1; rightIndex < features.length; rightIndex += 1) {
      const left = features[leftIndex];
      const right = features[rightIndex];

      if (left.datasetId === right.datasetId) {
        continue;
      }

      const relation = buildRelation(left, right);
      if (relation) {
        relations.push(relation);
      }
    }
  }

  const strongestPositive = relations
    .filter((relation) => relation.correlation > 0.08)
    .sort((left, right) => right.correlation - left.correlation)[0] ?? null;

  const strongestNegative = relations
    .filter((relation) => relation.correlation < -0.08)
    .sort((left, right) => left.correlation - right.correlation)[0] ?? null;

  const strongestOverall = [...relations].sort((left, right) => Math.abs(right.correlation) - Math.abs(left.correlation))[0] ?? null;
  const topRelations = [...relations]
    .sort((left, right) => Math.abs(right.correlation) - Math.abs(left.correlation))
    .slice(0, MAX_RELATIONS);
  const experimental = selectExperimentalRelations(relations);

  return {
    allRelations: relations,
    strongestOverall,
    strongestPositive: strongestPositive ?? strongestOverall,
    strongestNegative,
    relations: topRelations,
    experimental
  };
}

function getTerritoryIds(metricRows) {
  const ids = new Set(metricRows.map((metric) => metric.territoryId));
  return CANONICAL_TERRITORIES
    .map((territory) => territory.id)
    .filter((territoryId) => ids.has(territoryId));
}

function buildFeatureZLookup(features, territoryIds) {
  const lookup = new Map();

  features.forEach((feature) => {
    const values = territoryIds
      .map((territoryId) => feature.values.get(territoryId))
      .filter((value) => Number.isFinite(value));
    const mean = average(values);
    const std = standardDeviation(values);
    const territoryMap = new Map();

    territoryIds.forEach((territoryId) => {
      const value = feature.values.get(territoryId);
      territoryMap.set(territoryId, Number.isFinite(value) && std ? (value - mean) / std : 0);
    });

    lookup.set(feature.featureId, territoryMap);
  });

  return lookup;
}

function buildDomainScores(features, featureZLookup, territoryIds) {
  const domainMap = new Map();

  Object.entries(DOMAIN_LABELS).forEach(([domainId, domainLabel]) => {
    const domainFeatures = features.filter((feature) => feature.domainId === domainId);
    const rows = territoryIds.map((territoryId) => {
      const scores = domainFeatures.map((feature) => featureZLookup.get(feature.featureId)?.get(territoryId) ?? 0);
      return {
        territoryId,
        territoryLabel: CANONICAL_TERRITORIES.find((territory) => territory.id === territoryId)?.label ?? territoryId,
        score: average(scores)
      };
    });

    domainMap.set(domainId, {
      domainId,
      domainLabel,
      rows
    });
  });

  return domainMap;
}

function multiplyMatrixVector(matrix, vector) {
  return matrix.map((row) => row.reduce((sum, value, index) => sum + value * vector[index], 0));
}

function dot(valuesA, valuesB) {
  return valuesA.reduce((sum, value, index) => sum + value * valuesB[index], 0);
}

function normalizeVector(vector) {
  const norm = Math.sqrt(dot(vector, vector)) || 1;
  return vector.map((value) => value / norm);
}

function powerIteration(matrix, iterations = 80) {
  let vector = normalizeVector(new Array(matrix.length).fill(1));

  for (let step = 0; step < iterations; step += 1) {
    vector = normalizeVector(multiplyMatrixVector(matrix, vector));
  }

  const multiplied = multiplyMatrixVector(matrix, vector);
  const eigenvalue = dot(vector, multiplied);

  return {
    eigenvalue,
    eigenvector: vector
  };
}

function deflateMatrix(matrix, eigenvector, eigenvalue) {
  return matrix.map((row, rowIndex) => row.map((value, columnIndex) => {
    return value - (eigenvalue * eigenvector[rowIndex] * eigenvector[columnIndex]);
  }));
}

function buildPca(features, featureZLookup, territoryIds) {
  const matrix = territoryIds.map((territoryId) => {
    return features.map((feature) => featureZLookup.get(feature.featureId)?.get(territoryId) ?? 0);
  });

  const featureCount = features.length;
  const covariance = Array.from({ length: featureCount }, (_, rowIndex) => {
    return Array.from({ length: featureCount }, (_, columnIndex) => {
      const numerator = matrix.reduce((sum, row) => sum + row[rowIndex] * row[columnIndex], 0);
      return numerator / matrix.length;
    });
  });

  const first = powerIteration(covariance);
  const second = powerIteration(deflateMatrix(covariance, first.eigenvector, first.eigenvalue));
  const trace = covariance.reduce((sum, row, index) => sum + row[index], 0) || 1;

  const axes = [first, second].map((axis, index) => {
    const loadings = axis.eigenvector.map((value, featureIndex) => ({
      featureId: features[featureIndex].featureId,
      datasetLabel: features[featureIndex].datasetLabel,
      metricLabel: features[featureIndex].metricLabel,
      domainLabel: features[featureIndex].domainLabel,
      loading: value
    }));

    const territoryScores = matrix.map((row) => dot(row, axis.eigenvector));

    return {
      id: `axis-${index + 1}`,
      varianceShare: axis.eigenvalue / trace,
      loadings,
      territoryScores
    };
  });

  return {
    axis1: axes[0],
    axis2: axes[1]
  };
}

function getTopLoadings(axis, direction) {
  const ordered = [...axis.loadings]
    .filter((item) => direction === 'positive' ? item.loading > 0 : item.loading < 0)
    .sort((left, right) => direction === 'positive' ? right.loading - left.loading : left.loading - right.loading);

  return ordered.slice(0, 4);
}

function buildTerritoryProfiles(territoryIds, domainScores, pca, featureZLookup) {
  const domainEntries = [...domainScores.entries()];

  return territoryIds.map((territoryId, index) => {
    const domainScoreEntries = domainEntries.map(([domainId, entry]) => {
      const row = entry.rows.find((item) => item.territoryId === territoryId);
      return {
        domainId,
        domainLabel: entry.domainLabel,
        score: row?.score ?? 0
      };
    });

    const anomalyFeatureScores = [...featureZLookup.values()]
      .map((map) => Math.abs(map.get(territoryId) ?? 0));

    const anomalyScore = average(anomalyFeatureScores);
    const axis1 = pca.axis1.territoryScores[index];
    const axis2 = pca.axis2.territoryScores[index];
    const quadrant = `${axis1 >= 0 ? 'Eje1+' : 'Eje1-'} · ${axis2 >= 0 ? 'Eje2+' : 'Eje2-'}`;

    return {
      territoryId,
      label: CANONICAL_TERRITORIES.find((territory) => territory.id === territoryId)?.label ?? territoryId,
      anomalyScore,
      axis1,
      axis2,
      quadrant,
      domainScores: domainScoreEntries
    };
  });
}

function buildMatrixColumns(domainScores) {
  return [
    ...[...domainScores.entries()].map(([domainId, entry]) => ({
      key: domainId,
      label: entry.domainLabel,
      digits: 2,
      signed: true
    })),
    {
      key: 'anomalyScore',
      label: 'Anomalía',
      digits: 2
    }
  ];
}

function buildTerritoryMatrix(territoryProfiles, domainScores) {
  const columns = buildMatrixColumns(domainScores);
  const rows = [...territoryProfiles]
    .sort((left, right) => right.anomalyScore - left.anomalyScore)
    .map((profile) => {
      const row = {
        label: profile.label,
        anomalyScore: profile.anomalyScore
      };

      profile.domainScores.forEach((domain) => {
        row[domain.domainId] = domain.score;
      });

      return row;
    });

  return {
    labelColumn: 'Territorio',
    columns,
    rows,
    note: 'Cada celda resume la posición relativa del territorio dentro de cada gran bloque temático del fetch inicial, a partir de métricas estandarizadas y agregadas.'
  };
}

function buildTerritoryRanking(territoryProfiles) {
  return [...territoryProfiles]
    .sort((left, right) => right.anomalyScore - left.anomalyScore)
    .slice(0, 10)
    .map((profile) => {
      const dominantDomains = [...profile.domainScores]
        .sort((left, right) => Math.abs(right.score) - Math.abs(left.score))
        .slice(0, 2)
        .map((domain) => `${domain.domainLabel} ${domain.score >= 0 ? '+' : ''}${domain.score.toFixed(2)}`);

      return {
        label: profile.label,
        score: profile.anomalyScore,
        meta: dominantDomains
      };
    });
}

function buildExperimentalTerritoryProfiles(relations) {
  const profileMap = new Map();

  relations.forEach((relation) => {
    const pairKey = getRelationDomainPairKey(relation.leftDomainId, relation.rightDomainId);
    relation.supportTerritories.forEach((item) => {
      const current = profileMap.get(item.label) ?? {
        label: item.label,
        supportScore: 0,
        relationCount: 0,
        pairKeys: new Set(),
        highHigh: 0,
        lowLow: 0,
        highLow: 0,
        lowHigh: 0
      };

      current.supportScore += item.score;
      current.relationCount += 1;
      current.pairKeys.add(pairKey);

      if (item.mode === 'alto-alto') current.highHigh += 1;
      if (item.mode === 'bajo-bajo') current.lowLow += 1;
      if (item.mode === 'alto-bajo') current.highLow += 1;
      if (item.mode === 'bajo-alto') current.lowHigh += 1;

      profileMap.set(item.label, current);
    });
  });

  return [...profileMap.values()]
    .map((profile) => ({
      ...profile,
      pairCount: profile.pairKeys.size
    }))
    .sort((left, right) => right.supportScore - left.supportScore || right.relationCount - left.relationCount);
}

function buildExperimentalTerritoryMatrix(territoryProfiles) {
  return {
    labelColumn: 'Territorio',
    columns: [
      { key: 'relationCount', label: 'Relaciones', digits: 0 },
      { key: 'pairCount', label: 'Pares', digits: 0 },
      { key: 'highHigh', label: 'Alto-alto', digits: 0 },
      { key: 'lowLow', label: 'Bajo-bajo', digits: 0 },
      { key: 'highLow', label: 'Alto-bajo', digits: 0 },
      { key: 'lowHigh', label: 'Bajo-alto', digits: 0 },
      { key: 'supportScore', label: 'Huella', digits: 2 }
    ],
    rows: territoryProfiles.map((profile) => ({
      label: profile.label,
      relationCount: profile.relationCount,
      pairCount: profile.pairCount,
      highHigh: profile.highHigh,
      lowLow: profile.lowLow,
      highLow: profile.highLow,
      lowHigh: profile.lowHigh,
      supportScore: profile.supportScore
    })),
    note: 'La tabla cuenta cuántas veces cada territorio aparece sosteniendo relaciones menos directas y qué tipo de patrón repite más en ellas.'
  };
}

function buildExperimentalTerritoryRanking(territoryProfiles) {
  return territoryProfiles.slice(0, 10).map((profile) => {
    const dominantMode = [
      { label: 'alto-alto', value: profile.highHigh },
      { label: 'bajo-bajo', value: profile.lowLow },
      { label: 'alto-bajo', value: profile.highLow },
      { label: 'bajo-alto', value: profile.lowHigh }
    ].sort((left, right) => right.value - left.value)[0];

    return {
      label: profile.label,
      score: profile.supportScore,
      meta: [
        `${profile.relationCount} relaciones`,
        `${profile.pairCount} pares de dominios · ${dominantMode.label}`
      ]
    };
  });
}

function buildExperimentalRelationObservation(relation) {
  const left = getHumanFeatureLabel(relation.leftFeatureId, relation.leftMetricLabel ?? relation.leftLabel);
  const right = getHumanFeatureLabel(relation.rightFeatureId, relation.rightMetricLabel ?? relation.rightLabel);
  const territoryCopy = joinNaturalList(relation.supportTerritories.slice(0, 3).map((item) => getNarrativeTerritoryLabel(item.label)));
  const tail = territoryCopy ? ` El patrón se ve especialmente en ${territoryCopy}.` : '';

  return relation.correlation >= 0
    ? `Aparece una relación menos directa entre ${left} y ${right}: cuando una sube, la otra también suele hacerlo.${tail}`
    : `Aparece una relación menos directa entre ${left} y ${right}: cuando una sube, la otra suele bajar.${tail}`;
}

function buildExperimentalObservations({ coverage, experimentalRelations, territoryProfiles, domainPairSummary }) {
  const observations = [
    `La lectura experimental parte de ${experimentalRelations.totalCandidates} cruces candidatos entre ${coverage.featureCount} métricas y se queda solo con los patrones menos directos y más repetidos.`
  ];

  experimentalRelations.relations.forEach((relation) => {
    observations.push(buildExperimentalRelationObservation(relation));
  });

  territoryProfiles.slice(0, 6).forEach((profile) => {
    observations.push(`${getNarrativeTerritoryLabel(profile.label)} aparece una y otra vez sosteniendo relaciones poco obvias: entra en ${profile.relationCount} patrones y en ${profile.pairCount} combinaciones temáticas distintas.`);
  });

  domainPairSummary.slice(0, 3).forEach((entry) => {
    observations.push(`El cruce ${entry.label.toLowerCase()} es uno de los que más repite señales menos evidentes en esta pasada experimental.`);
  });

  return observations.slice(0, 24);
}

function buildExperimentalSignalCards({ coverage, experimentalRelations, territoryProfiles, generatedAtLabel }) {
  const anchor = territoryProfiles[0] ?? null;
  const uniquePairs = experimentalRelations.domainPairSummary.length;

  return [
    {
      label: 'Filtro experimental',
      valueDisplay: `${experimentalRelations.relations.length}/${experimentalRelations.totalCandidates}`,
      delta: experimentalRelations.relations.length,
      deltaText: 'relaciones seleccionadas',
      note: 'La selección final descarta bucles demasiado evidentes y obliga a repartir la muestra entre varios pares temáticos.',
      period: generatedAtLabel
    },
    {
      label: 'Patrón menos obvio más claro',
      valueDisplay: experimentalRelations.strongestOverall ? `${experimentalRelations.strongestOverall.correlation >= 0 ? '+' : ''}${experimentalRelations.strongestOverall.correlation.toFixed(2)}` : 'n/d',
      delta: experimentalRelations.strongestOverall?.surpriseScore ?? 0,
      deltaText: experimentalRelations.strongestOverall ? `score ${experimentalRelations.strongestOverall.surpriseScore.toFixed(2)}` : 'sin patrón',
      note: experimentalRelations.strongestOverall
        ? `${experimentalRelations.strongestOverall.leftLabel} y ${experimentalRelations.strongestOverall.rightLabel} superan el filtro por fuerza, cobertura y poca obviedad directa.`
        : 'No salió una relación experimental con soporte suficiente.'
    },
    {
      label: 'Lectura inversa útil',
      valueDisplay: experimentalRelations.strongestNegative ? experimentalRelations.strongestNegative.correlation.toFixed(2) : 'n/d',
      delta: experimentalRelations.strongestNegative?.surpriseScore ?? 0,
      deltaText: experimentalRelations.strongestNegative ? `score ${experimentalRelations.strongestNegative.surpriseScore.toFixed(2)}` : 'sin inversa clara',
      note: experimentalRelations.strongestNegative
        ? `${experimentalRelations.strongestNegative.leftLabel} frente a ${experimentalRelations.strongestNegative.rightLabel} es la inversión menos directa con mejor señal.`
        : 'No aparece una relación inversa experimental suficientemente nítida.'
    },
    {
      label: 'Territorio más repetido',
      valueDisplay: anchor?.label ?? 'n/d',
      delta: anchor?.supportScore ?? 0,
      deltaText: anchor ? `${anchor.relationCount} relaciones` : 'sin ancla',
      note: anchor
        ? 'Es el territorio que más veces sostiene relaciones menos obvias dentro de la selección final.'
        : 'No hay territorio ancla para esta pasada experimental.'
    },
    {
      label: 'Diversidad temática',
      valueDisplay: String(uniquePairs),
      delta: uniquePairs,
      deltaText: 'pares de dominios',
      note: `La muestra final reparte las relaciones entre ${uniquePairs} combinaciones temáticas distintas para no quedarse en una sola historia.`
    }
  ];
}

function buildExperimentalPatternCards({ experimentalRelations, territoryProfiles }) {
  const averageSample = experimentalRelations.relations.length
    ? average(experimentalRelations.relations.map((relation) => relation.sampleSize))
    : 0;
  const repeatedTerritories = territoryProfiles.filter((profile) => profile.relationCount >= 2).length;
  const strongestPair = experimentalRelations.domainPairSummary[0];

  return [
    {
      title: 'Cobertura media',
      valueDisplay: averageSample ? averageSample.toFixed(1) : 'n/d',
      unit: 'territorios',
      delta: averageSample,
      deltaText: 'muestra media',
      note: 'Las relaciones experimentales conservan tamaño suficiente para no depender de uno o dos casos aislados.'
    },
    {
      title: 'Par temático más repetido',
      valueDisplay: strongestPair?.count ?? 0,
      unit: 'relaciones',
      delta: strongestPair?.count ?? 0,
      deltaText: strongestPair?.label ?? 'sin par',
      note: strongestPair
        ? `${strongestPair.label} es la combinación temática que más veces sobrevive al filtro experimental.`
        : 'No se pudo aislar un par temático líder.'
    },
    {
      title: 'Territorios repetidos',
      valueDisplay: repeatedTerritories,
      unit: 'territorios',
      delta: repeatedTerritories,
      deltaText: 'con 2+ patrones',
      note: 'Cuenta cuántos territorios aparecen al menos dos veces sosteniendo relaciones menos obvias.'
    },
    {
      title: 'Relaciones negativas',
      valueDisplay: experimentalRelations.relations.filter((relation) => relation.correlation < 0).length,
      unit: '',
      delta: experimentalRelations.relations.filter((relation) => relation.correlation < 0).length,
      deltaText: 'inversas',
      note: 'Las relaciones inversas ayudan a detectar desacoples menos intuitivos dentro del cruce experimental.'
    }
  ];
}

function buildExperimentalInsights({ experimentalRelations, territoryProfiles, generatedAtLabel }) {
  const leader = territoryProfiles[0];
  const pairCopy = experimentalRelations.domainPairSummary.slice(0, 3).map((entry) => entry.label).join(' · ');

  return [
    `La pasada experimental del ${generatedAtLabel} no ordena simplemente las correlaciones más fuertes: penaliza relaciones demasiado evidentes y reparte la selección entre pares temáticos distintos.`,
    experimentalRelations.strongestOverall
      ? `La señal menos obvia más clara del corte actual une ${experimentalRelations.strongestOverall.leftLabel.toLowerCase()} y ${experimentalRelations.strongestOverall.rightLabel.toLowerCase()}, con una correlación de ${experimentalRelations.strongestOverall.correlation >= 0 ? '+' : ''}${experimentalRelations.strongestOverall.correlation.toFixed(2)} sobre ${experimentalRelations.strongestOverall.sampleSize} territorios.`
      : 'No ha salido una señal experimental principal con cobertura suficiente.',
    experimentalRelations.strongestNegative
      ? `La lectura inversa más útil aparece entre ${experimentalRelations.strongestNegative.leftLabel.toLowerCase()} y ${experimentalRelations.strongestNegative.rightLabel.toLowerCase()}, lo que deja un desacople poco evidente pero repetido entre territorios.`
      : 'La selección experimental no deja una relación inversa suficientemente sólida en esta ejecución.',
    leader
      ? `${leader.label} es el territorio que más repite en este filtro: aparece en ${leader.relationCount} relaciones y cruza ${leader.pairCount} combinaciones temáticas distintas.`
      : 'No se pudo identificar un territorio especialmente repetido en las relaciones experimentales.',
    pairCopy
      ? `Los pares temáticos más presentes en la selección son ${pairCopy}.`
      : 'No se pudo resumir la diversidad temática del filtro experimental.'
  ];
}

function buildExperimentalMethodCards({ experimentalRelations }) {
  return [
    {
      title: 'Cómo filtra',
      items: [
        'Excluye relaciones del mismo dataset y del mismo dominio.',
        'Penaliza cruces demasiado directos entre bienestar, mercado laboral y seguridad.',
        'Reduce el peso de variables que suelen dar lecturas sociales demasiado obvias.',
        'Obliga a repartir la selección entre varios pares de dominios y varias métricas.'
      ]
    },
    {
      title: 'Qué conserva',
      items: [
        `Correlaciones con al menos ${MIN_RELATION_SAMPLE} territorios comparables.`,
        `Muestra final limitada a ${MAX_EXPERIMENTAL_RELATIONS} relaciones para favorecer diversidad.`,
        `${experimentalRelations.totalCandidates} relaciones candidatas tras aplicar el filtro base de intensidad.`
      ]
    },
    {
      title: 'Cómo leerlo',
      items: [
        'No demuestra causalidad ni sustituye el análisis sustantivo de cada módulo.',
        'Sirve para encontrar pistas transversales que no saltan a la vista en una lectura directa.',
        'Las relaciones se expresan en lenguaje normal, pero la selección sigue siendo algorítmica.'
      ]
    }
  ];
}

function buildExperimentalAnalysis({ coverage, pipelineHealth, warnings, generatedAtLabel, experimentalRelations }) {
  const territoryProfiles = buildExperimentalTerritoryProfiles(experimentalRelations.relations);

  return {
    latestPeriod: `Síntesis experimental · ${generatedAtLabel}`,
    coverageCopy: `${experimentalRelations.relations.length} relaciones menos directas seleccionadas dentro de ${experimentalRelations.totalCandidates} candidatas, con ${coverage.territoryCount} territorios comparables.`,
    resolutionCopy: 'La lectura experimental deja fuera varios bucles socioeconómicos demasiado previsibles y prioriza correlaciones transversales menos obvias pero aún consistentes.',
    readyStatus: `Síntesis experimental lista · ${experimentalRelations.relations.length} relaciones menos obvias`,
    coverage,
    pipelineHealth,
    warnings,
    observations: buildExperimentalObservations({
      coverage,
      experimentalRelations,
      territoryProfiles,
      domainPairSummary: experimentalRelations.domainPairSummary
    }),
    strongestRelation: experimentalRelations.strongestOverall,
    strongestPositive: experimentalRelations.strongestPositive,
    strongestNegative: experimentalRelations.strongestNegative,
    relations: experimentalRelations.relations,
    signalCards: buildExperimentalSignalCards({
      coverage,
      experimentalRelations,
      territoryProfiles,
      generatedAtLabel
    }),
    patternCards: buildExperimentalPatternCards({
      experimentalRelations,
      territoryProfiles
    }),
    insights: buildExperimentalInsights({
      experimentalRelations,
      territoryProfiles,
      generatedAtLabel
    }),
    territoryMatrix: buildExperimentalTerritoryMatrix(territoryProfiles),
    territoryRanking: buildExperimentalTerritoryRanking(territoryProfiles),
    methodCards: buildExperimentalMethodCards({
      experimentalRelations
    })
  };
}

function buildQuadrantSummary(territoryProfiles) {
  const quadrantMap = new Map();

  territoryProfiles.forEach((profile) => {
    const bucket = quadrantMap.get(profile.quadrant) ?? [];
    bucket.push(profile);
    quadrantMap.set(profile.quadrant, bucket);
  });

  return [...quadrantMap.entries()]
    .map(([quadrant, rows]) => ({
      quadrant,
      count: rows.length,
      territories: rows.map((row) => row.label)
    }))
    .sort((left, right) => right.count - left.count);
}

function buildRelationObservation(relation) {
  const left = getHumanFeatureLabel(relation.leftFeatureId, relation.leftMetricLabel ?? relation.leftLabel);
  const right = getHumanFeatureLabel(relation.rightFeatureId, relation.rightMetricLabel ?? relation.rightLabel);
  const supportLabels = joinNaturalList(relation.supportTerritories.slice(0, 3).map((item) => getNarrativeTerritoryLabel(item.label)));
  const supportCopy = supportLabels ? ` Se ve con claridad en ${supportLabels}.` : '';

  return relation.correlation >= 0
    ? `Cuando sube ${left}, también suele subir ${right}.${supportCopy}`
    : `Cuando sube ${left}, suele bajar ${right}.${supportCopy}`;
}

function buildTerritoryObservation(profile) {
  const dominantDomains = [...profile.domainScores]
    .sort((left, right) => Math.abs(right.score) - Math.abs(left.score))
    .slice(0, 2);

  if (dominantDomains.length < 2) {
    return `${getNarrativeTerritoryLabel(profile.label)} se sale del patrón medio del mapa general.`;
  }

  return `${getNarrativeTerritoryLabel(profile.label)} se sale del dibujo medio porque aparece ${getHumanDomainPosition(dominantDomains[0])} y ${getHumanDomainPosition(dominantDomains[1])} al mismo tiempo.`;
}

function buildAxisObservation(axis, variant = 'axis1') {
  const positive = getTopLoadings(axis, 'positive').slice(0, 3).map((item) => stripLeadingArticle(getHumanFeatureLabel(item.featureId, item.metricLabel)));
  const negative = getTopLoadings(axis, 'negative').slice(0, 3).map((item) => stripLeadingArticle(getHumanFeatureLabel(item.featureId, item.metricLabel)));

  if (variant === 'axis1') {
    return `El gran corte del mapa separa territorios con más ${joinNaturalList(positive)} de otros donde pesan más ${joinNaturalList(negative)}.`;
  }

  return `Otro corte distinto separa lugares con más ${joinNaturalList(positive)} de otros donde pesan más ${joinNaturalList(negative)}.`;
}

function buildQuadrantObservation(quadrant) {
  return `${joinNaturalList(quadrant.territories.map((label) => getNarrativeTerritoryLabel(label)))} forman un grupo reconocible dentro del mapa común: al cruzar todos los temas, se parecen más entre sí que al resto.`;
}

function buildSupportLeadersObservation(relations) {
  const frequency = new Map();

  relations.forEach((relation) => {
    relation.supportTerritories.forEach((item) => {
      frequency.set(item.label, (frequency.get(item.label) ?? 0) + 1);
    });
  });

  const leaders = [...frequency.entries()]
    .sort((left, right) => right[1] - left[1])
    .slice(0, 3)
    .map(([label]) => getNarrativeTerritoryLabel(label));

  if (!leaders.length) {
    return 'No hay territorios que repitan patrón con fuerza suficiente entre las relaciones principales.';
  }

  return `${joinNaturalList(leaders)} aparecen una y otra vez en las relaciones más claras del conjunto, así que su perfil pesa mucho en la historia general del mapa.`;
}

function buildNarrativeObservations({ coverage, relations, territoryRanking, territoryProfiles, quadrants, pca }) {
  const profileMap = new Map(territoryProfiles.map((profile) => [profile.label, profile]));
  const observations = [
    `La foto conjunta ya permite comparar ${coverage.datasetCount} fuentes distintas sobre los mismos ${coverage.territoryCount} territorios, así que empiezan a verse patrones que no salen mirando una sola estadística.`
  ];

  relations.forEach((relation) => {
    observations.push(buildRelationObservation(relation));
  });

  territoryRanking.slice(0, 10).forEach((item) => {
    const profile = profileMap.get(item.label);
    if (profile) {
      observations.push(buildTerritoryObservation(profile));
    }
  });

  observations.push(buildAxisObservation(pca.axis1, 'axis1'));
  observations.push(buildAxisObservation(pca.axis2, 'axis2'));

  quadrants.forEach((quadrant) => {
    observations.push(buildQuadrantObservation(quadrant));
  });

  observations.push(buildSupportLeadersObservation(relations));

  return observations.slice(0, 30);
}

function buildPipelineHealth(ingestionReport) {
  const skippedDatasets = ingestionReport.filter((entry) => entry.status === 'skipped');
  const eligibleDatasets = ingestionReport.filter((entry) => entry.status !== 'skipped');
  const totalDatasets = eligibleDatasets.length;
  const okDatasets = eligibleDatasets.filter((entry) => entry.status === 'ok');
  const emptyDatasets = eligibleDatasets.filter((entry) => entry.status === 'empty');
  const failedDatasets = eligibleDatasets.filter((entry) => entry.status === 'error');
  const warningDatasets = eligibleDatasets.filter((entry) => entry.warningCount > 0);
  const weakestDatasets = [...okDatasets]
    .sort((left, right) => left.territoryCount - right.territoryCount || left.featureCount - right.featureCount)
    .slice(0, 3)
    .map((entry) => ({
      datasetId: entry.datasetId,
      datasetLabel: entry.datasetLabel,
      territoryCount: entry.territoryCount,
      featureCount: entry.featureCount
    }));

  return {
    totalDatasets,
    skippedCount: skippedDatasets.length,
    okCount: okDatasets.length,
    emptyCount: emptyDatasets.length,
    errorCount: failedDatasets.length,
    warningCount: warningDatasets.length,
    issueCount: emptyDatasets.length + failedDatasets.length,
    weakestDatasets
  };
}

function buildProjectWarnings({ ingestionReport, pipelineHealth }) {
  const warnings = [];

  if (pipelineHealth.errorCount > 0) {
    warnings.push(`Fallaron ${pipelineHealth.errorCount} datasets en la ingesta inicial.`);
  }
  if (pipelineHealth.emptyCount > 0) {
    warnings.push(`${pipelineHealth.emptyCount} datasets no aportaron métricas reutilizables en esta ejecución.`);
  }
  if (pipelineHealth.warningCount > 0) {
    warnings.push(`${pipelineHealth.warningCount} datasets dejaron advertencias de cobertura o reutilización.`);
  }
  if (pipelineHealth.weakestDatasets.length) {
    warnings.push(`Cobertura más débil entre datasets útiles: ${pipelineHealth.weakestDatasets.map((entry) => `${entry.datasetLabel} (${entry.territoryCount} territorios)`).join(' · ')}.`);
  }

  const errorNames = ingestionReport
    .filter((entry) => entry.status === 'error')
    .slice(0, 3)
    .map((entry) => entry.datasetLabel);
  if (errorNames.length) {
    warnings.push(`Datasets con error: ${errorNames.join(' · ')}.`);
  }

  return warnings;
}

function buildSignalCards({ coverage, strongestOverall, strongestNegative, anomalyLeader, generatedAtLabel, pipelineHealth }) {
  return [
    {
      label: 'Base inicial',
      valueDisplay: String(coverage.datasetCount),
      delta: coverage.featureCount,
      deltaText: `${coverage.featureCount} métricas`,
      note: `El fetch inicial ya combina ${coverage.metricCount} observaciones territorio-métrica procedentes de ${coverage.datasetCount} datasets cuantitativos.`,
      period: generatedAtLabel
    },
    {
      label: 'Relación más fuerte',
      valueDisplay: strongestOverall ? `${strongestOverall.correlation >= 0 ? '+' : ''}${strongestOverall.correlation.toFixed(2)}` : 'n/d',
      delta: strongestOverall?.correlation ?? 0,
      deltaText: strongestOverall?.strengthCopy ?? 'sin patrón',
      note: strongestOverall
        ? `${strongestOverall.leftLabel} y ${strongestOverall.rightLabel} forman hoy la asociación más intensa del grafo multivariable.`
        : 'No hay relación suficiente para destacar un patrón principal.',
      period: strongestOverall ? `${strongestOverall.sampleSize} territorios` : ''
    },
    {
      label: 'Relación inversa',
      valueDisplay: strongestNegative ? `${strongestNegative.correlation.toFixed(2)}` : 'n/d',
      delta: strongestNegative?.correlation ?? 0,
      deltaText: strongestNegative?.strengthCopy ?? 'sin inversa clara',
      note: strongestNegative
        ? `${strongestNegative.leftLabel} frente a ${strongestNegative.rightLabel} es la lectura inversa más nítida del conjunto.`
        : 'Todavía no aparece una relación inversa suficientemente sólida entre bloques distintos.',
      period: strongestNegative ? `${strongestNegative.sampleSize} territorios` : ''
    },
    {
      label: 'Territorio más singular',
      valueDisplay: anomalyLeader?.label ?? 'n/d',
      delta: anomalyLeader?.anomalyScore ?? 0,
      deltaText: `score ${anomalyLeader?.anomalyScore?.toFixed(2) ?? 'n/d'}`,
      note: anomalyLeader
        ? 'Es el territorio que más se aleja del centro del sistema cuando se combinan todas las métricas estandarizadas del fetch inicial.'
        : 'No se pudo calcular singularidad territorial.',
      period: 'anomalía multivariable'
    },
    {
      label: 'Calidad de ingesta',
      valueDisplay: `${pipelineHealth.okCount}/${pipelineHealth.totalDatasets}`,
      delta: pipelineHealth.issueCount ? -pipelineHealth.issueCount : 1,
      deltaText: pipelineHealth.issueCount ? `${pipelineHealth.issueCount} incidencias` : 'sin incidencias críticas',
      note: `El snapshot final conserva ${pipelineHealth.okCount} datasets útiles, con ${pipelineHealth.emptyCount} vacíos y ${pipelineHealth.errorCount} errores de fetch o extracción.${pipelineHealth.skippedCount ? ` ${pipelineHealth.skippedCount} queda fuera por no ser territorial.` : ''}`,
      period: 'salud del pipeline'
    }
  ];
}

function buildPatternCards({ pca, quadrants, coverage }) {
  const axis1Positive = getTopLoadings(pca.axis1, 'positive');
  const axis1Negative = getTopLoadings(pca.axis1, 'negative');
  const axis2Positive = getTopLoadings(pca.axis2, 'positive');
  const axis2Negative = getTopLoadings(pca.axis2, 'negative');
  const largestQuadrant = quadrants[0];

  return [
    {
      title: 'Eje latente 1',
      valueDisplay: `${(pca.axis1.varianceShare * 100).toFixed(1)}%`,
      unit: '',
      note: `Separa territorios más alineados con ${axis1Positive.map((item) => `${item.datasetLabel} · ${item.metricLabel}`).join(', ')} frente a ${axis1Negative.map((item) => `${item.datasetLabel} · ${item.metricLabel}`).join(', ')}.`,
      delta: pca.axis1.varianceShare,
      deltaText: 'PCA'
    },
    {
      title: 'Eje latente 2',
      valueDisplay: `${(pca.axis2.varianceShare * 100).toFixed(1)}%`,
      unit: '',
      note: `El segundo eje contrapone ${axis2Positive.map((item) => `${item.datasetLabel} · ${item.metricLabel}`).join(', ')} frente a ${axis2Negative.map((item) => `${item.datasetLabel} · ${item.metricLabel}`).join(', ')}.`,
      delta: pca.axis2.varianceShare,
      deltaText: 'PCA'
    },
    {
      title: 'Cuadrante dominante',
      valueDisplay: String(largestQuadrant?.count ?? 0),
      unit: 'territorios',
      note: largestQuadrant
        ? `${largestQuadrant.quadrant} es la zona más poblada del plano latente, con ${largestQuadrant.territories.slice(0, 4).join(', ')}${largestQuadrant.territories.length > 4 ? '...' : ''}.`
        : 'No se pudo calcular el plano de cuadrantes.',
      delta: largestQuadrant?.count ?? 0,
      deltaText: largestQuadrant?.quadrant ?? 'sin plano'
    },
    {
      title: 'Cobertura útil',
      valueDisplay: String(coverage.territoryCount),
      unit: 'territorios',
      note: `La base analítica final usa ${coverage.featureCount} features con cobertura suficiente para relaciones y perfiles latentes.`,
      delta: coverage.featureCount,
      deltaText: `${coverage.datasetCount} datasets`
    }
  ];
}

function buildInsights({ coverage, strongestOverall, strongestNegative, anomalyLeader, pca, quadrants, generatedAtLabel, pipelineHealth }) {
  const axis1Positive = getTopLoadings(pca.axis1, 'positive').slice(0, 3);
  const axis1Negative = getTopLoadings(pca.axis1, 'negative').slice(0, 3);
  const axis2Positive = getTopLoadings(pca.axis2, 'positive').slice(0, 3);
  const axis2Negative = getTopLoadings(pca.axis2, 'negative').slice(0, 3);
  const dominantDomains = anomalyLeader
    ? [...anomalyLeader.domainScores]
      .sort((left, right) => Math.abs(right.score) - Math.abs(left.score))
      .slice(0, 2)
      .map((domain) => `${domain.domainLabel} (${domain.score >= 0 ? '+' : ''}${domain.score.toFixed(2)})`)
    : [];
  const largestQuadrant = quadrants[0];

  return [
    `El fetch inicial del ${generatedAtLabel} ya deja una base SQLite con ${coverage.datasetCount} datasets cuantitativos, ${coverage.featureCount} métricas con cobertura suficiente y ${coverage.metricCount} observaciones territorio-métrica sobre ${coverage.territoryCount} territorios comparables.`,
    strongestOverall
      ? `La asociación más fuerte del conjunto es ${strongestOverall.strengthCopy} entre ${strongestOverall.leftLabel.toLowerCase()} y ${strongestOverall.rightLabel.toLowerCase()}, con Spearman ${strongestOverall.correlation >= 0 ? '+' : ''}${strongestOverall.correlation.toFixed(2)}. Los territorios que más la sostienen son ${strongestOverall.supportTerritories.map((item) => `${item.label} (${item.mode})`).join(' · ')}.`
      : 'No se ha podido aislar una relación principal con cobertura suficiente en la base inicial.',
    strongestNegative
      ? `La lectura inversa más útil aparece entre ${strongestNegative.leftLabel.toLowerCase()} y ${strongestNegative.rightLabel.toLowerCase()}, con Spearman ${strongestNegative.correlation.toFixed(2)}. Aquí destacan ${strongestNegative.supportTerritories.map((item) => `${item.label} (${item.mode})`).join(' · ')} como contraejemplos del patrón dominante.`
      : 'La base inicial todavía no dibuja una relación inversa lo bastante consistente como para hablar de un desacople robusto entre bloques.',
    anomalyLeader
      ? `${anomalyLeader.label} es hoy el territorio más singular del sistema. Sus dos motores principales de desviación son ${dominantDomains.join(' y ')}, lo que indica que no destaca solo en una métrica aislada sino en varios frentes a la vez.`
      : 'No se pudo identificar el territorio más singular del sistema.',
    pipelineHealth.issueCount
      ? `La canalización no quedó perfecta: ${pipelineHealth.issueCount} datasets dejaron incidencias entre vacíos y errores. La síntesis actual sigue siendo útil, pero conviene leerla sabiendo que la cobertura no es plena.`
      : 'La ingesta inicial no dejó incidencias críticas: el snapshot multivariable se construyó con cobertura útil en todos los datasets que han pasado a producción analítica.',
    `El eje latente principal contrapone ${axis1Positive.map((item) => item.metricLabel.toLowerCase()).join(', ')} frente a ${axis1Negative.map((item) => item.metricLabel.toLowerCase()).join(', ')}. El segundo eje abre otra separación entre ${axis2Positive.map((item) => item.metricLabel.toLowerCase()).join(', ')} y ${axis2Negative.map((item) => item.metricLabel.toLowerCase()).join(', ')}. El cuadrante más poblado es ${largestQuadrant?.quadrant ?? 'n/d'}, lo que ayuda a agrupar perfiles territoriales que a simple vista quedarían dispersos por módulo.`
  ];
}

function buildMethodCards({ coverage, databasePath: dbPath, pca, pipelineHealth, warnings }) {
  return [
    {
      title: 'Ingesta inicial',
      items: [
        `Fetch inicial sobre ${coverage.datasetCount} datasets cuantitativos ya conectados al observatorio.`,
        `Persistencia en SQLite local: ${path.relative(projectRoot, dbPath)}.`,
        `${coverage.metricCount} observaciones territorio-métrica y ${coverage.featureCount} features analíticas reutilizables.`
      ]
    },
    {
      title: 'Salud del pipeline',
      items: [
        `${pipelineHealth.okCount} datasets útiles sobre ${pipelineHealth.totalDatasets} intentados.`,
        `${pipelineHealth.emptyCount} datasets vacíos y ${pipelineHealth.errorCount} con error en esta ejecución.`,
        pipelineHealth.skippedCount
          ? `${pipelineHealth.skippedCount} dataset quedó fuera de la síntesis por no ser territorial.`
          : (warnings[0] ?? 'Sin advertencias estructurales destacadas en la última ejecución.')
      ]
    },
    {
      title: 'Algoritmos',
      items: [
        'Correlaciones de Spearman entre features de datasets distintos.',
        `PCA de dos ejes latentes para condensar estructura multivariable (${(pca.axis1.varianceShare * 100).toFixed(1)}% y ${(pca.axis2.varianceShare * 100).toFixed(1)}% de varianza).`,
        'Score de anomalía territorial calculado como desviación media absoluta sobre la malla estandarizada.'
      ]
    },
    {
      title: 'Validación',
      items: [
        'Comprobación automática de conteos entre JSON intermedio, snapshot JS y SQLite final.',
        'La validación falla si no coinciden runs, datasets, métricas, relaciones o perfiles territoriales.',
        'La base queda preparada para consultas posteriores sin rehacer el análisis en navegador.'
      ]
    },
    {
      title: 'Límites',
      items: [
        'Correlación no implica causalidad.',
        'Los periodos no son idénticos entre módulos: se comparan últimos cortes disponibles y métricas estructurales.',
        'Los módulos documentales no entran en esta base; solo los cuantitativos con salida territorial reutilizable.'
      ]
    }
  ];
}

function buildSynthesisAnalysis(metricRows, datasetCatalog, ingestionReport) {
  const generatedAt = new Date();
  const generatedAtLabel = new Intl.DateTimeFormat('es-ES', {
    dateStyle: 'medium',
    timeStyle: 'short'
  }).format(generatedAt);

  const features = buildFeatureCatalog(metricRows);
  const territoryIds = getTerritoryIds(metricRows);

  if (features.length < 6 || territoryIds.length < MIN_FEATURE_COVERAGE) {
    throw new Error('Cobertura analítica insuficiente para construir la síntesis estadística inicial.');
  }

  const coverage = {
    datasetCount: datasetCatalog.length,
    territoryCount: territoryIds.length,
    featureCount: features.length,
    metricCount: metricRows.length
  };

  const featureZLookup = buildFeatureZLookup(features, territoryIds);
  const relations = buildSelectedRelations(features);
  const domainScores = buildDomainScores(features, featureZLookup, territoryIds);
  const pca = buildPca(features, featureZLookup, territoryIds);
  const territoryProfiles = buildTerritoryProfiles(territoryIds, domainScores, pca, featureZLookup);
  const anomalyLeader = [...territoryProfiles].sort((left, right) => right.anomalyScore - left.anomalyScore)[0] ?? null;
  const quadrants = buildQuadrantSummary(territoryProfiles);
  const territoryRanking = buildTerritoryRanking(territoryProfiles);
  const pipelineHealth = buildPipelineHealth(ingestionReport);
  const warnings = buildProjectWarnings({
    ingestionReport,
    pipelineHealth
  });
  const observations = buildNarrativeObservations({
    coverage,
    relations: relations.relations,
    territoryRanking,
    territoryProfiles,
    quadrants,
    pca
  });
  const experimental = buildExperimentalAnalysis({
    coverage,
    pipelineHealth,
    warnings,
    generatedAtLabel,
    experimentalRelations: relations.experimental
  });

  return {
    runId: `initial-fetch-${generatedAt.toISOString()}`,
    generatedAt: generatedAt.toISOString(),
    generatedAtLabel,
    databasePath: path.relative(projectRoot, databasePath),
    latestPeriod: `Fetch inicial multitemático · ${generatedAtLabel}`,
    coverageCopy: `${coverage.territoryCount} territorios, ${coverage.featureCount} métricas y ${coverage.datasetCount} datasets cuantitativos cruzados desde la base inicial.`,
    resolutionCopy: 'Síntesis estadística ya no cruza dos módulos sueltos: lee una base SQLite derivada del fetch inicial y ordena correlaciones, ejes latentes y territorios anómalos.',
    readyStatus: `Base inicial lista · ${coverage.datasetCount} datasets · SQLite poblada`,
    latestPeriods: {
      generatedAt: generatedAtLabel
    },
    coverage,
    featureCatalog: serializeFeatureCatalog(features),
    datasetCatalog,
    ingestionReport,
    pipelineHealth,
    warnings,
    observations,
    strongestRelation: relations.strongestOverall,
    strongestPositive: relations.strongestPositive,
    strongestNegative: relations.strongestNegative,
    relations: relations.relations,
    signalCards: buildSignalCards({
      coverage,
      strongestOverall: relations.strongestOverall,
      strongestNegative: relations.strongestNegative,
      anomalyLeader,
      generatedAtLabel,
      pipelineHealth
    }),
    patternCards: buildPatternCards({
      pca,
      quadrants,
      coverage
    }),
    insights: buildInsights({
      coverage,
      strongestOverall: relations.strongestOverall,
      strongestNegative: relations.strongestNegative,
      anomalyLeader,
      pca,
      quadrants,
      generatedAtLabel,
      pipelineHealth
    }),
    territoryMatrix: buildTerritoryMatrix(territoryProfiles, domainScores),
    territoryRanking,
    territoryProfiles,
    quadrants,
    latentAxes: {
      axis1: {
        varianceShare: pca.axis1.varianceShare,
        positiveLoadings: getTopLoadings(pca.axis1, 'positive'),
        negativeLoadings: getTopLoadings(pca.axis1, 'negative')
      },
      axis2: {
        varianceShare: pca.axis2.varianceShare,
        positiveLoadings: getTopLoadings(pca.axis2, 'positive'),
        negativeLoadings: getTopLoadings(pca.axis2, 'negative')
      }
    },
    methodCards: buildMethodCards({
      coverage,
      databasePath,
      pca,
      pipelineHealth,
      warnings
    }),
    experimental
  };
}

async function main() {
  await mkdir(dataDir, { recursive: true });
  await mkdir(generatedDir, { recursive: true });
  const strictMode = process.argv.includes('--strict');

  const metricRows = [];
  const datasetCatalog = [];
  const ingestionReport = [];

  for (const config of DATASET_CONFIGS) {
    if (config.includeInSynthesis === false) {
      const skippedEntry = createSkippedIngestionEntry(config);
      ingestionReport.push(skippedEntry);
      console.log(`\n[${config.label}] omitido`);
      console.log(`  ${skippedEntry.skipReason}`);
      continue;
    }

    console.log(`\n[${config.label}] iniciando fetch`);
    try {
      const analysis = await config.load((message) => {
        console.log(`  ${message}`);
      });
      const metrics = config.extract(analysis, config);
      const summary = getDatasetSummary(config, analysis, metrics);
      const warnings = getDatasetWarnings(summary);

      metricRows.push(...metrics);
      if (summary.metricCount > 0) {
        datasetCatalog.push(summary);
      }
      ingestionReport.push(createIngestionEntry(config, summary, warnings));

      console.log(`  ${summary.metricCount} observaciones · ${summary.featureCount} features · ${summary.territoryCount} territorios`);
      if (warnings.length) {
        warnings.forEach((warning) => console.log(`  aviso: ${warning}`));
      }
    } catch (error) {
      const failedSummary = {
        latestPeriod: '',
        territoryCount: 0,
        featureCount: 0,
        metricCount: 0
      };
      ingestionReport.push(createIngestionEntry(
        config,
        failedSummary,
        ['Fetch o extracción fallida en esta ejecución.'],
        error
      ));
      console.error(`  error: ${error.message}`);
      if (strictMode) {
        throw error;
      }
    }
  }

  const metricsDocument = {
    generatedAt: new Date().toISOString(),
    datasets: datasetCatalog,
    metrics: metricRows,
    ingestionReport
  };

  const synthesisAnalysis = buildSynthesisAnalysis(metricRows, datasetCatalog, ingestionReport);

  await writeFile(metricsJsonPath, JSON.stringify(metricsDocument, null, 2));
  await writeFile(analysisJsonPath, JSON.stringify(synthesisAnalysis, null, 2));
  await writeFile(
    generatedModulePath,
    `export const synthesisDataset = ${JSON.stringify(synthesisAnalysis, null, 2)};\nexport default synthesisDataset;\n`
  );

  const dbProcess = spawnSync('python3', [
    dbScriptPath,
    metricsJsonPath,
    analysisJsonPath,
    databasePath
  ], {
    cwd: projectRoot,
    stdio: 'inherit'
  });

  if (dbProcess.status !== 0) {
    throw new Error(`No se pudo construir la base SQLite en ${databasePath}.`);
  }

  const validationProcess = spawnSync('python3', [
    validationScriptPath,
    metricsJsonPath,
    analysisJsonPath,
    databasePath
  ], {
    cwd: projectRoot,
    stdio: 'inherit'
  });

  if (validationProcess.status !== 0) {
    throw new Error('La validación de artefactos del fetch inicial ha fallado.');
  }

  console.log(`\nBase inicial generada en ${path.relative(projectRoot, databasePath)}`);
  console.log(`Artefacto público generado en ${path.relative(projectRoot, generatedModulePath)}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
