# User Comments

The readers' comments on an article. It sits in a Fullwidth section of its own (996 at LG), after InBrain. The Article Page Footer's comments button and comment bubble link to it (`#comments`).

Figma: Web UI Kit › User Comments (`149:3077`): Comment Preview (`10114:94123`: MD ≥768, SM-XS <768), Comment items (`4505:25621`), User Comment Avatar (`4505:25526`).
Code: `styles/scss/modules/_user-comments.scss` · demo `modules/user-comments/` · on the article page `modules/article-page-body/`.

**Version 1 is layout only**, except View replies, voting and the mobile modal (`scripts/modules/user-comments.js`). The rest: see § 4.

---

## 1. Structure

```html
<section class="layout-full inbrain">…</section>
<section class="layout-full user-comments" id="comments" aria-labelledby="comments-title">
  <header class="user-comments__header">
    <h2 class="h4" id="comments-title"><span class="icon icon--speechbubble-ellipsis" aria-hidden="true"></span><span><b>1,234</b> comments</span></h2>
    <button type="button" class="btn btn-secondary-neutral btn--sm" aria-label="Share">…<span class="user-comments__label">Share</span></button>
    <button type="button" class="btn btn-secondary-neutral btn--sm" aria-label="Login">…</button>
    <button type="button" class="btn btn-secondary-neutral btn--sm btn--icon-only user-comments__close" aria-label="Close">…xmark-light…</button>
  </header>
  <div class="user-comments__article"><img src="…" alt="" width="72" height="54" /><p class="h6 article-headline">…</p></div>
  <form class="user-comments__form">…avatar, .input, Comment button, rules line…</form>
  <div class="user-comments__sort" role="group" aria-label="Sort comments">…</div>
  <div class="user-comments__body">  <!-- the part that scrolls in the modal -->
  <ul class="user-comments__list">
    <li class="user-comment">
      <span class="user-comment__avatar" aria-hidden="true">UN</span>
      <p class="label-xsm user-comment__name"><b>User Name</b>, Location</p>
      <button type="button" class="btn btn-quaternary-neutral btn--sm btn--icon-only user-comment__menu" aria-label="More options">…</button>
      <p class="text-sm user-comment__text">…</p>
      <div class="text-xsm user-comment__actions">
        <time>7h ago</time>
        <button type="button" class="user-comment__reply">Reply</button>
        <div class="user-comment__vote">…up, down…</div>
      </div>
      <ul class="user-comment__replies"><li class="user-comment">…</li></ul>
    </li>
  </ul>
  <button type="button" class="btn btn-brand btn--sm user-comments__more">Show 1,231 more comments</button>
  <div class="loading-dots user-comments__loading" role="status"><span></span><span></span><span></span><span class="loading__text">Loading…</span></div>
  <p class="text-xsm">…disclaimer…</p>
  <p class="text-xsm user-comments__links">…Terms, Privacy, Feedback…</p>
  </div>
</section>
```

| Part | Notes |
|---|---|
| Header | H4: the count Bold, "comments" Regular. Share, Login and Close: Button SM, Secondary Neutral. Close shows in the modal only |
| Article | Modal only: the article's image (72 × 54, 4px corners) and headline (H6) |
| Form | Avatar LG (44), Input (44 high, as the avatar), Button MD Primary, disabled while the field is empty |
| Sort | Button SM: selected Primary Neutral with `aria-pressed="true"`, the others Tertiary Neutral |
| Show more | Button SM Primary, full width, 480 at most. The list opens with 3 comments (their replies with them); the rest wait with `hidden` on their `li`. Show more shows them and counts what is left. In production the next comments come from the server |
| Loading | `div.loading-dots.user-comments__loading` (Loading › Content loading — Ellipsis) after Show more. Mobile modal only: infinite scroll (below) |

## 2. Comment

| Variant | Markup |
|---|---|
| Default | `li.user-comment` |
| Anonymous | `icon--person` in the avatar instead of initials |
| Has replies | `ul.user-comment__replies` inside the comment. One level |
| View replies | Three replies or more: the first 2, then `li > button.user-comment__view`. `data-replies` on the list is the total |
| Collapse replies | The same button once every reply is shown: `aria-expanded="true"`, `icon--chevron-up` |
| My comment | `.user-comment--mine`: `background/home-blue/subtlest`, 4px `border/home-blue/base` bar |
| My comment, pending | `span.user-comment__pending` above the text |

