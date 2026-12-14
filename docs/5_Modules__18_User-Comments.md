# User Comments

The readers' comments on an article. It sits in a Fullwidth section of its own (996 at LG), after InBrain. The Article Page Footer's comments button and comment bubble link to it (`#comments`).

Figma: Web UI Kit › User Comments (`149:3077`): Comment Preview (`10114:94123`: MD ≥768, SM-XS <768), Comment items (`4505:25621`), User Comment Avatar (`4505:25526`).
Code: `styles/scss/modules/_user-comments.scss` · demo `modules/user-comments/` · on the article page `modules/article-page-body/`.

**Version 1 is layout only**, except View replies and voting (`scripts/modules/user-comments.js`). The rest: see § 4.

---

## 1. Structure

```html
<section class="layout-full inbrain">…</section>
<section class="layout-full user-comments" id="comments" aria-labelledby="comments-title">
  <header class="user-comments__header">
    <h2 class="h4" id="comments-title"><span class="icon icon--speechbubble-ellipsis" aria-hidden="true"></span><span><b>1,234</b> comments</span></h2>
    <button type="button" class="btn btn-secondary-neutral btn--sm" aria-label="Share">…<span class="user-comments__label">Share</span></button>
    <button type="button" class="btn btn-secondary-neutral btn--sm" aria-label="Login">…</button>
  </header>
  <form class="user-comments__form">…avatar, .input, Comment button, rules line…</form>
  <div class="user-comments__sort" role="group" aria-label="Sort comments">…</div>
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
  <p class="text-xsm">…disclaimer…</p>
  <p class="text-xsm user-comments__links">…Terms, Privacy, Feedback…</p>
</section>
```

| Part | Notes |
|---|---|
| Header | H4: the count Bold, "comments" Regular. Share and Login: Button SM, Secondary Neutral |
| Form | Avatar LG (44), Input (44 high, as the avatar), Button MD Primary, disabled while the field is empty |
| Sort | Button SM: selected Primary Neutral with `aria-pressed="true"`, the others Tertiary Neutral |
| Show more | Button SM Primary, full width, 480 at most |

## 2. Comment

| Variant | Markup |
|---|---|
| Default | `li.user-comment` |
| Anonymous | `icon--person` in the avatar instead of initials |
| Has replies | `ul.user-comment__replies` inside the comment. One level |
| View replies | Three replies or more: the first 2, then `li > button.user-comment__view`. `data-replies` on the list is the total |
| My comment | `.user-comment--mine`: `background/home-blue/subtlest`, 4px `border/home-blue/base` bar |
| My comment, pending | `span.user-comment__pending` above the text |

- A line joins a comment to its replies and stops 4 before the reply's avatar (or "View replies"). CSS draws it.
- **Voting:** a tap fills the arrow (`arrow-up-outline` → `arrow-up`, `aria-pressed="true"`), tints its half (`background/semantic/success/subtlest`, down `error/subtlest`) and adds 1. A tap on my vote takes it back; a tap on the other arrow moves it there.
- **Vote count:** short from 1,000, lower-case k as in Article Card Metadata: 999, 4.8k, 12k. The exact number is in `data-votes` (put it in the markup from 1,000) and in the `aria-label` ("Vote up, 4,812").
- **Vote motion:** the arrow crouches, jumps the way it points at 150% and lands (500ms). From the top of the jump a second arrow flies on, growing to 400% as it fades (550ms). The new number slides in. On hover the arrow leans 2px the way it points. Taking a vote back has no motion; none at all with reduced motion.
- **Mobile:** voting does nothing in the page below MD. It works inside a `dialog`, ready for the modal (§ 4).
- **View replies:** a thread shows 2 replies. "View 97 more replies" fills it up to 20 (the 2 included), then 20 more each time, and counts what is left. It goes away when every reply is shown.
- No Collapse replies: a Figma variant (`4505:25676`), dropped on 2026-12-14.
- The prototype copies its sample replies to make up the number; in production the next 20 come from the server.
- Vote: up `text/interaction-positive`, down `text/interaction-negative`; 149 wide, narrower when the row is short of room.
- Keyline between comments, end to end inside the module's 16 inset. None between a comment and its replies.

## 3. Breakpoints

| | SM-XS <768 | MD ≥768 |
|---|---|---|
| Share, Login, Comment | Icon only (the `aria-label` names them) | Icon and label |
| Sort | Scrolls sideways when it does not fit | Fits |
| Taking part | In a modal only (not built yet, § 4) | In the page |

## 4. Open points

- **Mobile modal, next version:** on mobile, readers take part in the comments only in a modal; the module in the page is a preview. To settle: what opens it (the field, Reply, vote, sort, Show more), what the preview still does by itself (scroll, View replies), and the modal's design. The Modal component's bottom sheet (`.modal--fullwidth`) stops at 80% of the viewport; a full-screen size does not exist yet.
- **Behaviour, next version:** sort, post, reply form, login, comment menu, show more.
- **My comment as a reply** is not in Figma, so not built.

## 5. Figma notes

- **Width:** Comment Preview MD is drawn at 664; on the page the module fills the Fullwidth section.
- **Input:** `background/neutral/lighter` in Figma; built with the Input component's default, white.
- **Pending line:** SF Pro and an SF Symbol in Figma (copied from iOS); built in Inter with `info-circle-outline`.
- **Avatar:** grey (`background/neutral/grey-light`) in Comment Preview, blue in the component; built grey. The Article Page Footer's avatar is a darker grey (`effect/translucent-dark/moderate`).
