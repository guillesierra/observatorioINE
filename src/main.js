import { initDashboard } from './app/dashboard.js';

function initModuleScrollNavigation() {
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-scroll-target]');
    if (!button) return;

    const target = document.getElementById(button.dataset.scrollTarget);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}

initModuleScrollNavigation();
initDashboard();
