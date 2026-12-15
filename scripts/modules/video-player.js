// ── Video Player — behaviour ──────────────────────────────────────────────────
// Prototype script for .video-player (styles/scss/modules/_video-player.scss).
//
//   data-state    ready → playing ⇄ paused, back to ready when it ends
//   data-muted    while muted (the video starts muted)
//   Surface / play button   play ⇄ pause
//   Progress, volume        native range inputs; --value draws the filled part.
//                           Progress is disabled while ready (before play)
//   Fullscreen              the video's own fullscreen
//   video[data-preview]     optional animated preview over the video: taken
//                           away on the first play (its loop on screen comes
//                           from article-card-media.js, as every preview)
//
// Call VideoPlayer.init(root) again after adding players to the page —
// players already set up are skipped.

(() => {
  const ready = new WeakSet();

  const clock = (s) => {
    const t = Math.max(0, Math.floor(s || 0));
    return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
  };

  const fill = (range) => range.style.setProperty('--value', `${(range.value / range.max) * 100}%`);

  const initPlayer = (player) => {
    const video = player.querySelector('video:not([data-preview])');
    const preview = player.querySelector('video[data-preview]');
    const surface = player.querySelector('.video-player__surface');
    const play = player.querySelector('[data-action="play"]');
    const mute = player.querySelector('[data-action="mute"]');
    const progress = player.querySelector('.video-player__progress');
    const volume = player.querySelector('.video-player__volume');
    const time = player.querySelector('.video-player__time');

    const toggle = () => {
      if (!video.paused) return video.pause();
      if (player.dataset.state === 'ready') video.currentTime = 0; // first play starts at 0, not the #t frame
      video.play().catch(() => {});
    };

    const setState = (state) => {
      player.dataset.state = state;
      progress.disabled = state === 'ready'; // no seeking before the first play
      const label = state === 'playing' ? 'Pause video' : 'Play video';
      surface.setAttribute('aria-label', label);
      play.setAttribute('aria-label', label);
    };

    const update = () => {
      // Before the first play the bar reads 0, though the video sits on its
      // first frame (#t=0.1 in the src, so a frame shows at all)
      const now = player.dataset.state === 'ready' ? 0 : video.currentTime;
      progress.value = video.duration ? (now / video.duration) * 100 : 0;
      fill(progress);
      progress.setAttribute('aria-valuetext', `${clock(now)} of ${clock(video.duration)}`);
      time.textContent = `${clock(now)} / ${clock(video.duration)}`;
    };

    const updateSound = () => {
      const muted = video.muted || video.volume === 0;
      player.toggleAttribute('data-muted', muted);
      mute.setAttribute('aria-label', muted ? 'Unmute' : 'Mute');
      volume.value = muted ? 0 : video.volume * 100;
      fill(volume);
    };

    surface.addEventListener('click', toggle);
    play.addEventListener('click', toggle);

    mute.addEventListener('click', () => {
      if (video.volume === 0) video.volume = 1;
      video.muted = !video.muted;
    });

    volume.addEventListener('input', () => {
      video.volume = volume.value / 100;
      video.muted = video.volume === 0;
    });

    progress.addEventListener('input', () => {
      if (video.duration) video.currentTime = (progress.value / 100) * video.duration;
      fill(progress);
    });

    player.querySelector('[data-action="fullscreen"]').addEventListener('click', () => {
      if (video.requestFullscreen) video.requestFullscreen().catch(() => {});
      else video.webkitEnterFullscreen?.(); // iOS Safari
    });

    // The video's own events set the state, so a blocked play() never shows
    // as playing
    video.addEventListener('play', () => setState('playing'));
    if (preview) video.addEventListener('play', () => preview.remove(), { once: true });
    video.addEventListener('pause', () => !video.ended && setState('paused'));
    video.addEventListener('ended', () => {
      video.currentTime = 0;
      setState('ready');
    });
    video.addEventListener('loadedmetadata', update);
    video.addEventListener('timeupdate', update);
    video.addEventListener('volumechange', updateSound);

    setState('ready');
    update();
    updateSound();
  };

  const init = (root = document) => {
    root.querySelectorAll('.video-player').forEach((player) => {
      if (ready.has(player)) return;
      ready.add(player);
      initPlayer(player);
    });
  };

  window.VideoPlayer = { init };
  init();
})();
