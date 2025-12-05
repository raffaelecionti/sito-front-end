 // main.js — comportamento semplice per header e anno nel footer
document.addEventListener('DOMContentLoaded', () => {
  // Anno nei footer
  const year = new Date().getFullYear();
  const y1 = document.getElementById('year');
  const y2 = document.getElementById('year-2');
  const y3 = document.getElementById('year-3');
  if (y1) y1.textContent = year;
  if (y2) y2.textContent = year;
  if (y3) y3.textContent = year;

  // Toggle menu (generalizzato)
  function setupToggle(buttonId, navId) {
    const btn = document.getElementById(buttonId);
    const nav = document.getElementById(navId);
    if (!btn || !nav) return;
    btn.addEventListener('click', () => {
      nav.classList.toggle('show');
    });
  }
  setupToggle('nav-toggle', 'main-nav');
  setupToggle('nav-toggle-2', 'main-nav-2');
  setupToggle('nav-toggle-3', 'main-nav-3');
});
