import {
  getErrorHeroMeta,
  getHeroMeta,
  getLoadingHeroMeta,
  renderDashboard,
  renderError,
  renderLoading
} from './render.js';
import { getEducationProfile } from './profiles.js';
import { loadEducationCultureDashboard } from './service.js';

const profile = getEducationProfile('education-culture-dashboard');

export const educationCultureModule = {
  id: profile.id,
  viewId: 'education-dashboard-view',
  load: ({ setStatus }) => loadEducationCultureDashboard(profile.id, { setStatus }),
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
