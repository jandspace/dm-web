// Demo only — channel picker. Put <select id="demo-channel"></select> in the toolbar.
// Sets .channel--{section} (foundation/_channel.scss) on this page and on the
// viewport preview in it. ?channel=sport opens the page in that channel.
(() => {
  const CHANNELS = ['Home', 'News', 'Showbiz', 'Sport', 'Royals', 'Money', 'Lifestyle', 'TV', 'Travel', 'Shopping', 'Crime', 'Property', 'Games', 'Science'];
  const select = document.getElementById('demo-channel');
  select.append(...CHANNELS.map((name) => new Option(name, name.toLowerCase())));
  select.value = new URLSearchParams(location.search).get('channel') || 'home';
  if (!select.value) select.value = 'home';

  const paint = (doc) => {
    const root = doc.documentElement;
    root.classList.remove(...[...root.classList].filter((name) => name.startsWith('channel--')));
    root.classList.add(`channel--${select.value}`);
  };
  const paintAll = () => {
    paint(document);
    document.querySelectorAll('iframe').forEach((frame) => frame.contentDocument && paint(frame.contentDocument));
  };

  select.addEventListener('change', () => {
    const url = new URL(location.href);
    url.searchParams.set('channel', select.value);
    history.replaceState(null, '', url);
    paintAll();
  });
  // A preview opened later (load does not bubble: capture)
  document.addEventListener('load', (event) => event.target.matches?.('iframe') && paintAll(), true);
  paintAll();
})();
