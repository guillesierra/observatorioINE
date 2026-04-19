import {
  getErrorHeroMeta,
  getHeroMeta,
  getLoadingHeroMeta,
  renderDashboard,
  renderError,
  renderLoading
} from './render.js';
import { getDemographyProfile } from './profiles.js';
import { loadDemographyDashboard } from './service.js';

function createDemographyModule(profileId) {
  const profile = getDemographyProfile(profileId);

  return {
    id: profile.id,
    viewId: 'demography-dashboard-view',
    load: ({ setStatus }) => loadDemographyDashboard(profileId, { setStatus }),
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

export const demographyPadronModule = createDemographyModule('demography-padron-dashboard');
export const demographyCensusModule = createDemographyModule('demography-census-dashboard');
export const demographyEventsModule = createDemographyModule('demography-events-dashboard');
