// ── Demo side panel + index — SCAFFOLDING ONLY ────────────────────────────────
// Left panel listing every demo page, grouped like the Figma UI Kit
// (Foundation › Components › Modules). Never ships to production.
//
// Load on every demo page (path is relative to the page):
//   <script src="../../scripts/scaffolding/demo-nav.js" defer></script>
// The root index.html loads it too and gets the same list as cards (#demo-index).
//
// Layout (styles: styles/scss/scaffolding/_demo-nav.scss):
//   ≥1640px  panel pinned open, the page is pushed right
//   <1640px  collapsed rail; hover / focus opens the panel over the page
//
// Not shown inside frames (viewport previews load pages in iframes).
//
// Also adds, on every page:
//   · Theme toggle (top right) — Light (default) ↔ Dark per click: <html data-theme="dark">,
//     kept per browser in localStorage. Frames follow it too (applied before
//     the frame check; the storage event updates open frames).
//   · Footer — copyright and contact line at the bottom of the page.
// Styles: styles/scss/scaffolding/_demo-theme.scss
//
//   · Figma ribbon — under the page intro (under the title when there is none),
//     one link per `figma` entry. Styles: styles/scss/scaffolding/_demo-figma.scss
//
// Add a page: one entry in NAV below — `path` is relative to the repo root;
// `pages` are sub-pages in the same folder; `figma` is { layer name: node id } in
// the Web UI Kit (`figmaFile`: another file's key). Sub-pages share the ribbon.

