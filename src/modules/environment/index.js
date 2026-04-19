import {
  getErrorHeroMeta,
  getHeroMeta,
  getLoadingHeroMeta,
  renderDashboard,
  renderError,
  renderLoading
} from './render.js';
import { getEnvironmentProfile } from './profiles.js';
import { loadEnvironmentDashboard } from './service.js';

function createEnvironmentModule(profileId) {
  const profile = getEnvironmentProfile(profileId);

  return {
    id: profile.id,
    viewId: 'environment-dashboard-view',
    load: ({ setStatus }) => loadEnvironmentDashboard(profileId, { setStatus }),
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

export const agricultureModule = createEnvironmentModule('agriculture-dashboard');
export const waterModule = createEnvironmentModule('water-dashboard');
export const wasteModule = createEnvironmentModule('waste-dashboard');
export const environmentalAccountsModule = createEnvironmentModule('environmental-accounts-dashboard');
export const otherEnvironmentModule = createEnvironmentModule('other-environment-dashboard');
