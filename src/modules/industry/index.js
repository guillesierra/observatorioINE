import {
  getErrorHeroMeta,
  getHeroMeta,
  getLoadingHeroMeta,
  renderDashboard,
  renderError,
  renderLoading
} from './render.js';
import { getIndustryProfile } from './profiles.js';
import { loadIndustryDashboard } from './service.js';

function createIndustryModule(profileId) {
  const profile = getIndustryProfile(profileId);

  return {
    id: profile.id,
    viewId: 'industry-dashboard-view',
    load: ({ setStatus }) => loadIndustryDashboard(profileId, { setStatus }),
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

export const industryEnergyModule = createIndustryModule('industry-energy-dashboard');
export const constructionHousingModule = createIndustryModule('construction-housing-dashboard');
