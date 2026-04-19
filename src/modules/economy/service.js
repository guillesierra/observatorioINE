import { fetchTableData } from '../../services/ine-api.js';
import {
  buildBusinessAnalysis,
  buildEconomicAccountsAnalysis,
  buildFinancialAnalysis
} from './analysis.js';
import { getEconomyProfile } from './profiles.js';

const TABLES = {
  accountsVolume: '76924',
  accountsEmployment: '76925',
  businessStructure: '39372',
  mortgages: '76316'
};

async function loadEconomicAccountsDashboard(profile, { setStatus }) {
  setStatus('Descargando PIB territorial, ramas de actividad y empleo por sectores');
  const [volumeRaw, employmentRaw] = await Promise.all([
    fetchTableData(TABLES.accountsVolume, [['nult', '80']]),
    fetchTableData(TABLES.accountsEmployment, [['nult', '80']])
  ]);

  setStatus('Midiendo aceleraciones territoriales, motores sectoriales y desacoples entre producción y empleo');
  return buildEconomicAccountsAnalysis({ profile, volumeRaw, employmentRaw });
}

async function loadBusinessDashboard(profile, { setStatus }) {
  setStatus('Descargando tejido empresarial por tamaño de asalariados');
  const raw = await fetchTableData(TABLES.businessStructure, [
    ['nult', '100'],
    ['tv', '393:23092']
  ]);

  setStatus('Midiendo atomización, peso de empresas con empleo y capacidad de escalado territorial');
  return buildBusinessAnalysis({ profile, raw });
}

async function loadFinancialDashboard(profile, { setStatus }) {
  setStatus('Descargando hipotecas sobre vivienda por territorio');
  const raw = await fetchTableData(TABLES.mortgages, [
    ['nult', '240'],
    ['tv', '240:12365']
  ]);

  setStatus('Midiendo volumen hipotecario, ticket medio y comparativas homogéneas a 5, 10 y 15 años');
  return buildFinancialAnalysis({ profile, raw });
}

export async function loadEconomyDashboard(profileId, { setStatus }) {
  const profile = getEconomyProfile(profileId);
  if (!profile) {
    throw new Error(`Perfil de economía no encontrado: ${profileId}`);
  }

  if (profileId === 'economy-accounts-dashboard') {
    return loadEconomicAccountsDashboard(profile, { setStatus });
  }

  if (profileId === 'economy-business-dashboard') {
    return loadBusinessDashboard(profile, { setStatus });
  }

  if (profileId === 'economy-finance-dashboard') {
    return loadFinancialDashboard(profile, { setStatus });
  }

  throw new Error(`No existe cargador para el perfil ${profileId}`);
}
