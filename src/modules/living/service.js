import { fetchTableData } from '../../services/ine-api.js';
import { buildLivingConditionsAnalysis } from './analysis.js';
import { getLivingConditionsProfile } from './profiles.js';

const TABLES = {
  incomeConsumption: '49145',
  incomeHousehold: '49146',
  poverty: '49148',
  inequality: '67246',
  arope: '67989'
};

async function loadLivingConditionsModule(profile, { setStatus }) {
  setStatus('Descargando renta, pobreza, AROPE y desigualdad por comunidades autónomas');

  const [incomeConsumptionRaw, incomeHouseholdRaw, povertyRaw, inequalityRaw, aropeRaw] = await Promise.all([
    fetchTableData(TABLES.incomeConsumption, [['nult', '60']]),
    fetchTableData(TABLES.incomeHousehold, [['nult', '60']]),
    fetchTableData(TABLES.poverty, [['nult', '60']]),
    fetchTableData(TABLES.inequality, [['nult', '60']]),
    fetchTableData(TABLES.arope, [['nult', '60']])
  ]);

  setStatus('Midiendo renta ajustada, presión material, desigualdad y brechas territoriales');
  return buildLivingConditionsAnalysis({
    profile,
    incomeConsumptionRaw,
    incomeHouseholdRaw,
    povertyRaw,
    inequalityRaw,
    aropeRaw
  });
}

export async function loadLivingConditionsDashboard(profileId, { setStatus }) {
  const profile = getLivingConditionsProfile(profileId);
  if (!profile) {
    throw new Error(`Perfil de condiciones de vida no encontrado: ${profileId}`);
  }

  if (profileId === 'living-conditions-dashboard') {
    return loadLivingConditionsModule(profile, { setStatus });
  }

  throw new Error(`No existe cargador para el perfil ${profileId}`);
}
