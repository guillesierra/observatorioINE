import {
  getErrorHeroMeta,
  getHeroMeta,
  getLoadingHeroMeta,
  renderDashboard,
  renderError,
  renderLoading
} from './render.js';
import { getNationalClassificationsProfile } from './profiles.js';
import { loadNationalClassificationsDashboard } from './service.js';

const profile = getNationalClassificationsProfile('national-classifications-dashboard');

export const nationalClassificationsModule = {
  id: profile.id,
  viewId: 'classifications-dashboard-view',
  load: ({ setStatus }) => loadNationalClassificationsDashboard(profile.id, { setStatus }),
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
