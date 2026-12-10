// ── Article Page Factbox — behaviour ──────────────────────────────────────────
// Prototype script for styles/scss/modules/_article-page-factbox.scss.
//
//   Collapse  A box taller than 460 starts collapsed (data-state); on SM-XS CSS
//             cuts it at 460 and shows the "Read more" trigger. MD+ CSS ignores it.
//   Expand    The trigger opens the box for good.

(() => {
  const MAX = 460;

  document.querySelectorAll('.article-page-factbox').forEach((box) => {
    const more = box.querySelector('.article-page-factbox__more');
    box.dataset.state = box.scrollHeight > MAX ? 'collapsed' : 'expanded';
    more.addEventListener('click', () => {
      box.dataset.state = 'expanded';
      more.setAttribute('aria-expanded', 'true');
    });
  });
})();
