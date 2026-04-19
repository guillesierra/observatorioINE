import { fetchTableData } from '../../services/ine-api.js';
import { buildCovidAnalysis } from './analysis.js';
import { getCovidProfile } from './profiles.js';

const TABLES = {
  mobility: '48252',
  population: '48254'
};

const TERRITORY_PARAMS = [
  ['tv', '70:'],
  ['tv', '349:16473']
];

export async function loadCovidDashboard(profileId, { setStatus }) {
  const profile = getCovidProfile(profileId);
  if (!profile) {
    throw new Error(`Perfil COVID no encontrado: ${profileId}`);
  }

  setStatus('Descargando movilidad COVID19 y población de referencia por territorio');

  const [mobilityRaw, populationRaw] = await Promise.all([
    fetchTableData(TABLES.mobility, TERRITORY_PARAMS),
    fetchTableData(TABLES.population, TERRITORY_PARAMS)
  ]);

  setStatus('Midiendo mínimos de confinamiento, recuperación y brecha frente al 18 de noviembre de 2019');
  return buildCovidAnalysis({
    profile,
    mobilityRaw,
    populationRaw
  });
}
