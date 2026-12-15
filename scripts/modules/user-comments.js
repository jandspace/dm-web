// ── User Comments — behaviour ─────────────────────────────────────────────────
// Prototype script for styles/scss/modules/_user-comments.scss.
//
//   View      A long thread opens with 2 replies. "View 97 more replies" fills it
//             up to 20, then 20 more each time, and counts what is left. Once
//             every reply is shown it turns into "Collapse replies"
//             (aria-expanded="true"), which goes back to the first 2.
//   Show more The list opens with 3 comments; the rest wait with [hidden].
//             Show more shows them and counts what is left. In the mobile
//             modal there is no Show more: infinite scroll. When the Ellipsis
//             loader under the list comes into view it loads the next 5.
//   Vote      A tap on an arrow counts it (+1), fills the arrow and plays its
//             jump. A tap on my vote takes it back (-1); a tap on the other
//             arrow moves it there. MD and up, or inside a dialog: on mobile
//             readers take part in the modal only.
//   Modal     A link to #comments moves the section into a
//             dialog.modal.user-comments-modal: full screen below MD (the page
//             keeps no section there), over the Alpha column from MD. From MD
//             the page first scrolls to the top of the Alpha column, unless it
//             is past it. The page stays put while it is open. From MD it
//             is not modal (show()): Beta and the Side Ads stay clickable.
//             Close or Esc puts the section back and the page where it was.
//             theme-color follows the modal (the browser's bar on phones).
// Focus: View moves it to the first new reply; Collapse keeps it and scrolls
// the button into view.
// State: the total is data-replies on the list. Votes: aria-pressed; data-votes,
// the exact number (needed in the markup from 1,000, where the label is short:
// 4.8k); data-voting while the jump plays.
//
// The page holds only the 2 replies of the preview. The script copies them to
// make up the number; in production the next 20 come from the server.

