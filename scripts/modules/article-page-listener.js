// ── Article Page Listener — behaviour ─────────────────────────────────────────
// Prototype script for .article-page-listener
// (styles/scss/modules/_article-page-listener.scss).
//
//   Listen (.article-page-cta__listen, aria-controls → the player)
//     shows the player, loads, then reads the article; again: stops and hides
//   Pause / play   pauses and resumes; the player stays
//   Progress       how far it has read; drag to read on from there
//   Time           what is left to hear, counting down to 00:00
//   data-state     loading → playing ⇄ paused (on the player)
//
// The live site plays an AI voice file. This prototype reads with the
// browser's own voice (Web Speech API), in the closest section. One article
// reads at a time.
//
//   Voice      a calm female voice, British if the device has one (VOICES)
//   Order      headline → "By" the authors → summary bullets → the body's
//              paragraphs and list items
//   Not read   dates, image captions, headings, quotes, disclaimers and every
//              insert or module in the body (Read more, Factbox, Poll…)

(() => {
  const speech = window.speechSynthesis;
  const LOADING = 800; // ms, stands in for the voice file loading
  const PACE = 16; // characters a second: the voice's rough speed (the live file knows its own length)
  const RATE = 0.95; // a little slower than the voice's own speed: calmer
  // First one the device has, best first; none: the device's own en-GB voice.
  // Not "Google UK English Female": it reports no position, so the progress would stand still
  const VOICES = [
    'Serena', 'Kate', 'Microsoft Sonia', 'Microsoft Libby', 'Martha', 'Microsoft Hazel', 'Microsoft Susan', // British
    'Samantha', 'Karen', 'Microsoft Zira', // US, Australian, US
  ];
  let current = null; // the player reading now

  speech.getVoices(); // the list loads in the background: ask early
  const findVoice = () => {
    const voices = speech.getVoices();
    return VOICES.map((name) => voices.find((voice) => voice.name.startsWith(name))).find(Boolean) || null;
  };

  const clock = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  const parts = (player) => ({
    play: player.querySelector('.article-page-listener__play'),
    progress: player.querySelector('.article-page-listener__progress'),
    time: player.querySelector('.article-page-listener__time'),
    listen: document.querySelector(`[aria-controls="${player.id}"]`),
  });

  // What is read, in this order: one block per element, the voice pauses between
  const BODY = '.layout-alpha > .article-page-body >';
  const READ = [
    '.article-page-headline',
    '.article-page-byline__author',
    '.article-page-header__bullets li',
    `${BODY} p:not(.article-page-body__disclaimer), ${BODY} .article-page-body__bullets > li, ${BODY} .article-page-body__columns > div > p`,
  ];

  const articleBlocks = (player) => {
    const article = player.closest('section') || document;
    const [headline, authors, ...rest] = READ.map((selector) =>
      [...article.querySelectorAll(selector)].map((el) => el.textContent.trim().replace(/\s+/g, ' ')),
    );
    return [headline, authors.length ? `By ${authors.join(', ')}` : [], rest].flat(2);
  };

  // State on the player; CSS swaps the icon (ring while loading, pause while playing)
  const setState = (player, state) => {
    player.dataset.state = state;
    parts(player).play.setAttribute('aria-label', state === 'playing' ? 'Pause' : 'Play');
  };

  // Progress and the time left move together
  const setProgress = (player, value) => {
    const { progress, time } = parts(player);
    progress.value = value;
    progress.style.setProperty('--value', `${value}%`);
    time.textContent = clock(Math.ceil(player.total * (1 - value / 100)));
  };

  // Read from a character, to the end
  const speakFrom = (player, from) => {
    const voice = findVoice();
    let start = 0; // where the block starts in player.text
    const utterances = player.blocks.flatMap((block) => {
      const offset = start;
      start += block.length + 1;
      const skip = Math.max(0, from - offset);
      if (skip >= block.length) return []; // before the reading point
      const utterance = new SpeechSynthesisUtterance(block.slice(skip));
      utterance.lang = voice?.lang || 'en-GB';
      utterance.voice = voice;
      utterance.rate = RATE;
      utterance.onboundary = (e) => {
        if (player.utterances !== utterances) return; // replaced by a seek or a stop
        setProgress(player, ((offset + skip + e.charIndex) / player.text.length) * 100);
      };
      return utterance;
    });
    const end = () => {
      if (player.utterances !== utterances) return;
      setProgress(player, 100);
      setState(player, 'paused');
      player.done = true;
    };
    player.utterances = utterances;
    speech.cancel();
    if (!utterances.length) return end();
    utterances.at(-1).onend = end;
    utterances.forEach((utterance) => speech.speak(utterance));
    setState(player, 'playing');
  };

  const open = (player) => {
    if (current && current !== player) close(current);
    current = player;
    const { listen } = parts(player);
    player.hidden = false;
    listen.setAttribute('aria-expanded', 'true');
    player.blocks = articleBlocks(player);
    player.text = player.blocks.join(' ');
    player.total = player.text.length / PACE;
    player.done = false;
    setProgress(player, 0);
    setState(player, 'loading');
    player.loading = setTimeout(() => speakFrom(player, 0), LOADING);
  };

  const close = (player) => {
    clearTimeout(player.loading);
    player.utterances = null;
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
      setProgress(player, 0);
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
