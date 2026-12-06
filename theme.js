// Resolve the palette before the first paint, including on direct handbook links.
(() => {
  const system = matchMedia('(prefers-color-scheme: dark)');
  let preference;
  try { preference = localStorage.getItem('matre-theme'); } catch {}
  function apply() {
    const dark = preference === 'dark' || (preference !== 'light' && system.matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    const button = document.querySelector('#matre-theme');
    if (button) {
      button.hidden = false;
      button.setAttribute('aria-pressed', String(dark));
    }
  }
  apply();
  system.addEventListener('change', apply);
  document.addEventListener('DOMContentLoaded', () => {
    apply();
    document.querySelector('#matre-theme').addEventListener('click', () => {
      const current = preference || document.documentElement.dataset.theme;
      preference = current === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('matre-theme', preference); } catch {}
      if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.startViewTransition(apply);
      } else {
        apply();
      }
    });
  });
})();
