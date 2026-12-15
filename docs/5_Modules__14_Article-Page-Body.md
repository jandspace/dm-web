# Article Page Body

The article text under the Article Page Header, then the Article Page Footer. The editor builds the body in the CMS from blocks, in any order. Article page only, so the parts carry the `article-page-` prefix.

Figma: Web UI Kit › Article Page - Body (`896:58747`): Paragraph (`896:58755`), Heading (`4511:15718`), Bullets (`1339:8186`), Quote (`1334:43556`), Image (`1027:33475`), Read more (`1096:41286`), Read more Headline Only (`9937:68696`), Newsletter Signup (`9931:52009`), Factbox (`9967:148141`), Author Preview (`10061:63465`), Shopping Card (`10055:49447`), Poll (module, `10225:53976`), Two Columns (`9797:141597`, built as Float), Page Break (`10181:191117`), Connatix player (`9734:130736`), Video Player (`9931:43036`), Article Ad - MPU (`9567:22254`), Article item - Footer (`1045:47729`), Footer CTA (`4535:69665`), User Comment Rep (`9676:126334`).
Code: `styles/scss/modules/_article-page-body.scss`, `_article-page-read-more.scss`, `_article-page-newsletter.scss`, `_article-page-factbox.scss`, `_article-page-author.scss`, `_article-page-shopping.scss`, `_article-page-footer.scss` · scripts `scripts/modules/article-page-factbox.js`, `article-page-footer.js` · demo `modules/article-page-body/` (blocks on their own: `anatomy.html`).

---

## 1. Structure

Both sit in Alpha, after `header.article-page-header`. Each carries its own 16px inset.

```html
<div class="layout-alpha">
  <header class="article-page-header">…</header>
  <div class="article-page-body">
    <p>…<a href="…">link</a>.</p>
    <h2 class="h2">…</h2>
    <ul class="article-page-body__bullets"><li>…</li></ul>
    <blockquote class="article-page-body__quote">
      <span class="icon icon--arrow-quote-left" aria-hidden="true"></span>
      <p>…</p>
    </blockquote>
    <figure class="article-page-body__image">
      <div class="article-page-body__photos">
        <button type="button" data-gallery="gallery-1" data-gallery-index="0" aria-label="Open gallery at image 1 of 7"><img src="…" alt="" width="1024" height="768" /></button>
        <span class="btn btn-tertiary-light btn--rect" aria-hidden="true"><span class="icon icon--photos-three"></span>7</span>
      </div>
      <figcaption class="label-sm">…</figcaption>
    </figure>
  </div>
  <footer class="article-page-footer">
    <section class="article-page-footer__topics" aria-labelledby="topics">
      <h2 class="h5" id="topics">More about:</h2>
      <ul><li><a class="btn btn-tertiary-brand btn--sm" href="…">Topic</a></li></ul>
    </section>
    <div class="article-page-cta">
      <button type="button" class="btn btn-secondary-neutral btn--sm" popovertarget="share-sheet"><span class="icon icon--sharing-general" aria-hidden="true"></span>Share</button>
      <a class="btn btn-secondary-neutral btn--sm" href="…"><img src="google-g.svg" width="16" height="16" alt="" /><span class="article-page-cta__short">Add us</span><span class="article-page-cta__long">Add us as a preferred source</span></a>
      <a class="btn btn-brand btn--sm article-page-cta__comments" href="#comments"><span class="icon icon--speechbubble-ellipsis-outline" aria-hidden="true"></span>1.9k comments</a>
    </div>
    <div class="article-page-footer__comments">
      <a class="article-page-footer__comment" href="#comments">
        <p class="label-sm article-page-footer__badge"><span class="icon icon--arrow-up" aria-hidden="true"></span>Best rated <span>5.8k liked</span></p>
        <span class="article-page-footer__avatar" aria-hidden="true">U</span>
        <p class="label-xsm"><b>User_name</b>, Location</p>
        <p class="text-sm">…</p>
      </a>
      <a class="article-page-footer__comment article-page-footer__comment--replied" href="#comments" inert>…Most replied…</a>
    </div>
  </footer>
</div>
```

---

## 2. Body blocks

| Block | Markup | Style |
|---|---|---|
| Paragraph — Default | `p` | Text MD (16), `text/neutral/darker` |
| Paragraph — Large / Small | `p.text-lg` / `p.text-sm` | Text LG (18) / Text SM (14). The editor picks them where a passage needs it |
| Paragraph — Disclaimer | `p.text-xxsm.article-page-body__disclaimer` | Text XXSM (12) italic, `text/neutral/dark` (commercial notes) |
| Heading | `h2.h2` … `h5.h5` | Utility classes (Semibold, 1.2) |
| Bullets | `ul.article-page-body__bullets` | Text md, `text/neutral/dark`; 8px dot `icon/neutral/grey-dark`; 12 between items |
| Quote | `blockquote.article-page-body__quote` | Lora text md on the channel colour (§ Channel colour), radius 8, padding 12 12 16; mark `icon/{channel}/base` 24; text 24 in |
| Image | `figure.article-page-body__image` | See below |

