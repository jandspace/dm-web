# Article Page Gallery

The article's images and videos, full screen over the page. A click on an image in the article, or on the gallery count on the lead image (Article Page Header), opens it at that item. After the last item: Popular gallery and Next gallery. Article page only, so it carries the `article-page-` prefix.

Figma: Web UI Kit › Article Page - Media Gallery (`9964:135193`). Video: Article Card Media - Video (`5279:13909`).
Code: `styles/scss/modules/_article-page-gallery.scss` · script `scripts/modules/article-page-gallery.js` · demo `modules/article-page-gallery/`.

---

## 1. Structure

```html
<dialog class="article-page-gallery" id="gallery-1" aria-label="Gallery" tabindex="-1" data-theme="light">
  <p class="article-page-gallery__counter label-md" aria-live="polite">1 of 7</p>
  <button type="button" class="article-page-gallery__close btn btn-tertiary-light btn--xl btn--icon-only" aria-label="Close gallery"><span class="icon icon--xmark-light" aria-hidden="true"></span></button>
  <div class="article-page-gallery__carousel carousel carousel--slide">
    <div class="carousel__track">
      <figure class="article-page-gallery__slide">
        <img class="article-page-gallery__media" style="--gallery-ratio: 1024 / 768" src="…" alt="…" width="1024" height="768" />
        <figcaption class="article-page-gallery__caption text-md">…</figcaption>
      </figure>
      <figure class="article-page-gallery__slide">
        <div class="article-page-gallery__media article-card-player" style="--gallery-ratio: 2 / 3" data-theme="light">…</div>
        <figcaption class="article-page-gallery__caption text-md">…</figcaption>
      </figure>
      <section class="article-page-gallery__slide article-page-gallery__end" data-theme="dark" aria-labelledby="…">…</section>
    </div>
    <div class="carousel__nav carousel__nav--prev">…</div>
    <div class="carousel__nav carousel__nav--next">…</div>
  </div>
</dialog>

<!-- Openers: anything with data-gallery; data-gallery-index (0-based) picks the start -->
<button type="button" class="btn btn-tertiary-light btn--rect article-page-header__gallery" data-gallery="gallery-1" aria-label="Open gallery, 7 items">…7</button>
```

| Part | Class | Notes |
|---|---|---|
| Dialog | `dialog.article-page-gallery` | Native `<dialog>` (`showModal()`): Esc, focus trap, top layer. Full screen, no box. **Theme Pinned** light |
| Scrim | `::backdrop` | `color/effect/translucent-dark/thick` + 16px backdrop blur (the page shows through, blurred) |
| Counter | `__counter` | "n of total", label-md Semibold, `color/text/neutral/grey-light`. Top centre, level with the close button. Total leaves out the end slide. Hidden on the end slide |
| Close | `__close` | Button Tertiary Light, XL (52), icon only, `xmark-light`. 16px from the top and right |
| Carousel | `__carousel.carousel.carousel--slide` | Carousel component — **arrows, swipe and stepping only** (§ 3) |
| Slide | `__slide` | One item: media + caption, centred in the screen |
| Media | `__media` | `<img>`, or the Article Card Media video player (§ 4). `--gallery-ratio` from the file (§ 2). 4px corners, Elevation 5 |
| Caption | `__caption.text-md` | Body 16, `color/text/neutral/lightest`, centred, 16px side padding, 8px under the media. At most 664 wide (632 of text): the article column at LG, so lines run as long as in the body text, not across a 1280 picture |
| End slide | `__end` | Popular gallery (§ 5) |

## 2. Media box

The hardest part: the media is as large as it can be, but media + caption never leave the screen and never run under the counter.

| | Value |
|---|---|
| Top | 88px: 32 + the Figma "Empty field" 48 + 8. The header (close 52 + 16 × 2 = 84) stays clear |
| Bottom | 32px |
| Sides | SM-XS 0 (full bleed, arrows over the media, as Figma) · MD 32 · LG 64 (8 + arrow 40 + 16: clear of the arrows) |
| Max | **1280 × 1280** (media); caption at most 664 wide |

Inside that area the media and caption are centred as one block. The media fills as much of it as it can, **larger than its file too** (a small file is scaled up and may look soft), up to 1280 × 1280. The caption keeps its height; the media gives up height to it and keeps its ratio.

One rule for image and video: `--gallery-ratio` (width / height) on the media, written by the CMS from the file size (`style="--gallery-ratio: 1024 / 768"`; the video player defaults to 16:9, Portrait 2:3).

- Height starts at the smaller of 1280 and the width (slide width, at most 1280) over the ratio.
- It then shrinks to what the caption leaves (flex shrink).
- `aspect-ratio` gives the width.

Checked (media size): 1366 × 768 → 4:3 image 784 × 588 · 2200 × 1700 → 4:3 image 1280 × 960, 2:3 image 853 × 1280, 16:9 video 1280 × 720.

## 3. Carousel — arrows only

The gallery borrows the Carousel's arrows (Carousel Nav, at the screen edges), swipe and 600ms step. It is an exception to the Slide rules:

- **No dots, any number of items.** The counter says where the reader is.
- No autoplay.
- ← / → move as the arrows do (except while the video seek bar has focus).

## 4. Video

The Article Card Media video player (`.article-card-player`, `docs/5_Modules__05_Article-Card-Media.md` § 2) as it is: play + duration, then Full screen · Sound · Share and the inline progress bar. Full screen stays (decided 2026-12-08). A playing video pauses when it leaves the screen (the player's own rule) and when the gallery closes.

## 5. End slide — Popular gallery

After the last item. **Theme Pinned dark** (`data-theme="dark"`), so the cards and headers take their dark look.

| Part | Notes |
|---|---|
| Title | Section Header, not linked, icon `photos-three` + "Popular gallery" |
| Gallery cards × 3 | Article Card (headline H5, no keyline). Media: `__preview` — lead image across, two thumbs and the count below (5:3 each, 2px gap, 4px corners). Count: Button Tertiary Light, `photos-three` 20 + number, Theme Pinned light (it sits with the pictures) |
| Next gallery | Section Header SM, linked ("Next gallery →") + Article Card SM: Left Thumb |
| Card surface | 8px corners, `color/background/shade/pale` (§ 6) |
| Layout | Below LG: one column, **Next gallery first**, 8px gap. LG: three columns, 16px gap, Next gallery under the third card. 1024 max |

Taller than the screen (SM-XS), the slide scrolls up and down.

## 6. Notes / open points

- **Card surface token:** Figma uses `effect/translucent-dark/subtle` (black 20%). Inside the dark-pinned end slide that token turns white 20%, so `background/shade/pale` (black 20% in dark) draws the same colour.
- **Counter on the end slide:** hidden, as the desktop frame. The SM-XS end frame still shows "1 of 7", which looks like a leftover. To confirm.
- **Side padding at LG (64):** Figma's desktop frame shows the media at 1024 max with 171px on each side. With the 1280 max, 64px keeps the arrows off the media.
- **Open animation** (the image growing from its place in the article): not built yet.
- **Article body template:** not in the library yet. The demo page opens the gallery from one button (Open Gallery) and shows it open at each breakpoint (image, video, end slide).
