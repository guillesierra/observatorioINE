import { fetchTableData } from '../../services/ine-api.js';
import {
  buildResearchDevelopmentAnalysis,
  buildTicAnalysis
} from './analysis.js';
import { getScienceProfile } from './profiles.js';

const TABLES = {
  researchDevelopment: '33615',
  ticUsage: '76600'
};

async function loadResearchDevelopmentDashboard(profile, { setStatus }) {
  setStatus('Descargando gasto en I+D sobre PIB por territorio');
  const raw = await fetchTableData(TABLES.researchDevelopment, [['nult', '500']]);

  setStatus('Midiendo convergencia territorial y saltos frente a 5, 10 y 15 años');
  return buildResearchDevelopmentAnalysis({ profile, raw });
}

async function loadTicDashboard(profile, { setStatus }) {
  setStatus('Descargando frecuencia de uso de Internet por comunidad autónoma');
  const raw = await fetchTableData(TABLES.ticUsage, [['nult', '200']]);

  setStatus('Midiendo continuidad e intensidad digital del último corte oficial');
  return buildTicAnalysis({ profile, raw });
}

export async function loadScienceDashboard(profileId, { setStatus }) {
  const profile = getScienceProfile(profileId);
  if (!profile) {
    throw new Error(`Perfil de ciencia y tecnología no encontrado: ${profileId}`);
  }

  if (profileId === 'science-rd-dashboard') {
    return loadResearchDevelopmentDashboard(profile, { setStatus });
  }

  if (profileId === 'science-tic-dashboard') {
    return loadTicDashboard(profile, { setStatus });
  }

  throw new Error(`No existe cargador para el perfil ${profileId}`);
}
