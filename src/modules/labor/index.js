import {
  getErrorHeroMeta,
  getHeroMeta,
  getLoadingHeroMeta,
  renderDashboard,
  renderError,
  renderLoading
} from './render.js';
import { getLaborProfile } from './profiles.js';
import { loadLaborDashboard } from './service.js';

function createLaborModule(profileId) {
  const profile = getLaborProfile(profileId);

  return {
    id: profile.id,
    viewId: 'labor-dashboard-view',
    load: ({ setStatus }) => loadLaborDashboard(profileId, { setStatus }),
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

export const laborActivityModule = createLaborModule('labor-activity-dashboard');
export const laborCostsModule = createLaborModule('labor-costs-dashboard');
export const laborDisabilityModule = createLaborModule('labor-disability-dashboard');
export const laborOtherModule = createLaborModule('labor-other-dashboard');
