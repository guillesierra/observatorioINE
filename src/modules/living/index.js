import {
  getErrorHeroMeta,
  getHeroMeta,
  getLoadingHeroMeta,
  renderDashboard,
  renderError,
  renderLoading
} from './render.js';
import { getLivingConditionsProfile } from './profiles.js';
import { loadLivingConditionsDashboard } from './service.js';

const profile = getLivingConditionsProfile('living-conditions-dashboard');

export const livingConditionsModule = {
  id: profile.id,
  viewId: 'living-dashboard-view',
  load: ({ setStatus }) => loadLivingConditionsDashboard(profile.id, { setStatus }),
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
