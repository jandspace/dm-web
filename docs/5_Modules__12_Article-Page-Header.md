# Article Page Header

Top of the article page: headline, actions, byline and dates, lead media and summary bullets. Article page only, so its parts carry the `article-page-` prefix.

Figma: Web UI Kit › Article Page - Header › Article Header (`9835:162316`). Parts: Article page - Byline (`463:2242`), Article page - Author Avatar (`9558:12577`), Article page - Header - Date (`463:2396`), Article page - Header - CTA (`463:2165`). The older "Article page - Header" component set (`461:29859`) is not the reference.
Code: `styles/scss/modules/_article-page-header.scss`, `_article-page-byline.scss`, `_article-page-cta.scss` · demo `modules/article-page-header/`.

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
    <p class="label-xsm article-page-header__date"><b>Published:</b> 23:59, 31 December 2025 <span class="article-page-header__updated"><b>Updated:</b> 23:59, 1 January 2026</span></p>
  </div>
  <figure class="article-page-header__media">
    <div class="media media--large"><img src="…" alt="" /></div>
    <button type="button" class="btn btn-tertiary-light btn--rect article-page-header__gallery" aria-label="Open gallery, 7 images"><span class="icon icon--photos-three" aria-hidden="true"></span>7</button>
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
| Authors | 1 · 2 · 3 | every version (one avatar and one name per author; a keyline between authors) |
| Media | on · off | Headline in Alpha, Headline full width (Hero video has its media in the hero) |
| Bullets | on · off | every version. All or none: off drops the list and its keyline |
| Updated date | on · off | every version |

The demo toolbar switches Authors, Media and Bullets (`?authors=1-3&media=on|off&bullets=on|off`).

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

More versions are planned in Figma; build them when they land.

## 3. Spacing and keylines

- Byline: avatars and author text 8px apart (4px if the text drops under the avatars); the text is at least 34 tall (the avatars), one line centred, more lines from the top. Authors split by a 12px keyline, 8px either side.
- Header: 16px inline inset, 16px between parts and under the last part, then a keyline 16px in from each end (Divider mixin).
- Header top: 16px from LG, where Beta sits beside it, so the first part starts level with Beta's content. Below LG it starts at 0, right under the headline or hero (their own 16px bottom inset is the gap). A headline inside the header keeps 16px above it at every width.
- Bullets open with a full-width keyline and 16px above the first bullet.
- Media: SM-XS full bleed (390), MD+ inside the inset. Ratio `.media--large`.
- Hero: SM-XS full bleed with 16px under it; MD+ 16px inset all round. Panel `background/neutral/darker` (content box only), headline `text/neutral/lightest`.

## 4. Parts

| Part | Spec |
|---|---|
| Headline | Article Headline at H1 (26 · 30 · 36), badge `badge--xl` |
| CTA | Button SM: Share (secondary neutral, `sharing-general`), Google (secondary neutral, `assets/images/google-g.svg` 16px; label "Add us" below MD, "Add us as a preferred source" MD+), comments (brand, `speechbubble-ellipsis-outline`, pushed right). "Comment" when there are none yet |
| Byline | Avatars left, stacked: Article page - Author Avatar Medium (34) — Columnist Profile Photo SM circle (32) in a 1px `border/translucent-dark/pale` ring on `background/neutral/grey-light`, or the initial (Label SM Semibold `text/neutral/dark`) on that grey; each overlaps the one before by 8px, first on top. Author text Text XSM: name Semibold `text/interaction-primary/default`, ", role" Regular `text/neutral/grey-dark`; social icons 16, `icon/neutral/dark`. All inline text: the spaces in the markup are the gaps, and a long byline wraps anywhere, even between a name and its role. Authors after the first open with a 12px `border/translucent-dark/pale` keyline |
| Byline hover | Name and role underline in `text/interaction-primary/hover`; a social icon turns `icon/interaction-primary/hover` on its own hover |
| Date | Label XSM `text/neutral/grey-dark`, labels Semibold. Updated after a 12px keyline, 8px either side; Updated wraps as a whole, keyline first |
| Gallery count | Button Tertiary Light, rect, MD; icon `photos-three` 20; 8px from the bottom-right corner |
| Bullets | Text MD Semibold `text/neutral/darker`, 12px apart; 8px dot `icon/neutral/grey-dark`, text 16px in; links `text/interaction-primary/default`, underlined (thickness and position from the font). A bullet is plain text with a link inside, or "READ MORE: " (plain) followed by the linked story headline |

## 5. Open points

- **Author Avatar Small (22):** still in the Figma set but not used by the byline any more. Not built; build it if a part needs it.
- **Social icon hover:** Figma's Hover variant turns the icons blue with the name. In code the author link and each social link hover on their own, since they go to different pages.
- **Comments button states:** Disabled and the XL size (Article page - Header - Comment) are not built yet; build them with the article footer.
- **Columnist header** (`6733:85338`) is not in the new reference; not built.
