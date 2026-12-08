// ── Article Page Columnist Byline — behaviour ─────────────────────────────────
// Prototype script for .article-page-columnist__follow and its menu
// (styles/scss/modules/_article-page-columnist.scss).
//
//   Follow      loads for a moment (Button loading, stands in for the request),
//               then follows (data-following, label "Following") and opens the
//               menu once, so the reader sees the alerts
//   Following   opens / closes the menu (aria-haspopup, aria-expanded)
//   Menu        Browser notifications · Email alerts: on / off (aria-checked;
//               browser asks the browser's permission first) · Unfollow: back
//               to Follow, alerts off, a Toast with Undo
//   Blocked     the reader said no to the browser: a site cannot ask again or
//               open the browser's settings. The item gets data-blocked (hint,
//               Toggle stays Off); a click shows how to allow it in a Toast
//               (top, by the address bar), worded and with the icon for the
//               reader's browser. When they allow it in the browser, the
//               item turns on by itself, with a Toast.
//   Closes on an outside click or Esc; ↑ ↓ move through the items.
// CSS draws every state; the script sets the attributes and the label text.

(() => {
  const parts = (button) => ({
    menu: document.getElementById(button.getAttribute('aria-controls')),
    label: [...button.childNodes].find((n) => n.nodeType === Node.TEXT_NODE && n.nodeValue.trim()),
    name: button.querySelector('.article-page-columnist__first-name').textContent.trim(),
  });
  const LOADING = 1000; // ms, stands in for the follow request
  const items = (menu) => [...menu.querySelectorAll('.dropdown-menu__item:not([aria-disabled="true"])')];

  // How to allow notifications again, per browser (Chrome, Edge and the rest of
  // Chromium by default): the icon to look for and where
  const HELP = {
    chromium: { icon: 'equalizer', text: 'Click the equaliser icon at the left end of the address bar, then turn on Notifications.' },
    firefox: { icon: 'bell-mute-outline', text: 'Click the crossed-out bell in the address bar, then clear the block.' },
    safari: { icon: 'gear', text: 'Open Safari › Settings › Websites › Notifications and set this site to Allow.' },
  };
  const ua = navigator.userAgent;
  const BROWSER = /firefox/i.test(ua) ? 'firefox' : /safari/i.test(ua) && !/chrome|chromium|crios|edg/i.test(ua) ? 'safari' : 'chromium';
  const browserItems = () => document.querySelectorAll('.article-page-columnist__menu [data-alert="browser"]');
  let helpToast = null;

  const setOpen = (button, open, focusFirst = false) => {
    const { menu } = parts(button);
    menu.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
    if (open && focusFirst) items(menu)[0].focus();
  };

  const setFollowing = (button, following) => {
    const { label } = parts(button);
    button.toggleAttribute('data-following', following);
    label.nodeValue = following ? 'Following' : 'Follow';
    if (following) {
      button.setAttribute('aria-haspopup', 'menu');
      button.setAttribute('aria-expanded', 'false');
    } else {
      button.removeAttribute('aria-haspopup');
      button.removeAttribute('aria-expanded');
    }
  };

  const setAlert = (item, on) => item.setAttribute('aria-checked', String(on));

  // Blocked: hint + help (how to allow it in this browser)
  const setBlocked = (blocked) => browserItems().forEach((item) => {
    item.toggleAttribute('data-blocked', blocked);
    if (blocked) setAlert(item, false);
  });

  // One help Toast at a time; it stays until closed (it has a button)
  const showHelp = () => {
    if (helpToast?.isConnected) return;
    helpToast = window.Toast?.show({ context: 'info', icon: HELP[BROWSER].icon, title: 'Turn on browser notifications', description: HELP[BROWSER].text, actions: ['Got it'] });
  };

  // Browser notifications need the browser's permission
  const switchBrowser = async (item) => {
    if (item.hasAttribute('data-blocked')) return showHelp();
    if (item.getAttribute('aria-checked') === 'true') return setAlert(item, false);
    const permission = 'Notification' in window ? (Notification.permission === 'default' ? await Notification.requestPermission() : Notification.permission) : 'denied';
    if (permission === 'granted') return setAlert(item, true);
    if (permission === 'denied') {
      setBlocked(true);
      showHelp();
    } // 'default': the prompt was closed without a choice; it can ask again
  };

  // Already blocked on load, and allowed (or blocked) later in the browser's own settings
  if ('Notification' in window && Notification.permission === 'denied') setBlocked(true);
  navigator.permissions?.query({ name: 'notifications' }).then((status) => {
    status.addEventListener('change', () => {
      if (status.state === 'denied') return setBlocked(true);
      if (status.state !== 'granted') return setBlocked(false);
      const was = [...browserItems()].filter((item) => item.hasAttribute('data-blocked'));
      setBlocked(false);
      was.forEach((item) => setAlert(item, true));
      if (helpToast?.isConnected) window.Toast.dismiss(helpToast);
      if (was.length) window.Toast?.show({ context: 'success', title: 'Browser notifications on', description: 'You will get an alert for each new article.' });
    });
  });

  const unfollow = (button) => {
    const { menu, name } = parts(button);
    const alerts = [...menu.querySelectorAll('[role="menuitemcheckbox"]')];
    const was = alerts.map((item) => item.getAttribute('aria-checked'));
    alerts.forEach((item) => setAlert(item, false));
    setOpen(button, false);
    setFollowing(button, false);
    button.focus();
    const toast = window.Toast?.show({ title: `You unfollowed ${name}`, actions: ['Undo'] });
    toast?.querySelector('.toast__actions .btn').addEventListener('click', () => {
      setFollowing(button, true);
      alerts.forEach((item, i) => item.setAttribute('aria-checked', was[i]));
    });
  };

  document.addEventListener('click', (e) => {
    const button = e.target.closest('.article-page-columnist__follow');
    if (button) {
      const keyboard = e.detail === 0;
      if (!button.hasAttribute('data-following')) {
        button.classList.add('btn--loading');
        button.setAttribute('aria-busy', 'true');
        return setTimeout(() => {
          button.classList.remove('btn--loading');
          button.removeAttribute('aria-busy');
          setFollowing(button, true);
          setOpen(button, true, keyboard);
        }, LOADING);
      }
      return setOpen(button, parts(button).menu.hidden, keyboard);
    }

    const item = e.target.closest('.article-page-columnist__menu .dropdown-menu__item');
    if (item) {
      const menu = item.closest('.article-page-columnist__menu');
      const owner = document.querySelector(`[aria-controls="${menu.id}"]`);
      if (item.matches('.article-page-columnist__unfollow')) return unfollow(owner);
      if (item.dataset.alert === 'browser') return switchBrowser(item);
      return setAlert(item, item.getAttribute('aria-checked') !== 'true');
    }

    // Outside click
    document.querySelectorAll('.article-page-columnist__follow[aria-expanded="true"]').forEach((open) => {
      if (!parts(open).menu.contains(e.target)) setOpen(open, false);
    });
  });

  document.addEventListener('keydown', (e) => {
    const menu = e.target.closest?.('.article-page-columnist__menu');
    const button = menu ? document.querySelector(`[aria-controls="${menu.id}"]`) : e.target.closest?.('.article-page-columnist__follow[aria-expanded="true"]');
    if (!button || button.getAttribute('aria-expanded') !== 'true') return;
    if (e.key === 'Escape') {
      setOpen(button, false);
      button.focus();
    } else if (menu && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      e.preventDefault();
      const list = items(menu);
      const i = list.indexOf(e.target);
      list[(i + (e.key === 'ArrowDown' ? 1 : -1) + list.length) % list.length].focus();
    }
  });
})();
