# Podcast Widget

A DM Audio box around a Spotify episode player. Under the player there can be a row of other episodes. A bar at the bottom links to the podcast apps.

Figma: Web UI Kit › Podcasts › Podcast Widget (9573:24123: `Breakpoint` MD ≥768 / SM-XS <768) · Button - episode link (9585:25382) · Player Platform (9585:25419).
Code: `styles/scss/modules/_podcast-widget.scss` · behaviour `scripts/modules/carousel.js` (episode row only) · demo `modules/podcast-widget/`.

---

## 1. Structure

```html
<section class="podcast-widget">
  <div class="podcast-widget__box" data-theme="light">
    <header class="podcast-widget__header">
      <img class="podcast-widget__logo" src="logo-dm-audio.svg" alt="DM Audio" width="101" height="20" />
      <h2 class="podcast-widget__title h3">Podcast</h2>
      <a class="btn btn-neutral-inverse btn--xs" href="…">All episodes</a>
    </header>
    <iframe class="podcast-widget__player" src="https://open.spotify.com/embed/episode/{id}?utm_source=generator" height="152" title="Spotify player: {episode title}" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>
    <!-- optional: other episodes -->
    <div class="carousel podcast-widget__episodes">
      <div class="carousel__track">
        <a class="podcast-episode" href="…">
          <img class="podcast-episode__thumb" src="…" alt="" width="56" height="56" />
          <span class="podcast-episode__title label-xsm">Episode title</span>
        </a>
        …
      </div>
      <div class="carousel__nav carousel__nav--prev">…</div>
      <div class="carousel__nav carousel__nav--next">…</div>
    </div>
    <div class="podcast-widget__platforms">
      <span class="podcast-widget__play-on label-sm"><span class="icon icon--ch-podcast" aria-hidden="true"></span>Play on</span>
      <a class="btn btn-neutral-inverse btn--sm btn--rect" href="…"><img src="logo-apple-podcasts.svg" alt="" width="16" height="16" />Apple</a>
      <a class="btn btn-neutral-inverse btn--sm btn--rect" href="…"><img src="logo-spotify.svg" alt="" width="16" height="16" />Spotify</a>
    </div>
  </div>
</section>
```

| Part | Notes |
|---|---|
| `.podcast-widget` | 16 all round on `background/neutral/lightest` (the page background). Keyline below (Divider, 16 in), unless the widget is its parent's last child — Figma's `Keyline` boolean. Not pinned: it follows the page theme |
| `__box` | Radius 12, clipped. Background: a 147° gradient from `background/neutral/dark` to `background/neutral/darker`. Text `text/neutral/white` |
| `__header` | 16 all round, 4 gap. Logo 101 × 20 (graphic in `assets/images/`). Title `.h3` fills the rest. All episodes: Primary Neutral Inverse, XS pill |
| `__player` | Spotify embed. It stretches to the box width minus 16 each side and is 152 high (Spotify's standard height). Radius 12, 16 below. The embed lays out its own content for the width it gets |
| `__episodes` | Optional. When a widget has no other episodes, leave the whole carousel out of the HTML (demo filter Episodes On / Off, default On). Carousel, **Row type** (`docs/4_Components__12_Carousel.md`): gap 8, inset 16, end 16, and 16 below. Arrows from LG only; below LG you swipe |
| `.podcast-episode` | Link, 254 wide, padding 8, gap 12, radius 6. Fill `effect/translucent-light/pale`, 1px `border/translucent-light/subtle`. Thumbnail 56 × 56, radius 4. Title `.label-xsm`, 3 lines max |
| `__platforms` | Keyline on top (`border/translucent-light/subtle`, a light keyline on a dark surface). Padding 12 × 16, gap 12, centred. "Play on": `ico-ch-podcast` 18, white, `.label-sm`. Apple / Spotify: Primary Neutral Inverse, SM, rect (radius 6), a 16px brand logo before the label |

**Theme Pinned** (`data-theme="light"` on `__box`, not the widget): the surface is always dark, so the white text, the inverse buttons and the carousel arrows must not flip in dark mode.

## 2. Size and breakpoints

The widget takes the width of its column; the box is 32 narrower (16 each side). Inside Article Page Body the body's inset stands in for those 16, so the box is as wide as the text. The player and the episode row follow it. There is one layout at every breakpoint: the two Figma variants differ only in the H3 size (20 SM-XS, 21 MD, 22 LG). That size comes from the token, so it follows the window, not the widget width.

## 3. Behaviour

- Episode cards are links. A card does not change what the player plays. The pointer cursor comes from the link itself.
- Hover (mouse only): the card fill goes to `effect/translucent-light/subtle`. This state is not in Figma.
- No script of its own. `carousel.js` drives the episode row.

## 4. Content

- **Player:** the Spotify embed URL for the episode (`open.spotify.com/embed/episode/{id}`). Copy the `iframe` src from Spotify's share code. Don't use its fixed `width` or inline `style`: the module sizes the player.
- **Episodes:** title and square cover from Spotify oEmbed (`open.spotify.com/oembed?url=…/episode/{id}`). The demo keeps copies (`assets/images/podcast-episode-0N.jpg`, 112 × 112).
- **Logos:** `logo-dm-audio.svg`, `logo-apple-podcasts.svg` and `logo-spotify.svg` are graphics in `assets/images/`, not library icons. They are brand logos used only here.

## 5. Notes / open points

- **Gradient start:** Figma uses `#444`, which has no token. Decided 2026-12-11: use `background/neutral/dark` (#333).
- **Title weight:** Figma sets the "Podcast" title in Bold. Typography rules keep Bold for Display and H1–H2, so code uses the `.h3` style (Semibold). Confirm with design.
- **Keyline:** Figma has a `Keyline` boolean. In code it follows the layout rule for every block (`:not(:last-child)`), so there is no modifier class. The demo filter Keyline On / Off adds or removes an empty block after the widget.
- **Outer inset and background** added in Figma 2026-12-11 (16 padding, `background/neutral/lightest`, keyline).
- **Scrollbar:** an earlier Figma draft had a custom scrollbar under the episodes. It was replaced by the Carousel (2026-12-11).
