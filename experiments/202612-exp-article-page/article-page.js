// ── Article page demos — Beta behaviour (prototype only) ──────────────────────
// Shared by the pages in this folder. Styles: styles/scss/experiments/_article-page.scss
//
//   .article-page__sticky > div   its height goes to --sticky-height, so a block
//                                 taller than the window sticks by its bottom edge
//   .article-page__fill           cards and ads that do not fit beside Alpha are
//                                 hidden, so Beta never runs past the article

(() => {
  const sticky = new ResizeObserver((entries) =>
    entries.forEach(({ target }) => target.style.setProperty('--sticky-height', `${target.offsetHeight}px`)),
  );
  document.querySelectorAll('.article-page__sticky > div').forEach((block) => sticky.observe(block));

  const fit = new ResizeObserver((entries) =>
    entries.forEach(({ target }) => {
      const items = [...target.children];
      items.forEach((item) => (item.hidden = false));
      const { bottom } = target.getBoundingClientRect();
      const first = items.findIndex((item) => item.getBoundingClientRect().bottom > bottom);
      if (first >= 0) items.slice(first).forEach((item) => (item.hidden = true));
    }),
  );
  document.querySelectorAll('.article-page__fill').forEach((list) => fit.observe(list));
})();
