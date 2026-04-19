import {
  getErrorHeroMeta,
  getHeroMeta,
  getLoadingHeroMeta,
  renderDashboard,
  renderError,
  renderLoading
} from './render.js';
import { getOdsProfile } from './profiles.js';
import { loadOdsDashboard } from './service.js';

const profile = getOdsProfile('ods-dashboard');

export const odsModule = {
  id: profile.id,
  viewId: 'ods-dashboard-view',
  load: ({ setStatus }) => loadOdsDashboard(profile.id, { setStatus }),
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
