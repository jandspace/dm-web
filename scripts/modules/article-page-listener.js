// ── Article Page Listener — behaviour ─────────────────────────────────────────
// Prototype script for .article-page-listener
// (styles/scss/modules/_article-page-listener.scss).
//
//   Listen (.article-page-cta__listen, aria-controls → the player)
//     shows the player, loads, then reads the article; again: stops and hides
//   Pause / play   pauses and resumes; the player stays
//   Progress       how far it has read; drag to read on from there
//   data-state     loading → playing ⇄ paused (on the player)
//
// The live site plays an AI voice file. This prototype reads with the
// browser's own voice (Web Speech API): the article headline and bullets, in
// the closest section. One article reads at a time.

(() => {
  const speech = window.speechSynthesis;
  const LOADING = 800; // ms, stands in for the voice file loading
  let current = null; // the player reading now

  const clock = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  const parts = (player) => ({
    play: player.querySelector('.article-page-listener__play'),
    progress: player.querySelector('.article-page-listener__progress'),
    time: player.querySelector('.article-page-listener__time'),
    listen: document.querySelector(`[aria-controls="${player.id}"]`),
  });

  const articleText = (player) => {
    const article = player.closest('section') || document;
    return [...article.querySelectorAll('.article-page-headline, .article-page-header__bullets li')]
      .map((el) => el.textContent.trim())
      .join('. ');
  };

  // State on the player; CSS swaps the icon (ring while loading, pause while playing)
  const setState = (player, state) => {
    player.dataset.state = state;
    parts(player).play.setAttribute('aria-label', state === 'playing' ? 'Pause' : 'Play');
  };

  const setProgress = (player, value) => {
    const { progress } = parts(player);
    progress.value = value;
    progress.style.setProperty('--value', `${value}%`);
  };

  // Clock: counts while playing
  const tick = (player) => {
    clearInterval(player.timer);
    player.timer = setInterval(() => {
      if (player.dataset.state !== 'playing') return;
      player.elapsed += 1;
      parts(player).time.textContent = clock(player.elapsed);
    }, 1000);
  };

  // Read from a character, to the end
  const speakFrom = (player, from) => {
    const text = player.text;
    const utterance = new SpeechSynthesisUtterance(text.slice(from));
    utterance.lang = 'en-GB';
    utterance.onboundary = (e) => setProgress(player, ((from + e.charIndex) / text.length) * 100);
    utterance.onend = () => {
      if (player.utterance !== utterance) return; // replaced by a seek or a stop
      setProgress(player, 100);
      setState(player, 'paused');
      player.done = true;
    };
    player.utterance = utterance;
    speech.cancel();
    speech.speak(utterance);
    setState(player, 'playing');
  };

  const open = (player) => {
    if (current && current !== player) close(current);
    current = player;
    const { listen, time } = parts(player);
    player.hidden = false;
    listen.setAttribute('aria-expanded', 'true');
    player.text = articleText(player);
    player.elapsed = 0;
    player.done = false;
    time.textContent = clock(0);
    setProgress(player, 0);
    setState(player, 'loading');
    player.loading = setTimeout(() => {
      speakFrom(player, 0);
      tick(player);
    }, LOADING);
  };

  const close = (player) => {
    clearTimeout(player.loading);
    clearInterval(player.timer);
    player.utterance = null;
    speech.cancel();
    player.hidden = true;
    parts(player).listen.setAttribute('aria-expanded', 'false');
    if (current === player) current = null;
  };

  const playPause = (player) => {
    const state = player.dataset.state;
    if (state === 'loading') return;
    if (state === 'playing') {
      speech.pause();
      return setState(player, 'paused');
    }
    if (player.done) { // ended: from the start
      player.done = false;
      player.elapsed = 0;
      return speakFrom(player, 0);
    }
    speech.resume();
    setState(player, 'playing');
  };

  // Drag: read on from the nearest word start
  const seek = (player) => {
    const { progress } = parts(player);
    const at = Math.floor((progress.value / 100) * player.text.length);
    const from = Math.max(0, player.text.lastIndexOf(' ', at) + 1);
    player.done = false;
    setProgress(player, Number(progress.value));
    speakFrom(player, from);
  };

  document.addEventListener('click', (e) => {
    const listen = e.target.closest('.article-page-cta__listen');
    if (listen) {
      const player = document.getElementById(listen.getAttribute('aria-controls'));
      return player.hidden ? open(player) : close(player);
    }
    const play = e.target.closest('.article-page-listener__play');
    if (play) playPause(play.closest('.article-page-listener'));
  });

  document.addEventListener('change', (e) => {
    if (e.target.matches('.article-page-listener__progress')) seek(e.target.closest('.article-page-listener'));
  });

  window.addEventListener('pagehide', () => speech.cancel());
})();
