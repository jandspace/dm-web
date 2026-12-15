# Article Page Header

Top of the article page: headline, actions, byline and dates, lead media and summary bullets. Article page only, so its parts carry the `article-page-` prefix.

Figma: Web UI Kit › Article Page - Header › Article Header (`9835:162316`). Parts: Article page - Byline (`463:2242`), Article page - Author Avatar (`9558:12577`), Article page - Header - Date (`463:2396`), Article page - Header - CTA (`463:2165`), Article Listener (`9964:138398`), Columnist version (`9931:50904`, Article page - Columnist Byline). The older "Article page - Header" component set (`461:29859`) is not the reference.
Code: `styles/scss/modules/_article-page-header.scss`, `_article-page-byline.scss`, `_article-page-columnist.scss`, `_article-page-cta.scss`, `_article-page-listener.scss` · script `scripts/modules/article-page-listener.js` · demo `modules/article-page-header/` (parts on their own: `anatomy.html`).

---

## 1. Structure

Three blocks, placed with the layout classes (Layout & Grid). Each carries its own 16px inset.

| Block | Class | Where |
|---|---|---|
| Headline | `h1.h1.article-headline.article-page-headline` | first in `.layout-full`, or first in the header |
| Hero | `.article-page-hero` | first in `.layout-full` |
| Header | `header.article-page-header` | `.layout-alpha` |

```html
<header class="article-page-header">
  <h1 class="h1 article-headline article-page-headline">…</h1>   <!-- only when the headline sits in Alpha -->
  <div class="article-page-cta">…</div>
  <div class="article-page-listener" id="article-listener-1" hidden>   <!-- with the Listen button only -->
    <button type="button" class="article-page-listener__play" aria-label="Play"><span class="icon icon--16 icon--media-play" aria-hidden="true"></span></button>
    <input type="range" class="video-player__range article-page-listener__progress" min="0" max="100" step="any" value="0" aria-label="Seek" />
    <span class="text-xxsm article-page-listener__time">00:00</span>
  </div>
  <div class="article-page-header__meta">
    <div class="article-page-byline">
      <span class="article-page-byline__avatars" aria-hidden="true">
        <span class="columnist-photo columnist-photo--sm columnist-photo--circle"><img class="columnist-photo__img" src="…" alt="" /></span>
        <span class="columnist-photo columnist-photo--sm columnist-photo--circle article-page-byline__initial">A</span>
      </span>
      <p class="text-xsm article-page-byline__authors">
        <a class="article-page-byline__author" href="…"><b>First Author</b>, News Reporter</a>
        <a class="article-page-byline__social" href="…" aria-label="Email First Author"><span class="icon icon--16 icon--sn-email-arrow-square" aria-hidden="true"></span></a>
        <a class="article-page-byline__author" href="…"><b>Second Author</b>, Political Editor</a>
      </p>
    </div>
    <p class="label-xsm article-page-header__date"><span><b>Published:</b> 23:59, 31 December 2025</span> <span><b>Updated:</b> 23:59, 1 January 2026</span></p>
  </div>
  <figure class="article-page-header__media">
    <button type="button" class="media media--large" data-gallery="article-gallery" data-gallery-index="0" aria-label="Open gallery at image 1 of 7"><img src="…" alt="" /></button>
    <span class="btn btn-tertiary-light btn--rect article-page-header__gallery" aria-hidden="true"><span class="icon icon--photos-three"></span>7</span>
  </figure>
  <ul class="text-md article-page-header__bullets">
    <li>… <a href="…">Hyperlink</a></li>
    <li>READ MORE: <a href="…">Story headline</a></li>
  </ul>
</header>
```

### Options

An option is a part left out of the markup, never hidden.

| Option | Values | Applies to |
|---|---|---|
| Authors | 1 · 2 · 3 | every version but Columnist (one author) (one avatar and one name per author; a keyline between authors) |
| Listen | on · off | every version. The editor can turn listening off: no Listen button, no player |
| Media | on · off | Headline in Alpha, Headline full width (Hero video has its media in the hero) |
| Bullets | on · off | every version. All or none: off drops the list and its keyline |
| Updated date | on · off | every version |

The demo toolbar switches Authors, Listen, Media and Bullets (`?authors=1-3&listen=on|off&media=on|off&bullets=on|off`).

## 2. Versions

Page layout: the headline or the hero and the split share one `section.layout-full` (no keyline between them); the header and the article body go in Alpha, the right rail in Beta.

```html
<section class="layout-full">
  <h1 class="h1 article-headline article-page-headline">…</h1>   <!-- or div.article-page-hero -->
  <div class="layout-split">
    <div class="layout-alpha">
      <header class="article-page-header">…</header>
      <!-- article body -->
    </div>
    <aside class="layout-beta">…</aside>
  </div>
</section>
```

