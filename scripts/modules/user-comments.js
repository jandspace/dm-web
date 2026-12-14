// ── User Comments — behaviour ─────────────────────────────────────────────────
// Prototype script for styles/scss/modules/_user-comments.scss.
//
//   View      A long thread opens with 2 replies. "View 97 more replies" fills it
//             up to 20, then 20 more each time, and counts what is left. It goes
//             away when every reply is shown.
//   Vote      A tap on an arrow counts it (+1), fills the arrow and plays its
//             jump. A tap on my vote takes it back (-1); a tap on the other
//             arrow moves it there. MD and up, or inside a dialog: on mobile
//             readers take part in the modal only.
// Focus: View moves it to the first new reply.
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

  document.addEventListener('click', (event) => {
    const view = event.target.closest('.user-comment__view');
    if (!view) return;

    const list = view.closest('.user-comment__replies');
    const replies = [...list.querySelectorAll('.user-comment')];
    const total = Number(list.dataset.replies);
    const from = replies.length;
    const shown = Math.min((Math.floor(from / STEP) + 1) * STEP, total);

    for (let i = from; i < shown; i += 1) {
      replies.push(replies[i - PREVIEW].cloneNode(true)); // the samples take turns
      clearVote(replies[i]);
      view.parentElement.before(replies[i]);
    }
    replies[from].tabIndex = -1;
    replies[from].focus({ preventScroll: true });

    const left = total - shown;
    view.firstElementChild.textContent = `View ${left} more ${left === 1 ? 'reply' : 'replies'}`;
    if (!left) view.parentElement.remove();
  });
})();
