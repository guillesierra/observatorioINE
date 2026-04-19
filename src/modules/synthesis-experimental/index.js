import {
  getErrorHeroMeta,
  getHeroMeta,
  getLoadingHeroMeta,
  renderDashboard,
  renderError,
  renderLoading
} from './render.js';
import { loadSynthesisExperimentalDashboard } from './service.js';

export const synthesisExperimentalModule = {
  id: 'synthesis-experimental-dashboard',
  viewId: 'synthesis-experimental-dashboard-view',
  load: loadSynthesisExperimentalDashboard,
  renderLoading,
  render: renderDashboard,
  renderError,
  getLoadingHeroMeta,
  getHeroMeta,
  getErrorHeroMeta,
  getReadyStatus(analysis) {
    return analysis.readyStatus;
  },
  getErrorStatus() {
    return 'No se pudo cargar la síntesis estadística experimental';
  }
};
