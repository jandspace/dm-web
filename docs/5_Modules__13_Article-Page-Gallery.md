# Article Page Gallery

The article's images and videos, full screen over the page. A click on an image in the article, the lead photo included (Article Page Header), opens it at that item. After the last item: Popular gallery and Next gallery. Article page only, so it carries the `article-page-` prefix.

Figma: Web UI Kit › Article Page - Media Gallery (`9964:135193`; zoom tool and thumbnail chevron: `10361:156291`). Video: Article Card Media - Video (`5279:13909`).
Code: `styles/scss/modules/_article-page-gallery.scss` · script `scripts/modules/article-page-gallery.js` · demo `modules/article-page-gallery/`.

---

## 1. Structure

```html
<dialog class="article-page-gallery" id="gallery-1" aria-label="Gallery" tabindex="-1" data-theme="light">
  <button type="button" class="article-page-gallery__counter btn btn-quaternary-dark btn--lg" title="Thumbnails" aria-expanded="true" aria-controls="gallery-1-thumbs"><span aria-live="polite">1 of 7</span><span class="icon icon--chevron-down" aria-hidden="true"></span></button>
  <div class="article-page-gallery__zoom" role="group" aria-label="Zoom">
    <button type="button" class="btn btn-quaternary-dark btn--icon-only" data-zoom="in" aria-label="Zoom in"><span class="icon icon--magnifier-plus" aria-hidden="true"></span></button>
    <button type="button" class="btn btn-quaternary-dark btn--icon-only" data-zoom="out" aria-label="Zoom out"><span class="icon icon--magnifier-minus" aria-hidden="true"></span></button>
    <button type="button" class="btn btn-quaternary-dark btn--icon-only" data-zoom="reset" aria-label="Actual size" disabled><span class="icon icon--square-dashed" aria-hidden="true"></span></button>
  </div>
  <button type="button" class="article-page-gallery__close btn btn-tertiary-light btn--xl btn--icon-only" aria-label="Close gallery"><span class="icon icon--xmark-light" aria-hidden="true"></span></button>
  <div class="article-page-gallery__carousel carousel carousel--slide">
    <div class="carousel__track">
      <figure class="article-page-gallery__slide">
        <img loading="lazy" class="article-page-gallery__media" style="--gallery-ratio: 1024 / 768" src="…" alt="…" width="1024" height="768" />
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
  <div class="article-page-gallery__thumbs" id="gallery-1-thumbs">
    <button type="button" aria-label="Go to image 1 of 7"><img loading="lazy" src="…" alt="" width="64" height="64" /></button>
    <button type="button" aria-label="Go to video 2 of 7"><img loading="lazy" src="…" alt="" width="64" height="64" /><span class="video-play" aria-hidden="true"><span class="icon icon--media-play"></span></span></button>
    …
    <button type="button" class="btn btn-quaternary-dark btn--sm btn--icon-only article-page-gallery__hide" aria-label="Hide thumbnails" aria-controls="gallery-1-thumbs"><span class="icon icon--chevron-down" aria-hidden="true"></span></button>
  </div>
</dialog>

<!-- Openers: anything with data-gallery; data-gallery-index (0-based) picks the start -->
<button type="button" class="media media--large" data-gallery="gallery-1" data-gallery-index="0" aria-label="Open gallery at image 1 of 7"><img … /></button>
```

| Part | Class | Notes |
|---|---|---|
| Dialog | `dialog.article-page-gallery` | Native `<dialog>` (`showModal()`): Esc, focus trap, top layer. Full screen, no box. **Theme Pinned** light |
| Scrim | `::backdrop` | `color/effect/translucent-dark/thick` + 16px backdrop blur (the page shows through, blurred) |
| Counter | `__counter.btn` | "n of total" + chevron. Button Quaternary Dark, LG (46, label 18). Shows and hides the thumbnails; the chevron points up while they show. Top centre, level with the close button. Total leaves out the end slide. Hidden on the end slide |
| Zoom | `__zoom` | Floating pill under the counter (§ 5a) |
| Close | `__close` | Button Tertiary Light, XL (52), icon only, `xmark-light`. 16px from the top and right |
| Carousel | `__carousel.carousel.carousel--slide` | Carousel component — **arrows, swipe and stepping only** (§ 3) |
| Slide | `__slide` | One item: media + caption, centred in the screen |
| Media | `__media` | `<img>`, or the Article Card Media video player (§ 4). `--gallery-ratio` from the file (§ 2). Square corners, Elevation 5 |
| Thumbnails | `__thumbs` | One button per item along the bottom (§ 5) |
| Caption | `__caption.text-md` | Body 16, `color/text/neutral/lightest`, centred, 16px side padding, 8px under the media. At most 664 wide (632 of text): the article column at LG, so lines run as long as in the body text, not across a 1280 picture |
| End slide | `__end` | Popular gallery (§ 6) |