- A line joins a comment to its replies and stops 4 before the reply's avatar (or "View replies"). CSS draws it.
- **Voting:** a tap fills the arrow (`arrow-up-outline` → `arrow-up`, `aria-pressed="true"`), tints its half (`background/semantic/success/subtlest`, down `error/subtlest`) and adds 1. A tap on my vote takes it back; a tap on the other arrow moves it there.
- **Vote count:** short from 1,000, lower-case k as in Article Card Metadata: 999, 4.8k, 12k. The exact number is in `data-votes` (put it in the markup from 1,000) and in the `aria-label` ("Vote up, 4,812").
- **Vote motion:** the arrow crouches, jumps the way it points at 150% and lands (500ms). From the top of the jump a second arrow flies on, growing to 400% as it fades (550ms). The new number slides in. On hover the arrow leans 2px the way it points. Taking a vote back has no motion; none at all with reduced motion.
- **Mobile:** below MD voting works in the modal (§ 3).
- **View replies:** a thread shows 2 replies. "View 97 more replies" fills it up to 20 (the 2 included), then 20 more each time, and counts what is left.
- **Collapse replies** (`4505:25676`): once every reply is shown, the same button reads "Collapse replies" with `chevron-up`, in `text/neutral/grey-dark` (`aria-expanded="true"`). A tap takes the thread back to its first 2 replies and to "View 97 more replies", and scrolls the button into view.
- The prototype copies its sample replies to make up the number; in production the next 20 come from the server.
- Vote: up `text/interaction-positive`, down `text/interaction-negative`; 149 wide, narrower when the row is short of room.
- Keyline between comments, end to end inside the module's 16 inset. None between a comment and its replies.

## 3. Breakpoints

| | SM-XS <768 | MD ≥768 |
|---|---|---|
| Share, Login, Comment | Icon only (the `aria-label` names them) | Icon and label |
| Sort | Scrolls sideways when it does not fit | Fits |
| Taking part | In a full-screen modal only | In the page, or in the modal from a comments link |

### Modal

Every link to `#comments` (Article Page CTA, Sticky Navbar, the footer's comment previews) opens the section in a modal: the script moves it into a `dialog.modal.user-comments-modal` and calls `showModal()`. Close or Esc puts it back, and the page returns to where the reader was.

| | SM-XS <768 | MD ≥768 |
|---|---|---|
| In the page | No section | The section stays after InBrain |
| Box | Full screen | Over the Alpha column (its left and width), the viewport's height, no scrim |
| Rest of the page | Covered | Clickable: Beta links, Side Ads. The script opens it with `show()`, not `showModal()`, so the page is not inert; Esc is handled by the script |
| Opens | Slides up from the bottom, 450ms (slower than the Modal's 200: it covers the whole height); none with reduced motion | Same |
| Before it opens | — | The page scrolls to the top of the Alpha column, unless it is already past it |
| Stays in place | Header at the top, then the sort row sticks under it once the article block has scrolled away; the form at the bottom on `background/neutral/light` | Header, article, form, sort |
| Scrolls | The whole section (`.user-comments`): article block, comments, then the Ellipsis loader (infinite scroll, no Show more) | `__body` (16 at the bottom): comments, Show more, disclaimer, Terms · Privacy · Feedback |

- `div.user-comments__body` wraps the list, Show more and terms; in the page it adds nothing.
- The page does not scroll while the modal is open (Modal component), and the Sticky Navbar slides up out of view with its own hide transition (Figma). The script adds the (closed) dialog before the auto-scroll, so the bar does not appear on the way down and leave again.
- **Infinite scroll (SM-XS modal):** no Show more. While comments are left the Ellipsis loader sits under the list; when it scrolls into view the next 5 come in (the prototype waits 800ms to show the loader). When none are left it goes away.
- `meta[name="theme-color"]` takes the modal's colour while it is open, so a phone's browser bar matches it (Figma draws a light status bar).
- Figma: SM-XS `10330:148256`, Desktop `10330:145018` (Comment Modal 648 wide, from the Alpha content's left to the column's right edge; built as the whole Alpha column, 664).

## 4. Open points

- **Terms on mobile:** the SM-XS modal leaves the disclaimer and links out (Figma). With infinite scroll there is no end to put them after.
- **Behaviour, next version:** sort, post, reply form, login, comment menu, show more.
- **My comment as a reply** is not in Figma, so not built.

## 5. Figma notes

- **Width:** Comment Preview MD is drawn at 664; on the page the module fills the Fullwidth section.
- **Input:** `background/neutral/lighter` in Figma; built with the Input component's default, white.
- **Pending line:** SF Pro and an SF Symbol in Figma (copied from iOS); built in Inter with `info-circle-outline`.
- **Avatar:** blue (`background/semantic-info/subtle`), as User Comment Avatar (`4505:25526`): MD 32 (initials label-xsm, person icon 14), LG 44 (label-lg, icon 18). Its SM (24) is not used here, so not built. The Article Page Footer's avatar stays darker grey (`effect/translucent-dark/moderate`).
