# Poll

A question the reader answers with one tap, then sees how others voted. Used as an insert in the Article Page Body and on channel landing pages.

Figma: Web UI Kit › Poll (10225:53976), before / after a vote (10225:56539): Poll widget (10114:126577: `Breakpoint` MD ≥768 / SM-XS <768, `Type` Vertical (Single) / Landscape (Double), `Poll Result`) · Poll widget - Option (10218:53239: Idle / My select / Others select).
Code: `styles/scss/modules/_poll.scss` · behaviour `scripts/modules/poll.js` · demo `modules/poll/`.

---

## 1. Structure

```html
<aside class="poll poll--landscape">
  <div class="poll__box">
    <!-- optional: the editor adds or removes the image -->
    <div class="media media--large poll__image">
      <img src="…" alt="" />
    </div>
    <h3 class="h4 article-headline">
      <span class="badge badge--md badge--feature article-headline__badge" data-theme="light"><span class="badge__label"><span class="poll__icon" aria-hidden="true"><span></span><span></span><span></span></span>Poll</span></span>
      Question
    </h3>
    <div class="poll__options">
      <button class="btn btn-neutral-inverse btn--rect poll__option" type="button" data-votes="247682">Answer</button>
      …
    </div>
    <p class="text-sm poll__summary"></p>
    <div class="poll__share">
      <p class="text-sm">Share this poll</p>
      <button class="btn btn-neutral-inverse btn--sm" type="button"><span class="icon icon--sharing-general" aria-hidden="true"></span>Share</button>
    </div>
    <!-- optional: the newsletter sign-up, shown after a vote -->
    <form class="poll__newsletter">
      <h4 class="h5"><span class="icon icon--16 icon--envelop-outline" aria-hidden="true"></span>Get the week’s biggest stories in our free newsletter</h4>
      <div class="input input-group input--sm">
        <input class="input__control" type="email" placeholder="Email address" aria-label="Email address" required />
        <button type="submit" class="btn btn-brand btn--sm">Sign up</button>
      </div>
      <p class="label-xxsm">By signing up, … <a href="…">Privacy Policy</a>.</p>
    </form>
  </div>
</aside>
```

