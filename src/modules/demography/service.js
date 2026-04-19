import { fetchTableData } from '../../services/ine-api.js';
import {
  buildCensusAnalysis,
  buildDemographicEventsAnalysis,
  buildPadronAnalysis
} from './analysis.js';
import { getDemographyProfile } from './profiles.js';

const TABLES = {
  padron: 't20/e245/p08/l0/02001.px',
  census: '68202',
  growth: '5225',
  natural: '1450',
  migrationLegacy: '5228',
  migrationCurrent: '61770',
  birthDeath: '1728'
};

async function loadPadronDashboard(profile, { setStatus }) {
  setStatus('Descargando padrón por territorio, edad y nacionalidad');
  const raw = await fetchTableData(TABLES.padron, [['nult', '500']]);

  setStatus('Midiendo crecimiento, envejecimiento y peso extranjero frente a 5, 10 y 15 años');
  return buildPadronAnalysis({ profile, raw });
}

async function loadCensusDashboard(profile, { setStatus }) {
  setStatus('Descargando población por tamaño del municipio');
  const raw = await fetchTableData(TABLES.census, [['nult', '200']]);

  setStatus('Midiendo concentración urbana, peso metropolitano y dispersión territorial');
  return buildCensusAnalysis({ profile, raw });
}

async function loadDemographicEventsDashboard(profile, { setStatus }) {
  setStatus('Descargando crecimiento, saldo vegetativo, migración exterior y nacimientos frente a defunciones');

  const [growthRaw, naturalRaw, migrationLegacyRaw, migrationCurrentRaw, birthDeathRaw] = await Promise.all([
    fetchTableData(TABLES.growth, [['nult', '500']]),
    fetchTableData(TABLES.natural, [['nult', '500']]),
    fetchTableData(TABLES.migrationLegacy, [['nult', '500']]),
    fetchTableData(TABLES.migrationCurrent, [['nult', '500']]),
    fetchTableData(TABLES.birthDeath, [['nult', '500']])
  ]);

  setStatus('Midiendo dependencia migratoria, deterioro natural y rebotes demográficos a largo plazo');
  return buildDemographicEventsAnalysis({
    profile,
    growthRaw,
    naturalRaw,
    migrationLegacyRaw,
    migrationCurrentRaw,
    birthDeathRaw
  });
}

export async function loadDemographyDashboard(profileId, { setStatus }) {
  const profile = getDemographyProfile(profileId);
  if (!profile) {
    throw new Error(`Perfil demográfico no encontrado: ${profileId}`);
  }

  if (profileId === 'demography-padron-dashboard') {
    return loadPadronDashboard(profile, { setStatus });
  }

  if (profileId === 'demography-census-dashboard') {
    return loadCensusDashboard(profile, { setStatus });
  }

  if (profileId === 'demography-events-dashboard') {
    return loadDemographicEventsDashboard(profile, { setStatus });
  }

  throw new Error(`No existe cargador para el perfil ${profileId}`);
}
