import { fetchTableData } from '../../services/ine-api.js';
import { buildHealthAnalysis } from './analysis.js';
import { getHealthProfile } from './profiles.js';

const TABLES = {
  national: '67233',
  territory: '67234'
};

const PARAMS = {
  totalLife: [
    ['tv', '18:451'],
    ['tv', '355:15319'],
    ['tv', '260:284290']
  ],
  maleLife: [
    ['tv', '18:452'],
    ['tv', '355:15319'],
    ['tv', '260:284290']
  ],
  femaleLife: [
    ['tv', '18:453'],
    ['tv', '355:15319'],
    ['tv', '260:284290']
  ],
  infantRate: [
    ['tv', '18:451'],
    ['tv', '355:15319'],
    ['tv', '260:22189']
  ]
};

function getParams(baseParams, includeTerritory = false) {
  const params = [['nult', '40'], ...baseParams];
  if (includeTerritory) {
    params.push(['tv', '70:']);
  }
  return params;
}

async function fetchHealthSeries(baseParams) {
  const [nationalRaw, territoryRaw] = await Promise.all([
    fetchTableData(TABLES.national, getParams(baseParams)),
    fetchTableData(TABLES.territory, getParams(baseParams, true))
  ]);

  return [...(nationalRaw ?? []), ...(territoryRaw ?? [])];
}

export async function loadHealthDashboard(profileId, { setStatus }) {
  const profile = getHealthProfile(profileId);
  if (!profile) {
    throw new Error(`Perfil de salud no encontrado: ${profileId}`);
  }

  setStatus('Descargando esperanza de vida y mortalidad infantil por territorio');

  const [totalLifeRaw, maleLifeRaw, femaleLifeRaw, infantRateRaw] = await Promise.all([
    fetchHealthSeries(PARAMS.totalLife),
    fetchHealthSeries(PARAMS.maleLife),
    fetchHealthSeries(PARAMS.femaleLife),
    fetchHealthSeries(PARAMS.infantRate)
  ]);

  setStatus('Midiendo brechas por sexo, mejora de la longevidad y territorios con mayor mortalidad infantil');
  return buildHealthAnalysis({
    profile,
    totalLifeRaw,
    maleLifeRaw,
    femaleLifeRaw,
    infantRateRaw
  });
}
