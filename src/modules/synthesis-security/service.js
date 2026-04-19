import { fetchTableData } from '../../services/ine-api.js';
import { buildAnalysis } from './analysis.js';

const TABLES = {
  crimesByNationality: '26014',
  populationByNationality: '9683',
  convictionsBySexNationality: '25698'
};

export async function loadSynthesisSecurityDashboard({ setStatus }) {
  setStatus('Descargando delitos nacionales según nacionalidad');

  const [nationalityCrimeRaw, populationRaw, convictionsSexRaw] = await Promise.all([
    fetchTableData(TABLES.crimesByNationality, [['tip', 'AM']]),
    fetchTableData(TABLES.populationByNationality, [['nult', '30']]),
    fetchTableData(TABLES.convictionsBySexNationality, [['nult', '200']])
  ]);

  setStatus('Calculando tasas por 100 personas (misma muestra) y ratios por sexo en condenados');
  return buildAnalysis({ nationalityCrimeRaw, populationRaw, convictionsSexRaw });
}
