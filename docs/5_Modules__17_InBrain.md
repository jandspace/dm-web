# InBrain

A feed of our own articles at the end of every article page, under the title "More stories". It replaces the third-party Outbrain widget, so the layout and its tests are ours to change. "InBrain" is the internal name; readers only see "More stories".

Figma: Web UI Kit › InBrain (`10243:70749`), one variant per breakpoint: LG ≥1024, MD ≥768, SM-XS <768.
Code: `styles/scss/modules/_inbrain.scss` · demo `modules/inbrain/` · on the article page `modules/article-page-body/`.

---

## 1. Structure

Built from library parts: Section Header, Article Card, Advertisement. No script.

```html
<!-- after the article's own section (Alpha + Beta) -->
<section class="layout-full inbrain" aria-labelledby="inbrain-title">
  <header class="section-header">
    <h2 class="section-header__title" id="inbrain-title">More stories</h2>
  </header>
  <div class="inbrain__set">
    <article class="article-card article-card--md">…</article>       <!-- × 2: the leads -->
    <article class="article-card article-card--sm-left">…</article>  <!-- × 6 -->
  </div>
  <aside class="ad-slot ad-slot--mpu ad-slot--in-page" aria-label="Advertisement"><iframe …></iframe></aside>
  <div class="inbrain__set">…</div>
  <aside class="ad-slot ad-slot--mpu ad-slot--in-page" aria-label="Advertisement"><iframe …></iframe></aside>
  <div class="inbrain__set">…</div>
</section>
```

| Part | Class | Notes |
|---|---|---|
| Section | `section.layout-full.inbrain` | A Fullwidth section of its own (996 at LG), after the one holding Alpha and Beta. `background/neutral/lightest` |
| Header | `header.section-header` | Primary, no icon, no link |
| Set | `div.inbrain__set` | Always 8 cards: 2 leads, then 6 |
| Lead | `.article-card--md` | Cards 1 and 2 |
| Card | `.article-card--sm-left` | Cards 3 to 8 |
| Ad | `.ad-slot--mpu.ad-slot--in-page` | Between sets (Advertisement § 1) |

The number of stories is fixed for now: three sets (24 cards), two ads. No "load more" and no endless scroll. To add stories later, add an ad and a set.

## 2. Layout of a set

| | SM-XS <768 | MD ≥768 (LG the same) |
|---|---|---|
| Rows | One column: lead, 3 cards, lead, 3 cards | 2 leads · 3 cards · 3 cards |
| Leads | Media on top, 358:215 | Half the width each |
| Cards | Thumbnail left, 128 × 96 | A third each, stacked: media on top, 358:215 (`article-card.stacked`, shared with Article Group) |
| Headline | H5 | H5 |
| Play icon | Lead md 44 · card xs 28 | md 44 |
| Ad | MPU 300×250 | MD 728×90 · LG 970×250 |

- **Order:** the HTML keeps the desktop order (both leads first), where the keyboard is used. At SM-XS, CSS moves the second lead below the first three cards.
- **Keylines:** 16 in from each end at every breakpoint. SM-XS: the cards' own. MD+: one across each row. A set closes with one above an ad; none at the end of the module.

## 3. Content

- Article Card rules apply unchanged: badge SM in the headline, one metadata type per card, hover.
- Metadata used: Channel, Ad Feature and Affiliate Content. A Sponsored card may come later: use the Sponsored metadata, no new card needed.
- No preview text.

## 4. Figma notes

- SM-XS keylines run edge to edge in Figma; built 16 in, as every card keyline.
- The MD ads have no "Advertisement" label in Figma; built with it, as every slot except the mobile bottom bar.
- The thumbnails of video articles have no play icon at SM-XS in Figma; built with the library's xs 28.
- The second LG ad has no gap between label and ad in Figma; built 4, as the first.
