// ── Share Sheet — behaviour ───────────────────────────────────────────────────
// Prototype script for styles/scss/modules/_share-sheet.scss.
//
//   <button popovertarget="share-sheet">   every Share button for the page
//
// iOS, iPadOS, Android   the phone's own share dialog (navigator.share; https only)
// anything else          the Share Sheet: built once, placed under the button. Also
//                        on a phone whose browser has no share dialog (some in-app ones)
//
// The button toggles the sheet, an outside click and Esc close it (native
// popover). This script places it: 8px under the button, or above it when
// only that side has room (neither: below, scroll the page for the rest).
// It follows the button on scroll and closes when the button goes.

(() => {
  const FACEBOOK_APP_ID = ''; // Messenger needs the site's own id
  const GAP = 8;

  const url = document.querySelector('link[rel="canonical"]')?.href || location.href.split('#')[0];
  const { title } = document;
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const image = encodeURIComponent(document.querySelector('meta[property="og:image"]')?.content || '');

  const PLATFORMS = [
    ['Email', 'sn-email-arrow', `mailto:?subject=${t}&body=${u}`],
    ['Facebook', 'sn-facebook', `https://www.facebook.com/sharer/sharer.php?u=${u}`],
    ['X', 'sn-x', `https://x.com/intent/post?text=${t}&url=${u}`],
    ['WhatsApp', 'sn-whatsapp', `https://wa.me/?text=${t}%20${u}`],
    ['LinkedIn', 'sn-linkedin', `https://www.linkedin.com/sharing/share-offsite/?url=${u}`],
    ['Reddit', 'sn-reddit', `https://www.reddit.com/submit?title=${t}&url=${u}`],
    ['Messenger', 'sn-facebook-messenger', `https://www.facebook.com/dialog/send?app_id=${FACEBOOK_APP_ID}&link=${u}&redirect_uri=${u}`],
    ['Snapchat', 'sn-snapchat', `https://www.snapchat.com/share?link=${u}`],
    ['Flipboard', 'sn-flipboard', `https://share.flipboard.com/bookmarklet/popout?v=2&title=${t}&url=${u}`],
    ['Pinterest', 'sn-pinterest', `https://www.pinterest.com/pin/create/button/?url=${u}&media=${image}&description=${t}`],
  ];

  const circle = (icon) =>
    `<span class="btn btn-tertiary-neutral btn--xl btn--icon-only"><span class="icon icon--${icon}" aria-hidden="true"></span></span>`;

  const sheet = document.createElement('div');
  sheet.className = 'share-sheet';
  sheet.id = 'share-sheet';
  sheet.popover = 'auto';
  sheet.setAttribute('role', 'dialog');
  sheet.setAttribute('aria-labelledby', 'share-sheet-title');
  sheet.innerHTML = `
    <h2 class="h4 share-sheet__title" id="share-sheet-title"><span class="icon icon--sharing-general" aria-hidden="true"></span>Share</h2>
    <button type="button" class="btn btn-quaternary-neutral btn--sm btn--icon-only share-sheet__close" popovertarget="share-sheet" popovertargetaction="hide" aria-label="Close"><span class="icon icon--xmark-light" aria-hidden="true"></span></button>
    <div class="share-sheet__list">
      <button type="button" class="label-xsm share-sheet__item">${circle('two-rectangles')}<span aria-live="polite">Copy link</span></button>
      ${PLATFORMS.map(([name, icon, href]) => `<a class="label-xsm share-sheet__item" href="${href}" target="_blank" rel="noopener">${circle(icon)}${name}</a>`).join('\n      ')}
    </div>`;
  document.body.append(sheet);

  // ── Place ─────────────────────────────────────────────────────────────────

  let trigger;

  const place = () => {
    if (!trigger.checkVisibility({ visibilityProperty: true })) return sheet.hidePopover(); // the Mweb row gave its place back to the channels
    const button = trigger.getBoundingClientRect();
    const { clientWidth, clientHeight } = document.documentElement;
    const { offsetWidth: w, offsetHeight: h } = sheet;
    const edge = Math.min(16, (clientWidth - w) / 2);
    const below = button.bottom + GAP;
    const above = button.top - GAP - h;
    const y = below + h > clientHeight && above >= 0 ? above : below;
    sheet.style.setProperty('--x', `${Math.max(edge, Math.min(button.left, clientWidth - edge - w))}px`);
    sheet.style.setProperty('--y', `${y}px`);
  };

  const gone = new IntersectionObserver((entries) => {
    if (!entries.at(-1).isIntersecting) sheet.hidePopover();
  });

  const [copyCircle, copyLabel] = sheet.querySelector('button.share-sheet__item').children;
  const setCopied = (copied) => {
    copyCircle.firstElementChild.className = `icon icon--${copied ? 'tick' : 'two-rectangles'}`;
    copyLabel.textContent = copied ? 'Copied' : 'Copy link';
  };

  sheet.addEventListener('beforetoggle', ({ newState }) => {
    const open = newState === 'open';
    const listen = open ? 'addEventListener' : 'removeEventListener';
    window[listen]('scroll', place, { passive: true });
    window[listen]('resize', place);
    gone.disconnect();
    trigger.setAttribute('aria-expanded', String(open)); // stays pressed while open
    if (!open) return;
    setCopied(false);
    gone.observe(trigger);
    requestAnimationFrame(place); // before its first frame
  });

  // ── Open, copy, share ─────────────────────────────────────────────────────

  // iPadOS calls itself a Mac, so a Mac with touch is an iPad
  const { userAgent: ua, maxTouchPoints } = navigator;
  const phone = /android|iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && maxTouchPoints > 1);

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[popovertarget="share-sheet"]');
    if (!button || sheet.contains(button)) return;
    trigger?.setAttribute('aria-expanded', 'false');
    trigger = button;
    if (!phone || !navigator.share) return; // the button opens the sheet
    event.preventDefault();
    navigator.share({ title, url }).catch(() => {}); // closed without sharing
  });

  sheet.addEventListener('click', ({ target }) => {
    const item = target.closest('.share-sheet__item');
    if (item?.href) sheet.hidePopover();
    else if (item) navigator.clipboard?.writeText(url).then(() => setCopied(true), () => {});
  });
})();
