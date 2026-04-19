import {
  getErrorHeroMeta,
  getHeroMeta,
  getLoadingHeroMeta,
  renderDashboard,
  renderError,
  renderLoading
} from './render.js';
import { loadSynthesisDashboard } from './service.js';

export const synthesisModule = {
  id: 'synthesis-dashboard',
  viewId: 'synthesis-dashboard-view',
  load: loadSynthesisDashboard,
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
    return 'No se pudo cargar la síntesis estadística';
  }
};
