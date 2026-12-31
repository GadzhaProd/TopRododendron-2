---
name: Top Rhododendrons
description: The approved design of the nursery's website, recorded from the mockup pages listed in BUILD-MAP.md, with the owner's resolutions for the Next.js port.
colors:
  page: "#f1efea"
  paper: "#fbfaf8"
  stone: "#e6e3dc"
  photo-ground: "#dcd9d0"
  line-neutral: "rgba(20, 20, 19, 0.14)"
  line-moss: "rgba(63, 74, 55, 0.2)"
  ink: "#141413"
  ink-2: "#45443f"
  ink-muted: "#5f5e58"
  moss: "#3f4a37"
  leaf: "#8b9a7c"
  sage: "#b3c39b"
  sage-soft: "#c3cfae"
  sage-pale: "#d3ddc2"
  sage-mist: "#e4e9d8"
  butter: "#e6dcb0"
  butter-pale: "#eae1bf"
  blush: "#ecd6d2"
  wine: "#7b2843"
  wine-logo: "#5e1d31"
  wine-text: "#6e2440"
  wine-hero: "#8a2d4b"
  wine-on: "#fdf3ee"
  night: "#1e231b"
  night-text: "#e9e8e2"
  night-label: "#b9c4ab"
  error: "#9b3b2f"
typography:
  display:
    fontFamily: "Newsreader, Georgia, 'Times New Roman', serif"
    fontSize: "min(11.5vw, clamp(2.125rem, max(4.6vw, 2.5vw + 1.34375rem), 4.125rem))"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.018em"
    fontFeature: "lnum"
  page-title:
    fontFamily: "Newsreader, Georgia, 'Times New Roman', serif"
    fontSize: "min(11.5vw, clamp(2.125rem, 3.6vw, 3.375rem))"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.018em"
    fontFeature: "lnum"
  headline:
    fontFamily: "Newsreader, Georgia, 'Times New Roman', serif"
    fontSize: "min(10vw, clamp(1.875rem, 3.35vw, 3rem))"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.014em"
    fontFeature: "lnum"
  subhead:
    fontFamily: "Newsreader, Georgia, 'Times New Roman', serif"
    fontSize: "min(8.5vw, clamp(1.625rem, 2.4vw, 2.125rem))"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.014em"
  title:
    fontFamily: "Newsreader, Georgia, 'Times New Roman', serif"
    fontSize: "min(7.5vw, clamp(1.375rem, 1.7vw, 1.5rem))"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.014em"
  figure:
    fontFamily: "'Nunito Sans', system-ui, sans-serif"
    fontSize: "min(7.5vw, clamp(1.375rem, 1.7vw, 1.5rem))"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "'Nunito Sans', system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 1.25vw, 1.125rem)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "'Nunito Sans', system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "'Nunito Sans', system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 650
    lineHeight: 1.5
  small:
    fontFamily: "'Nunito Sans', system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 430
    lineHeight: 1.5
  nav:
    fontFamily: "'Nunito Sans', system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 430
    lineHeight: 1.5
    letterSpacing: "0.01em"
  micro:
    fontFamily: "'Nunito Sans', system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 430
    lineHeight: 1.35
rounded:
  pill: "999px"
  card: "28px"
  card-phone: "22px"
  photo: "20px"
  choice: "16px"
  field: "14px"
  chip: "12px"
  sheet: "10px"
spacing:
  section: "clamp(64px, 7vw, 100px)"
  gutter: "clamp(20px, 4vw, 80px)"
  frame: "1440px"
  header-inset: "12px"
  tap: "44px"
components:
  button-primary:
    backgroundColor: "{colors.wine}"
    textColor: "{colors.wine-on}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 32px"
    height: "54px"
  button-primary-hero:
    backgroundColor: "{colors.wine-hero}"
    textColor: "#ffffff"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 32px"
    height: "56px"
  button-compact:
    backgroundColor: "{colors.wine}"
    textColor: "{colors.wine-on}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "40px"
  button-outline:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.wine-text}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 32px"
    height: "54px"
  header-pill:
    backgroundColor: "rgba(252, 251, 248, 0.94)"
    textColor: "{colors.ink}"
    typography: "{typography.nav}"
    rounded: "{rounded.pill}"
    height: "56px"
    width: "min(1024px, 100% - 32px)"
  card-field:
    backgroundColor: "{colors.sage-mist}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
  variety-photo:
    backgroundColor: "{colors.photo-ground}"
    rounded: "{rounded.photo}"
  tile-choice:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.field}"
    padding: "0 16px"
    height: "44px"
  option-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.choice}"
    padding: "13px 16px"
  choice-checked:
    backgroundColor: "{colors.sage-mist}"
    textColor: "{colors.ink}"
  input-field:
    backgroundColor: "rgba(255, 255, 255, 0.62)"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.field}"
    padding: "13px 16px"
    height: "52px"
  sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sheet}"
  footer:
    backgroundColor: "{colors.night}"
    textColor: "{colors.night-text}"
    rounded: "28px 28px 0 0"
---

# Design System: Top Rhododendrons

Recorded on 20 Dec 2026 from the 18 pages in `mockup-v3/block-mockups/waarom-kweker/BUILD-MAP.md` (computed styles in
Chromium at 390, 1024 and 1440 px, plus every stylesheet those pages load). Nothing from `archive/` is included. Product
truth lives in `PRODUCT.md`; every owner decision, with the reasons, lives in `docs/mockup-decisions.md`.

The values in this file are the target for the Next.js port. Where the mockup set the same thing in different ways, the
owner's choice (20 Dec 2026) is recorded under **Resolved** at the end and is already reflected in the tokens and sections
above it. The mockup itself is left as it is; it still shows the older values in those places.

## Overview

**Creative North Star: "Het Veld"**

The site looks like the nursery's own field in Otterlo on a quiet morning: sage leaves, cream light, pale butter in the
soil and a faint blush where the flowers are. The colours of the main cards were sampled from the real hero photo of the
field (the "Veld" treatment, approved 9 Nov), and the soft washes between the cards are meant as garden air, not decoration.
On that ground sit a few firm objects: a card with a clear edge, a calm serif heading, a price with its size, and one wine
button.

Calm is the rule. A page has one action colour, one serif for headings and one sans for everything else. Surfaces are
built from tone and a hairline edge rather than heavy shadow. Only the action buttons carry volume, as small soft cushions
in the wine of the logo, so the eye always finds the next step. The photography is real and stays real: the field, the
seven varieties and Gert himself.

The owner rejected several things outright (`docs/mockup-decisions.md`, "Rejected" and every option marked rejected in that
file). These are never offered again: 21st.dev colour themes, the store skill's Royal Blue, the photo dissolving into the
next block, a dark charcoal trust bar, icons in circles with "STAP 1" capitals, payment chips and white cards in "Hoe het
werkt", a "Bekijk alle planten" card in the assortment, Gert's face beside a number, and arrows on action buttons.

