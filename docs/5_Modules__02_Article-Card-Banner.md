# Article Card — Banner Story

The Banner Story is the full-width top story of a section front: the **Lead Story** (editorial artwork, headline and comments on a black panel), optionally followed by **Secondary Stories** — follow-ups and related stories — on the same black. It comes in **1, 4 or 7 stories**: the Lead Story always first, then 0, 3 or 6 Secondary Stories. Two themes: **Black** (default) and **White** (§2-B). It is a **block**, not an Article Card type, so it lives in its own component and folder.

Figma: Web UI Kit › Article Card - Banner (`8138:232841`)

---

## 1. Anatomy

| Element | Description |
|---|---|
| **Shell** (`.article-card-banner`) | `color/background/neutral/lightest` surface with a 1px bottom keyline, inset 16px — `color/border/translucent-dark/pale` (Divider; White theme: `translucent-dark/moderate`, §2-B) |
| **Panel** (`__panel`) | The Lead Story — `color/background/neutral/black` (Black theme). No keyline between it and the Secondary Stories |
| **Media** (`__media`) | `<picture>` — editorial artwork, art-directed per breakpoint (§3); or an animated preview (§3, Animated preview) |
| **Headline** (`__headline`) | H2, centred, `color/text/neutral/lightest`. Holds the article link |
| **Metadata** (`__metadata`) | Article Card Metadata, Comment Only, centred (§4) |

```html
<article class="article-card-banner">   <!-- white surface: 16px inset from MD (16px below at SM / XS), bottom keyline -->
  <div class="article-card-banner__panel">
    <picture class="article-card-banner__media">
      <source media="(min-width: 768px)" srcset="banner-wide.jpg" />
      <img src="banner-xs.jpg" alt="Tiger maul victim" />
    </picture>
    <div class="article-card-banner__content">
      <h3 class="article-card-banner__headline">
        <a class="article-card-banner__link" href="…">Headline</a>
      </h3>
      <div class="article-card-banner__metadata article-card-metadata">
        <a class="article-card-metadata__comments" href="…">…2.1k<span class="article-card-metadata__comments-word">comments</span></a>
      </div>
    </div>
  </div>
  <ul class="article-card-banner__related">            <!-- Secondary Stories: 3 or 6 -->
    <li class="article-card-banner__related-item">
      <img class="article-card-banner__related-media" src="thumb.jpg" alt="" />   <!-- optional -->
      <h3 class="article-card-banner__related-headline">
        <a class="article-card-banner__related-link" href="…">Headline</a>
      </h3>
    </li>
    …
  </ul>
</article>
```

The banner sits in the page `.container` (SM 720 · MD 960 · LG 996 · XL 1224 on hold; full width below 640).

---

## 2. Layout by Breakpoint

Unlike the Article Card, **SM and XS are separate layouts**: SM (≥640) targets phones in landscape, XS (<640) phones in portrait.

| Breakpoint | Layout | Media ratio | Panel inset | Content padding | Headline |
|---|---|---|---|---|---|
| **XS** <640 | Stacked, full bleed | 360:336 | — | 8 · 16 · 16 | H2 (22) |
| **SM** ≥640 | Media left (50%), text right, vertically centred | 360:336 | — | 16 | H2 (22) |
| **MD** ≥768 | Stacked | 964:544 | 16 | 8 · 16 · 16 | H2 (24) |
| **LG** ≥1024 | Stacked | 964:544 | 16 | 8 · 16 · 16 | H2 (28) |
| **XL** ≥1580 *(on hold)* | Stacked | 964:544 | 16 | 8 · 16 · 16 | H2 (28) |

- Headline: `typography/font-size/h2` (sizes follow the token), semibold, line-height narrow.
- Content: headline and metadata 8px apart.
- **With Secondary Stories:** no content padding under the comments — the first story's own 16px top padding is the gap (16 in all). SM keeps it, because the text is centred beside the image there.

---

## 2-A. Secondary Stories

| | XS <640 | SM ≥640 · MD ≥768 | LG ≥1024 | XL ≥1580 *(on hold)* |
|---|---|---|---|---|
| Columns | 1 | 3 | 3 | 3 |
| Thumbnail (4:3, 4px corners) | 102×76 | 96×72 | 96×72 | 120×90 |
| Thumbnail + headline | side by side | **thumbnail floats left, the headline wraps around it** and then runs full width | side by side | side by side |
| List padding (sides) | — | 16 | 16 | 16 |
| Column gap | — | 16 | 32 | 32 |
| Story padding | 16 | 16 top and bottom only | 16 top and bottom only | 16 top and bottom only |

- **Story:** headline H6 (14 at every breakpoint) Semibold, line-height narrow, `color/text/neutral/lightest`; 12px between thumbnail and headline. The thumbnail is optional — the first row has one in Figma, the second is text only.
- **SM / MD wrap:** Figma draws the thumbnail and the text as two columns (it cannot wrap text round an image), which leaves 3-word lines in the narrow columns. In code the thumbnail floats, so the headline uses the full column width below it.
- **Keylines** (`translucent-light/subtle`): XS — between stories, inset 16 (aligned with the text); SM+ — under the first row only, the width of the story. None on the last row.
- **Link:** one per story, on the headline, stretched over the story. **Hover** (MD+, pointer): the Article Card hover surface (`article-card.hover-surface` mixin) zooms in behind the story, 8px corners — on the black panel `background/neutral/white` at 10%. From SM the story has no side padding, so the surface reaches 8px past the text (inset 8 top and bottom, −8 at the sides). Keyboard focus: 2px `home-blue/base` outline (4px outside the story from SM).

