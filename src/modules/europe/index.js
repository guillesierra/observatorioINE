import {
  getErrorHeroMeta,
  getHeroMeta,
  getLoadingHeroMeta,
  renderDashboard,
  renderError,
  renderLoading
} from './render.js';
import { getEuropeProfile } from './profiles.js';
import { loadEuropeanStatisticsDashboard } from './service.js';

const profile = getEuropeProfile('european-statistics-dashboard');

export const europeanStatisticsModule = {
  id: profile.id,
  viewId: 'european-dashboard-view',
  load: ({ setStatus }) => loadEuropeanStatisticsDashboard(profile.id, { setStatus }),
  renderLoading: () => renderLoading(profile),
  render: renderDashboard,
  renderError: (message) => renderError(profile, message),
  getLoadingHeroMeta: () => getLoadingHeroMeta(profile),
  getHeroMeta,
  getErrorHeroMeta: () => getErrorHeroMeta(profile),
  getReadyStatus(analysis) {
    return analysis.readyStatus;
  },
  getErrorStatus() {
    return `No se pudo cargar ${profile.label}`;
  }
};
