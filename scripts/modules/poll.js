// ── Poll — behaviour ──────────────────────────────────────────────────────────
// Prototype script for styles/scss/modules/_poll.scss.
//
//   Vote     A tap on an answer counts it (+1 to its data-votes), marks it
//            (aria-pressed) and shows the results: every bar grows from 0 to its
//            share while the % beside it counts up, and the summary line under
//            the answers fills in. The shares always add up to 100.
//   Change   A tap on another answer moves the vote there (-1 / +1) and plays
//            the results again from 0.
//   Undo     A tap on my answer takes the vote back (-1) and returns the poll
//            to its first state: no results, nothing marked.
//   Preset   A poll whose answer already has aria-pressed="true" opens on its
//            results, without the animation.
// Reduced motion: bars and numbers land at once.
// State: data-state on the poll ("voted" animates, "shown" lands at once,
// "reset" puts the bars back to 0 without a transition), aria-pressed on the
// answers, --poll-share on each answer (its share, read by the bar's width).

(() => {
  const DURATION = 600; // matches the bar's width transition
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const TICK = '<span class="icon icon--tick-circle" aria-hidden="true"></span>';
  const number = (n) => n.toLocaleString('en-GB');

  // Whole % that always add up to 100: round down, then give the points left
  // over to the largest remainders
  const toShares = (votes) => {
    const total = votes.reduce((sum, n) => sum + n, 0);
    const exact = votes.map((n) => (n / total) * 100);
    const shares = exact.map(Math.floor);
    const left = 100 - shares.reduce((sum, n) => sum + n, 0);
    exact.map((n, i) => [n - shares[i], i]).sort((a, b) => b[0] - a[0]).slice(0, left).forEach(([, i]) => { shares[i] += 1; });
    return shares;
  };

  const undo = (poll, options, mine) => {
    mine.dataset.votes = Number(mine.dataset.votes) - 1;
    delete poll.dataset.state;
    poll.dataset.run = Number(poll.dataset.run || 0) + 1; // stops a count still running
    options.forEach((option) => {
      option.removeAttribute('aria-pressed');
      option.style.removeProperty('--poll-share');
      option.querySelector('.poll__option > .icon')?.remove();
      option.querySelector('.poll__result')?.remove();
    });
    poll.querySelector('.poll__summary').textContent = '';
  };

  const show = (poll, chosen, animate) => {
    const options = [...poll.querySelectorAll('.poll__option')];
    const previous = options.find((o) => o.getAttribute('aria-pressed') === 'true');
    if (previous === chosen && poll.dataset.state) {
      undo(poll, options, chosen);
      return;
    }
    if (poll.dataset.state && previous) previous.dataset.votes = Number(previous.dataset.votes) - 1;
    if (poll.dataset.state || !previous) chosen.dataset.votes = Number(chosen.dataset.votes) + 1;

    const votes = options.map((o) => Number(o.dataset.votes));
    const total = votes.reduce((sum, n) => sum + n, 0);
    const shares = toShares(votes);
    const rows = options.map((option, i) => {
      option.setAttribute('aria-pressed', String(option === chosen));
      option.querySelector('.poll__option > .icon')?.remove();
      option.querySelector('.poll__result')?.remove();
      if (option === chosen) option.insertAdjacentHTML('afterbegin', TICK);
      option.insertAdjacentHTML('beforeend', `<span class="poll__result label-md">0%<span><span class="icon icon--person-${option === chosen ? 'tick' : 'outline'}" role="img" aria-label="Votes"></span>${number(votes[i])}</span></span>`);
      return { option, share: shares[i], percent: option.querySelector('.poll__result').firstChild };
    });

    const mine = rows.find((r) => r.option === chosen).share;
    poll.querySelector('.poll__summary').textContent = `${number(total)} ${total === 1 ? 'vote' : 'votes'}. ${mine}% of others agreed with you.`;

    const land = () => rows.forEach(({ option, share }) => option.style.setProperty('--poll-share', `${share}%`));
    if (!animate) {
      poll.dataset.state = 'shown';
      land();
      rows.forEach(({ share, percent }) => { percent.textContent = `${share}%`; });
      return;
    }

    // back to 0 at once, then grow
    poll.dataset.state = 'reset';
    rows.forEach(({ option }) => option.style.setProperty('--poll-share', '0%'));
    poll.offsetWidth; // apply the reset before the transition comes back
    poll.dataset.state = 'voted';
    land();

    const run = (poll.dataset.run = String(Number(poll.dataset.run || 0) + 1));
    const start = performance.now();
    const tick = (now) => {
      if (poll.dataset.run !== run) return; // a newer vote took over
      const t = Math.min((now - start) / DURATION, 1);
      const eased = 1 - (1 - t) ** 3; // ease-out
      rows.forEach(({ share, percent }) => { percent.textContent = `${Math.round(share * eased)}%`; });
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  document.querySelectorAll('.poll').forEach((poll) => {
    const preset = poll.querySelector('.poll__option[aria-pressed="true"]');
    if (preset) show(poll, preset, false);

    poll.addEventListener('click', (event) => {
      const option = event.target.closest('.poll__option');
      if (option) show(poll, option, !still.matches);
    });
  });
})();
