# Breaking News Alerts

A toast-like alert that tells the reader major news has broken while they are on the page. It slides out from under the masthead, the whole alert links to the story, and it stays until the reader closes it. An on-site alert, not a push or email alert. One shows at a time.

Figma: Web UI Kit › Breaking News Alerts (`7442:509`: Breakpoint MD ≥768 / SM-XS <768) · position: Web Lab – Masthead & Navigation › Breaking Banner 202608 (file `kRlP43DFLUAhyni0SjpCYx`, `36951:226129`).
Code: `styles/scss/modules/_breaking-news-alerts.scss` · `scripts/modules/breaking-news-alerts.js` · demo `modules/breaking-news-alerts/`.

---

## 1. Structure

```html
<header class="masthead …">…</header>
<section class="breaking-news-alerts" aria-label="Breaking news" aria-live="polite">
  <div class="breaking-news-alerts__strip">
    <div class="toast breaking-news-alerts__toast" data-theme="light">
      <span class="badge badge--sm" data-theme="light"><span class="badge__label">Breaking <span class="breaking-news-alerts__news">news</span></span></span>
      <a class="h5 breaking-news-alerts__link" href="…">Headline</a>
      <button class="toast__close btn btn-quaternary-dark btn--icon-only" type="button" aria-label="Dismiss">
        <span class="icon icon--xmark-light" aria-hidden="true"></span>
      </button>
    </div>
  </div>
</section>
```

| Part | Class | Notes |
|---|---|---|
| Anchor | `section.breaking-news-alerts` | Straight after the masthead, in the same parent as the page content. Sticky, zero height: it leaves no gap in the page. Live region (`polite`) |
| Strip | `.breaking-news-alerts__strip` | Full width, 8px padding (MD+: 16px at the sides). Backdrop fades from `effect/translucent-light/deep` to clear. Takes no clicks |
| Toast | `.toast.breaking-news-alerts__toast` | The Toast component (padding, 12px corners, Elevation 4) on `background/editorial-highlight/base`. Badge and headline stacked, 8px apart. Theme Pinning: light |
| Badge | `.badge.badge--sm` | Editorial Badge SM, inverted: white, "Breaking" in `text/editorial-highlight/base`, "News" (`span.breaking-news-alerts__news`) in `text/editorial-feature/base` |
| Headline | `a.h5.breaking-news-alerts__link` | H5 Semibold, `text/neutral/lightest`. Stretched over the whole toast; hover: underline |
| Close | `.toast__close` | Button Quaternary Dark, icon only (40px), `ico-xmark-light` 16, top right, 80% opacity (hover / focus: 100%) |

## 2. Width

The main container less the page's 16px inset, so it lines up with the page content.

| | SM-XS | SM (container 720) | MD (960) | LG (996) | XL (1224) *(on hold)* |
|---|---|---|---|---|---|
| Max width | screen − 16 | 688 | 928 | 964 | 1192 |

## 3. Position

Always 8px below the lowest part of the header in view. It lies over the page (Navbar L2 included) and under the masthead, the nav panels and the Sticky Navbar.

| | Masthead in view | Masthead scrolled away |
|---|---|---|
| MD+ | Under the masthead | Under the Sticky Navbar (48px) |
| SM-XS | Under the masthead (96px) | Under the nav row (44px); back under the masthead when scrolling up reveals it |

## 4. Behaviour

- **Show:** `BreakingNewsAlerts.show({ headline, href })` — slides down from under the header (0.3s). No motion with reduced motion.
- **Hide:** the close button, or `BreakingNewsAlerts.hide()`. No auto-dismiss: the reader must be able to reach the link.
- **One at a time:** a newer story replaces the headline.

### Breaking News Alerts or Toast?

Toast: feedback on what the reader just did. Breaking News Alerts: news from the newsroom, with a story to open.

## 5. Figma notes

- **Headline line height** is 1.32 (compact); code uses narrow (1.2), as every heading does.
- **Badge fill** is bound to `text/neutral/white`; code uses `background/neutral/white`.
- **Inner shadow:** "Toast item" carries a raw drop shadow (0 0 16, 20%) on top of Elevation Lv-4. Left out, as in Toast.
- **Right padding** is 32 at both breakpoints; code keeps the Toast's 40 from MD (the close is 40px wide).
- The **dark / blue alternatives** beside the main frames in the Lab file are not built.
