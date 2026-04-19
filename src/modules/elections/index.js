import {
  getErrorHeroMeta,
  getHeroMeta,
  getLoadingHeroMeta,
  renderDashboard,
  renderError,
  renderLoading
} from './render.js';
import { getElectoralProcessesProfile } from './profiles.js';
import { loadElectoralProcessesDashboard } from './service.js';

const profile = getElectoralProcessesProfile('electoral-processes-dashboard');

export const electoralProcessesModule = {
  id: profile.id,
  viewId: 'electoral-processes-dashboard-view',
  load: ({ setStatus }) => loadElectoralProcessesDashboard(profile.id, { setStatus }),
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
