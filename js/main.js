/**
 * Thunderhead Pictures - Page-level initialization for non-module interactions.
 */

window.Thunderhead = window.Thunderhead || {};

document.addEventListener('DOMContentLoaded', () => {
  console.log('⚡ Thunderhead Pictures application initialized.');

  if (typeof initContact === 'function') {
    initContact();
  }
});
