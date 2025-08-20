// js/main.js
import { initHero } from './sections/hero.js';

function renderFromTemplate(templateId, container) {
  const template = document.getElementById(templateId);
  if (template) {
    container.appendChild(template.content.cloneNode(true));
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const app = document.getElementById('app');

  // Inject HTML from templates
  renderFromTemplate('hero-template', app);

  // Initialize animations (they'll also load their CSS)
  initHero();
});