| Version | Layout |
|---|---|
| Headline in Alpha | no top block; the headline is the header's first part |
| Headline full width | headline first in `.layout-full`, header in Alpha |
| Hero video | `.article-page-hero` (Video Player Article Hero + headline) first in `.layout-full`; header in Alpha with no media |
| Columnist | `.layout-split.layout-split--center`: Alpha alone, centred from LG, no Beta. Header: serif headline (`.serif`, columnist case), then the meta with Article Page Columnist Byline + date, then CTA, listener, media, bullets |

More versions are planned in Figma; build them when they land.

## 3. Spacing and keylines

- Byline: avatars and author text 8px apart (4px if the text drops under the avatars; with three to five authors it always does — avatars on their own row, the text full width under them); the text is at least 34 tall (the avatars), one line centred, more lines from the top. Authors split by a 12px keyline, 8px either side.
- Header: 16px inline inset, 16px between parts and under the last part, then a keyline 16px in from each end (Divider mixin).
- Header top: 16px from LG, where Beta sits beside it, so the first part starts level with Beta's content. Below LG it starts at 0, right under the headline or hero (their own 16px bottom inset is the gap). A headline inside the header keeps 16px above it at every width.
- Bullets open with a full-width keyline and 16px above the first bullet.
- Media: SM-XS full bleed (390), MD+ inside the inset. Ratio `.media--large`.
- Hero: SM-XS full bleed with 16px under it; MD+ 16px inset all round. Panel `background/neutral/darker` (content box only), headline `text/neutral/lightest`.

## 4. Parts