**Key Characteristics:**
- One cream page (#f1efea) under soft sage, butter and blush washes; cards with a 28 px radius (22 px on the phone) and a 1 px moss hairline.
- Newsreader 500 for headings and big figures; Nunito Sans for everything else, including buttons and prices.
- One action colour on every page: wine (#7b2843) pills with a fine grain and a soft cushion shadow, in three sizes.
- A floating header pill, 56 px high and 12 px from the top, frosted paper over the page.
- A dark field-green footer (#1e231b) with a 28 px top radius and the name set large.
- Real photos only; no reviews, ratings or invented proof.

## Colors

A low-chroma garden palette on warm cream, with moss for structure and a single wine for action.

### Primary
- **Wine** (#7b2843): the only action colour. Fill of every primary button: Bestellen, In winkelwagen, Bestellen en betalen,
  Verder, Vraag een offerte aan, Alle maten en prijzen. Text on it is **Wine Light** (#fdf3ee).
- **Logo Wine** (#5e1d31): the wine of the logo, one step darker than the button. Focus ring of wine buttons.
- **Wine Text** (#6e2440): label of outlined secondary buttons; their edge is wine at 50 %.
- **Hero Wine** (#8a2d4b): the hero's button on the photo of the homepage, lighter so it holds against the dark scrim;
  white label.

### Secondary
- **Moss** (#3f4a37): structure. Focus rings on light ground, the tick of a chosen tile, checked boxes, field edges at
  80 % (`--edge`) and card hairlines at 12 %.
- **Leaf** (#8b9a7c): the muted green wash in icons and small accents.

### Tertiary
- **Sage Mist** (#e4e9d8), **Sage Soft** (#c3cfae) and **Butter Pale** (#eae1bf): the chosen state, one sage → butter
  wash for every kind of choice (see Components).
- **Sage** (#b3c39b), **Sage Pale** (#d3ddc2), **Butter** (#e6dcb0): the field's leaves and light in card washes, the
  checkout progress, the Plantgids calendar key and the guarantee tag.
- **Blush** (#ecd6d2): the faint pink of the flowers in the card washes and the founder card's glow.

### Neutral
- **Page Cream** (#f1efea): the page itself, on every page.
- **Paper** (#fbfaf8): the one light surface. Legal sheets, outlined buttons, unselected tiles, the price list.
- **Stone** (#e6e3dc) and **Photo Ground** (#dcd9d0): second background and the ground under variety photos while they load.
- **Ink** (#141413): all main text; also the black of the logo and the cart count.
- **Ink Two** (#45443f): all secondary text. No other grey is used for this role.
- **Ink Muted** (#5f5e58): labels, placeholders and small print.
- **Line Neutral** (rgba(20, 20, 19, 0.14)) and **Line Moss** (rgba(63, 74, 55, 0.2)): the only two divider lines on light
  ground. Neutral between rows of text and prices; Moss where the line belongs to a green surface (the header pill's edge,
  timelines, checkout rows).
- **Night** (#1e231b), **Night Text** (#e9e8e2), **Night Label** (#b9c4ab): the footer; its dividers are Night Text at 20 %.
- **Error** (#9b3b2f): field errors in checkout, cancellation and quote forms.

### Named Rules
**The One Wine Rule.** Every action button on every page is wine. Secondary actions are wine-outlined pills on paper.
Nothing else on the page is wine.

**The Field Palette Rule.** Washes use only sage, butter, blush and cream from the field photo. Lilac, peach and other
outside colours were rejected (Waarom wij palettes, 9 Nov).

## Typography

**Display Font:** Newsreader 500 (with Georgia, 'Times New Roman', serif), optical sizing on, lining figures. A calm
editorial serif for the H1, the H2s, article titles and the big facts numbers.
**Body Font:** Nunito Sans (with system-ui, sans-serif), variable axes opsz 6–12 and weights 300–800. Everything else: text,
card names, prices, phone numbers, buttons, navigation.
**Logo:** the wordmark is set in Avenir Next and outlined in the SVG; it is not a web font.

The scale (desktop / phone): display 66 / 34, page title 54 / 34, heading 48 / 26, subhead 34 / 22, sub 24 / 22, lead
18 / 17, body 16, small 14, micro 13. 13 px is the minimum. Nunito Sans uses four weights: 400, 430, 500 and 650.
The sizes in this file are in px at the browser's usual text size; in the code they are in `rem` (px / 16), so the text
follows the size a visitor has set (Technical decisions 13).

### Hierarchy
- **Display** (Newsreader 500, clamp(34px, max(4.6vw, 2.5vw + 21.5px), 66px), line-height 1.02, tracking -0.018em): the
  H1 of index (the hero), assortiment, soort-*, substraat, garantie and groothandel. The variety names stay on
  clamp(34px, 4.6vw, 66px) (Technical decisions 11).
- **Page title** (Newsreader 500, clamp(34px, 3.6vw, 54px), line-height 1.02, tracking -0.018em): the H1 of bestellen,
  bestellen-bedankt, voorwaarden, privacy, plantgids and annuleren.
- **Headline** (Newsreader 500, 26 px on the phone, clamp(30px, 3.35vw, 48px) from 600 px, line-height 1.05, tracking
  -0.014em): every section H2 on every page, including Groothandel, the totals, and the facts numbers ("10.000") from 861 px.
- **Subhead** (Newsreader 500, 22 px on the phone, clamp(26px, 2.4vw, 34px) from 600 px, line-height 1.05): headings inside
  the flow of a page, such as "Een haag of een groep?" on assortiment. Where it is the first heading of its screen (a step
  of the checkout, the empty cart) it is never under 26 px (`--t-screen`).
- **Title** (Newsreader 500, 24 / 22 px, line-height 1.2): every heading of a part of a section: the "Waarom wij" reasons,
  Gert's two headings, step titles, variety names in the price list, article titles in all documents (the guarantee, the
  legal pages, the Plantgids). An H2 at this step ("Uw bestelling." on annuleren) keeps the H2 line-height 1.05.
  The legal contents heading "Inhoud" is 22 px.
- **Figure** (Nunito Sans 650, 24 / 22 px): prices ("€ 19,50", the price per bag on the substrate page), the main phone
  number.
- **Phone numbers** have two looks. The number a page offers (the footer, Gert's card, "Gaat een plant achteruit?" on
  garantie): 650, 17 px on the phone, Figure from 600 px. A number inside a sentence looks like the sentence, underlined.
- **Lead** (Nunito Sans 400, 18 / 17 px, line-height 1.55): the hero line (at 500, it lies on a photo), section
  leads, the guarantee paragraph.
- **Body** (Nunito Sans 400, 16 px, line-height 1.6): running text everywhere; card names, buttons, the labels of tiles
  and the rows of the price list on assortiment, at 650 or 400 as the component says, always 16 px. Running text in the
  documents, notes, hints and answers keeps to `--measure` (52ch, about 70 characters a line, at most 75). Tables, the
  calendar and photos may go to 68ch; the one-line company details at the foot of a document and the quiet links under the
  card are not limited.
- **Small** (Nunito Sans 430, 14 px), in two forms. A label of one line has line-height 1.35: "vanaf", the size of a price,
  bloom time, facts labels, form legends (at 650), footer headings. A note has 1.5 and Ink Two: hints, conditions, captions.
- **Nav** (Nunito Sans 430, 14 px, tracking 0.01em): header menu items, 40 px tall targets.
- **Micro** (Nunito Sans 430, 13 px, line-height 1.35): footer small labels, and the month letters and labels of the
  planting calendar on the homepage.

In the mockup, a script (`mockup-v3/block-mockups/waarom-kweker/tools/font_nunito.py`) changes Nunito Sans weights in the browser: declared 600 renders as 650,
14.5 px and smaller at 400 renders as 430, figures are proportional (tabular only in the cart's quantity). The port declares
these final values directly and has no such script.

### Named Rules
**The Two Faces Rule.** Newsreader for headings and big figures, Nunito Sans for everything else. No third face, no
capitals labels, no italics for emphasis.

## Layout

- **Breakpoints:** one mobile-first system with three `min-width` breakpoints: 600, 861 and 1100 px. 861 is where page
  blocks change from their phone to their desktop layout (the footer included); the header and the wider page layouts
  change at 1100. Which block uses which breakpoint, and the few exceptions, are listed under Technical decisions. In the
  code they are in `em` (px / 16: 37.5, 53.8125 and 68.75): with a larger text size in the browser the simpler layout
  comes earlier (Technical decisions 13).
- **Frame:** content runs across the full width up to a 1440 px frame, with one page gutter everywhere: clamp(20px, 4vw,
  80px) (20 px at 390, 41 px at 1024, 58 px at 1440). The hero text column is measured from the same gutter.
- **Section rhythm:** clamp(64px, 7vw, 100px) between blocks (about 100 px on desktop, 64 px on phone).
- **Header clearance:** the header is fixed; pages start under a 56 px pill set 12 px from the top.
- **Top of the inner pages:** the breadcrumb stands at one place on every page, `--page-top`: 82 px from the top below 861 px;
  from 861 it follows the window's height, 88 px at 720 high to 104 px from 880. The title comes 16 px under it
  (`--crumb-gap`).
- **Grids:** the assortment is seven cards in one row from 1100 px, four in a row from 720, three from 600, two on the
  phone; a short last row stands in the middle and the field behind it narrows with it (600–1099). Variety pages have
  the photos left and the order right from 600 px, on the phone both photos in a strip to swipe through at the top (see
  Variety page); legal pages and the Plantgids are one calm sheet with a side contents list on desktop. On that sheet the text starts
  8 px under its title and the margin note runs beside it. On garantie the title, the label and the help share one left
  edge from 600 to 860 px.
- **Sticky parts:** from 1100 px the price list's column head stays 16 px under the header on a page-coloured ground, so a
  price never stands without its size. The substrate photo no longer sticks (30 Dec: the column beside it is as short as the
  photo); it is still never taller than the window.
- **Targets:** interactive elements are at least 44 px (cart, phone button, tiles, bin icon), footer links at least 32 px,
  inline phone numbers and the address at least 24 px. Separate phone, WhatsApp and mail links are 44 px high without
  looking it; of two in a row the first reaches up and the second down, so they never cover each other.

## Elevation & Depth

Mostly flat and tonal: surfaces separate by colour and a 1 px moss hairline, not by lift. Shadows are kept for three
things: the action buttons (a soft cushion), the floating header pill, and the paper sheet of the legal pages.

**Shadow Vocabulary**
- **Cushion** (`inset 0 3px 6px rgba(255,214,224,.30), inset 0 -4px 7px rgba(45,6,20,.42), 0 1px 2px rgba(60,14,30,.22),
  0 14px 28px -14px rgba(94,29,49,.70)`): every wine button. Hover deepens the last layer to `0 18px 32px -14px
  rgba(94,29,49,.80)` and lifts 1 px; press goes inset and scales to .99.
- **Outline volume** (`inset 0 1px 0 rgba(255,255,255,.95), inset 0 -2px 4px rgba(123,40,67,.06), 0 1px 1.5px
  rgba(60,14,30,.10), 0 6px 12px -9px rgba(94,29,49,.34)`): outlined secondary pills.
- **Header float** (`inset 0 1px 0 rgba(255,255,255,.9), 0 1px 2px rgba(63,74,55,.12), 0 4px 10px -4px rgba(63,74,55,.14),
  0 16px 30px -14px rgba(63,74,55,.4)`) with `backdrop-filter: blur(22px) saturate(1.15)`: the header pill.
- **Sheet** (`0 0 0 1px rgba(63,74,55,.1), 0 2px 4px rgba(63,74,55,.06), 0 44px 60px -44px rgba(63,74,55,.4)`): the
  document on garantie, voorwaarden, privacy and plantgids.
- **Hairline** (`inset 0 0 0 1px rgba(63,74,55,.12)`): the edge of every field card.

### Named Rules
**The Cushion Rule.** Only action buttons have volume. Cards never lift; they hold their place with a hairline.

## Shapes

- **Pills** (999px) for every button, the header, the cart and phone buttons, and chips.
- **Cards** have a 28 px radius on desktop and 22 px on the phone, every card on every page (the Waarom wij facts card,
  the guarantee card, the checkout cards, the quote form card, the cancellation card).
- **Photos and figures** have a 20 px radius: variety photos, Plantgids figures, the contents box and the calculator result.
- **Option cards** in the checkout have 16 px; **tiles and fields** have 14 px; the active item of the legal contents has 12 px; the legal sheet has 10 px.
- **Footer** has a 28 px radius at the top only, so it reads as a card set into the page.

## Components

### Buttons
Soft wine cushions: calm, unmistakable, always text only (no arrows, owner 14 Dec). Three sizes and no others.
- **Primary** (Wine fill, Wine Light label, Nunito Sans 650 16 px, pill, 54 px high, 32 px side padding): every primary
  action. A fine grain and a lighter top-left with depth on the right. Hover: brightness 1.09, deeper shadow, lift 1 px.
  Press: brightness .93, inset shadow, scale .99. Focus: 2 px Logo Wine ring, offset 3 px. **No disabled look** (owner,
  22 Dec): a wine button is there only when it can be pressed. While something is still missing, a quiet line in its place
  says what; while a form is being sent it keeps its full colour and says so ("Bezig met verzenden…").
- **Hero** (Hero Wine fill, white label, 56 px high, 32 px side padding): only on the photo of the home hero, with a light
  inner rim against the scrim.
- **Compact** (Wine, 40 px high, 16 px side padding, 14 px label): the header's "Bestellen", which appears once the hero's
  own button has scrolled away.
- **Outline** (Paper gradient #fbf9f6 → #f3eee8, 1 px wine edge at 50 %, Wine Text label, 54 px high, 32 px side padding):
  secondary actions next to a primary ("Alle maten en prijzen" on Groothandel, the pdf link on Garantie, the contact pills
  in the phone menu). Hover tints the fill toward wine; press sinks 1 px.
- **Contact pills** (Bellen, WhatsApp) keep their icons because the icon says what they do.

### Header
A frosted paper pill floating over the page. Fixed, centred, 56 px high, 12 px from the top, at most 1024 px wide (100 % −
32 px from 1100 px, 100 % − 22 px below). Fill rgba(252,251,248,.94), 1 px Line Moss edge, Header float shadow. From 1100
px: the logo left, the five menu items in the true centre (gap 20 px, Nav type, 40 px tall), the Compact "Bestellen" and
the cart (44 px circle, count in Ink) right. Below 1100 px: the logo, a round phone button, from 600 px the
cart (44 px, with the same round edge and the count on it) and the menu button. On the phone the cart is a row of the menu
and its count stands on the menu button; the count shows in one place only. The menu drops down under the bar, which
returns to full width while it is open. The header slides out of view on the way down and leaves no shadow behind. Shape
changes ease over .45s cubic-bezier(.22,.61,.36,1).

### Cards
- **Field card** (Waarom wij facts, guarantee): card radius, a radial wash of the field palette (top #dee4d1, sides
  #e4e9d8 and #adbb98, bottom #eae1bf / #e0d7ad / #ede8d4, a touch of blush #ecd6d2), Hairline edge, no shadow.
- **Founder card** (Gert): gradient #e0e1e3 → #d4d8cc → #c5cab2 → #aab696 with a blush glow rgba(224,198,209,.42) at the
  bottom. On the phone and tablet (below 861 px) the light card of the approved mockup, which the owner kept on 20 Dec:
  one column (words first, the bust last), at most 520 px wide and centred, 22 px radius, base #e6e8e5 with a sage glow
  rgba(183,198,160,.7) at the top left (ellipse 80 % × 190 px at -10 % 40 px) and a blush glow rgba(236,214,210,.65) at
  the right (ellipse 60 % × 150 px at 106 % 150 px), the paper grain over it at .26 (soft light); 28 px / 22 px
  padding, text Ink and Ink Two, labels Ink Two. No navy.
- **Variety card**: photo on Photo Ground, 20 px radius; name in Body 650; "vanaf" in Small; price in Figure; size line in
  Small. Seven cards, every variety once.
- **Info card** (`InfoCard`; variety pages with a truss, the substrate page with a heap, one per page): the full width of the frame under the photos and the order, card radius,
  moss hairline, paper grain at .42 (overlay). Sage from the top left into the variety's own flower colour at the bottom
  right (`glow` at 72 % in Paper; Cunningham's White has its own cream and the substrate its own sand, `ground`). No icons, no second card beside it, no
  table: sentences. See Variety page and Substrate page.
- **Legal sheet**: Paper, 10 px radius, Sheet shadow.

### Choices and fields
**The One Voice Rule** (owner, 22 Dec, Resolved 21). Everything of which one is chosen looks and answers the same, on every
page. One class, `.face` in `site/components/Choice.module.css`, holds the four states; a page never styles them itself.

| State | What is seen |
|---|---|
| At rest | A plain light surface (`--tile`), no outline |
| Under the pointer | A breath of the chosen state, in 150 ms; only inside `@media (hover: hover)` |
| Chosen | The wash and the moss tick, no outline; it does not change under the pointer |
| Keyboard focus | A 2 px moss ring, offset 3 px, on whatever the tile shows; never after a click or a tap |

An outline around a choice means one thing: the keyboard is here. The one exception is the red edge of a choice that was
skipped, until it is made.

- **Chosen state** (one for every kind of choice: size and variety tiles, the calculator, delivery and payment options in
  the checkout, the calendar day, the choices in the Groothandel form and the cancellation form): the sage → butter wash
  `radial-gradient(ellipse 70% 130% at 4% 40%, #c3cfae 0%, transparent 70%), radial-gradient(ellipse 60% 130% at 100% 70%,
  #eae1bf 0%, transparent 72%), #e4e9d8` (`--chosen`) and the moss tick. No edge. No colour taken from the variety, with two exceptions: the price tile on the
  assortment ledger under the pointer (Resolved 18) and the chosen variety in the calculator (Resolved 19).
- **Variety tile in the calculator** (owner, 22 Dec), chosen: sage from the top left → pale cream → the flower's colour
  from the bottom right, after the steps' card on Groothandel (`--wash-route`: the same shapes, stops and direction). The
  colour is `glow` in `site/content/varieties.ts`, 55 % in Paper, so as pale as the card's pink. The sage
  corner and the moss tick keep it a chosen tile, also on Cunningham's White.
- **Calculator** (homepage, owner, 22 Dec): starts empty. The mode ("Haag") is set; the measures (an example in the field,
  "bijv. 12"), the variety and the size are not. A size shows its price per plant once a variety is chosen.
- **Calculator card** (the sheet with the answer; ground, padding and type as in the mockup): complete from the start, and
  as high empty as full. Title "Uw haag", with the length "Uw haag van 12 meter"; the variety and the size, or "Kies soort
  en hoogte"; the guideline; "— planten" with "€ — per plant"; "Totaal" with "€ —" in the size of the sum; delivery, pick-up
  and larger sizes. What is not known yet is a dash in Ink Muted (#5f5e58, at least 4.5:1 on the card) in the same type and
  place. With the length and the variety the plants fill in as a range ("12 tot 24 planten": the number follows from the
  height), with the height everything does. In the place of the button, 54 px high: "Nog te kiezen: **lengte, soort,
  hoogte**", from which every choice disappears; after the last one the wine button stands there. Texts that change keep
  the room of their longest version (by the width of the card), and a long title or sum gets smaller, never a second line.
- **Calculator bar** (below 861 px): the total, the number of plants and the compact wine button "Bekijk de berekening" on a
  60 px pill, 10 px from the edges plus the safe area. It comes only with a result and is away from the first tile to the
  end of the sheet, so it never lies over a tile or a price: it stands over the calculator's heading and the block before
  it, and for one screen after the sheet.
- **Tile** (`ChoiceTile`: variety page, calculator): Paper, 14 px radius, at least 44 px high, 16 px side padding, 16 px label. Checked:
  the chosen state with the tick at the right (a variety in the calculator: its own gradient, above). A tile that is not
  chosen answers the pointer with a breath of its chosen state, fading in 150 ms: pale sage (`--tile-hint`, Soft Sage at
  38 % in Paper), a variety in the calculator its own gradient at 45 %, without the tick. The same light with the
  keyboard, plus the focus ring, and under the finger for the length of a tap; `:hover` only inside
  `@media (hover: hover)`, so nothing stays after a tap. The chosen tile does not change under the pointer (Resolved 20).
- **Option card** (`OptionCard`: delivery and payment in the checkout, the cancellation form, the quote form on
  Groothandel): the tile with room for a second line, a price or a logo. 16 px radius, 13px 16px padding, 8 to 12 px apart;
  on Groothandel 48 px pills. At the left an empty round of 20 px (1.5 px `--edge`) says "one of these"; the moss tick comes
  in its place. The three ways to pay are three cards, not one framed list.
- **Day** (`ChoiceDay`: the calendar of the checkout): a 40 px round (36 px up to 360 px) in a 44 px cell, no surface at
  rest; the number in Nunito Sans 500, 16 px, the tick under it. A closed day keeps its number at 45 % ink (3:1), a weekend
  or holiday at 40 % (2.5:1). The box around the month is a plain surface without an edge.
- **The surface at rest** follows the ground (`--tile`): Paper, and White on the pale step card of the checkout on the phone
  and on the cancellation card. That card's wash lies under a 40 % white veil (`--wash-cancel`), so that a chosen tile
  stands off the sage behind it without an edge.
- **Text field**: 52 px high, 13px 16px padding, white at 62 %, 1 px moss edge at 80 % (`--edge`), 14 px radius, 16 px text,
  everywhere (quote form, checkout, cancellation form). Focus: 2 px moss ring, offset 3 px. Error: Error colour text under
  the field.
- **Checkout below 1024 px**: the summary bar and the step card share their edges, 6 px from the screen on the phone and
  600 px wide in the middle from 600 px. Calendar and button fill the card's content width. The empty cart drawer has the
  words of the empty checkout page on the left, no icon.
- **Buy bar** (variety pages and substrate, below 861 px): a 60 px Paper pill, 10 px from the edges, with one compact wine
  button for the next step. Past the page's own button: the total and "In winkelwagen", with a round 44 px cart button
  when the cart is filled. When the choice is in the cart: the cart's total and "Bekijk winkelwagen", which opens the
  cart. It never lies over the page's button, does not come over the first screen for a cart filled elsewhere, and is
  gone at the footer.

### Links
Text links carry a 1 px underline 3 px below the text in the link's own colour at reduced strength: 35 % on light ground
(Ink at 35 % = rgba(20, 20, 19, 0.35)), 40 % on dark ground (the footer). Hover: the
underline takes the full text colour. Focus: 2 px ring, offset 3 px, moss on light ground, white on dark ground.
A text button that undoes something ("Zet terug" in the cart drawer) looks like a link: Small, Ink Two, the same underline,
44 px high. "Terug naar Inhoud" at the end of a chapter (Plantgids) or a group of articles (voorwaarden) looks the same,
stands only below 1100 px and not in print, and opens the folded contents.

### Footer
The dark "large name" footer (design 4 of `mockup-v3/block-mockups/waarom-kweker/tools/footer.py`), the same on every page: Night ground, 28 px top radius, the
logo centred at the top, then columns for contact (two phone lines as large targets, both addresses, field opening hours),
menu and service; the ways of paying (iDEAL with its mark, transfer, on receipt) as a short list; the logo's name
wordmark across the full column at the foot (`site/public/img/logo/top-rhododendrons-naam-wit.svg`, in the logo's light rose
#dfa8b7). Text Night Text at 430 with line-height 1.7 and tracking 0.01em (light letters on a dark ground look
thinner and closer), labels Night Label, dividers Night Text at 20 %. Phone layout below 861 px, two columns from
861, the wide arrangement from 1100.

### Variety page
Approved by the owner on 27 Dec, the same for all seven varieties (`site/components/soort/`).
- **Order of things**: the name; two sentences; the order; the description; the flower card; three quiet links (Small,
  Ink Two, side by side from 1100 px, one under the other below).
- **The plant in two sentences**, straight under the name: "Bloeit in **mei–juni**, in halfschaduw of zon." and "Wordt
  **tot 3 m hoog**, winterhard **tot −15 °C**." Newsreader 500, 16 to 18 px on the phone and tablet, 18 to 24 px from
  861 px (24 at 1440); the words in Moss at 88 %, the facts in Ink. Each stands on one line from 340 px. No labels, no icons.
- **Larger sizes**: one Small line under the height tiles ("**Grotere maten** tot 180 cm, op aanvraag: WhatsApp of bel …",
  `#grotere-maten`, where the price list's "op aanvraag" leads). Ponticum has none and asks "Vragen?" instead.
- **Flower card**: three sentences in Newsreader 500 (22 px on the phone, 24 px on a tablet, from 861 px 2.4 % of the
  window's width, 24 to 34 px): delivery, pick-up, guarantee. The words in Moss at 98 % (5.7:1 or more: they are
  terms of the purchase), the facts and the link in Ink. Under them two Body sentences in Ink Two: growth and soil, planting time;
  from 861 px they run on as one text of three lines.
- **The flower** is a whole truss cut out of the variety's own second photo (`<slug>-los.webp` in `site/public/img/`), never
  drawn, never a single bloom. Ponticum's second photo shows one bloom, so its truss comes from another photo of the
  species, by Agnes Monkelbaan (Wikimedia Commons, "Rhododendron ponticum actm 05", CC BY-SA 4.0). Cunningham's White has
  a fuller white truss than its own photo gives, from a photo the owner supplied; the file names Dominicus Johannes
  Bergsma as its maker and rights holder (18 May 2025) and gives no variety. Catawbiense Boursault's truss (28 Dec) is the
  one of its own second photo, cut anew from the lighter file the owner supplied ("AdobeStock 1001951"), because our copy
  had turned a heavy violet. The owner confirmed on 31 Dec that they have permission for these three (Ponticum, Cunningham's
  White, Boursault, the photo as much as the cut-out). Nova Zembla's truss (28 Dec) comes from an 800 × 600 px photo the owner supplied
  ("Rhody-Nova-Zembla"), enlarged on our own machine, a crumpled petal and a stem taken out and the pink of the hard sun
  brought back towards red, the burnt petals on the right evened out with one soft curve; the notches
  in its outline (crown, upper left, two at the lower left, lower right) are each closed by one petal of the same photo, set behind
  the others in their shade, so that the truss reads as a circle (owner, 28 Dec); its maker is unknown, so **the
  right to use it still has to be confirmed**. The project owner reports that the first two photographers agreed to the
  use on the site and chose the white truss as fitting the variety (28 Dec); no credit on the page. It stands on the
  card's foot and is cut off by it. **All seven stand alike** (owner, 28 Dec): from 1280 px every truss rises over the top
  edge by the same 2 % of the card's width (24 to 27 px); from 861 to 1279 px every one stays inside. Below 861 px it
  closes the card, centred under the words, and shows as a whole truss: the top 80 % of it is in sight, never only its
  crown (28 Dec, after the owner's remark on Roseum Elegans; that one shows 72 %, so that the dark leaf at its base stays
  out). The strip for the flower is equally high for all seven, so every card is as high as the next (owner, 28 Dec), and
  **every truss stands in the middle, with the same free space left and right of its petals** (owner, 30 Dec: Nova Zembla
  had stood to the right). So a cut-out has no empty edge beside the petals, and a petal that pulls a truss out of its
  middle is trimmed: on Nova Zembla the outermost one on the right, with the notch below it closed. Its place is set per variety (`cutout` in `site/content/varieties.ts`: from
  861 px its width and how far it runs past the right edge, in % of the card's width; below it `seen`). From 861 px at
  least 40 px between a line of text and the petals; below it 18 px of air over them.
- **Photos**: on the phone a strip with the bush first and 26 px of the flower in sight, one swipe per photo, no dots or
  arrows; the arrow keys move it. From 600 to 1279 px the two stand one under the other beside the order; from 1280 px
  the bush alone, as tall as the column beside it, because the flower is in the card below.

### Substrate page
Owner, 30 Dec: the substrate gets the same card as the varieties (`site/components/substraat/`, the card from
`site/components/soort/InfoCard.tsx`). It replaces the two lists of terms.
- **Order of things**: photo and order side by side from 861 px, with two sentences on why the plant wants this soil under
  the order; then the card over the full width; then two quiet lines (large amounts by WhatsApp or phone, the Plantgids).
- **The card**: three large sentences (pick-up is free, delivery only together with plants, 1 bag per plant), two small ones
  (what is in it and its pH; the condition of the guarantee). The same facts as in the lists, no new promise.
- **The heap** is cut out of our own photo of the peat (`site/public/img/tuinturf-los.webp`); its left slope and its foot are
  continued with pieces of the same heap. It lies on the card's foot: on the phone over the whole width, from 600 px at the right
  side, and from 1280 px its top rises over the edge by the same 2 % as the trusses. Its shadow is Ink, not wine. It widens
  downwards, so the words take 62 % and at most 43 % of the card's width; at least 40 px stay between a line and the slope.
- **Open**: the main photo shows the same heap. The owner will replace that photo; the cut-out stays.

### Facts list
One look for every list of a term and its value (Groothandel, assortiment): label Small in Ink
Two, value Body at 500 in Ink, hairlines Line Neutral. The label stands beside the value in one column and above it where
the list has two or three (600 and 1100 px). The price list, the receipt and the big facts numbers have their own look.

## Do's and Don'ts

### Do:
- **Do** use Page Cream (#f1efea) as the ground of every page and Ink (#141413) for text, Ink Two (#45443f) for secondary text.
- **Do** make every action button Wine (#7b2843) with a Wine Light (#fdf3ee) label, Nunito Sans 650, pill-shaped, in one of three sizes: 54, 56 (hero only) or 40 px.
- **Do** set H1, H2 and big figures in Newsreader 500 with negative tracking (-0.018em / -0.014em) and everything else in Nunito Sans.
- **Do** keep the scale (66, 54, 48, 34, 24, 18, 16, 14, 13 on desktop) and 13 px as the minimum.
- **Do** put a season, a step or a number beside a heading, in it or under it.
- **Do** give every card a 28 px radius (22 px on the phone) and a 1 px moss hairline at 12 % instead of a drop shadow.
- **Do** build washes only from the field colours: sage, butter, blush, cream.
- **Do** use one chosen state everywhere: the sage → butter wash with the moss tick, no outline. Build a new choice from
  `ChoiceTile`, `OptionCard` or `ChoiceDay`, so that it gets every state from there.
- **Do** keep interactive targets at least 44 px and the focus ring visible (2 px, offset 3 px).
- **Do** use real photos of the field, the varieties and Gert; leave a slot empty rather than fill it with stock.

### Don't:
- **Don't** draw an outline around a tile because it is chosen or was clicked; it belongs to the keyboard.
- **Don't** use 21st.dev colour themes, the Royal Blue store theme, or any palette from outside the field photo.
- **Don't** dissolve the hero photo into the next block, add video or a Ken Burns move to it.
- **Don't** put a dark charcoal band (the rejected trust bar) between light blocks.
- **Don't** use icons in circles, "STAP 1" labels in capitals, payment chips or white cards in step blocks.
- **Don't** put arrows, dots or rolling text on action buttons.
- **Don't** show a pale or disabled wine button: say what is missing instead.
- **Don't** add a "Bekijk alle planten" card to the assortment, or show any variety twice on a page.
- **Don't** add a second action colour, a third typeface, or a struck-through price.
- **Don't** set a small line above a heading.
- **Don't** show reviews, ratings or testimonials until real ones exist.

## Resolved

The owner's decisions of 20 Dec 2026 on the values the mockup set differently in different files. They apply to the
Next.js port; the mockup is not changed. Each line says what the port uses and what it replaces.

1. **H1, two levels.** Display clamp(34px,4.6vw,66px) (larger on tablets since 22 Dec, Technical decisions 11) on index, assortiment, soort-*, substraat, garantie and groothandel
   (replaces groothandel's clamp(38px,3.4vw,52px)). Page title clamp(34px,3.6vw,54px) on bestellen, bestellen-bedankt,
   voorwaarden, privacy, plantgids and annuleren.
2. **H2.** 48 / 30 px (26 on the phone since 30 Dec, Technical decisions 16) on every page, including Groothandel (replaces 37.44 / 23 px). Headings inside the flow
   ("Een haag of een groep?" on assortiment, the checkout steps) take the subhead step 34 / 26 (22 on the phone since 30 Dec; replaces
   clamp(26px,2.5vw,36px) and clamp(22px,1.9vw,26px)). "Uw bestelling." on annuleren takes the 24 / 22 step.
3. **Heading line-height.** Every H1 1.02, the hero included (replaces 0.98 and 1.04). Every H2 1.05 (replaces 1.04 and
   1.08).
4. **Body line-height.** 16 px text at 1.6 everywhere (replaces 1.55, 1.65 and 1.5).
5. **Scale.** 11 and 12 px in the homepage's planting calendar become 13 px. The 15 px tile labels become 16 px. 21 px
   ("Inhoud") becomes 22 px. Weight 700 becomes 650.
6. **Secondary text.** One colour, #45443f; muted stays #5f5e58. #3d3c37 and #4c4b45 are removed.
7. **Light surface.** #fbfaf8 everywhere (replaces #f9f8f5). The header pill's rgba(252,251,248,.94) stays as it is.
8. **Lines.** Two tokens: Line Neutral rgba(20,20,19,.14) and Line Moss rgba(63,74,55,.2). They replace #d6d3cb,
   rgba(20,20,19,.12 / .16) and rgba(63,74,55,.22).
9. **Links.** Underline 1 px, offset 3 px, colour rgba(20,20,19,.35), darker on hover. Replaces offsets 2, 4 and 5 px,
   the other tints and the 1.5 px thickness.
10. **Focus ring.** Offset 3 px everywhere (replaces 2 and 4 px). The colour still follows the ground: moss on light,
    white on dark, Logo Wine on wine buttons.
11. **Breakpoints.** One mobile-first system: `min-width` 600, 861 and 1100 px. The footer switches at 861 with the other
    page blocks (replaces its 860). Replaces the mixed max-width / min-width edges (599 / 599.98 / 600, 859.98 / 860 / 861,
    1099.98 / 1100 and the others).
12. **Page gutter.** clamp(20px,4vw,80px) everywhere; the hero text column is measured from it (replaces
    clamp(20px,4vw,64px)).
13. **Card radius.** 28 px on desktop, 22 px on the phone, for every card (the annuleren card 24 → 28, the checkout step
    cards on the phone 20 → 22). Photos and figures 20 px (the Plantgids figure 22 → 20).
14. **Buttons.** Three sizes: regular 54 px with 32 px side padding, hero 56 px (only on the homepage photo), compact
    40 px with 16 px side padding (header). Every 52 px button becomes 54.
15. **Text fields.** 52 px high, 13px 16px padding, white at .62, 1 px moss edge at .8 (`--edge`), everywhere
    including annuleren. The edge was .5 until 22 Dec (1.6–2.5:1); .8 gives at least 3:1 to the field and to the ground
    behind it, sage cards included (WCAG 1.4.11). .75 is not enough on annuleren.
16. **Chosen state.** One treatment: the sage → butter wash with a moss tick or edge, for tiles, payment and delivery
    options and the calendar day (replaces #dde5cf and the sage pill gradient on the calendar day). The calculator's
    gradient from the variety's colour is removed (back in a new form since 22 Dec, 19). Tile side padding 16 px. The edge
    is gone since 22 Dec: always the tick (21).

17. **The field behind the price list: cancelled (22 Dec).** No field: the page ground is plain at every width and the
    price tiles are solid Paper, so they read as buttons and the sage → butter wash keeps its one meaning, "chosen".
    `--wash-garden-edge` is removed; the homepage's field is unchanged.
18. **Flower colour on the price tile (owner, 20 Dec).** On assortiment, from 1100 px and only where the pointer
    hovers, a price tile takes the flower's own soft colour: `radial-gradient(ellipse 90% 140% at 0% 40%, <colour> 0%,
    transparent 78%)` over Paper (no transition, none under `prefers-reduced-motion`). The colours are the calculator's
    old glows, now `glow` in `site/content/varieties.ts`: Nova Zembla #f2adb4, Catawbiense Grandiflorum #e1cff2,
    Cunningham's White #f8f3e8, Catawbiense Boursault #dfb9df, Roseum Elegans #efc1dc, Ponticum #cec8ed, Ponticum
    Roseum #f8ccd6, the substrate #ece4cf. Exception to Tile (its pale sage under the pointer) and to Resolved 16 ("no colour taken
    from the variety"), for this ledger only. Text on the fill, at full colour (the worst case): Ink 10.0 to 16.7:1,
    Ink Two 5.3 to 8.8:1 (lowest on Nova Zembla); AA holds for all eight.
19. **The calculator (owner, 22 Dec).** It starts empty and counts only after the choice (it opened with 12 m, Nova Zembla,
    60–80 cm and a sum). A chosen variety takes the gradient of Groothandel's steps' card, sage → cream → the flower's
    colour; every other tile keeps the one chosen state (16). The bar appears after the choice and hides over the tiles and
    the sheet. On all seven varieties Ink is at least 11.5:1 and the tick 5.8:1, measured on every pixel of the tile.
20. **The card of the calculator and the answer of a tile (owner, 22 Dec).** The empty card was one line of text over a pale
    button and read as a grey stub: it is now the whole card of the mockup, with dashes for what is not known. The pale
    wine button (saturation .6, opacity .55) is gone from the site. Tiles turned from Paper to white under the pointer,
    which nobody saw: they now show a breath of the state they get when chosen. Text on a hovered or chosen tile, on every
    pixel: Ink at least 11.3:1, the price under it 6.0:1.
21. **One voice for every choice (owner, 22 Dec).** A chosen variety had a dark edge, a chosen height, mode or substrate had
    none, the option cards, the ways to pay and the day had a thicker one. Now: chosen is the wash and the tick, never an
    outline; the pointer gets the same answer everywhere; the 2 px ring is for the keyboard only. Because an outline on the
    tiles not chosen would say the opposite, those lost theirs too, and the frames of the payment list and the calendar.
    A browser keeps `:focus-visible` when a tile that already has the focus is clicked, and turns it on when Shift or Cmd
    is pressed after a click; `keyboardRing` in `Choice.tsx` marks the last touch as a pointer (`data-pointer`) until the next
    real key, so the ring stays away there too. Text fields keep the ring on a click: there it says where the typing goes.
    On a hovered or chosen face, on every pixel, all twelve groups at 390 and 1440 px: Ink at least 11.2:1, the second
    line 5.9:1, the tick 5.7:1; the empty round and the ring at least 3:1.

Not carried into the port: the Tailwind theme tokens `--color-flower` (#a33a52), `--color-flower-2` (#e0a3b6),
`--radius-panel`, `--radius-img`, `--radius-field` and `--color-accent`.

### Technical decisions

Made by the design lead under the owner's rule of 20 Dec 2026 (technical values follow Impeccable, this file and WCAG
AA; only visible changes to approved blocks, copy, prices, terms and photos go to the owner). Newest last.

1. **Breakpoint mapping (20 Dec).** Every media query of the mockup was moved, in the browser, to the nearest of 600 / 861
   / 1100 and checked on 11 pages at 30 widths from 320 to 1440 px against the original (horizontal scroll, elements past
   the edge, clipped text, text running into text, including inside the header); screenshots checked at the widths that
   move most. The mapping below gives no new problem anywhere.
   - **600:** the old 480, 520, 560, 640 (Tailwind `sm`), 700 and 720 edges.
   - **861:** the old 768 (Tailwind `md`), 860 and 900 edges, and the old 1024 edge of the hero and Waarom wij (`fase1b`,
     `hero-bottom-left.css`), the contact parts (`contact.css`) and the homepage's own CSS.
   - **1100:** the old 1000, 1200, 1280 (Tailwind `xl`) and 1400 edges, and the old 1024 edge of the header (`header2.css`, `fase1c`,
     Tailwind `lg`), the footer, the legal pages, the Plantgids, the cancellation page and Groothandel. The header moves
     as one piece: at 861 its wordmark and first menu item would sit 14 px apart, at 1100 the phone header (number and
     menu button) holds cleanly.
2. **Breakpoint exceptions (20 Dec).** Kept where they are, each with its reason:
   - **Checkout 1024** (`bestellen_a.css`): at 861 the summary heading "Overzicht." is clipped and runs into the terms
     line; at 1100 the H1 runs into "Uw bestelling." The two-column checkout needs exactly this width.
   - **Plantgids 560 and 720, legal pages 720** (`plantgids.css`, `legal.css`): moving either edge makes the contents
     links and the Plantgids calendar labels run into each other.
   - **Variety cards 720** (homepage and Groothandel, 22 Dec): four in a row from 720 px, as in the mockup; two columns
     made the block two and a half screens high at 768. From 600 to 719 px three in a row.
   - **Wide screens 1600** (hero text block, assortment): applies only beyond the 1440 frame; moving it down would change
     the approved 1440 desktop view.
   - **Variety page 1280** (27 Dec): from here the bush stands alone beside the order and the truss, like the heap on the substrate page, rises over its card (28 and 30 Dec). Below it the column is too narrow
     for that, and the photo would be cut to a strip; two photos share the height (8 : 5 from 861, 1 : 1 from 600 px).
   - **Narrow phones 320–380** (the max-width fixes at 340, 350, 360, 375 and 380): small fixes below the first
     breakpoint so names, numbers and buttons fit on the narrowest phones.
3. **17 px text (20 Dec).** The price list on assortiment goes to 16 px at every width (it is 16 on the phone already),
   the body step. The footer's phone numbers stay 17 px on the phone: that is the lead step's phone size, and the Figure
   step (22) does not fit beside the labels at 320 px.
4. **Links on dark ground and hover (20 Dec).** One rule for every ground: underline in the link's own colour at 35 %
   (light ground) or 40 % (dark ground), full text colour on hover. On light ground this is exactly rgba(20,20,19,.35).
5. **Option card radius (20 Dec).** 16 px for every option card (the payment list and the calendar box 18 → 16), between
   the 14 px fields inside and the 22–28 px cards around them.
6. **Footer wordmark (20 Dec).** The large name at the foot of the footer is the logo's SVG wordmark, not set text; it is
   carried over as the asset.
7. **Plantgids calendar, 3:1 (20 Dec).** The bars of "Het jaar rond" carry meaning, so they meet WCAG 1.4.11 (3:1 to
   what lies behind them) and the two kinds differ by form, not by tone alone. "Het beste moment": a solid Moss
   (#3f4a37) bar, 8.96:1 to Paper (#fbfaf8) and 7.72:1 to the current month's pale column (#efead0); it was Sage,
   1.80:1 and 1.55:1. "Kan ook": a light bar (Sage at 38 %) with a 1.5 px Moss outline, the outline 8.96:1 and 7.72:1;
   it was the fill alone, 1.23:1. The legend uses the same two swatches, 22 × 10 px like the bars' height. Measured at
   390 and 1440 px on the real page. Bar height 10 px, month column and everything else unchanged. Since 22 Dec the
   small calendar on the homepage has the same bars, for planting and for flowering (8.14:1 to the page, 7.30:1 to the
   current month; it was 1.2–1.6:1). It has no legend, its caption says the months. The bloom pink is gone.
8. **Groothandel H1 on the phone (20 Dec; withdrawn 30 Dec).** From 20 to 30 December the H1 shrank with the column, so that
   it took three lines on every phone and never four: 24 px at 320, 30 at 390. That put the title of the page level with its
   H2s or below them, and this page alone had a smaller H1 than all the others. It is now Display like the rest, 34 px: four
   lines from 320 to 430 px ("Groothandel in / rhododendrons. / Rechtstreeks / van de kweker."), 47 px higher at 390. Below
   600 px the two sentences run on as one balanced text; from 600 px each stands on its own line.
9. **Groothandel first screen (22 Dec; the lorry whole, owner, 23 Dec).** Two rules: "Vraag een offerte aan" is on the first
   screen, and the lorry is never cut. Cab, trailer, every wheel and a strip of road under them show at every width; only sky
   and treetops may go. In the picture (`gh-truck.webp`, 1376 × 768) it stands from 135 to 674, so the flattest frame that
   holds it is 7 : 3, with `object-position: 50% 67%`: 14 px of sky over the horns, 36 px of road under the front wheel.
   From 861 px the photo is as high as the screen leaves after the title, the line, the button and 30 px to spare
   (`100svh − --rest`). Where that is less than the full column needs, the frame gets narrower, never flatter, on the left
   edge of the title and the text: 835 px of 942 at 1024 × 768, 759 of 1257 at 1366 × 768, 990 of 1325 at 1440 × 900, the full
   1286 at 1920 × 1080 (measured again on 30 Dec, when the line under the photo took two lines instead of one, 20); never under 55 % of the column. A high tablet gets up to 2 : 1. Below 861 px it stays 16 : 9, the whole
   picture. Replaces "44–48 % of the screen height at the full width" (22 Dec), which cut the wheels and the roof. A new
   picture needs these numbers measured again; one of about 3.7 : 1 would fill the column on a low laptop too.
10. **Cancellation steps (22 Dec).** "Zo werkt het." stands in two columns, read down, where its box is at least 540 px
    wide (600 to 1099 px); one column on the phone and from 1100 px, beside the form.
11. **Tablet headings (22 Dec).** On a tablet the Display H1 was only 1.18 times the H2 (35 to 30 px at 768). Between 500 and
    1023 px it now rises on a flatter line: 40.7 px at 768, 1.36 times the H2, as on the desktop (1.375). At 390 and from
    1024 px nothing changes, and no H1 gains a line. Not on the variety names (they fill their column beside the photos) and
    not on the page titles (their H2s are 22 to 26 px, the step is large enough).
12. **Variety page (27 Dec).** The owner approved the design (Components, Variety page); these values are ours. The card's text and
    flower are sized in % of the card, not of the window, so the gap between them holds from 861 px to the widest screen
    (42 px at the least, measured for all seven varieties at eleven widths). The first group is at most 64 % of the card
    wide (its size follows the window since 30 Dec, 16). The second keeps to the measure since 30 Dec (20): one text of three lines for every
    variety at every width from 861 px, so the card is equally high for all and the trusses can stand alike. The buy button stands up to 46 px lower than before, because the line about larger sizes now stands
    above it. Below 861 px the strip for the flower is as high as 64.4 % of the window's width, between 192 and 305 px (28
    Dec). The page is about 380 px shorter on the phone and 135 to 160 px shorter at 1440 px, but 135 to 205 px longer on
    a tablet, where the flower stands under the words.
13. **Text size of the browser (30 Dec).** A visitor who has set 20 or 24 px as the text size in the browser gets it: every
    font size is in `rem`, and so are the columns, bars and rounds that hold words; the breakpoints are in `em` and the
    container widths in `rem`, so with larger text the simpler layout comes earlier (a 1440 px window at 24 px behaves like
    960 px). Nothing changes at the usual 16 px: the page heights were equal to the pixel at 390, 768, 1024 and 1440 px. The
    five heading sizes stop at a part of the screen's width (11.5, 10, 8.5 and 7.5vw), which counts only with larger text. A
    phone whose text is so large that it is narrower than 20em (`max-width: 19.99em`, never reached at 16 px from 320 px)
    gets one column for the calculator's varieties, the facts, the footer, the overview and the receipt. Checked on 29
    states of the pages with 24 px at 390, 768, 1024 and 1440 px, with 20 px at 320 and with 32 px at 390: no word is cut off
    or runs over another and no page scrolls sideways. `site/scripts/check-tokens.mjs` refuses font sizes and breakpoints in px.
14. **Words that do not fit (30 Dec).** `overflow-wrap: break-word` on the body is the last resort: with the wider letter,
    word and line spacing of WCAG 1.4.12 nothing is cut off. Buttons and tiles have a least height and no `nowrap`, so a long
    label takes a second line. An e-mail address breaks after its "@" (`MailText`), a house number stays with its street
    (`streetText`).
15. **While Newsreader loads (30 Dec).** The first milliseconds show Times New Roman stretched to Newsreader's measure
    (`adjustFontFallback`), a serif like it; it was Arial, so every heading changed its face before the visitor's eyes.
16. **The steps between the sizes (30 Dec).** On the phone the H1 (34) was only 1.13 times the H2 (30), and the variety page
    had 30, 24 and 22 beside each other. The H2 is now 26 px and the subhead 22 below 600 px; from 600 px nothing changes.
    The card and the two sentences of the variety page left their own sizes (37.5, 28, 23.6, 17.5) for the steps of the
    scale: 34, 24, 22 and 24, 18. At 22 px the card's words are small text for WCAG, so their moss went from 84 to 92 %.
17. **What is read is 16 px (30 Dec).** Tables of the Plantgids, "Zo werkt het." on annuleren, the values in "Overzicht.", the
    model form for withdrawal, the guideline of the calculator and the soil as a condition of the guarantee were 14 px. 14 px
    stays for labels, captions, column heads and hints at a field. The problems table divides 23 : 34 : 43 %. The room kept
    for the calculator's guideline was measured again for all its texts at every width of the card.
18. **Documents on the phone (30 Dec).** The sheet and "Inhoud" are as wide as the header's pill (11 px from the screen's edge)
    with 15 px inside: the text has 338 px at 390 instead of 310. Long words divide there (`hyphens: auto`, from nine letters,
    at least four on each side), and only short chains are kept together: a figure with its unit, a price, a date, a postcode.
    From 600 px the words do not divide.
19. **The address in the checkout (30 Dec).** Street and town each have the whole width below 600 px, so a long street can be
    read back; step 1 still fits a 390 × 844 screen with its button.
20. **Lines of at most 75 characters (30 Dec).** `--measure` went from 57.5ch to 52ch: measured on the documents, the longest
    line of a paragraph was 78 characters and is now 73, usually 68. The places that had their own width (34em to 60ch, or none: up
    to 132 characters under the lorry) use it too: leads, hints, the answers to the questions, the small sentences of the
    card. One exception: the line under the lorry has 56ch, so that it stands on two lines, 74 characters at the most.
21. **Text of 14 px has two forms (30 Dec).** There were ten line-heights between 1 and 1.72, and notes in two greys and two
    weights. A label of one line: `--lh-micro` (1.35). A note: `--lh-small` (1.5), 430, Ink Two. Ink Muted stays for
    what is less than a note: the foot of a document, column heads, a number that is not there yet.
22. **Newsreader is not set small (30 Dec).** The numbers of the checkout's calendar and the moments of "Zo werkt het." on
    annuleren stood in Newsreader at 17 and 18 px, where its thin strokes read badly. The calendar is Nunito Sans now; the
    moments are 22 px, and their heading went from 24 to the size of a screen's first heading (26 to 34 px), so the step
    stays clear. The two short sentences under a variety's name keep Newsreader from 16 px: apart from the text and on one line.
23. **Seasons beside the Plantgids (30 Dec).** The margin column holds "september–oktober" on one line: 126 px from 720, 140 px
    from 1100 (`seasons` of `DocSheet`; 84 to 112 px on the legal pages). A range of months never breaks at its dash.
24. **The words of the card (30 Dec).** Delivery, pick-up and guarantee are terms of the purchase and looked like a side
    remark: their moss went from 92 to 98 %, and the link "aangroeigarantie", the one thing to press there and the palest
    word around, is Ink like the facts.
25. **One face for headings of one rank (30 Dec).** The "Waarom wij" reasons, Gert's two headings and the articles of the
    guarantee were Nunito Sans 650, while the steps beside them and the articles of the other documents were Newsreader.
    They are all Title now, also in the pdf, which is still one A4 page. Nunito Sans keeps the names on the cards, labels,
    the questions of the FAQ and the small headings inside an article ("Wanneer", "Zo plant u").
26. **Nothing small above a heading (30 Dec).** "Ook los te koop" (the substrate on assortiment) is the first sentence under
    the name, "Stap 1 van 2" (annuleren) stands under its heading, and "Overzicht" and "Voor het planten" (Plantgids) are
    gone. Articles keep "Artikel 8" in the margin where there is one; without a margin (the legal pages and the Plantgids
    below 720 px, the guarantee below 1100 px) the number begins the title, "8. Aangroeigarantie", and a season follows under
    it. A screen reader hears "Artikel 8" at every width.
27. **The islands beside the delivery (30 Dec).** "In heel Nederland" is the owner's wording and stays; its one exception,
    "Waddeneilanden alleen in overleg per telefoon.", is a note right under the two options of step 1, so nobody finds out
    after typing an address. It goes once pick-up is chosen. Step 1 still fits a 390 × 844 screen with its button (781 px).
28. **The first photo comes first (31 Dec).** The main photo of a page is `LeadPhoto`: AVIF at quality 55, no difference to see
    beside the WebP it replaced. A 3x phone gets about two pixels per point, not three. On a phone the first screen loads the
    858 px of the field it shows, not all 2048; the framing is the same. Until the photo is there the first screen shows its
    own colours, 32 px stretched, instead of black.
29. **The picture beside a link (31 Dec, owner).** 1200 × 630: the field for every page; for a variety its flower and its bush
    side by side with 8 px of Page between them; the logo on a white pill at the foot, as in the header.
30. **High contrast (31 Dec).** Windows drops every ground and shadow in this mode. What a component draws with those alone it
    draws there with a line in a system colour, in its own module (`@media (forced-colors: active)`): a choice has a thin edge,
    the chosen one 3 px of `Highlight` beside its tick, an open day a round, a closed one `GrayText` without it, the best months
    solid bars, the current month two lines. Icons take the colour of their words; the logo and the signature turn black or
    white (`globals.css`). A new component with a shape made of a ground needs the same.
31. **Text at 200 % (31 Dec).** Contacts are never cut. Gert's numbers stand under their names below 20 em, a width no phone has
    at the usual text size; on garantie the three contacts wrap when they do not fit, also at 600–696 px at the usual size.
32. **The checkout without JavaScript (31 Dec).** One line with the phone number, at once when scripts are off, after 8 s when
    they did not load; hidden until then, also for a screen reader.
