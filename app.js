(function () {
  const root = document.documentElement;
  const metaTheme = document.getElementById('meta-theme-color');
  const toggleBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const themeLabel = document.getElementById('theme-label');

  function applyTheme(mode) {
    root.setAttribute('data-theme', mode);
    if (mode === 'light') {
      themeIcon.textContent = '☾';
      themeLabel.textContent = 'OLED Scuro';
      if (metaTheme) metaTheme.setAttribute('content', '#EDEFF2');
    } else {
      themeIcon.textContent = '☀';
      themeLabel.textContent = 'Grigio Nebbia';
      if (metaTheme) metaTheme.setAttribute('content', '#09090B');
    }
    try { localStorage.setItem('oxygrp-theme', mode); } catch (_) {}
  }

  let initial = 'dark';
  try {
    const saved = localStorage.getItem('oxygrp-theme');
    if (saved === 'light' || saved === 'dark') initial = saved;
  } catch (_) {}
  applyTheme(initial);

  toggleBtn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
