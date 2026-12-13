// Support direct links, back/forward navigation and a second click on a collapsed map.
(() => {
  function reveal(hash) {
    const map = document.getElementById(hash.slice(1));
    if (map?.matches('details.coast')) map.open = true;
  }
  reveal(location.hash);
  window.addEventListener('hashchange', () => reveal(location.hash));
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (link) reveal(link.getAttribute('href'));
  });
})();
