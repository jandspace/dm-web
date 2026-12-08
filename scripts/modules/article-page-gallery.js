// ── Article Page Gallery — behaviour ──────────────────────────────────────────
// Prototype script for styles/scss/modules/_article-page-gallery.scss.
//
//   Open      Any element with data-gallery="<dialog id>" opens that gallery;
//             data-gallery-index="n" (0-based, default 0) starts it at item n.
//             The dialog takes focus (not the close button), as Modal does.
//   Counter   "n of total" follows the slide in view; total leaves out the end
//             slide. [data-end] on the dialog while the end slide is in view.
//   Keys      ← / → press the carousel arrows; Esc closes (native <dialog>).
//   Close     The close button. Every video in the gallery pauses.
//
// Arrows, swipe and stepping come from scripts/modules/carousel.js; the
// video player from scripts/modules/article-card-media.js.

(() => {
  const setup = (gallery) => {
    const track = gallery.querySelector('.carousel__track');
    const slides = [...track.children];
    const end = gallery.querySelector('.article-page-gallery__end');
    const counter = gallery.querySelector('.article-page-gallery__counter');
    const total = slides.length - (end ? 1 : 0);

    const index = () => Math.round(track.scrollLeft / track.clientWidth);
    const update = () => {
      const i = index();
      counter.textContent = `${Math.min(i + 1, total)} of ${total}`;
      gallery.toggleAttribute('data-end', slides[i] === end);
    };
    track.addEventListener('scroll', update, { passive: true });
    track.parentElement.addEventListener('carousel:settle', update); // the last scroll frame can come before the row stops

    gallery.addEventListener('keydown', (e) => {
      const nav = { ArrowLeft: 'prev', ArrowRight: 'next' }[e.key];
      if (!nav || e.target.closest('.video-progress__track')) return; // the seek bar uses them
      gallery.querySelector(`.carousel__nav--${nav}:not([hidden]) button`)?.click();
    });

    gallery.querySelector('.article-page-gallery__close').addEventListener('click', () => gallery.close());
    gallery.addEventListener('close', () => gallery.querySelectorAll('video').forEach((video) => video.pause()));

    return (i = 0) => {
      gallery.showModal();
      gallery.focus({ preventScroll: true }); // a page in a frame must not pull its parent along
      track.scrollTo({ left: i * track.clientWidth, behavior: 'instant' }); // a jump, no glide
      update();
    };
  };

  const openers = new Map();
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-gallery]');
    const gallery = trigger && document.getElementById(trigger.dataset.gallery);
    if (!gallery) return;
    e.preventDefault();
    if (!openers.has(gallery)) openers.set(gallery, setup(gallery));
    openers.get(gallery)(Number(trigger.dataset.galleryIndex) || 0);
  });
})();
