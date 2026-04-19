import { fetchTableData } from '../../services/ine-api.js';
import { buildAnalysis } from './analysis.js';

const HISTORY_LENGTH = 100;

const TABLES = {
  crimes: '26017',
  genderDetail: '28289',
  domesticDetail: '28322',
  genderSummary: '34967',
  domesticSummary: '28195'
};

export async function loadSecurityDashboard({ setStatus }) {
  setStatus('Descargando delitos, violencia de género y violencia doméstica');

  const [crimeRaw, genderDetailRaw, domesticDetailRaw, genderSummaryRaw, domesticSummaryRaw] = await Promise.all([
    fetchTableData(TABLES.crimes, [['nult', String(HISTORY_LENGTH)]]),
    fetchTableData(TABLES.genderDetail, [['nult', String(HISTORY_LENGTH)]]),
    fetchTableData(TABLES.domesticDetail, [['nult', String(HISTORY_LENGTH)]]),
    fetchTableData(TABLES.genderSummary, [['nult', String(HISTORY_LENGTH)]]),
    fetchTableData(TABLES.domesticSummary, [['nult', String(HISTORY_LENGTH)]])
  ]);

  setStatus('Calculando comparativas 2011/2013-2024 y detectando rarezas');

  return buildAnalysis({
    crimeRaw,
    genderDetailRaw,
    domesticDetailRaw,
    genderSummaryRaw,
    domesticSummaryRaw
  });
}
