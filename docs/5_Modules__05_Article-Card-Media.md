# Article Card Media

What fills the media box of an Article Card (`.article-card__media`). Three types:

| Type | Cards | What the reader can do |
|---|---|---|
| **Image** | Every card, Image Only included | Nothing in the media — a click opens the article. Photo, or a short animated preview |
| **Video** | Not SM thumbs, not Image Only | Play / pause, sound, full screen, share — in the card |
| **Carousel** | Not SM thumbs, not Image Only | Browse up to 5 images or previews; a click on a slide opens the article |

Figma: Web UI Kit › Article Card Media (5279:14012), Article Card Media - Video (5279:13909), Article Card Media - Carousel (5279:14031).
Code: `styles/scss/modules/_article-card-media.scss` · behaviour `scripts/modules/article-card-media.js` · demo `modules/article-card-media/`.

The aspect ratio comes from the card type (see Article Card § 2 and Media). Corners: the card's (4px; Image Only 8px).

**Theme Pinned:** everything drawn over a video or image — the play icon, the player and the carousel — carries `data-theme="light"`, so it keeps its light look in dark mode (a white play button, white time on the dark pill). The tokens would flip otherwise, and the picture under them does not.

---

## 1. Image

- **Photo** — `<img>` straight in `.article-card__media`.
- **Animated preview** — `<video data-preview muted loop playsinline preload="none">` in place of the image: 5–7 seconds, no sound, no controls. It plays while at least half of it is on screen and pauses off screen (as on the live site). With *Reduce motion* on it does not play and shows its first frame.
- **Lazy load** — every video here (preview and Video) is `preload="none"` in the markup, so nothing downloads at page load. The script fetches its first frame once it comes within one screen of the viewport; playing starts only once half of it is on screen, and pausing off screen stops the download too.
- **Video articles** add the play icon (Article Card § 3-C) — an indicator only; the card link takes the click. Works the same on a photo or a preview.

## 2. Video

`.article-card__media.article-card-player` — the reader plays the video in the card. Starts muted.

| Part | Class | Notes |
|---|---|---|
| Video | `video` | `muted playsinline preload="none"`, `src` with `#t=0.1` so the first frame shows as the still (loaded a screen ahead — see Lazy load). Another time (`#t=13`) shows that frame as the still — and play starts there |
| Surface | `button.article-card-player__surface` | Covers the media: play / pause. `aria-label` follows the state |
| Centre | `.article-card-player__play` | Video Player `.video-play` lg 56 + `.video-timer` 8px below. Decorative |
| Actions | `.article-card-player__actions` | Right edge, 29px above the bottom: Full screen (`arrows-expand`) · Sound (`speaker-off` / `speaker-on`) · Share (the script sets the platform's icon, whatever the markup has: `sharing-android` on Android, `sharing-ios` on iPhone / iPad, `sharing-general` elsewhere) — `.btn.btn-tertiary-light.btn--icon-only`, 16px gap (8px when the media is under 215px high) |
| Progress | `.video-progress.video-progress--inline` | Elapsed · 8px track · remaining, one row, 8 / 16 padding, on the dark gradient. The track is the seek slider: `role="slider" aria-label="Seek" tabindex="0"` (see Seek) |

### States (`data-state`)

| State | Shows |
|---|---|
| `ready` | Light play button (`translucent-light/thick`) + duration. No actions, no progress |
| `playing` | Actions + progress. No centre button |
| `paused` | Dark play button (`translucent-dark/moderate`, white icon) + actions + progress |

At the end the video goes back to `ready`.

### Controls while playing

- **Mouse:** the actions and progress fade out (300ms) after 3s without the pointer moving, and come back when it moves.
- **Touch:** while the controls are hidden, the first tap only brings them back; a tap while they show pauses.
- **Off screen:** a playing video pauses when less than half of it is on screen, and plays on when it comes back. One the reader paused stays paused.
- **Keyboard:** controls stay while keyboard focus is inside the player (`:focus-visible` — the focus a mouse click leaves does not count).
- Paused or ready: always shown.

### Seek

- **Hover (mouse):** a 24px `background/home-blue/base` thumb shows at the play position on the track (Video Player › Progress bar). The track's hit area is 24px high, so the 8px bar is easy to catch.
- **Press / drag:** a press anywhere on the track jumps there; dragging moves the thumb and the video with the pointer (pointer capture — the drag keeps going off the track). The thumb stays while dragging (`.video-progress[data-scrubbing]`), touch included. A seek does not start or stop playback.
- **Keyboard:** with focus on the track, ← / → move 5s, Home / End go to the start / end. `aria-valuetext` reads "00:57 of 01:49".
- Seeking keeps the controls awake (resets the 3s fade).

### Sharing

`navigator.share` with the article URL (the card link). Where it is not available (most desktop browsers) the URL is copied and the button shows `tick` with the label "Link copied" for 2s. A player for the page's own article (a video in the article body) takes `popovertarget="share-sheet"` instead and opens the Share Sheet (`docs/5_Modules__19_Share-Sheet.md`); not inside the gallery, a modal dialog the sheet cannot sit over.

## 3. Carousel

`.article-card__media.article-card-carousel` — up to 5 items, each an image or an animated preview. It is a **Carousel, Slide type, with autoplay** (`docs/4_Components__12_Carousel.md`): arrows, swipe, dots and autoplay all come from the component.

```html
<div class="article-card__media article-card-carousel carousel carousel--slide" data-theme="light" data-autoplay>
  <div class="carousel__track"><img …> <img …> <video data-preview …> …</div>
  <div class="carousel__nav carousel__nav--prev"><button class="btn btn-tertiary-neutral btn--icon-only" aria-label="Previous image">…</button></div>
  <div class="carousel__nav carousel__nav--next"><button class="btn btn-tertiary-neutral btn--icon-only" aria-label="Next image">…</button></div>
  <div class="carousel__dots" aria-hidden="true"><span class="carousel__dot"></span> × 5</div>
</div>
```

What the card adds (`.article-card-carousel`):

| | Notes |
|---|---|
| Items | `img` or `video[data-preview]` straight in the track (a preview plays only while its slide shows), sized by `.article-card__media` |
| Dots | From the component: inside the picture, over the dark scrim (Figma 5279:14017) — nothing added here |
| Click | A click on a slide opens the article (script) |

**Arrows at every width** (Carousel rule for a Slide): on touch screens they rest at 80% — with the dots they tell the reader the picture moves — and swipe works as well.

**Autoplay.** The active dot fills in 5s, then the next slide; after the last, the first. It waits while the mouse is over the media, keyboard focus is in it, or it is less than half on screen. Any slide change restarts the fill. None with `prefers-reduced-motion: reduce`.

## 4. In a card

- Video and Carousel sit above the card link (`z-index: 2`, like the metadata links). A click on them stays in the media; the headline still opens the article.
- A click on a carousel slide is passed on to the card link, so it opens the article as an image does.
- The card hover surface does not show while the pointer is over the player or the carousel — only over the rest of the card.

## 5. Notes / open points

- **Square (1:1):** Figma shows each type at Landscape, Square and Portrait. No card type uses 1:1 yet (Large 358:215, Vertical 2:3), so the demo sets it only to show the media.
- **Paused button:** `translucent-dark/moderate` here; the Video Player Pause button is `translucent-dark/thick`. Kept as in Figma.
- **Preview file size:** the sample preview is 2580 × 1440 (2.9 MB). A real preview should be about card size (≈ 720px wide) and well under 1 MB.
