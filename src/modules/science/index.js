import {
  getErrorHeroMeta,
  getHeroMeta,
  getLoadingHeroMeta,
  renderDashboard,
  renderError,
  renderLoading
} from './render.js';
import { getScienceProfile } from './profiles.js';
import { loadScienceDashboard } from './service.js';

function createScienceModule(profileId) {
  const profile = getScienceProfile(profileId);

  return {
    id: profile.id,
    viewId: 'science-dashboard-view',
    load: ({ setStatus }) => loadScienceDashboard(profileId, { setStatus }),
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
}

export const scienceRdModule = createScienceModule('science-rd-dashboard');
export const scienceTicModule = createScienceModule('science-tic-dashboard');
