import { fetchTableData } from '../../services/ine-api.js';
import {
  buildConstructionHousingAnalysis,
  buildIndustryEnergyAnalysis
} from './analysis.js';
import { getIndustryProfile } from './profiles.js';

const TABLES = {
  industryEnergy: '73710',
  housingPrices: '78920',
  housingSales: '6155'
};

async function loadIndustryEnergyDashboard(profile, { setStatus }) {
  setStatus('Descargando el IPRI territorial por destino económico y energía');
  const raw = await fetchTableData(TABLES.industryEnergy, [['nult', '140']]);

  setStatus('Midiendo brechas territoriales, arrastre energético y trayectoria frente a 5, 10 y 15 años');
  return buildIndustryEnergyAnalysis({ profile, raw });
}

async function loadConstructionHousingDashboard(profile, { setStatus }) {
  setStatus('Descargando precios de vivienda y compraventas territoriales');
  const [priceRaw, salesRaw] = await Promise.all([
    fetchTableData(TABLES.housingPrices, [['nult', '90']]),
    fetchTableData(TABLES.housingSales, [['nult', '80']])
  ]);

  setStatus('Midiendo tension de precios, pulso de mercado y divergencias entre volumen y encarecimiento');
  return buildConstructionHousingAnalysis({ profile, priceRaw, salesRaw });
}

export async function loadIndustryDashboard(profileId, { setStatus }) {
  const profile = getIndustryProfile(profileId);
  if (!profile) {
    throw new Error(`Perfil de industria no encontrado: ${profileId}`);
  }

  if (profileId === 'industry-energy-dashboard') {
    return loadIndustryEnergyDashboard(profile, { setStatus });
  }

  if (profileId === 'construction-housing-dashboard') {
    return loadConstructionHousingDashboard(profile, { setStatus });
  }

  throw new Error(`No existe cargador para el perfil ${profileId}`);
}