- Links in paragraphs and bullets: Semibold, `text/interaction-primary/default` (hover `-hover`), underlined.
- Spacing: 16 inset, 16 between blocks. Headings and images get 16 more above (32), quotes 8 more (24).
- Body bullets are not the header bullets (`.article-page-header__bullets`: Semibold, keyline above). Kept apart on purpose.

### Image

- One photo keeps its own ratio (CMS crop). Two or three share one row, 8 apart, 276 tall (MD+ 448), cropped to fill (`object-fit: cover`).
- Each photo is a button: a click opens the Article Page Gallery (`data-gallery`) at that photo (`data-gallery-index`, its slide in the gallery, 0-based). The button's `aria-label` names it ("Open gallery at image 4 of 7"), so the photo takes `alt=""`.
- Gallery count: an indicator, not a control — `span` drawn as Button Tertiary Light rect, 8 in from the bottom right of the photos, hidden from screen readers (the label says it). A click on it goes to the photo under it.
- Caption: Label SM Semibold, `text/neutral/darker`, 8 above and below, keyline (`border/translucent-dark/pale`) under it.
- SM-XS: photos full bleed, caption keeps the 16 inset.

### Inserts

Boxes the editor drops between blocks. Each gets 16 more space above (32), like headings. Single (Vertical) works at any width and is the one that can float (below); Double (Landscape) spans Alpha and changes layout from MD (SM-XS falls back to Single).

