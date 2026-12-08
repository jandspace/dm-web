"""Generates modules/article-card/index.html (Article Card demo page).

Card markup is built here; the page shell, toolbar and demo script live in
card_template.html ({body} is replaced with the generated cards).

Run from the repo root:
    python3 tools/demo-generators/article-card/gen_card.py > modules/article-card/index.html
"""

HEADLINE = "Headline of Daily Mail article preview card - lorem ipsum dolor sit amet, con sectetur adipis jandspace"
PREVIEW = "Preview Text - Lorem ipsum dolor sit amet, con sectetur ad ipiscing elit, quis que quis massa sit a met ex con sectetur dovi fermentum. Duis phare tra suscip zit."  # SM Left (built in); same short text the template uses for MD
IMG = '<img src="../../assets/images/article-card-placeholder.jpg" alt="" />'
IMG_PORTRAIT = '<img src="../../assets/images/article-card-placeholder-portrait.jpg" alt="" />'
BADGE_SIZE = {2: "lg", 3: "md", 4: "md", 5: "sm", 6: "xs"}
MPLUS = '<img class="badge__mplus" src="../../assets/images/mail-plus-lozenge.svg" alt="M+" />'
# Article Card Metadata — Channel Only (modules/article-card-metadata)
META = ('<div class="article-card__metadata article-card-metadata">'
        '<a class="article-card-metadata__channel" href="#channel"><span class="article-card-metadata__channel-text">Channel</span></a>'
        '<a class="article-card-metadata__comments" href="#comments" aria-label="9.9k comments">'
        '<span class="icon icon--speechbubble-ellipsis article-card-metadata__comments-icon" aria-hidden="true"></span>'
        '9.9k<span class="article-card-metadata__comments-word">comments</span></a>'
        '</div>')


def headline(level, kind, indent):
    pad = " " * indent
    if kind is None:
        return f'{pad}<h3 class="h{level} article-headline"><a class="article-card__link" href="#article">{HEADLINE}</a></h3>'
    size = BADGE_SIZE[level]
    mplus = MPLUS if kind == "mplus" else ""
    return "\n".join([
        f'{pad}<h3 class="h{level} article-headline">',
        f'{pad}  <span class="badge badge--{size} badge--highlight article-headline__badge" data-theme="light"',
        f'{pad}    >{mplus}<span class="badge__label">Exclusive</span></span',
        f'{pad}  > {HEADLINE}',
        f'{pad}</h3>',
    ])


IMAGE_ONLY_HEADLINE = "Lorem ipsum dolor sit amet, con sectetur ad ipiscing elit, pellente sque"


def image_only(scale, level, span=""):
    """Image Only card — headline + Read more over the image, badge signposted top-left."""
    cls = f"article-card article-card--image-only article-card--image-only-{scale}" + (f" {span}" if span else "")
    img = IMG_PORTRAIT if scale == "medium" else IMG
    return "\n".join([
        f'    <article class="{cls}">',
        '      <div class="article-card__media">',
        f'        {img}',
        '        <div class="article-card__overlay">',
        f'          <h3 class="h{level} article-headline"><a class="article-card__link" href="#article">{IMAGE_ONLY_HEADLINE}</a></h3>',
        '          <span class="btn btn-quaternary-dark btn--xs article-card__read-more" aria-hidden="true">Read more<span class="icon icon--arrow-right-light" aria-hidden="true"></span></span>',
        '        </div>',
        '        <div class="article-card__signpost"></div>',
        '      </div>',
        f'      {META}',
        '    </article>'])


def card(type_mod, level, kind=None, span="", with_preview=False):
    cls = f"article-card article-card--{type_mod}" + (f" {span}" if span else "")
    # Demo-only marker: SM: Left Thumb with Preview is --sm-left + preview text
    demo = ' data-demo-type="sm-left-preview"' if with_preview else ""
    img = IMG_PORTRAIT if type_mod == "md-vertical" else IMG
    media = f'      <div class="article-card__media">{img}</div>'
    if type_mod == "md-vertical":
        return "\n".join([
            f'    <article class="{cls}">',
            headline(level, kind, 6),
            media,
            f'      {META}',
            '    </article>'])
    # SM Left with Preview: thumbnail + preview come as one block (CMS), shown from LG
    preview = [f'        <p class="article-card__preview">{PREVIEW}</p>'] if with_preview else []
    return "\n".join([
        f'    <article class="{cls}"{demo}>',
        media,
        '      <div class="article-card__body">',
        headline(level, kind, 8),
        *preview,
        f'        {META}',
        '      </div>',
        '    </article>'])


def section(title, note, cards):
    return "\n".join([
        '    <!-- ════════════════════════════════════════════════════',
        f'         {title.upper()}',
        f'         {note}',
        '    ════════════════════════════════════════════════════ -->',
        '    <div class="demo-card-section demo-span-3">',
        f'      <h2 class="demo-section-title">{title}</h2>',
        f'      <p class="demo-card-section__note">{note}</p>',
        '    </div>',
        "\n\n".join(cards)])


trio = [None]
sections = [
    ("XL", "2 columns (or full width) · media 358:215 · H2",
     [card("xl", 2, None, "demo-span-2")]),
    ("XL (Horizontal)", "2 columns · text left, media right from MD · media 358:215 · H3",
     [card("xl-horizontal", 3, None, "demo-span-2")]),
    ("XL (Triple)", "Full width · 50/50 split from LG · media 358:215 · H2",
     [card("xl-triple", 2, None, "demo-span-3")]),
    ("MD (Vertical Media)", "1 column · headline, portrait media 2:3, metadata · H2",
     [card("md-vertical", 2, k) for k in trio]),
    ("MD", "1 column · media 358:215 · H5",
     [card("md", 5, k) for k in trio]),
    ("SM: Left Thumb with Preview", "1 column · SM: Left Thumb with preview text · LG+: headline, then thumbnail 4:3 + preview text, then metadata · MD/SM-XS: thumbnail left, no preview (XL 152 on hold · LG 144 · MD/SM-XS 128px) · H6",
     [card("sm-left", 6, k, with_preview=True) for k in trio]),
    ("SM: Left Thumb", "1 column · thumbnail 4:3 on the left at every breakpoint, no preview (XL 152 on hold · LG 120 · MD/SM-XS 128px) · H6",
     [card("sm-left", 6, k) for k in trio]),
    ("SM: Right Thumb (Puff)", "1 column · thumbnail 4:3 on the right from LG, on the left at MD and SM-XS · H6 · comment count without the word",
     [card("sm-right", 6, k) for k in trio]),
    ("Image Only (Large)", "2 columns · headline on the image · media 358:215 (SM-XS 15:16) · H3 · badge top-left",
     [image_only("large", 3, "demo-span-2")]),
    ("Image Only (Medium)", "1 column · headline on the image · media 15:16 · H5 · badge top-left",
     [image_only("medium", 5)]),
]

body = "\n\n".join(section(*s) for s in sections)
TEMPLATE = open(__file__.replace('gen_card.py', 'card_template.html')).read()
print(TEMPLATE.replace('{body}', body), end='')
