# Article Group

A boxed run of article cards under a small Section Header ("Trending now", "More on this story"). Used in the article body and on homepage and channel fronts, so it is a module of its own, not an `article-page-` part.

Figma: Web UI Kit › Article Group (`9821:147527`), symbol set "Articles Group" (`1085:8144`).
Code: `styles/scss/modules/_article-group.scss` · demo `modules/article-group/`.

---

## 1. Structure

Built from library parts only: Section Header (Secondary, `--sm`) and Article Cards (`--sm-left`, plus `--md` for the 2 Columns lead). Two elements of its own: the block, which carries the 16px inset as **padding** (so it fills its column, like every block — Layout & Grid), and the box inside it. No row or column wrappers: the cards sit straight in the box.

```html
<!-- 3 Columns (default) -->
<section class="article-group" aria-label="Trending now">
  <div class="article-group__inner">
    <header class="section-header section-header--sm">
      <h2 class="section-header__title"><span class="icon icon--square-dashed section-header__icon" aria-hidden="true"></span>Trending now</h2>
    </header>
    <article class="article-card article-card--sm-left">…</article>
    <article class="article-card article-card--sm-left">…</article>
    <article class="article-card article-card--sm-left">…</article>
  </div>
</section>

<!-- 2 Columns: lead + three cards -->
<section class="article-group article-group--2-columns">
  <div class="article-group__inner">
    <header class="section-header section-header--sm">…</header>
    <article class="article-card article-card--md article-group__lead">…</article>
    <article class="article-card article-card--sm-left">…</article>
    <article class="article-card article-card--sm-left">…</article>
    <article class="article-card article-card--sm-left">…</article>
  </div>
</section>
```

| Part | Class | Notes |
|---|---|---|
| Block | `section.article-group` | 16px padding all round (the block's own inset) on `background/neutral/lightest`, the page surface (as Article Card). Fills its column: XL Alpha 816 · LG 664 · MD 768 · SM-XS full width. Takes the modifiers |
| Box | `.article-group__inner` | Surface (§ 3), 1px `border/translucent-dark/pale`, 8px corners. Lays out header and cards |
| Header | `.section-header.section-header--sm` | Linked (with arrow) or not. Transparent: the box surface shows through |
| Lead | `.article-card--md.article-group__lead` | 2 Columns only. Preview text from MD (label-xxsm 12) |
| Cards | `.article-card--sm-left` | Headline tag `h3`, class `.h5` (H6 from MD, set by the module) |

Cards drop their own background (one surface for the box) and keep their padding, hover surface, link and play icon.

---

## 2. Type (layout)

| | SM-XS <768 | MD ≥768 (LG, XL the same) |
|---|---|---|
| **3 Columns** (default) | Stacked SM: Left Thumb cards — thumb 128 × 96, H5, keylines between | Three cards in a row, media on top (358:215), H6, no keylines. Text columns 16px apart |
| **2 Columns** (`--2-columns`) | Lead (MD card, H5, no preview) then SM: Left Thumb cards, keylines between | Lead left across three rows (H5 + preview); cards stacked on the right — thumb 120 × 90, 8px to the text, H6, keylines between them (none under the last, none under the lead). Columns 32px apart |

- Keylines are the cards' own (Divider, 16px inset); the last card of the box has none. MD+ hides them where cards sit side by side: all of 3 Columns and the 2 Columns lead.
- SM: Left Thumb keeps its thumbnail-left row at LG+ here (the card's own LG layout puts the headline across the card).
- 3 Columns, MD+: each card overlaps the previous one by 16px, so the text columns sit 16px apart as in Figma while every card keeps its 16px padding and 8px-inset hover / link area. 2 Columns keeps the usual 32px (Figma).
- The layout follows the viewport. Place the module in a main column (Alpha or full width), not in Beta.

---

## 3. Tone and surface

| | Light (default) | Dark (`--dark`) |
|---|---|---|
| Surface | `background/neutral/lighter` | `background/neutral/darker` |
| Section colour (`--{section}`) | `background/{section}/subtlest` | `background/{section}/base` |
| Header label, icon, arrow | Section Header default | `text/neutral/lightest`, stays on hover; arrow hover `effect/translucent-light/pale` |
| Headline | Article Card default (hover: interaction-primary) | `text/neutral/lightest`, stays on hover |
| Preview | `text/neutral/dark` | `text/neutral/grey-light` |
| Comments | Article Card Metadata default | `text/neutral/lightest`, light hover line |
| Hover surface | black 4% | white 10% (as the Banner Story's Secondary Stories) |
| Keylines | `border/translucent-dark/pale` | `border/translucent-light/pale` |

- `{section}`: home · news · showbiz · sport · royals · money · lifestyle · health · tv · travel · shopping · crime · property · podcasts · games · science (map: `foundation/_sections.scss`). Figma shows News (Light) and Royals (Dark) as examples.
- Box border is `border/translucent-dark/pale` in both tones (Figma), so it does not show on Dark.

---

## 4. Open points

- **Name:** Figma calls it "Article Group" (page) and "Articles Group" (symbol set); the article mockups use "Article page - Article Group". Code follows the team name, Article Group.
- **Figma variant names:** the 2 Columns variants are named `Breakpoint3` / `Breakpoint4`; they are MD ≥768 and SM-XS <768.
- **Gap:** 3 Columns has 16px between cards, 2 Columns 32px (Figma). Confirm the difference is intended.
- **Dark hover:** Figma has no hover state; the dark tone keeps the headline light and uses the white hover surface (Banner Story pattern).
