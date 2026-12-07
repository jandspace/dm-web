# Article Page Header

Top of the article page: headline, actions, byline and dates, lead media and summary bullets. Article page only, so its parts carry the `article-page-` prefix.

Figma: Web UI Kit › Article Page - Header › Article Header (`9835:162316`). Parts: Article page - Byline (`463:2242`), Article page - Header - CTA (`463:2165`). The older "Article page - Header" component set (`461:29859`) is not the reference.
Code: `styles/scss/modules/_article-page-header.scss`, `_article-page-byline.scss`, `_article-page-cta.scss` · demo `modules/article-page-header/`.

---

## 1. Structure

Three blocks, placed with the layout classes (Layout & Grid). Each carries its own 16px inset.

| Block | Class | Where |
|---|---|---|
| Headline | `h1.h1.article-headline.article-page-headline` | first in `.layout-full`, or first in the header |
| Featured hero | `.article-page-hero` | first in `.layout-full` |
| Header | `header.article-page-header` | `.layout-alpha` |

```html
<header class="article-page-header">
  <h1 class="h1 article-headline article-page-headline">…</h1>   <!-- only when the headline sits in Alpha -->
  <div class="article-page-cta">…</div>
  <div class="article-page-header__meta">
    <p class="label-xsm article-page-byline">…</p>
    <p class="label-xsm article-page-header__date"><b>Published:</b> 23:59, 31 December 2025<span class="article-page-header__updated"><b>Updated:</b> 23:59, 1 January 2026</span></p>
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
| Authors | 1 · 2 · 3 | every version (byline: "," between, "and" before the last) |
| Media | on · off | Headline full width, Headline in Alpha (Featured has its media in the hero) |
| Bullets | 0 – 3 | Headline full width, Headline in Alpha. 0 drops the list and its keyline |
| Updated date | on · off | every version |

The demo toolbar switches Authors, Media and Bullets (`?authors=1-3&media=on|off&bullets=0-3`).

## 2. Versions

Page layout: the headline or the Featured hero and the split share one `section.layout-full` (no keyline between them); the header and the article body go in Alpha, the right rail in Beta.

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
| Headline full width | headline first in `.layout-full`, header in Alpha |
| Headline in Alpha | no top block; the headline is the header's first part |
| Featured video | `.article-page-hero` (Video Player Article Hero + headline) first in `.layout-full`; header in Alpha with no media and no bullets |

More versions are planned in Figma; build them when they land.

## 3. Spacing and keylines

- Byline: avatars carry 2px above and below so wrapped lines sit 4px apart; the byline takes that 2px back on its outer edges (`margin: -2px 0`), so one line is 22 tall.
- Header: 16px inline inset, 16px between parts and under the last part, then a keyline 16px in from each end (Divider mixin).
- Bullets open with a full-width keyline and 16px above the first bullet.
- Media: SM-XS full bleed (390), MD+ inside the inset. Ratio `.media--large`.
- Hero: SM-XS full bleed with 16px under it; MD+ 16px inset all round. Panel `background/neutral/darker` (content box only), headline `text/neutral/lightest`.

## 4. Parts

| Part | Spec |
|---|---|
| Headline | Article Headline at H1 (26 · 30 · 36), badge `badge--xl` |
| CTA | Button SM: Share (secondary neutral, `sharing-general`), Google (secondary neutral, `assets/images/google-g.svg` 16px; label "Add us" below MD, "Add us as a preferred source" MD+), comments (brand, `speechbubble-ellipsis-outline`, pushed right). "Comment" when there are none yet |
| Byline | Label XSM. Avatar: Columnist Profile Photo XS circle in a 1px `border/neutral/grey-light` ring (22), or the initial on `background/neutral/grey-light`. 2px above and below the avatar, so wrapped lines sit 4px apart (Figma row gap). Name Semibold `text/interaction-primary/default`, role Regular `text/neutral/grey-dark`. Social icons 16, `icon/neutral/dark`. All inline text: the spaces in the markup are the gaps, and a long byline wraps anywhere, even between a name and its role. "," straight after an author, "and" before the last (`text/neutral/grey-dark`) |
| Byline hover | Name and role underline in `text/interaction-primary/hover`; a social icon turns `icon/interaction-primary/hover` on its own hover |
| Date | Label XSM `text/neutral/grey-dark`, labels Semibold. Updated after a 1px keyline, 8px either side; wraps as text |
| Gallery count | Button Tertiary Light, rect, MD; icon `photos-three` 20; 8px from the bottom-right corner |
| Bullets | Text MD Semibold `text/neutral/darker`, 12px apart; 8px dot `icon/neutral/grey-dark`, text 16px in; links `text/interaction-primary/default`, underlined (thickness and position from the font). A bullet is plain text with a link inside, or "READ MORE: " (plain) followed by the linked story headline |

## 5. Open points

- **Role colour:** Figma uses `text/neutral/grey-dark` for one author and `text/neutral/dark` for two or three. Code uses grey-dark throughout.
- **Social icon hover:** Figma's Hover variant turns the icons blue with the name. In code the author link and each social link hover on their own, since they go to different pages.
- **Comments button states:** Disabled and the XL size (Article page - Header - Comment) are not built yet; build them with the article footer.
- **Columnist header** (`6733:85338`) is not in the new reference; not built.
