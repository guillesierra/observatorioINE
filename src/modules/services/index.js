import {
  getErrorHeroMeta,
  getHeroMeta,
  getLoadingHeroMeta,
  renderDashboard,
  renderError,
  renderLoading
} from './render.js';
import { getServicesProfile } from './profiles.js';
import { loadServicesDashboard } from './service.js';

function createServicesModule(profileId) {
  const profile = getServicesProfile(profileId);

  return {
    id: profile.id,
    viewId: 'services-dashboard-view',
    load: ({ setStatus }) => loadServicesDashboard(profileId, { setStatus }),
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

export const servicesGlobalModule = createServicesModule('services-global-dashboard');
export const servicesCommerceModule = createServicesModule('services-commerce-dashboard');
export const servicesTourismModule = createServicesModule('services-tourism-dashboard');
export const servicesTransportModule = createServicesModule('services-transport-dashboard');
