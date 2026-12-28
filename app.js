(function () {
  const STUDIO_EMAIL = 'vittoriopescatore3@gmail.com';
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

  // Closed Beta Drawer
  const openBetaBtn = document.getElementById('open-beta-btn');
  const betaPanel = document.getElementById('beta-panel');
  const betaChevron = document.getElementById('beta-chevron');
  const betaForm = document.getElementById('beta-form');
  const betaEmailInput = document.getElementById('beta-email');
  const copyBetaBtn = document.getElementById('copy-beta-btn');
  const betaFeedback = document.getElementById('beta-feedback');

  openBetaBtn.addEventListener('click', () => {
    const isHidden = betaPanel.hidden;
    betaPanel.hidden = !isHidden;
    openBetaBtn.setAttribute('aria-expanded', String(isHidden));
    betaChevron.textContent = isHidden ? '↑' : '↓';
    if (isHidden) betaEmailInput.focus();
  });

  betaForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const userEmail = betaEmailInput.value.trim();
    if (!userEmail) return;
    const subject = encodeURIComponent('Richiesta Beta Android — SwipePress (OxyGrp)');
    const body = encodeURIComponent(
      `Ciao OxyGrp!\n\nVorrei partecipare al test chiuso Android di SwipePress.\nLa mia email Google Play è: ${userEmail}\n\nGrazie!`
    );
    window.location.href = `mailto:${STUDIO_EMAIL}?subject=${subject}&body=${body}`;
    betaFeedback.textContent = 'Email precompilata aperta: inviala per ricevere il link Google Play!';
  });

  copyBetaBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_EMAIL);
      betaFeedback.textContent = `Copiata: ${STUDIO_EMAIL}`;
    } catch (_) {
      betaFeedback.textContent = `Scrivi a: ${STUDIO_EMAIL}`;
    }
  });

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