(() => {
  const PREVIEW = 2; // replies in the page at the start
  const STEP = 20;
  const desktop = matchMedia('(min-width: 768px)'); // MD

  const short = new Intl.NumberFormat('en-GB', { notation: 'compact' }); // 999, 4.8k, 12k

  const setVote = (button, on) => {
    const [icon, count] = button.children;
    const direction = button.previousElementSibling ? 'down' : 'up';
    const votes = Number(button.dataset.votes ?? count.textContent) + (on ? 1 : -1);

    button.setAttribute('aria-pressed', on);
    icon.classList.toggle(`icon--arrow-${direction}`, on);
    icon.classList.toggle(`icon--arrow-${direction}-outline`, !on);
    button.dataset.votes = votes;
    count.textContent = short.format(votes).toLowerCase();
    button.setAttribute('aria-label', `Vote ${direction}, ${votes.toLocaleString('en-GB')}`);
    button.toggleAttribute('data-voting', on);
    // The second arrow (the button's ::after) ends last
    button.onanimationend = ({ target }) => { if (target === button) button.removeAttribute('data-voting'); };
  };

  // Takes back the vote inside an element, if there is one
  const clearVote = (element) => {
    const voted = element.querySelector('.user-comment__vote [aria-pressed="true"]');
    if (voted) setVote(voted, false);
    return voted;
  };

  document.addEventListener('click', (event) => {
    const button = event.target.closest('.user-comment__vote button');
    if (!button || !(desktop.matches || button.closest('dialog'))) return;
    if (clearVote(button.parentElement) !== button) setVote(button, true);
  });

  // The browser's bar takes the modal's colour while it is open
  const setThemeColor = (color) => {
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'theme-color';
      document.head.append(meta);
    }
    const before = meta.content;
    meta.content = color;
    return () => (before ? (meta.content = before) : meta.remove());
  };

  const scrollPage = (top) => new Promise((done) => {
    if (Math.abs(scrollY - top) < 1) return done();
    addEventListener('scrollend', done, { once: true });
    setTimeout(done, 1000); // no scrollend (older Safari)
    window.scrollTo({ top, behavior: 'smooth' });
  });

  document.addEventListener('click', (event) => {
    const more = event.target.closest('.user-comments__more');
    const waiting = more?.parentElement.querySelectorAll('.user-comments__list > [hidden]');
    if (!waiting?.length) return; // production: the next comments come from the server
    waiting.forEach((comment) => (comment.hidden = false));
    waiting[0].tabIndex = -1;
    waiting[0].focus({ preventScroll: true });
    const left = Number(more.textContent.replace(/\D/g, '')) - waiting.length;
    more.textContent = `Show ${left.toLocaleString('en-GB')} more comments`;
  });

  // Infinite scroll (mobile modal): CSS shows the loader there while comments wait
  const BATCH = 5;
  const lazy = new IntersectionObserver((entries) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting || target.dataset.busy) return;
      target.dataset.busy = '';
      setTimeout(() => { // production: the next comments come from the server
        const list = target.parentElement.querySelector('.user-comments__list');
        [...list.querySelectorAll(':scope > [hidden]')].slice(0, BATCH).forEach((comment) => (comment.hidden = false));
        delete target.dataset.busy;
        lazy.unobserve(target); // check again: still in view → the next batch
        lazy.observe(target);
      }, 800);
    });
  });
  document.querySelectorAll('.user-comments__loading').forEach((loader) => lazy.observe(loader));

  document.addEventListener('click', async (event) => {
    const link = event.target.closest('a[href="#comments"]');
    const section = document.getElementById('comments');
    if (!link || !section || document.querySelector('.user-comments-modal')) return;
    event.preventDefault();

    // In the page before the scroll: the Sticky Navbar stays away meanwhile
    const modal = document.createElement('dialog');
    modal.className = 'modal user-comments-modal';
    modal.setAttribute('aria-labelledby', 'comments-title');
    modal.tabIndex = -1;
    document.body.append(modal);

    const from = scrollY;
    const column = document.querySelector('.layout-alpha') || section.parentElement;
    if (desktop.matches) {
      const top = column.getBoundingClientRect().top + scrollY;
      if (from < top) await scrollPage(top);
    }

    // The page keeps the section's height while it is away
    const spacer = document.createElement('div');
    spacer.style.height = `${section.offsetHeight}px`;
    section.replaceWith(spacer);

    modal.append(section);

    const place = () => {
      const { left, width } = column.getBoundingClientRect();
      modal.style.setProperty('--user-comments-left', `${left}px`);
      modal.style.setProperty('--user-comments-width', `${width}px`);
    };
    // MD+: not modal, so Beta and the Side Ads stay clickable (Esc closes it by hand)
    const onKey = (key) => key.key === 'Escape' && modal.close();
    if (desktop.matches) {
      modal.show();
      addEventListener('keydown', onKey);
    } else modal.showModal();
    modal.focus();
    place(); // after showModal: the page has locked its scroll
    addEventListener('resize', place);
    const restoreColor = setThemeColor(getComputedStyle(modal).backgroundColor);

    modal.addEventListener('close', () => {
      removeEventListener('resize', place);
      removeEventListener('keydown', onKey);
      restoreColor();
      spacer.replaceWith(section);
      modal.remove();
      window.scrollTo({ top: from, behavior: 'smooth' }); // back where the reader was
    });
  });

  document.addEventListener('click', (event) => {
    event.target.closest('.user-comments__close')?.closest('dialog')?.close();
  });

  document.addEventListener('click', (event) => {
    const view = event.target.closest('.user-comment__view');
    if (!view) return;

    const list = view.closest('.user-comment__replies');
    const replies = [...list.querySelectorAll('.user-comment')];
    const total = Number(list.dataset.replies);
    const from = replies.length;
    const [label, icon] = view.children;
    const viewLabel = (left) => `View ${left} more ${left === 1 ? 'reply' : 'replies'}`;

    // Collapse: back to the first 2
    if (view.getAttribute('aria-expanded') === 'true') {
      replies.slice(PREVIEW).forEach((reply) => reply.remove());
      view.setAttribute('aria-expanded', 'false');
      label.textContent = viewLabel(total - PREVIEW);
      icon.classList.replace('icon--chevron-up', 'icon--chevron-down');
      view.scrollIntoView({ block: 'nearest' });
      return;
    }

    const shown = Math.min((Math.floor(from / STEP) + 1) * STEP, total);

    for (let i = from; i < shown; i += 1) {
      replies.push(replies[i - PREVIEW].cloneNode(true)); // the samples take turns
      clearVote(replies[i]);
      view.parentElement.before(replies[i]);
    }
    replies[from].tabIndex = -1;
    replies[from].focus({ preventScroll: true });

    const left = total - shown;
    label.textContent = left ? viewLabel(left) : 'Collapse replies';
    if (!left) {
      view.setAttribute('aria-expanded', 'true');
      icon.classList.replace('icon--chevron-down', 'icon--chevron-up');
    }
  });
})();