(() => {
  const NAV = [
    {
      group: 'Foundation',
      items: [
        { name: 'Colour', path: 'foundation/colour/', figma: { 'Colour': '60:2087' } },
        { name: 'Typography', path: 'foundation/typography/', figma: { 'Typography': '12:3' } },
        { name: 'Layout & Grid', path: 'foundation/layout/', figma: { 'Layout & Grid': '400:6871' } },
        { name: 'Spacing', path: 'foundation/spacing/', figma: { 'Spacing': '214:6479' } },
        { name: 'Border Radius', path: 'foundation/border-radius/' },
        { name: 'Elevation', path: 'foundation/elevation/', figma: { 'Elevation': '63:9380' } },
        { name: 'Iconography', path: 'foundation/iconography/', figma: { 'DailyMail Icons': '24:2253' }, figmaFile: '171vKuCduz2EW3XrK12IQT' },
      ],
    },
    {
      group: 'Components',
      items: [
        { name: 'Button', path: 'components/button/', figma: { 'Button': '12:4' }, pages: [['Generator', 'button-gen.html']] },
        { name: 'Carousel', path: 'components/carousel/', figma: { 'Carousel': '3927:40511' } },
        { name: 'Dropdown Menu', path: 'components/dropdown-menu/', figma: { 'Dropdown Menu': '175:5715' } },
        { name: 'Input', path: 'components/input/', figma: { 'Input': '210:6470' } },
        { name: 'Input Group', path: 'components/input-group/', figma: { 'Input Group': '5075:1727' } },
        { name: 'Keyline (Divider)', path: 'components/keyline/', figma: { 'Divider (Keyline)': '92:860' } },
        { name: 'Loading', path: 'components/loading/', figma: { 'Loading': '214:6737' } },
        { name: 'Media', path: 'components/media/', figma: { 'Media': '108:3533' } },
        { name: 'Modal', path: 'components/modal/', figma: { 'Modal': '3358:62' } },
        { name: 'Pagination', path: 'components/pagination/', figma: { 'Pagination': '214:7642' } },
        { name: 'Tabs', path: 'components/tabs/', figma: { 'Tabs': '1488:57719' } },
        { name: 'Toast', path: 'components/toast/', figma: { 'Toast': '3265:1886' } },
        { name: 'Toggle', path: 'components/toggle/', figma: { 'Toggle': '4277:82211' } },
        { name: 'Tooltip & Popover', path: 'components/tooltip/', figma: { 'Tooltip (Popover)': '3341:3395' } },
      ],
    },
    {
      group: 'Modules',
      items: [
        { name: 'Advertisement', path: 'modules/advertisement/', figma: { 'Advertisement': '76:3047' } },
        { name: 'Article Card', path: 'modules/article-card/', figma: { 'Article Card': '5209:5051', 'Image Only Card': '5525:5532' }, pages: [['Viewports', 'viewports.html']] },
        { name: 'Article Card — Banner Story', path: 'modules/article-card-banner/', figma: { 'Article Card - Banner': '8138:232841' }, pages: [['Viewports', 'viewports.html']] },
        { name: 'Article Card Media', path: 'modules/article-card-media/', figma: { 'Article Card Media': '5279:14012' } },
        { name: 'Article Card Metadata', path: 'modules/article-card-metadata/', figma: { 'Article Card Metadata': '108:7232' } },
        { name: 'Article Editorial Badge', path: 'modules/editorial-badge/', figma: { 'Editorial Badge': '2591:38148' } },
        { name: 'Article Group', path: 'modules/article-group/', figma: { 'Article Group': '1085:8144' } },
        { name: 'Article Headline', path: 'modules/article-headline/', figma: { 'Article Card Headline': '2591:38469' } },
        { name: 'Article Page Header', path: 'modules/article-page-header/', figma: { 'Article Header': '9835:162316', 'Byline': '463:2242', 'CTA': '463:2165', 'Listener': '9964:138398', 'Columnist': '9931:50904', 'Follow': '9613:21146' }, pages: [['Anatomy', 'anatomy.html']] },
        { name: 'Article Page Body', path: 'modules/article-page-body/', figma: { 'Article Page - Body': '896:58747', 'Factbox': '9967:148141', 'Author Preview': '10061:63465', 'Shopping Card': '10055:49447', 'Page Break': '10181:191117', 'Footer': '1045:47729', 'User Comment Rep': '9676:126334' }, pages: [['Anatomy', 'anatomy.html']] },
        { name: 'Article Page Gallery', path: 'modules/article-page-gallery/', figma: { 'Article Page - Media Gallery': '9964:135193' } },
        { name: 'Breaking News Alerts', path: 'modules/breaking-news-alerts/', figma: { 'Breaking News Alerts': '7440:491' } },
        { name: 'Columnist Profile Photo', path: 'modules/columnist-profile-photo/', figma: { 'Columnist Profile Photo': '5417:3916' } },
        { name: 'Featured Links', path: 'modules/featured-links/', figma: { 'Featured Links': '6514:79008' } },
        { name: 'Footer', path: 'modules/footer/', figma: { 'Footer': '117:3418' } },
        { name: 'InBrain', path: 'modules/inbrain/', figma: { 'InBrain': '10243:70749' } },
        { name: 'Navigation', path: 'modules/navigation/', figma: { 'Navigation': '59:7193' }, pages: [['Anatomy', 'anatomy.html']] },
        { name: 'Podcast Widget', path: 'modules/podcast-widget/', figma: { 'Podcast Widget': '9573:24123', 'Button - episode link': '9585:25382', 'Player Platform': '9585:25419' } },
        { name: 'Poll', path: 'modules/poll/', figma: { 'Poll': '10225:53976', 'Poll widget - Option': '10218:53239' } },
        { name: 'Section Header', path: 'modules/section-header/', figma: { 'Section Header': '7648:22288', 'Section Header - Branded': '6416:109910' } },
        { name: 'Share Sheet', path: 'modules/share-sheet/', figma: { 'Share Sheet': '1451:40241', 'Share platform button': '3128:4213' } },
        { name: 'Shorts Signpost', path: 'modules/shorts-signpost/', figma: { 'Shorts Signpost': '151:3722' } },
        { name: 'User Comments', path: 'modules/user-comments/', figma: { 'User Comments': '149:3077', 'Comment Preview': '10114:94123', 'Comment items': '4505:25621', 'User Comment Avatar': '4505:25526' } },
        { name: 'Video Player', path: 'modules/video-player/', figma: { 'Video Player': '198:5783' } },
      ],
    },
  ];

  // ── Theme (also inside frames) ──
  const THEME_KEY = 'dm-demo-theme';
  const readTheme = () => {
    try {
      return localStorage.getItem(THEME_KEY);
    } catch {
      return null;
    }
  };
  const applyTheme = (theme) => {
    if (theme === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
    else document.documentElement.removeAttribute('data-theme');
  };
  applyTheme(readTheme());
  window.addEventListener('storage', (e) => {
    if (e.key === THEME_KEY) applyTheme(e.newValue);
  });

  if (window.self !== window.top) return; // inside a viewport preview frame

  const script = document.currentScript;
  const root = new URL('../../', script.src); // scripts/scaffolding/ → repo root

  const clean = (url) => url.pathname.replace(/index\.html$/, '');
  const here = clean(new URL(location.href));

  const el = (tag, attrs = {}, children = []) => {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => (k === 'text' ? (node.textContent = v) : node.setAttribute(k, v)));
    node.append(...children);
    return node;
  };

  const link = (label, href, className) => {
    const url = new URL(href, root);
    const a = el('a', { href: url.href, class: className, text: label });
    if (clean(url) === here) a.setAttribute('aria-current', 'page');
    return a;
  };

  // Daily Mail logo (Figma Symbol - DailyMail 60:2081) + strapline — links to the index
  const logo = () => {
    const a = link('', '', 'demo-nav__logo');
    a.append(
      el('img', { src: new URL('assets/images/logo-dailymail.svg', root).href, alt: 'Daily Mail', width: '140', height: '29' }),
      el('span', { class: 'demo-nav__strapline', text: 'Design Library for Web (v2)' }),
    );
    return a;
  };

  // Site switch above the logo — Library (current) · Experiments · Projects, each
  // named by a Tooltip (same buttons on experiments/ and projects/; styles:
  // scaffolding/_site-switch.scss)
  const siteSwitch = () => {
    const box = el('div', { class: 'site-switch' });
    [
      ['Library', '', 'book-closed'],
      ['Experiments', 'experiments/', 'tubes'],
      ['Projects', 'projects/', 'flow'],
    ].forEach(([label, path, icon]) => {
      const id = `site-switch-${label.toLowerCase()}`;
      const variant = path ? 'btn-quaternary-neutral' : 'btn-neutral';
      const a = el('a', { class: `btn ${variant} btn--sm btn--icon-only`, href: new URL(path, root).href, 'aria-label': label, 'aria-describedby': id }, [
        el('span', { class: `icon icon--${icon}`, 'aria-hidden': 'true' }),
      ]);
      if (!path) a.setAttribute('aria-current', 'page');
      box.append(a, el('div', { class: 'tooltip', id, role: 'tooltip', popover: 'manual', 'data-placement': 'bottom', text: label }));
    });
    return box;
  };

  // Tooltip behaviour: init it if the page already has it, else load it
  // (a page that loads it later inits the panel's tooltips itself)
  const loadTooltip = () => {
    if (window.Tooltip) window.Tooltip.init();
    else if (!document.querySelector('script[src*="scripts/modules/tooltip.js"]')) {
      document.head.append(el('script', { src: new URL('scripts/modules/tooltip.js', root).href }));
    }
  };

  // ── Side panel ──
  const buildNav = () => {
    const list = el('div', { class: 'demo-nav__groups' });
    NAV.forEach(({ group, items }) => {
      const ul = el('ul', { class: 'demo-nav__list' });
      items.forEach(({ name, path, pages = [] }) => {
        const li = el('li', { class: 'demo-nav__item' }, [link(name, path, 'demo-nav__link')]);
        if (pages.length) {
          li.append(
            el(
              'ul',
              { class: 'demo-nav__sublist' },
              pages.map(([label, file]) => el('li', {}, [link(label, path + file, 'demo-nav__link demo-nav__link--sub')])),
            ),
          );
        }
        ul.append(li);
      });
      list.append(el('p', { class: 'demo-nav__group', text: group }), ul);
    });

    const nav = el('nav', { class: 'demo-nav', 'aria-label': 'DM Web UI Kit' }, [
      el('button', { class: 'demo-nav__toggle', type: 'button', 'aria-label': 'Show demo list' }, [
        el('span', { 'aria-hidden': 'true', text: '+' }),
      ]),
      el('div', { class: 'demo-nav__panel' }, [siteSwitch(), logo(), list]),
    ]);

    // Click on the rail button pins the panel open until it is clicked again
    nav.querySelector('.demo-nav__toggle').addEventListener('click', () => {
      nav.classList.toggle('demo-nav--open');
    });

    document.body.prepend(nav);

    // Bring the current page's link into view, centred in the panel (once the
    // fonts have loaded, as they change the list's height)
    const panel = nav.querySelector('.demo-nav__panel');
    const current = list.querySelector('[aria-current="page"]');
    if (current) {
      document.fonts.ready.then(() => {
        const offset = current.getBoundingClientRect().top - panel.getBoundingClientRect().top;
        panel.scrollTop += offset - (panel.clientHeight - current.offsetHeight) / 2;
      });
    }

    loadTooltip();
    document.body.classList.add('demo-has-nav');
  };

  // ── Figma ribbon ──
  const buildFigma = () => {
    const page = NAV.flatMap(({ items }) => items).find(({ path }) => here.startsWith(new URL(path, root).pathname));
    const anchor = document.querySelector('.demo-page-intro') || document.querySelector('.demo-page-h1');
    if (!page?.figma || !anchor) return;

    const file = page.figmaFile || 'vB97J7hRY6OcmcnKJOOlHj'; // Web UI Kit
    const icon = (name) => el('span', { class: `icon icon--${name}`, 'aria-hidden': 'true' });
    const links = Object.entries(page.figma).flatMap(([label, id], i) => [
      ...(i ? [','] : []),
      el('a', { href: `https://www.figma.com/design/${file}/?node-id=${id.replace(':', '-')}`, target: '_blank', rel: 'noopener' }, [label, icon('square-arrow-up-right')]),
    ]);
    anchor.after(
      el('p', { class: 'demo-figma' }, [el('strong', { text: 'Figma link' }), icon('chevron-right'), ...links]),
    );
  };

  // ── Theme toggle: one round button, each click switches Light ↔ Dark ──
  // Sun / moon glyphs for this button only (not in the icon library)
  const GLYPHS = {
    light: ['0 0 512 512', 'M275.7 19.7C275.7 8.8 266.9 0 256 0s-19.7 8.8-19.7 19.7v52.5c0 10.9 8.8 19.7 19.7 19.7s19.7-8.8 19.7-19.7zM102.8 75c-7.7-7.7-20.2-7.7-27.8 0s-7.7 20.2 0 27.8l37.1 37.1c7.7 7.7 20.2 7.7 27.8 0 7.7-7.7 7.7-20.2 0-27.8zM437 102.8c7.7-7.7 7.7-20.2 0-27.8-7.7-7.7-20.2-7.7-27.8 0L372 112.1c-7.7 7.7-7.7 20.2 0 27.8 7.7 7.7 20.2 7.7 27.8 0zM19.7 236.3C8.8 236.3 0 245.1 0 256s8.8 19.7 19.7 19.7h52.5c10.9 0 19.7-8.8 19.7-19.7s-8.8-19.7-19.7-19.7zm420.1 0c-10.9 0-19.7 8.8-19.7 19.7s8.8 19.7 19.7 19.7h52.5c10.9 0 19.7-8.8 19.7-19.7s-8.8-19.7-19.7-19.7zM140 399.9c7.7-7.7 7.7-20.2 0-27.9s-20.2-7.7-27.8 0L75 409.2c-7.7 7.7-7.7 20.2 0 27.9s20.2 7.7 27.8 0zM399.9 372c-7.7-7.7-20.2-7.7-27.9 0s-7.7 20.2 0 27.9l37.1 37.1c7.7 7.7 20.2 7.7 27.9 0s7.7-20.2 0-27.9zm-124.2 67.8c0-10.9-8.8-19.7-19.7-19.7s-19.7 8.8-19.7 19.7v52.5c0 10.9 8.8 19.7 19.7 19.7s19.7-8.8 19.7-19.7zM118.2 256c0-76.1 61.7-137.8 137.8-137.8S393.8 179.9 393.8 256 332.1 393.8 256 393.8 118.2 332.1 118.2 256'],
    dark: ['0 0 32 32', 'M30.706 19.721a1 1 0 0 0-1.042-.234A13.423 13.423 0 0 1 12.513 2.335a1 1 0 0 0-1.276-1.278A15.2 15.2 0 0 0 5.51 4.68a15.422 15.422 0 0 0 21.81 21.81 15.2 15.2 0 0 0 3.623-5.728 1 1 0 0 0-.237-1.041'],
  };
  const glyph = (theme) => {
    const [viewBox, d] = GLYPHS[theme];
    const wrap = document.createElement('span');
    wrap.innerHTML = `<svg class="demo-theme__glyph" viewBox="${viewBox}" aria-hidden="true"><path d="${d}" /></svg>`;
    return wrap.firstChild;
  };

  const buildThemeToggle = () => {
    let current = readTheme() === 'dark' ? 'dark' : 'light';
    const trigger = el('button', { class: 'demo-theme__trigger', type: 'button' });

    // The glyph shows the theme a click switches to: moon in light, sun in dark
    const render = () => {
      const next = current === 'dark' ? 'light' : 'dark';
      trigger.replaceChildren(glyph(next));
      trigger.setAttribute('aria-label', `Switch to ${next} mode`);
    };
    trigger.addEventListener('click', () => {
      current = current === 'dark' ? 'light' : 'dark';
      applyTheme(current);
      try {
        localStorage.setItem(THEME_KEY, current);
      } catch {} // frames on the page follow through the storage event
      render();
    });
    const wrap = el('div', { class: 'demo-theme' }, [trigger]);

    render();
    document.body.append(wrap);
  };

  // ── Footer: copyright + contact ──
  // Full-window tools (Button Generator) keep it at the bottom of their main area
  const buildFooter = () => {
    const mail = el('a', { href: 'mailto:joungmin.shin@dmgmedia.co.uk', text: 'joungmin.shin@dmgmedia.co.uk' });
    (document.querySelector('.demo-gen-main') || document.body).append(
      el('footer', { class: 'demo-footer' }, [
        el('span', { text: `© ${new Date().getFullYear()} Joungmin Shin · Contact: ` }),
        mail,
      ]),
    );
  };

  // ── Root index (index.html at the repo root) ──
  const buildIndex = (target) => {
    NAV.forEach(({ group, items }) => {
      const grid = el('div', { class: 'demo-index__grid' });
      items.forEach(({ name, path, pages = [] }) => {
        grid.append(
          el('div', { class: 'demo-index__card' }, [
            link(name, path, 'demo-index__name'),
            el('span', { class: 'demo-index__path', text: path }),
            ...pages.map(([label, file]) => link(label, path + file, 'demo-index__sub')),
          ]),
        );
      });
      target.append(el('h2', { class: 'demo-index__group', text: group }), grid);
    });
  };

  const start = () => {
    buildNav();
    buildFigma();
    buildThemeToggle();
    buildFooter();
    const index = document.getElementById('demo-index');
    if (index) buildIndex(index);
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
