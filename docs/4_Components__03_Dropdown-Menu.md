# Dropdown Menu

A Dropdown Menu is the panel that drops down from a trigger (a select field, a button, a "more" icon): an optional title, then a list of items to pick from or act on. It is temporary — it closes when an item is chosen, on an outside click or on Esc. The trigger is not part of it; it belongs to the component that opens the menu.

Figma: Web UI Kit › Dropdowns (`175:5715`) — Dropdown Box, Dropdown Title, Dropdown Item

---

## 1. Anatomy

| Element | Class | Description |
|---|---|---|
| **Box** | `.dropdown-menu` | `color/background/neutral/white`, 8px corners, **Elevation 4** (`--elevation-4`). Width from the page (Figma 277px); items never narrower than 176px |
| **Title** *(optional)* | `__title` | Figma "Dropdown Title" (`175:6629`). Icon 32 *(optional)* + heading (label-md Semibold) and description *(optional;* label-xxsm Regular, `text/neutral/grey-dark`), 4px apart. Padding 12 top · 8 sides · 16 bottom; a keyline below, end to end (Divider, Padding None). The text is centred on the icon when it is shorter (no description); a longer text keeps the icon at the top. Leave it out when the list needs no introduction and start the list with a Group Title instead |
| **List** | `__list` | 8px inset. Scrolls when the box is capped with `max-height`; thin scrollbar in `background/neutral/grey-light` |
| **Item** | `__item` | Icon 18 *(optional)* + label (label-sm Semibold, `text/neutral/darker`) + tick when selected. Padding 12 × 8, 8px gap, 4px corners |
| **Group Title** | `__group` | Heading for the items below it — label-sm Semibold, `text/neutral/grey-dark`, 8px top and bottom. No side padding, so it sits 8px further out than the items: it heads a block, it is not an item |
| **Space (Keyline)** | `__separator` | 6px · keyline (Divider, Padding None) · 6px — between groups of items |
| **Space (Empty)** | `__space` | 12px gap — between groups when a keyline is too strong |

---

## 2. Item states

| State | Style | Code |
|---|---|---|
| **Default** | Transparent (`translucent-dark/clear`) | — |
| **Hover** | `background/neutral/light` — as Button Quaternary Neutral | `:hover` (`.is-hover` for demos) |
| **Selected** | `background/home-blue/subtlest` + tick in `icon/home-blue/base` on the right | `aria-selected="true"` |
| **On / Off** (toggle item) | Toggle SM at the end of the item: off `effect/translucent-dark/pale`, on `background/interaction-primary/default` (Toggle Switch) | `role="menuitemcheckbox"` + `aria-checked` on the item |
| **Negative** | Text and icon `text/` · `icon/interaction-negative/default` (hover `…/hover`), for an action that takes something away (Unfollow, Remove). Not in Figma yet | `.dropdown-menu__item--negative` |
| **Disabled** | 25% opacity, no hover | `disabled` / `aria-disabled="true"` |
| **Focus** | 2px `border/home-blue/base` outline, inside the item | `:focus-visible` |

- Focus is not in Figma. The outline sits inside the item (`outline-offset: -2px`) because the scrolling list would clip a ring outside it.
- Icons are `.icon` (Foundation › Iconography): the tick in `icon/home-blue/base` (`--icon-color`), item and title icons in the default black. A channel colour icon stays `<img>`.

---

## 3. Usage

- **Pick one** (Country, City, sort order): `role="listbox"` on the list, `role="option"` + `aria-selected` on each item. One item selected at a time.
- **Act** (Share, Report, Save): `role="menu"` on the list, `role="menuitem"` on each item; no selected state.
- **Settings that switch on and off** (alerts for a followed columnist): `role="menu"` on the list, `role="menuitemcheckbox"` + `aria-checked` on the item, `span.toggle.toggle--sm` (`aria-hidden`) at its end. The whole item is the switch; the Toggle only draws it, so there is no button inside a button. Each click commits at once, as a Toggle. Not in Figma yet (added 2026-12-08 for Article Page Columnist Byline › Following).
- **A hint under the label** (why an item is off, what to do): wrap the text in `span.dropdown-menu__label` with a `span.dropdown-menu__description` (Label XXSM, `text/neutral/grey-dark`, 2px under the label). Not in Figma yet.
- **Title or not:** use the Dropdown Title when the menu needs a heading with an icon or a line of explanation (e.g. choosing a city or a team). For a short, self-explanatory list (e.g. Sort by) leave it out and open the list with a Group Title.
- Group long lists with Group Titles; split groups with Space (Keyline), or Space (Empty) when the groups already read as separate.
- Icons are optional but all-or-nothing within a list — don't mix items with and without icons.
- Disabled items stay in the list (so the reader sees the option exists) but cannot be chosen.
- Cap the height where the list could run off-screen; the list scrolls, the title stays.
- Elevation 4 — never put a Dropdown Menu over a modal scrim without raising it (Foundation › Elevation).

---

## 4. Code

```html
<div class="dropdown-menu">
  <div class="dropdown-menu__title">
    <span class="icon icon--32 icon--gear" aria-hidden="true"></span>
    <p class="dropdown-menu__heading">
      Dropdown Title
      <span class="dropdown-menu__description">Description</span>
    </p>
  </div>
  <div class="dropdown-menu__list" role="listbox" aria-label="Dropdown Title">
    <div class="dropdown-menu__group" role="presentation">First Menus</div>
    <button class="dropdown-menu__item" type="button" role="option" aria-selected="true">
      <span class="icon icon--compass" aria-hidden="true"></span>
      Menu Label
      <span class="icon icon--tick dropdown-menu__tick" aria-hidden="true"></span>
    </button>
    <div class="dropdown-menu__separator" role="separator"></div>
    …
  </div>
</div>
```

Toggle item (on / off):

```html
<div class="dropdown-menu__list" role="menu" aria-label="Alerts">
  <button class="dropdown-menu__item" type="button" role="menuitemcheckbox" aria-checked="false">
    <span class="icon icon--bell-outline" aria-hidden="true"></span>
    Browser notifications
    <span class="toggle toggle--sm" aria-hidden="true"><span class="toggle__disk" data-theme="light"></span></span>
  </button>
</div>
```

- **Items sit straight in the list**; the label is plain text (the tick is pushed to the end with `margin-left: auto`).
- **Pick one** (listbox): `div` list, `button[role=option]` items. **A list of links** (e.g. the Edition menu): `ul > li > a.dropdown-menu__item` — a real list, so `li` stays.

| | File |
|---|---|
| Styles | `styles/scss/components/_dropdown-menu.scss` |
| Demo | `components/dropdown-menu/` |

Opening and closing (trigger, outside click, Esc, arrow keys) is the job of the component that uses the menu; the demo only switches the selection on click.

---

## 5. Figma notes

- **Name:** the Figma page is "Dropdowns"; the component is called Dropdown Menu in code and docs (the panel only — "Dropdown" alone would include the trigger).
- **Title weight:** was label-md **Bold**; changed to **Semibold** in Figma (`dmw_sans/label-md/Semibold`) — Semibold is the label emphasis, Bold is kept for Display and H1–H2.
- **Title keyline:** the Dropdown Title used the App keyline (`border/neutral/light`) — a wrong component instance. Code uses the Web keyline (`border/translucent-dark/pale`).
- **Hover:** Figma uses `effect/translucent-dark/pale`; code follows Button Quaternary Neutral (`background/neutral/light`).
