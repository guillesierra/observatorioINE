import {
  getErrorHeroMeta,
  getHeroMeta,
  getLoadingHeroMeta,
  renderDashboard,
  renderError,
  renderLoading
} from './render.js';
import { loadSynthesisSecurityDashboard } from './service.js';

export const synthesisSecurityModule = {
  id: 'synthesis-security-dashboard',
  viewId: 'synthesis-security-dashboard-view',
  load: loadSynthesisSecurityDashboard,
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
    return 'No se pudo cargar Seguridad experimental';
  }
};
