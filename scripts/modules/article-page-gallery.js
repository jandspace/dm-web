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
//             choice stays until the page is left); the chevron at the row's
//             end (.article-page-gallery__hide) hides them too. One button per
//             item, in slide order: a click jumps to the item. The one in view
//             gets aria-current and is kept in the middle of the row.
//   Zoom      .article-page-gallery__zoom: in / out / back to 100%, in steps
//             50 · 75 · 100 · 125 · 150%, images only (hidden on a video or the
//             end slide: [data-video], [data-end]). The picture's fitted size is
//             measured once (--gallery-fit-width / -height on the media) and
//             multiplied by --gallery-zoom; the caption keeps its size. A
//             button glides the size (250ms; reduced motion: instant) and keeps
//             the point in the middle of the screen there. Zoomed
//             in, the slide scrolls ([data-zoom] on it) and a mouse drag pans
//             it. Another item, a window resize or close: back to 100%.
//   Idle      No mouse movement for 2s: [data-idle] on the dialog (the zoom
//             tool fades out); any movement removes it at once.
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
    const items = [...thumbs.querySelectorAll(':scope > button:not(.article-page-gallery__hide)')];
    const zoomTool = gallery.querySelector('.article-page-gallery__zoom');
    const total = slides.length - (end ? 1 : 0);

    const load = (slide) => {
      const images = [...slide.querySelectorAll('img')];
      images.forEach((img) => (img.loading = 'eager'));
      return Promise.allSettled(images.map((img) => img.decode()));
    };
    let current;
    const centreThumb = (behavior) => {
      const thumb = items[current];
      if (thumb) thumbs.scrollTo({ left: thumb.offsetLeft - (thumbs.clientWidth - thumb.offsetWidth) / 2, behavior });
    };
    const show = async (i) => {
      if (i === current) return;
      zoom(1);
      items[current]?.removeAttribute('aria-current');
      current = i;
      items[current]?.setAttribute('aria-current', 'true');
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
      gallery.toggleAttribute('data-video', !!slides[i].querySelector('video'));
      show(i);
    };
    track.addEventListener('scroll', update, { passive: true });
    track.parentElement.addEventListener('carousel:settle', update); // the last scroll frame can come before the row stops

    const goTo = (i) => {
      track.scrollTo({ left: i * track.clientWidth, behavior: 'instant' }); // a jump, no glide
      update();
    };

    const toggleThumbs = (hidden) => {
      thumbs.hidden = hidden;
      counter.setAttribute('aria-expanded', String(!hidden));
      centreThumb('instant');
    };
    counter.addEventListener('click', () => toggleThumbs(!thumbs.hidden));
    thumbs.addEventListener('click', (e) => {
      const thumb = e.target.closest('button');
      if (!thumb) return;
      if (thumb.matches('.article-page-gallery__hide')) toggleThumbs(true);
      else goTo(items.indexOf(thumb));
    });

    // ── Zoom ──
    const STEPS = [0.5, 0.75, 1, 1.25, 1.5];
    let level = 1;
    const zoomButton = (name) => zoomTool?.querySelector(`[data-zoom="${name}"]`);
    const ZOOM_MS = 250; // the size glides (CSS transition on the media)
    let settle; // takes [data-zoom] off once a glide back to 100% ends
    const zoom = (next, animate = false) => {
      const slide = slides[current];
      const media = slide?.querySelector('img.article-page-gallery__media');
      if (next !== 1 && !media) return;
      animate = animate && !!media && !reducedMotion.matches;
      clearTimeout(settle);
      const zoomed = slide?.hasAttribute('data-zoom');

      // The point of the picture in the middle of the screen (share of its
      // size): it stays there while the size changes. From 100%: the centre.
      let fx = 0.5;
      let fy = 0.5;
      if (zoomed) {
        const box = media.getBoundingClientRect();
        const view = slide.getBoundingClientRect();
        fx = Math.min(1, Math.max(0, (view.left + view.width / 2 - box.left) / box.width));
        fy = Math.min(1, Math.max(0, (view.top + view.height / 2 - box.top) / box.height));
      }
      if (!zoomed && next !== 1) {
        const { width, height } = media.getBoundingClientRect(); // its fitted size at 100%
        media.style.setProperty('--gallery-fit-width', `${width}px`);
        media.style.setProperty('--gallery-fit-height', `${height}px`);
        slide.toggleAttribute('data-zoom', true); // same size as before (level 1)…
        void slide.offsetWidth; // …taken in, so the step below glides
      }

      level = next;
      gallery.style.setProperty('--gallery-zoom', level);
      const off = () => slides.forEach((s) => s.toggleAttribute('data-zoom', s === slide && level !== 1));
      if (level === 1 && animate) settle = setTimeout(off, ZOOM_MS);
      else off();
      if (zoomTool) {
        zoomButton('in').disabled = level === STEPS.at(-1);
        zoomButton('out').disabled = level === STEPS[0];
        zoomButton('reset').disabled = level === 1;
      }

      if (!media || !slide.hasAttribute('data-zoom')) return;
      const end = performance.now() + (animate ? ZOOM_MS + 50 : 0);
      const follow = () => {
        const box = media.getBoundingClientRect();
        const view = slide.getBoundingClientRect();
        slide.scrollBy(box.left + box.width * fx - (view.left + view.width / 2), box.top + box.height * fy - (view.top + view.height / 2));
        if (performance.now() < end) requestAnimationFrame(follow);
      };
      follow();
    };
    zoomTool?.addEventListener('click', (e) => {
      const name = e.target.closest('[data-zoom]')?.dataset.zoom;
      const at = STEPS.indexOf(level);
      if (name) zoom(name === 'reset' ? 1 : STEPS[at + (name === 'in' ? 1 : -1)] ?? level, true);
    });
    addEventListener('resize', () => gallery.open && zoom(1));

    // Mouse drag pans a zoomed picture (touch scrolls it natively)
    track.addEventListener('pointerdown', (e) => {
      const slide = e.target.closest('.article-page-gallery__slide[data-zoom]');
      if (!slide || e.pointerType !== 'mouse' || e.button !== 0) return;
      e.preventDefault(); // no image drag
      const move = (m) => slide.scrollBy(-m.movementX, -m.movementY);
      addEventListener('pointermove', move);
      addEventListener('pointerup', () => removeEventListener('pointermove', move), { once: true });
    });

    // ── Idle: the zoom tool fades out after 2s without the mouse moving ──
    let idle;
    const wake = () => {
      gallery.removeAttribute('data-idle');
      clearTimeout(idle);
      idle = setTimeout(() => gallery.setAttribute('data-idle', ''), 2000);
    };
    gallery.addEventListener('pointermove', wake);
    gallery.addEventListener('pointerdown', wake);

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
    gallery.addEventListener('close', () => {
      gallery.querySelectorAll('video').forEach((video) => video.pause());
      zoom(1);
      clearTimeout(idle);
    });

    return (i, photo) => {
      clicked = photo;
      show(i); // before it opens: the photo grows with its picture in it
      morph(photo, mediaOf(i), () => {
        if (!gallery.open) gallery.showModal();
        gallery.focus({ preventScroll: true }); // a page in a frame must not pull its parent along
        goTo(i);
        centreThumb('instant');
        wake();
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
