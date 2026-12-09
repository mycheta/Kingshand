// Runs before the page paints so the chosen theme never flashes.
(() => {
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  const saved = () => { try { return localStorage.getItem('kh-theme'); } catch { return null; } };
  root.classList.add('js');
  root.dataset.theme = saved() || (system.matches ? 'dark' : 'light');
  let currency = 'gbp';
  try { if (localStorage.getItem('kh-currency') === 'ngn') currency = 'ngn'; } catch { /* private mode */ }
  root.dataset.currency = currency;
  system.addEventListener('change', (e) => {
    if (!saved()) root.dataset.theme = e.matches ? 'dark' : 'light';
  });
})();