| Insert | Markup | Style |
|---|---|---|
| Read more | `aside.article-page-read-more[--landscape]` > `h2.h4` + `article.article-card.article-card--md` | Channel colour, radius 8; title H4 Bold; the card transparent, no keyline. Double: MD+ media 228 left |
| Read more Headline Only | `section.article-page-related` > `h2.h4` + `ul > li` (arrow icon + `a.h5`) | Keyline above and below (end to end); H5 links, 16 apart; M+ badge allowed |
| Newsletter Signup | `aside.article-page-newsletter[--landscape]` > banner `img` + `__body` (h2.h4, p, `form.input.input-group.input--sm`, `p.__legal`) | Channel colour, square corners on purpose (decided 2026-12-10). Button "Sign up", sentence case like other buttons (Figma reads "Sign Up"). Double: MD+ banner 224 wide on the left (`picture` swaps in the square crop) |
| Factbox | `aside.article-page-factbox` > `div.article-page-body` + `__actions` (Share) + `button.__more` | Body blocks inside; channel colour, radius 8. A Read more inside: the channel's `base`, lightest text, which keeps its colour on hover; in a Double factbox (across Alpha) it is `--landscape`, in a Single one it is not; the hover surface is white at 10%, as Banner Story's Secondary Stories. SM-XS: 460 tall with "Read more" over a fade until opened (script sets `data-state`); MD+ always open |
| Author Preview | `aside.article-page-author[--landscape]` | Meet the author H5 Bold link; Quote Headline in Lora H4 + Columnist Profile Photo lg; preview Label XSM; newsletter line Label SM; Button Primary Neutral SM (`btn-neutral`, tentative). Channel colour, radius 8. Double: button 224 min, left |
| Shopping Card | `article.article-card.article-page-shopping[--landscape]` | Article Card (hover, keyline, whole card links) pulled out 16 each side so the text lines up. Image at its own ratio; text Label XSM at every breakpoint; price row: now price `span.h3`, then free text by the editor (`<s>RRP</s>`, "Save £10.00"); Shop now Button Primary SM. Double: MD+ square image left |
| Poll | `aside.poll[.poll--landscape]` | The Poll module (`docs/5_Modules__16_Poll.md`), also used on channel landing pages. Image optional; Double: MD+ image left. The body gives it 32 above like the other inserts |
| Article Group | `section.article-group` | The Article Group module (`docs/5_Modules__11_Article-Group.md`). The body's inset stands in for its own 16; Light takes the channel colour, Dark (`--dark`) keeps its own. 3 Columns from MD, a list at SM-XS |
| Podcast Widget | `section.podcast-widget` | The Podcast Widget module (`docs/5_Modules__15_Podcast-Widget.md`). The body's inset stands in for its own 16 left and right: the box and the keyline line up with the text |
| Float | `.article-page-body__float` on a Single insert, a sibling of the paragraphs, before the ones that wrap it (as the live site's `floatRHS`) | MD+ on the right, half the width less 16, 32 from the text, 16 under it; the text wraps round it line by line and runs full width below it. Only paragraphs wrap: any other block starts below the float (`clear`), 16 under it. SM-XS: in the flow where it stands, like any insert. Replaces the Two Columns wrapper (Figma draws it as a component because Figma cannot wrap text) |
| Page Break | `hr.article-page-body__break` | Dashed 1px `border/translucent-dark/subtle`, 8 more space above (24), 16 below. A thematic break, so `hr` (keylines are pseudo-elements; this is not a keyline) |
| Connatix player | `video.article-page-body__video` | 1200:676 on `background/neutral/lighter`. MD+ only: none on mobile (SM-XS), decided 2026-12-15 |
| Video | `figure.video-player` | The full Video Player, Inline (`video-player.js`): title bar, 16:9 video, control bar below (Figma 9931:43036). Not the light Article Card Media player, which is for Home and channel pages. Optional animated preview `video.video-player__preview[data-preview]` in its `.media`: loops until the first play, as the live site. 16 more space above, like Image. SM-XS: full bleed, like the photos |
| Article Ad - MPU | `aside.ad-slot.ad-slot--mpu.article-page-body__ad` | SM-XS only, full-bleed `background/neutral/lighter` band; MD+ hidden (the MPU sits in Beta) |

- Lora in Author Preview and other author / columnist quotes is the default, like Article Card, the body headline and Quote (decided 2026-12-10).

### Channel colour

Quote, Read more, Newsletter Signup, Factbox, Author Preview, Poll and Article Group all take the article's channel colour (Figma draws each in a different one, as examples). One class, `.channel--{section}`, on the article or above it sets them together; no class: Home blue (decided 2026-12-14). Sections: `foundation/_sections.scss`; variables: `foundation/_channel.scss`.

| | Token |
|---|---|
| Box | `background/{channel}/subtlest` |
| Accent (Read more in a Factbox, Poll bars and ring) | `background/{channel}/base` |
| Poll border after a vote | `border/{channel}/subtle` |
| Quote mark | `icon/{channel}/base` |

With `data-theme`, put the class on the same element or inside it.

---

## 3. Footer

| Part | Markup | Notes |
|---|---|---|
| Topics | `section.article-page-footer__topics` | "More about:" H5, then topic links as Button Tertiary Brand SM, 8 apart, wrapping |
| CTA | `div.article-page-cta` | Article Page CTA without Listen. SM-XS Button SM with labels (Google "Add us"); MD+ Button MD (Google "Add us as a preferred source") |
| User Comment Rep | `div.article-page-footer__comments` > `a.article-page-footer__comment` × 2 | Best rated and Most replied, each a link to the comment: a speech bubble on `background/semantic-info/subtlest` (hover `background/neutral/lighter`), radius 8, padding 16; its tail (24×12) points up at the comments button, 64 in from the right |

- Spacing: 32 above and below, 20 between parts (the tail sits in the gap above the comment), 32 under the topics.
- **Rotation:** Best rated and Most replied take turns every 3 seconds, fading (300ms) in one place. The one out of view is `inert` (no focus, not read). Paused while the pointer is over it or it has focus; reduced motion swaps without the fade. Only one comment: no wrapper needed, nothing rotates.
- Topics and the comment are left out when the article has none. No comments yet: the button reads "Comment".
- After the footer, in a Fullwidth section of its own below Alpha and Beta: InBrain, "More stories" (`docs/5_Modules__17_InBrain.md`), then User Comments, `#comments`, in another (`docs/5_Modules__18_User-Comments.md`).
- User Comment Rep: Best rated (default) — arrow-up 12, `semantic-success/base`, "5.8k liked"; Most replied (`--replied`) — arrow-turn-up-left 14, `semantic-info/base`, "78 replied". Then the User Comment Avatar: the reader's initials (Label XSM Semibold, `text/neutral/white`) on a 32 disc, `effect/translucent-dark/moderate`. Beside it the name Bold, location `text/neutral/grey-dark` (Label XSM); comment Text SM, two lines at SM-XS and one from MD, cut with an ellipsis.

---

## 4. Open points

- **Font Resizing (TBD, `1452:10156`):** the reader's Text Size panel (slider, five steps) is not built: not confirmed yet.
- **Image Height "Smaller than 200":** only "Larger than 200" is in Figma so far.
- **Video play icon on Image:** the layer is hidden in Figma; video in the body is the Connatix player (next phase).
- **Author Preview button:** Primary Neutral is not confirmed yet.
- **Next phase:** Live Blog.