| Part | Spec |
|---|---|
| Headline | Article Headline at H1 (26 · 28 · 32), badge `badge--xl` |
| CTA | Button SM, secondary neutral: Listen (`headphone-audiowave`, "Listen" + " · 2 min" Regular `text/neutral/grey-dark`; optional), Share (`sharing-general`; opens the Share Sheet, `docs/5_Modules__19_Share-Sheet.md`), Google (`assets/images/google-g.svg` 16px; "Add us" below MD, "Preferred source" MD+). Comments: brand, `speechbubble-ellipsis-outline`, pushed right; "Comment" when there are none yet. Below MD Share and Listen are icon only (34 × 34), named by their aria-label |
| Columnist byline | Name H2 (22 · 24 · 28) Semibold `text/interaction-primary/default`, hover `…/hover` underlined; role Label XSM Regular `text/neutral/dark`, 2px under the name; Follow: Button neutral (`btn-neutral`, `add-light`), 8px under the role — XS "Follow" below MD, SM "Follow William" (first name) from MD (Figma Article page - Columnist Follow CTA, 9613:21146). A click shows the Button loading state for about 1s (the follow request), then follows and opens the Follow menu once. Following: "Following" + `chevron-down` on the right, `effect/translucent-dark/pale` surface, `text/neutral/darker` (Figma Button Surface - Tertiary; hover / open `effect/translucent-dark/subtle`); it opens and closes the menu. Menu: Dropdown Menu (277 wide, 4px under the button): Group Title "New article alerts", Browser notifications and Email alerts (Dropdown Menu toggle items, both off at first; browser asks the browser's permission). Blocked (the reader said no, so the site cannot ask again or open the browser's settings): the item gets `data-blocked`, a hint "Blocked by your browser · How to allow" (Dropdown Menu `__label` + `__description`); the Toggle stays a plain Off; a click shows how to allow it in an info Toast at the top (by the address bar; it stays until closed, "Got it"), with the icon and words for the reader's browser (Chromium: `equalizer` — the site-settings icon at the left of the address bar · Firefox: `bell-mute-outline`, the crossed-out bell · Safari: `gear`, Settings › Websites › Notifications; Toast `icon` option). When they allow it in the browser, the item turns on by itself (Permissions API change) with a success Toast), Space (Keyline), Unfollow in negative (Dropdown Menu `--negative`; back to Follow, alerts off, Toast "You unfollowed William" with Undo). Behaviour: `scripts/modules/article-page-columnist.js` (`data-following`). Photo right, 16px from the text, centred with it: Columnist Profile Photo Rectangle, XL (80 × 93) below MD, 112 × 130 MD+, linked to the author page. 16px under the byline |
| Listener | Hidden until Listen. Background `background/neutral/lighter`, 1px `border/translucent-dark/pale` inside (inset shadow: Figma's stroke sits outside the layout, so 48 tall), radius 4, padding 12, gap 8. Play / pause 30 × 24, icon 16 `icon/neutral/darker`; the loading ring while it loads. Progress: Video Player range (5px track, home-blue played). Time: Text XXSM `text/neutral/grey-dark`, the time left: starts at the full length and counts down to `00:00` with the progress |
| Listener behaviour | Listen: shows the player, loads, then reads, and stays pressed (Button pressed state, `aria-expanded="true"`) while the player is open; Listen again: stops and hides it. Pause keeps the player and pauses; play resumes. Dragging the progress reads on from there. One article reads at a time. Prototype: the browser's own voice (the live site plays an AI voice file). Calm and female, a little slower than normal (rate 0.95); British first if the device has one (Serena, Kate, Microsoft Sonia or Libby, Martha, Microsoft Hazel or Susan), then Samantha (US), Karen (Australian), Microsoft Zira (US), then the device's own en-GB voice |
| Listener reading order | Headline → "By" and the authors → summary bullets → the body's paragraphs and list items, in page order (decided 2026-12-14). Not read: dates, image captions, headings, quotes, disclaimers, and every insert or module in the body (Read more, Factbox, Poll, Article Group, Newsletter…) |
| Byline | Avatars left, stacked: Article page - Author Avatar Medium (34) — Columnist Profile Photo SM circle (32) in a 1px `border/translucent-dark/pale` ring on `background/neutral/grey-light`, or the initial (Label SM Semibold `text/neutral/dark`) on that grey; each overlaps the one before by 8px, first on top (up to five). Author text Text XSM: name Semibold `text/interaction-primary/default`, ", role" Regular `text/neutral/grey-dark`; social icons 16, `icon/neutral/grey-dark`. All inline text: the spaces in the markup are the gaps, and a long byline wraps anywhere, even between a name and its role. Authors after the first open with a 12px `border/translucent-dark/pale` keyline |
| Byline hover | Name and role underline in `text/interaction-primary/hover`; a social icon turns `icon/interaction-primary/hover` on its own hover and shows a Tooltip naming it ("First Author on X", "Email First Author"; the same words as its `aria-label`) |
| Date | Label XSM `text/neutral/grey-dark`, labels Semibold. Published and Updated are one `span` each and never split. On one line: a 12px keyline between them, 8px either side. When Updated wraps it starts at the left edge, without the keyline |
| Lead photo with a gallery | `button.media` with `data-gallery`: a click opens the Article Page Gallery at the first item. No gallery: `div.media` |
| Gallery count | An indicator, not a control: `span` drawn as Button Tertiary Light, rect, MD; icon `photos-three` 20; 8px from the bottom-right corner. A click goes to the photo under it |
| Bullets | Text MD Semibold `text/neutral/darker`, 12px apart; 8px dot `icon/neutral/grey-dark`, text 16px in; links `text/interaction-primary/default`, underlined (thickness and position from the font). A bullet is plain text with a link inside, or "READ MORE: " (plain) followed by the linked story headline |

## 5. Open points

- **Google label at MD:** Figma MD still shows "Add us as a preferred source"; LG shows "Preferred source". Code uses "Preferred source" from MD up (one long label fewer). Confirm.
- **Listener time:** shows the time left, counting down (decided 2026-12-10). Figma has no loading or ended state; code shows the Loading ring while loading and the play icon at the end. The prototype estimates the length from the text (16 characters a second); the live site takes it from the voice file.

- **Author Avatar Small (22):** still in the Figma set but not used by the byline any more. Not built; build it if a part needs it.
- **Follow menu:** the menu, its items and the Dropdown Menu toggle item are ours (2026-12-08), not in Figma yet. So is the blocked state and its help Toast. Chrome's site-settings icon is shown with our `equalizer`, the closest in the library. Our hover / open colour for Following (`effect/translucent-dark/subtle`) is not in Figma either. Code has no Button variant for Figma's Following surface (translucent-dark/pale with darker text), so the module sets it.
- **CTA order:** Listen comes first (Figma has Share first, 2026-12-08). It is the one action for reading the article now, and its player opens right under it. Without Listen, Share is first.
- **Social icon hover:** Figma's Hover variant turns the icons blue with the name. In code the author link and each social link hover on their own, since they go to different pages.
- **Comments button states:** Disabled and the XL size (Article page - Header - Comment) are not built yet; build them with the article footer.
- **Columnist byline to date:** 28px at LG (byline 16 + meta gap 12); Figma SM shows 24. Code uses 28 at every width, as the other versions keep the 12 meta gap. Confirm.
- **Columnist name:** Figma clips a long name on one line (ellipsis). Code lets it wrap. Confirm.
- **Columnist serif headline:** Lora headline with an Inter byline in one header. Built as the columnist case of the typography rule (columnist headline, with the columnist photo). Confirm.
