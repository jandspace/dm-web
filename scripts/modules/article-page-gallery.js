// ── Article Page Gallery — behaviour ──────────────────────────────────────────
// Prototype script for styles/scss/modules/_article-page-gallery.scss.
//
//   Open      Any element with data-gallery="<dialog id>" opens that gallery;
//             data-gallery-index="n" (0-based, default 0) starts it at item n.
//             The dialog takes focus (not the close button), as Modal does.
//   Motion    A photo in the article grows into its place in the gallery, and
//             shrinks back on close (View Transitions). The rest fades. Only a
//             fade when the item has no photo on screen in the article. No
//             support, or reduced motion: instant.
//   Loading   Every <img> in the gallery has loading="lazy": nothing loads until
//             the gallery opens. Then the item in view, and once that is in,
//             two on each side.
//   Counter   "n of total" follows the slide in view; total leaves out the end
//             slide. [data-end] on the dialog while the end slide is in view.
//   Thumbs    The counter hides and shows the thumbnails (shown at first; the
//             choice stays until the page is left). One button per item, in
//             slide order: a click jumps to the item. The one in view gets
//             aria-current and is kept in the middle of the row.
//   Keys      ← / → press the carousel arrows; Esc closes (native <dialog>).
//   Close     The close button or Esc. Every video in the gallery pauses.
//
// Arrows, swipe and stepping come from scripts/modules/carousel.js; the
// video player from scripts/modules/article-card-media.js.

(() => {
  const PRELOAD = 2; // items loaded ahead on each side
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  // One element at a time carries the name: the browser joins its place before
  // the change to its place after it.
  let named;
  const name = (element) => {
    named?.style.removeProperty('view-transition-name');
    named = element;
    named?.style.setProperty('view-transition-name', 'gallery-photo');
  };

  let latest;
  const morph = (from, to, change) => {
    if (!document.startViewTransition || reducedMotion.matches) return change();
    name(from);
    const transition = document.startViewTransition(() => {
      change();
      name(from && to);
    });
    latest = transition;
    transition.ready.catch(() => {}); // skipped by a newer one, or a hidden tab
    transition.finished.then(() => transition === latest && name(null));
  };

  // The article's photo of item i, if the reader can see it — the one clicked first
  const photoOf = (gallery, i, clicked) => {
    const photos = [...document.querySelectorAll(`[data-gallery="${gallery.id}"][data-gallery-index="${i}"] img`)].filter((img) => {
      const { top, bottom, width } = img.getBoundingClientRect();
      return width && bottom > 0 && top < innerHeight;
    });
    return photos.includes(clicked) ? clicked : photos[0];
  };

  const setup = (gallery) => {
    const track = gallery.querySelector('.carousel__track');
    const slides = [...track.children];
    const end = gallery.querySelector('.article-page-gallery__end');
    const counter = gallery.querySelector('.article-page-gallery__counter');
    const number = counter.querySelector('[aria-live]');
    const thumbs = gallery.querySelector('.article-page-gallery__thumbs');
    const total = slides.length - (end ? 1 : 0);

    const load = (slide) => {
      const images = [...slide.querySelectorAll('img')];
      images.forEach((img) => (img.loading = 'eager'));
      return Promise.allSettled(images.map((img) => img.decode()));
    };
    let current;
    const centreThumb = (behavior) => {
      const thumb = thumbs.children[current];
      if (thumb) thumbs.scrollTo({ left: thumb.offsetLeft - (thumbs.clientWidth - thumb.offsetWidth) / 2, behavior });
    };
    const show = async (i) => {
      if (i === current) return;
      thumbs.children[current]?.removeAttribute('aria-current');
      current = i;
      thumbs.children[current]?.setAttribute('aria-current', 'true');
      centreThumb();
      await load(slides[i]);
      if (i === current) slides.slice(Math.max(0, i - PRELOAD), i + PRELOAD + 1).forEach(load);
    };

    const index = () => Math.round(track.scrollLeft / track.clientWidth);
    const update = () => {
      if (!gallery.open) return;
      const i = index();
      number.textContent = `${Math.min(i + 1, total)} of ${total}`;
      gallery.toggleAttribute('data-end', slides[i] === end);
      show(i);
    };
    track.addEventListener('scroll', update, { passive: true });
    track.parentElement.addEventListener('carousel:settle', update); // the last scroll frame can come before the row stops

    const goTo = (i) => {
      track.scrollTo({ left: i * track.clientWidth, behavior: 'instant' }); // a jump, no glide
      update();
    };

    counter.addEventListener('click', () => {
      thumbs.hidden = !thumbs.hidden;
      counter.setAttribute('aria-expanded', String(!thumbs.hidden));
      centreThumb('instant');
    });
    thumbs.addEventListener('click', (e) => {
      const thumb = e.target.closest('button');
      if (thumb) goTo([...thumbs.children].indexOf(thumb));
    });

    gallery.addEventListener('keydown', (e) => {
      const nav = { ArrowLeft: 'prev', ArrowRight: 'next' }[e.key];
      if (!nav || e.target.closest('.video-progress__track')) return; // the seek bar uses them
      gallery.querySelector(`.carousel__nav--${nav}:not([hidden]) button`)?.click();
    });

    const mediaOf = (i) => slides[i].querySelector('.article-page-gallery__media');
    let clicked;
    const close = () => {
      const i = index();
      const photo = photoOf(gallery, i, clicked);
      morph(photo && mediaOf(i), photo, () => gallery.close());
    };
    gallery.querySelector('.article-page-gallery__close').addEventListener('click', close);
    gallery.addEventListener('cancel', (e) => {
      if (e.target !== gallery) return;
      e.preventDefault(); // Esc: close with the same motion
      close();
    });
    gallery.addEventListener('close', () => gallery.querySelectorAll('video').forEach((video) => video.pause()));

    return (i, photo) => {
      clicked = photo;
      show(i); // before it opens: the photo grows with its picture in it
      morph(photo, mediaOf(i), () => {
        if (!gallery.open) gallery.showModal();
        gallery.focus({ preventScroll: true }); // a page in a frame must not pull its parent along
        goTo(i);
        centreThumb('instant');
      });
    };
  };

  const openers = new Map();
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-gallery]');
    const gallery = trigger && document.getElementById(trigger.dataset.gallery);
    if (!gallery) return;
    e.preventDefault();
    if (!openers.has(gallery)) openers.set(gallery, setup(gallery));
    openers.get(gallery)(Number(trigger.dataset.galleryIndex) || 0, trigger.querySelector('img'));
  });
})();
