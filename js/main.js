/**
 * Thunderhead Pictures - Application Bootstrapper
 * Coordinates core features, media players, catalog rendering, and interaction modules.
 */

window.Thunderhead = window.Thunderhead || {};

document.addEventListener('DOMContentLoaded', () => {
  console.log('⚡ Thunderhead Pictures application initialized.');
  
  // Future module initialization hooks
  if (typeof initVideos === 'function') {
    void initVideos();
  }
  if (window.ThunderheadBooks && typeof window.ThunderheadBooks.init === 'function') {
    void window.ThunderheadBooks.init();
  }
  if (typeof initContact === 'function') {
    initContact();
  }
});
