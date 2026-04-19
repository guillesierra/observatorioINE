import {
  getErrorHeroMeta,
  getHeroMeta,
  getLoadingHeroMeta,
  renderDashboard,
  renderError,
  renderLoading
} from './render.js';
import { getEconomyProfile } from './profiles.js';
import { loadEconomyDashboard } from './service.js';

function createEconomyModule(profileId) {
  const profile = getEconomyProfile(profileId);

  return {
    id: profile.id,
    viewId: 'economy-dashboard-view',
    load: ({ setStatus }) => loadEconomyDashboard(profileId, { setStatus }),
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

export const economyAccountsModule = createEconomyModule('economy-accounts-dashboard');
export const economyBusinessModule = createEconomyModule('economy-business-dashboard');
export const economyFinanceModule = createEconomyModule('economy-finance-dashboard');
