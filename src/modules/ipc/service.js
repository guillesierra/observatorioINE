import { fetchDashboardDataset, resolveTerritoryFilters } from '../../services/ine-api.js';
import { buildAnalysis, parseNationalSeries, parseRegionalSeries } from './analysis.js';

const IPC_HISTORY_LENGTH = 181;

export async function loadIpcDashboard({ setStatus }) {
  setStatus('Resolviendo filtros oficiales del INE');
  const filters = await resolveTerritoryFilters();

  setStatus('Descargando histórico largo del IPC');
  const { territoryRaw, nationalRaw } = await fetchDashboardDataset(filters, IPC_HISTORY_LENGTH);

  setStatus('Calculando patrones, picos y comparativas históricas');
  const regionalSeries = parseRegionalSeries(territoryRaw);
  const nationalSeries = parseNationalSeries(nationalRaw);

  return buildAnalysis(regionalSeries, nationalSeries);
}
