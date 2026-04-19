import { fetchTableData } from '../../services/ine-api.js';
import {
  buildLaborActivityAnalysis,
  buildLaborCostsAnalysis,
  buildLaborDisabilityAnalysis,
  buildLaborOtherAnalysis
} from './analysis.js';
import { getLaborProfile } from './profiles.js';

const TABLES = {
  activityRate: '65296',
  employmentRate: '65305',
  unemploymentRate: '65334',
  laborCost: '6061',
  laborCostHour: '6062',
  overtimeCost: '6058',
  disabilityActivityTerritory: '71961',
  disabilityPrevalenceTerritory: '71955',
  disabilityRatesSex: '71965',
  disabilityRatesDensity: '71967'
};

async function loadActivityDashboard(profile, { setStatus }) {
  setStatus('Descargando tasas EPA de actividad, empleo y paro por territorio');
  const [activityRaw, employmentRaw, unemploymentRaw] = await Promise.all([
    fetchTableData(TABLES.activityRate, [['nult', '120']]),
    fetchTableData(TABLES.employmentRate, [['nult', '120']]),
    fetchTableData(TABLES.unemploymentRate, [['nult', '120']])
  ]);

  setStatus('Midiendo tensiones territoriales, mejoras a 5, 10 y 15 años y desacoples entre actividad, empleo y paro');
  return buildLaborActivityAnalysis({ profile, activityRaw, employmentRaw, unemploymentRaw });
}

async function loadCostsDashboard(profile, { setStatus }) {
  setStatus('Descargando costes laborales por trabajador y por hora');
  const [costRaw, hourRaw] = await Promise.all([
    fetchTableData(TABLES.laborCost, [['nult', '120']]),
    fetchTableData(TABLES.laborCostHour, [['nult', '120']])
  ]);

  setStatus('Midiendo salario, coste total, coste por hora y brechas territoriales del mercado laboral');
  return buildLaborCostsAnalysis({ profile, costRaw, hourRaw });
}

async function loadDisabilityDashboard(profile, { setStatus }) {
  setStatus('Descargando prevalencia, actividad territorial y tasas de empleo de discapacidad');
  const [territoryRaw, prevalenceRaw, rateRaw, densityRaw] = await Promise.all([
    fetchTableData(TABLES.disabilityActivityTerritory, [['nult', '20']]),
    fetchTableData(TABLES.disabilityPrevalenceTerritory, [['nult', '20']]),
    fetchTableData(TABLES.disabilityRatesSex, [['nult', '20']]),
    fetchTableData(TABLES.disabilityRatesDensity, [['nult', '20']])
  ]);

  setStatus('Midiendo brechas de actividad, empleo y paro en discapacidad y comparando territorios de mayor tensión');
  return buildLaborDisabilityAnalysis({ profile, territoryRaw, prevalenceRaw, rateRaw, densityRaw });
}

async function loadOtherDashboard(profile, { setStatus }) {
  setStatus('Descargando coste por hora extraordinaria por comunidad autónoma');
  const raw = await fetchTableData(TABLES.overtimeCost, [['nult', '120']]);

  setStatus('Midiendo prima territorial de la hora extra, rebotes y rarezas frente al histórico');
  return buildLaborOtherAnalysis({ profile, raw });
}

export async function loadLaborDashboard(profileId, { setStatus }) {
  const profile = getLaborProfile(profileId);
  if (!profile) {
    throw new Error(`Perfil de mercado laboral no encontrado: ${profileId}`);
  }

  if (profileId === 'labor-activity-dashboard') {
    return loadActivityDashboard(profile, { setStatus });
  }

  if (profileId === 'labor-costs-dashboard') {
    return loadCostsDashboard(profile, { setStatus });
  }

  if (profileId === 'labor-disability-dashboard') {
    return loadDisabilityDashboard(profile, { setStatus });
  }

  if (profileId === 'labor-other-dashboard') {
    return loadOtherDashboard(profile, { setStatus });
  }

  throw new Error(`No existe cargador para el perfil ${profileId}`);
}