| Part | Markup | Style |
|---|---|---|
| Widget | `aside.poll` | 16 inset, `background/neutral/lightest`, keyline under it (16 in from each end), none on the last child of its parent — like a card. In the Article Page Body: no inset, no keyline (the body's inset does it) |
| Box | `div.poll__box` | `--poll-color` (channel `subtlest`), radius 8, padding 16 |
| Image | `div.media.media--large.poll__image` | Optional. Article Card XL crop (358:215). Single: full-bleed at the top; its last 48 fades into the box until a vote. Double: 16 in, radius 4, no fade |
| Question | `h3.h4.article-headline` | H4 Semibold, starting with the Editorial Badge |
| Badge | `span.badge.badge--md.badge--feature.article-headline__badge` | Editorial Badge Feature MD, "Poll" after the icon |
| Icon | `span.poll__icon` > `span` × 3 | Figma `ani-ico-bar-graph`, 12 in a 14 slot, `icon/neutral/white`. A check for 0.8s, then three bars that grow, hold and turn back into the check: 3.2s, looping, CSS only. Reduced motion: the check |
| Summary | `p.text-sm.poll__summary` | After a vote (Figma Post Submission): "1,000,000 votes. 55% of others agreed with you." (the total, then my answer's share), centred, filled in by the script |
| Share row | `div.poll__share` > `p.text-sm` + `button.btn.btn-neutral-inverse.btn--sm` | After a vote: "Share this poll" Text SM Semibold, Share Button Primary Neutral Inverse SM with `ico-sharing-general` on the right |
| Newsletter | `form.poll__newsletter` | Optional: left out of the HTML when not used. After a vote (Figma Poll widget - Newsletter Signup Form, 10235:63205): keyline above (`border/translucent-dark/pale`, full width) and 16; title H5 Bold after `ico-envelop-outline` 16; Input Group SM with Button Primary SM; legal line Label XXSM italic `text/neutral/dark`, Privacy Policy link Semibold `text/interaction-primary/default` |
| Answers | `div.poll__options` > `button.btn.btn-neutral-inverse.btn--rect.poll__option` | Button Primary Neutral Inverse MD, Rectangular; padding 10 12, label left, a long answer wraps and the button grows from 40. 8 apart |

- Spacing: 16 between all parts (image, question, answers, summary, share row, the newsletter's keyline). Newsletter: 16 to the title, 8 to the field, 16 to the legal line.
- Summary, share row and newsletter are in the HTML and hidden until a vote (CSS: `.poll:not([data-state])`).
- **Single** (Vertical) is the default: one column, any width (Beta, a column, the Two Columns insert). **Double** (Landscape, `--landscape`), used less often, in wide columns: from MD the image sits left, everything else right, half each, 32 apart; SM-XS and Double without an image as Single.
- On a channel page the widget goes straight into the column (`.layout-alpha`, `.layout-beta`, `.layout-col`), like a card.

## 2. Channel colour

Three variables, default News cyan (as Figma):

```scss
.poll {
  --poll-color: var(--color-background-sport-green-subtlest);
  --poll-accent: var(--color-background-sport-green-base);
  --poll-border: var(--color-border-sport-green-subtle);
}
```

`--poll-accent` draws the result bar and the ring round my answer (Figma `border/news-cyan/base`, the same colour).

## 3. Voting

`scripts/modules/poll.js`. State on the poll: `data-state` (`voted` animates, `shown` lands at once, `reset` puts the bars back to 0 without a transition); on the answers: `aria-pressed`, and `--poll-share` (the share, read by the bar's width).

- A tap on an answer counts it (+1 to its `data-votes`) and shows the results, the summary, the share row and the newsletter form.
- **Change of mind:** a tap on another answer moves the vote (-1 from the old answer, +1 to the new), moves the ring and tick, and plays the results again from 0, numbers and summary updated. 
- **Undo:** a tap on my own answer takes the vote back (-1) and returns the poll to its first state: no results, summary, share row and newsletter hidden, nothing marked.
- **Every answer:** a result bar from the left, `--poll-accent` at 25% opacity, as wide as its share, under the label. On the right, 8 in: share Label MD Bold, under it `ico-person-outline` 12 (my answer: `ico-person-tick`) and the votes, Label XXSM `text/neutral/grey-dark` (my answer Semibold). They take only the width they need; the label gets the rest, 8 apart (Figma keeps a fixed 96 on the right).
- **Shares** are whole numbers that always add up to 100: rounded down, then the points left over go to the largest remainders (247,682 / 555,174 / 197,144 = 25 / 55 / 20, not 25 / 56 / 20).
- **Box:** turns `background/neutral/lighter` with a 1px border inside in `--poll-border` (channel `border/{channel}/subtle`); the channel colour stays in the border, the bars and my ring.
- **Every answer:** 2px ring outside the button (Figma stroke Outside), `border/neutral/lightest`.
- **My answer** (`aria-pressed="true"`): the ring in `--poll-accent`, `ico-tick-circle` 16 before the label (4 apart, on the first line).
- **Animation:** the bars grow from 0 to their share (600ms, ease-out) while each % counts up from 0 over the same time. Reduced motion: both land at once.
- A poll already answered (an answer with `aria-pressed="true"` in the HTML) opens on its results, without the animation.

## 4. Open points

- **After signing up:** Figma has only the Default state; no success or error state yet. The prototype form does nothing on submit (the browser checks the email format).
- **Box bottom:** Figma leaves 32 under the legal line (the Paragraph's own 16 + the card's 16). Built as 16, like the other sides.
- **Answer corners:** Figma's Option is radius 6; the library's Rectangular MD button is 8 (kept).
- **Votes:** the prototype keeps counts in `data-votes` and forgets the vote on reload.
