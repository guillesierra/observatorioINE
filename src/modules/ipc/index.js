import { formatPeriod } from '../../utils/format.js';
import { renderDashboard, renderError, renderLoading, getErrorHeroMeta, getHeroMeta, getLoadingHeroMeta } from './render.js';
import { loadIpcDashboard } from './service.js';

export const ipcModule = {
  id: 'ipc-dashboard',
  viewId: 'ipc-dashboard-view',
  load: loadIpcDashboard,
  renderLoading,
  render: renderDashboard,
  renderError,
  getLoadingHeroMeta,
  getHeroMeta,
  getErrorHeroMeta,
  getReadyStatus(analysis) {
    return `Lectura lista · último dato disponible: ${formatPeriod(analysis.latestNational)}`;
  },
  getErrorStatus() {
    return 'No se pudo cargar la API del INE';
  }
};
