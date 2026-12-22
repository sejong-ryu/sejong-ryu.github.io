(function () {
  const root = document.documentElement;
  let saved;
  try { saved = localStorage.getItem('sejong-theme'); } catch (_) {}
  root.dataset.theme = saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  function refresh() {
    const button = document.getElementById('theme-toggle');
    if (!button) return;
    const dark = root.dataset.theme === 'dark';
    button.textContent = dark ? '☀' : '☾';
    button.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    button.onclick = function () {
      root.dataset.theme = dark ? 'light' : 'dark';
      try { localStorage.setItem('sejong-theme', root.dataset.theme); } catch (_) {}
      refresh();
    };
  }
  document.addEventListener('DOMContentLoaded', refresh);
})();
