// ── Breaking News Alerts — behaviour ──────────────────────────────────────────
// Prototype script for styles/scss/modules/_breaking-news-alerts.scss. Needs one
// section.breaking-news-alerts in the page, straight after the masthead.
//
//   BreakingNewsAlerts.show({ headline, href })   fill and slide down
//   BreakingNewsAlerts.hide()                     slide up (also the close button)
//
// It stays until closed: no auto-dismiss. Position is CSS only.

(() => {
  const alert = document.querySelector('.breaking-news-alerts');
  const link = alert.querySelector('.breaking-news-alerts__link');

  const show = ({ headline, href }) => {
    link.textContent = headline;
    link.href = href;
    alert.classList.add('is-visible');
  };
  const hide = () => alert.classList.remove('is-visible');

  alert.querySelector('.toast__close').addEventListener('click', hide);

  window.BreakingNewsAlerts = { show, hide };
})();
