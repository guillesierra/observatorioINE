import { formatPeriod } from '../../utils/format.js';
import {
  getErrorHeroMeta,
  getHeroMeta,
  getLoadingHeroMeta,
  renderDashboard,
  renderError,
  renderLoading
} from './render.js';
import { loadSecurityDashboard } from './service.js';

export const securityModule = {
  id: 'security-dashboard',
  viewId: 'security-dashboard-view',
  load: loadSecurityDashboard,
  renderLoading,
  render: renderDashboard,
  renderError,
  getLoadingHeroMeta,
  getHeroMeta,
  getErrorHeroMeta,
  getReadyStatus(analysis) {
    return `Lectura lista · último dato disponible: ${formatPeriod(analysis.adultTotal.latest)}`;
  },
  getErrorStatus() {
    return 'No se pudo cargar la API del INE';
  }
};
