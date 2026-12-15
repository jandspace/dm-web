# Share Sheet

Where to share the article: copy the link, email it, or pick a social platform. Opens from every Share button for the article.

Figma: Web UI Kit › Share sheet (1451:40241, one size for every breakpoint) · Share platform button (3128:4213: Default / Hover).
Code: `styles/scss/modules/_share-sheet.scss` · behaviour `scripts/modules/share-sheet.js` · demo `modules/share-sheet/`.

---

## 1. Which one opens

| Platform | Share opens |
|---|---|
| iOS, iPadOS, Android | The phone's own share dialog (`navigator.share`: title and URL; needs https) |
| Anything else (desktop, other platforms) | The Share Sheet, under the button |
| iOS / Android browser without a share dialog (some in-app browsers) | The Share Sheet |

Desktop Safari, Chrome and Edge have a share dialog too. It is not used: the sheet looks the same everywhere.

## 2. Use

```html
<button type="button" class="btn btn-secondary-neutral btn--sm" aria-label="Share" popovertarget="share-sheet">…</button>
<script src="scripts/modules/share-sheet.js" defer></script>
```

The button needs only `popovertarget="share-sheet"` (so a `<button>`, not a link). The script builds one sheet per page. Used by:

- Article Page Header: CTA row
- Article Page Footer: CTA row
- Article Card Media: the Share of a video in the article body (not in the gallery: see doc 05)
- Navigation: the article row of the Mweb masthead, and the Sticky Navbar

## 3. Design

| Part | Spec |
|---|---|
| Box | 392 wide, at most the window less 8 on each side. `background/neutral/lightest`, radius 8, Elevation 4 (closes on an outside click) |
| Title | H4 Bold, `sharing-general` 18, 8 between. Padding 20 · 16 · 8 |
| Close | Button SM icon only, Quaternary Neutral, `xmark-light`; 8 from the top and right |
| List | 4 columns, 16 padding; 8 between columns, 16 between rows. Items 84 wide, narrower on a small screen |
| Item | Button XL icon only (52, icon 20), Tertiary Neutral; label XSM Regular, 8 under it. Hover anywhere on the item: the circle turns `background/neutral/light` |
| Order | Copy link · Email · Facebook · X · WhatsApp · LinkedIn · Reddit · Messenger · Snapchat · Flipboard · Pinterest |

## 4. Placing

8 under the button, left edges in line, kept 16 inside the window (8 on mobile). No room below but room above: above the button. No room on either side: below, and the page scrolls to the rest. It follows the button on scroll and closes when the button leaves the screen.

## 5. Behaviour

- The button stays in its pressed state while the sheet is open (`aria-expanded="true"`, set by the script).
- Native popover: the button toggles it; an outside click, Esc and Close close it, and focus goes back to the button.
- Copy link: the icon turns to a tick and the label to "Copied" until the sheet closes.
- A platform opens in a new tab and the sheet closes.
- Shared: the canonical URL (`link[rel="canonical"]`, else the address) and the page title. Pinterest also takes `og:image`.

## 6. Notes

- **Messenger** needs the site's Facebook app id (`FACEBOOK_APP_ID` in the script, empty in the prototype): its link shows an error until then.
- Differences from Figma: "WhatsApp" (Figma "Whats App") and "Copy link" in sentence case.
- Share in User Comments, Factbox and Poll is not connected: they share something else than the article.