---

## 2-B. White theme

`.article-card-banner--white` — same layout, no black panel: the stories sit straight on the white surface.

| | Black (default) | White |
|---|---|---|
| Panel / Secondary background | `background/neutral/black` | none (the shell's `lightest`) |
| Headlines | `text/neutral/lightest` | `text/neutral/darker` |
| Comments | light (§4) | Article Card Metadata defaults (`interaction-primary`) |
| Secondary keylines | `border/translucent-light/subtle` | `border/translucent-dark/pale` |
| Secondary hover | white at 10% | Article Card default (black at 4%) |
| White inset under the last story | 16 | none — the bottom keyline follows the last story |
| Secondary side padding (MD+) | 16 | none — lines up with the artwork (SM keeps 16: the shell has no inset there) |
| Bottom keyline | `translucent-dark/pale` | **`translucent-dark/moderate`** |

> **Bottom keyline, by request:** with no black panel, nothing marks the top story off from the page, so design asked for a stronger keyline here. It is the only keyline in the library that is not the Divider's `translucent-dark/pale` (decided 2026-12-03).

## 3. Artwork

- **The banner title is part of the image** (e.g. "TIGER MAUL VICTIM"), not live text — the slab display face stays in the artwork, so no display font ships with the page.
- **Two artworks**, swapped with `<picture>` — SM and XS share one (both 360:336):

| Source | Used at | Note |
|---|---|---|
| Wide | MD+ (`min-width: 768px`) | 964:544, title included |
| Small | SM and XS, below 768 (`<img>` fallback) | 360:336, title included — at SM it sits beside the text |

- **`alt` carries the title text** of the artwork, so screen readers get what sighted users read in the image. The CMS supplies it per story.
- Artwork is a photo — **JPEG**.
- **Per theme:** the title is set in the artwork on the theme's colour — white title on black (Black), black title on white (White) — so each theme has its own pair of artworks. The CSS does not swap them; the page (CMS) supplies the pair for the theme.

### Animated preview

The artwork can be an **animated preview** instead (Article Card Media › Preview — muted, loops while on screen, still with *Reduce motion*). Like the artwork, the title is part of the video, so there are **two videos**, one per artwork, at the same ratios:

| Video | Shows at | Poster |
|---|---|---|
| `__preview--wide` | MD+ | the wide artwork |
| `__preview--xs` | SM and XS | the small artwork |

```html
<div class="article-card-banner__media" role="img" aria-label="TIGER MAUL VICTIM">
  <video class="article-card-banner__preview--wide" src="…-wide.mp4" poster="…-wide.jpg" data-preview muted loop playsinline preload="none" aria-hidden="true"></video>
  <video class="article-card-banner__preview--xs" src="…-xs.mp4" poster="…-xs.jpg" data-preview muted loop playsinline preload="none" aria-hidden="true"></video>
</div>
```

- CSS shows one video per breakpoint; the hidden one never plays (the preview script plays a video only while it is on screen).
- The title text moves from the image `alt` to the box (`role="img"` + `aria-label`); the videos are decorative.
- Behaviour: `scripts/modules/article-card-media.js`. Demo: Media › Preview on `modules/article-card-banner/`.

---

## 4. Metadata

Article Card Metadata, Comment Only, centred. Black theme: light on the black panel (White theme: the Article Card Metadata defaults):

- Comment link: `color/text/neutral/lightest`, icon `color/icon/neutral/lightest`, label-xxsm semibold ("2.1k comments").
- Hover line (Article Card §5-C) in `color/effect/translucent-light/deep`.
- Sits above the stretched article link (`z-index: 1`), so it keeps its own target.

---

## 5. Interaction

- **One link per banner**, on the headline: `<a class="article-card-banner__link">`. Its `::after` stretches over the whole **panel**.
- **Hover** (pointer anywhere in the panel but the comments, or keyboard focus): the headline text's **underline fades in** (1px, 4px below the text, `text-decoration-color` transparent → text colour, 0.2s; no transition with *Reduce motion*) — nothing else changes (no image dim, no hover surface, text keeps its colour). Both themes. Decided 2026-12-03: the earlier image dim looked awkward, on Black and White alike.
- **Keyboard focus:** underline, plus a 2px `color/border/home-blue/base` outline on the panel.
- Secondary Stories keep the Article Card hover surface (§2-A).

---

## 6. Files

| | Path |
|---|---|
| Component | `styles/scss/modules/_article-card-banner.scss` |
| Demo | `modules/article-card-banner/index.html` (Viewport: Live · LG ≥1024 · MD ≥768 · SM ≥640 · XS <640, XL ≥1580 hidden while on hold — buttons name the breakpoint; the preview width shows in the status · Stories: 1 (default) · 4 · 7 · Media · Theme: Black (default) · White) · `viewports.html` (every count at every breakpoint; Theme switches every frame) |
| Artwork (demo) | Black: `assets/images/article-card-banner-wide.jpg`, `-xs.jpg` (SM + XS) · White: `article-card-banner-white-wide.jpg`, `-white-xs.jpg` — exported from Figma 2026-12-03 (wide 2384 × 1346; XS 390 × 364, 1x only). The demo swaps in the White pair with `?theme=white` |
| Preview videos (demo) | `article-card-banner-preview-wide.mp4`, `-xs.mp4` — Black artwork only (older title) |