## 2. Media box

The hardest part: the media is as large as it can be, but media + caption never leave the screen and never run under the counter.

| | Value |
|---|---|
| Top | 88px: 32 + the Figma "Empty field" 48 + 8. The header (close 52 + 16 × 2 = 84) stays clear |
| Bottom | 32px, or 112px while the thumbnails show (the row's height) |
| Sides | SM-XS 0 (full bleed, no arrows) · MD 32 · LG 64 (8 + arrow 40 + 16: clear of the arrows) |
| Phones | SM-XS and a phone on its side: the media **always runs the full width**, at most 640. A picture taller than the screen scrolls up and down; the rules below are for MD and up |
| Max | **1280 × 1280** (media); caption at most 664 wide |

The media and caption are centred on the screen as one block; when the block is too tall for that, it moves up or down until it touches the top or bottom above. So on a phone a landscape picture stays where it is when the thumbnails show or hide. The media fills as much of it as it can, **larger than its file too** (a small file is scaled up and may look soft), up to 1280 × 1280. The caption keeps its height; the media gives up height to it and keeps its ratio.

One rule for image and video: `--gallery-ratio` (width / height) on the media, written by the CMS from the file size (`style="--gallery-ratio: 1024 / 768"`; the video player defaults to 16:9, Portrait 2:3).

- Height starts at the smaller of 1280 and the width (slide width, at most 1280) over the ratio.
- It then shrinks to what the caption leaves (flex shrink).
- `aspect-ratio` gives the width.

Checked (media size): 1366 × 768 → 4:3 image 784 × 588 · 2200 × 1700 → 4:3 image 1280 × 960, 2:3 image 853 × 1280, 16:9 video 1280 × 720.

## 3. Carousel — arrows only

The gallery borrows the Carousel's arrows (Carousel Nav, at the screen edges, MD and up), swipe and 600ms step. SM-XS has no arrows: swipe or the thumbnails. It is an exception to the Slide rules:

- **No dots, any number of items.** The counter says where the reader is.
- No autoplay.
- ← / → move as the arrows do (except while the video seek bar has focus).

## 4. Video

The Article Card Media video player (`.article-card-player`, `docs/5_Modules__05_Article-Card-Media.md` § 2) as it is: play + duration, then Full screen · Sound · Share and the inline progress bar. Full screen stays (decided 2026-12-08). A playing video pauses when it leaves the screen (the player's own rule) and when the gallery closes.

## 5. Thumbnails

Shown when the gallery opens. The counter hides them, for a larger picture, and shows them again; the choice stays until the reader leaves the page.

| | Value |
|---|---|
| Row | 112 high, full width, 16 padding, 8 gap, centred. Too many to fit: it scrolls sideways |
| Thumbnail | SM-XS 80 × 80 · MD and up 64 × 64. Cropped to fill, square corners (Figma) |
| Item in view | 80 × 80 at every breakpoint, with a 2px `color/border/neutral/lightest` ring (`aria-current`), kept in the middle of the row |
| Video | Its poster image with a play button (Video Player play, XS) |

Hide: also the chevron at the row's end (Button Quaternary Dark SM, icon only, `chevron-down`, 8 after the last thumbnail). It goes with the row, so the counter brings it back.

Show and hide: the row slides up from the bottom edge and back down (250ms) while the picture makes room and the chevron turns. Reduced motion: instant.

A click jumps to the item, without the arrows' glide. Hidden on the end slide, like the counter.

Files: small square crops of their own (160 × 160, about 4 KB). Not the gallery's files: the row would download every picture at once.

## 5a. Zoom

Images only: hidden on a video and on the end slide.

| | Value |
|---|---|
| Tool | Pill under the counter, centred, 92 from the top (8 under the 84 header). `color/effect/translucent-dark/deep` + 4px blur, 2px gap. Three Button Quaternary Dark, icon only: `magnifier-plus` · `magnifier-minus` · `square-dashed` (back to 100%) |
| Steps | 50 · 75 · **100** · 125 · 150% of the fitted size. Each step glides (250ms, ease); the point in the middle of the screen stays there. Another item, resize, close: instant. A button at its end fades to the Button's disabled look (20%), as Figma's dimmed zoom-in |
| What grows | The media only. The caption, the counter and every label keep their size. The caption stays centred on the screen while the picture scrolls sideways (sticky) |
| Larger than the screen | The slide scrolls; a mouse drag pans the picture, touch scrolls it |
| Swipe | Locked while zoomed, so a finger pans the picture instead of turning to the next item. Arrows, ← / → and the thumbnails still turn (and go back to 100%) |
| Back to 100% | Another item, a window resize, close |
| Fade | No mouse movement for 2s: fades out (250ms). Any movement: shows at once. Stays while one of its buttons has focus. Reduced motion: no fade, and the steps change at once |

## 6. End slide — Popular gallery

After the last item. **Theme Pinned dark** (`data-theme="dark"`), so the cards and headers take their dark look.

| Part | Notes |
|---|---|
| Title | Section Header, not linked, icon `photos-three` + "Popular gallery" |
| Gallery cards × 3 | Article Card (headline H5, no keyline). Media: `__preview` — lead image across, two thumbs and the count below (5:3 each, 2px gap, 4px corners). Count: Button Tertiary Light, `photos-three` 20 + number, Theme Pinned light (it sits with the pictures) |
| Next gallery | Section Header SM, linked ("Next gallery →") + Article Card SM: Left Thumb |
| Card surface | 8px corners, `color/background/shade/pale` (§ 9) |
| Layout | Below LG: one column, **Next gallery first**, 8px gap. LG: three columns, 16px gap, Next gallery under the third card. 1024 max |

Taller than the screen (SM-XS), the slide scrolls up and down.

## 7. Open and close

A photo in the article grows into its place in the gallery (300ms); the scrim, counter, buttons and caption fade in meanwhile (250ms). Close button and Esc play it back to the article. View Transitions API: no extra markup.

| Case | Motion |
|---|---|
| Photo cropped in the article (two or three in a row) | Opens up from its crop, and closes back to it |
| Closing on an item with no photo on screen in the article, or on the end slide | Fade only |
| Opened from a button without a photo (Open Gallery in the demo) | Fade only |
| Reduced motion, or a browser without View Transitions | Instant |

## 8. Image loading

Every `<img>` in the gallery, the end slide's cards included, has `loading="lazy"`, so a reader who never opens the gallery downloads none of them.

1. On open: the item clicked.
2. Once it is in: two items on each side (`PRELOAD` in the script; same as lightGallery's default). Each step does the same from the new item.

Videos keep `preload="none"`. The lead photo in the article is not lazy: it is the first thing the reader waits for.

## 9. Notes / open points

- **Thumbnails, not in Figma:** the video thumbnail and the end slide. Decided 2026-12-14, with the first state (shown).
- **Phone on its side with thumbnails showing:** the picture now runs the full width (at most 640) and scrolls, so the row covers its lower part. To decide: hide the row there by default.
- **Mouse drag (demo only):** the scaffolding drag-swipe (`scripts/scaffolding/demo-drag-swipe.js`) drags the gallery at SM-XS only, where it stands in for the finger: sideways turns the page, up and down scrolls a tall picture and its caption. MD and up it turns with the arrows and keys only (2026-12-15).
- **Slide scroll:** up and down only (`overflow: hidden auto`), so a sideways swipe always reaches the carousel.
- **Zoom on phones:** the tool shows on touch too (a tap wakes it), next to the browser's own pinch zoom. To decide whether phones need it.
- **Zoom, not in Figma:** how a zoomed picture moves (scroll and drag) and the fade timing (250ms). Trial, 2026-12-15.
- **Card surface token:** Figma uses `effect/translucent-dark/subtle` (black 20%). Inside the dark-pinned end slide that token turns white 20%, so `background/shade/pale` (black 20% in dark) draws the same colour.
- **Counter on the end slide:** hidden, as the desktop frame. The SM-XS end frame still shows "1 of 7", which looks like a leftover. To confirm.
- **Side padding at LG (64):** Figma's desktop frame shows the media at 1024 max with 171px on each side. With the 1280 max, 64px keeps the arrows off the media.
- **Open and close animation:** a trial (2026-12-14), not in Figma. See § 7.
- **Photos with a smaller file in the article:** if the gallery uses a larger file, it would grow as an empty box until that file is in. In production, show the article's file under it first.
- **Article body template:** not in the library yet. The demo page opens the gallery from one button (Open Gallery) and shows it open at each breakpoint (image, video, end slide).
