// ── Article Page Footer — behaviour ───────────────────────────────────────────
// Prototype script for styles/scss/modules/_article-page-footer.scss.
//
//   Rotate   The comments in .article-page-footer__comments (Best rated, Most
//            replied) take turns every 3 seconds. The one out of view is inert
//            (no focus, not read); CSS fades between them.
//   Pause    While the pointer is over them or one has focus.

(() => {
  const DELAY = 3000;

  document.querySelectorAll('.article-page-footer__comments').forEach((box) => {
    const comments = [...box.children];
    if (comments.length < 2) return;
    let current = comments.findIndex((comment) => !comment.inert);
    let paused = false;

    const pause = (on) => () => { paused = on; };
    box.addEventListener('pointerenter', pause(true));
    box.addEventListener('pointerleave', pause(false));
    box.addEventListener('focusin', pause(true));
    box.addEventListener('focusout', pause(false));

    setInterval(() => {
      if (paused) return;
      comments[current].inert = true;
      current = (current + 1) % comments.length;
      comments[current].inert = false;
    }, DELAY);
  });
})();
