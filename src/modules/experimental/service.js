import { fetchTableData } from '../../services/ine-api.js';
import { buildExperimentalAnalysis } from './analysis.js';
import { getExperimentalProfile } from './profiles.js';

const TABLE_ID = '46141';
const TABLE_PARAMS = [
  ['nult', '72'],
  ['tv', '70:'],
  ['tv', '349:16473']
];

export async function loadExperimentalDashboard(profileId, { setStatus }) {
  const profile = getExperimentalProfile(profileId);
  if (!profile) {
    throw new Error(`Perfil experimental no encontrado: ${profileId}`);
  }

  setStatus('Descargando vivienda turística experimental por territorio');
  const raw = await fetchTableData(TABLE_ID, TABLE_PARAMS);

  setStatus('Midiendo concentración territorial, densidad de plazas y cambios recientes del stock');
  return buildExperimentalAnalysis({
    profile,
    raw
  });
}
