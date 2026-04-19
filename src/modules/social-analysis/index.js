import {
  getErrorHeroMeta,
  getHeroMeta,
  getLoadingHeroMeta,
  renderDashboard,
  renderError,
  renderLoading
} from './render.js';
import { getSocialAnalysisProfile } from './profiles.js';
import { loadSocialAnalysisDashboard } from './service.js';

const profile = getSocialAnalysisProfile('social-analysis-dashboard');

export const socialAnalysisModule = {
  id: profile.id,
  viewId: 'social-analysis-dashboard-view',
  load: ({ setStatus }) => loadSocialAnalysisDashboard(profile.id, { setStatus }),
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
