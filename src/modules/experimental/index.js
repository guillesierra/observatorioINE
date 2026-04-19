import {
  getErrorHeroMeta,
  getHeroMeta,
  getLoadingHeroMeta,
  renderDashboard,
  renderError,
  renderLoading
} from './render.js';
import { getExperimentalProfile } from './profiles.js';
import { loadExperimentalDashboard } from './service.js';

const profile = getExperimentalProfile('experimental-tourist-housing-dashboard');

export const experimentalModule = {
  id: profile.id,
  viewId: 'experimental-dashboard-view',
  load: ({ setStatus }) => loadExperimentalDashboard(profile.id, { setStatus }),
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
