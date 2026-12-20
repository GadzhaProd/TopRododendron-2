---
name: Top Rhododendrons
description: The approved design of the nursery's website, recorded from the mockup pages listed in BUILD-MAP.md for the Next.js port.
colors:
  page: "#f1efea"
  paper: "#fbfaf8"
  paper-tile: "#f9f8f5"
  stone: "#e6e3dc"
  photo-ground: "#dcd9d0"
  line: "#d6d3cb"
  ink: "#141413"
  ink-2: "#45443f"
  ink-muted: "#5f5e58"
  moss: "#3f4a37"
  leaf: "#8b9a7c"
  sage: "#b3c39b"
  sage-pale: "#d3ddc2"
  sage-mist: "#e4e9d8"
  sage-chosen: "#dde5cf"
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
    fontSize: "clamp(34px, 4.6vw, 66px)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.018em"
    fontFeature: "lnum"
  headline:
    fontFamily: "Newsreader, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(30px, 3.35vw, 48px)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.014em"
    fontFeature: "lnum"
  title:
    fontFamily: "Newsreader, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(22px, 1.7vw, 24px)"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.014em"
  figure:
    fontFamily: "'Nunito Sans', system-ui, sans-serif"
    fontSize: "clamp(22px, 1.7vw, 24px)"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "'Nunito Sans', system-ui, sans-serif"
    fontSize: "clamp(17px, 1.25vw, 18px)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "'Nunito Sans', system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "'Nunito Sans', system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 650
    lineHeight: 1.5
  small:
    fontFamily: "'Nunito Sans', system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 430
    lineHeight: 1.45
  nav:
    fontFamily: "'Nunito Sans', system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 430
    lineHeight: 1.5
    letterSpacing: "0.01em"
  micro:
    fontFamily: "'Nunito Sans', system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 430
    lineHeight: 1.4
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
    padding: "0 28px"
    height: "52px"
  button-primary-hero:
    backgroundColor: "{colors.wine-hero}"
    textColor: "#ffffff"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 32px"
    height: "56px"
  button-primary-header:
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
    padding: "0 28px"
    height: "52px"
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
    backgroundColor: "{colors.paper-tile}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "0 18px"
    height: "44px"
  tile-choice-checked:
    backgroundColor: "{colors.sage-mist}"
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
- One cream page (#f1efea) under soft sage, butter and blush washes; cards with a 28 px radius and a 1 px moss hairline.
- Newsreader 500 for H1, H2 and big figures; Nunito Sans for everything else, including buttons and prices.
- One action colour on every page: wine (#7b2843) pills with a fine grain and a soft cushion shadow.
- A floating header pill, 56 px high and 12 px from the top, frosted paper over the page.
- A dark field-green footer (#1e231b) with a 28 px top radius and the name set large.
- Real photos only; no reviews, ratings or invented proof.

## Colors

A low-chroma garden palette on warm cream, with moss for structure and a single wine for action.

### Primary
- **Wine** (#7b2843): the only action colour. Fill of every primary button: Bestellen, In winkelwagen, Bestellen en betalen,
  Verder, Vraag een offerte aan, Alle maten en prijzen. Text on it is **Wine Light** (#fdf3ee).
- **Logo Wine** (#5e1d31): the wine of the logo, one step darker than the button. Focus ring of wine buttons
  (2 px, offset 3 px).
- **Wine Text** (#6e2440): label of outlined secondary buttons; their edge is wine at 50 %.
- **Hero Wine** (#8a2d4b): the hero's button on the photo, lighter so it holds against the dark scrim; white label.

### Secondary
- **Moss** (#3f4a37): structure. Focus rings on links and fields, ticks, checked boxes, the inset edge of a chosen option,
  and every hairline as a tint (12 % on cards, 20 % on the header pill, 50 % on fields).
- **Leaf** (#8b9a7c): the muted green wash in icons and small accents.

### Tertiary
- **Sage** (#b3c39b), **Sage Pale** (#d3ddc2), **Sage Mist** (#e4e9d8): the field's leaves. Radial washes in cards, the
  chosen tile, the chosen day in the calendar.
- **Sage Chosen** (#dde5cf): the flat fill of a chosen option card in the checkout.
- **Butter** (#e6dcb0), **Butter Pale** (#eae1bf): warm light in the lower or right side of washes.
- **Blush** (#ecd6d2): the faint pink of the flowers in the card washes and the founder card's glow.

### Neutral
- **Page Cream** (#f1efea): the page itself, on every page.
- **Paper** (#fbfaf8): legal sheets, outlined buttons, the lightest surface.
- **Tile Paper** (#f9f8f5): unselected tiles on the variety page, the calculator and the price list.
- **Stone** (#e6e3dc) and **Photo Ground** (#dcd9d0): second background and the ground under variety photos while they load.
- **Line** (#d6d3cb): solid divider on light ground.
- **Ink** (#141413): all main text; also the black of the logo and the cart count.
- **Ink Two** (#45443f): secondary text.
- **Ink Muted** (#5f5e58): labels and small print.
- **Night** (#1e231b), **Night Text** (#e9e8e2), **Night Label** (#b9c4ab): the footer.
- **Error** (#9b3b2f): field errors in checkout, cancellation and quote forms.

### Named Rules
**The One Wine Rule.** Every action button on every page is wine. Secondary actions are wine-outlined pills on paper.
Nothing else on the page is wine.

**The Field Palette Rule.** Washes use only sage, butter, blush and cream from the field photo. Lilac, peach and other
outside colours were rejected (Waarom wij palettes, 9 Nov).

## Typography

**Display Font:** Newsreader 500 (with Georgia, 'Times New Roman', serif), optical sizing on, lining figures. A calm
editorial serif for the H1, the section H2s, article titles and the big facts numbers.
**Body Font:** Nunito Sans (with system-ui, sans-serif), variable axes opsz 6–12 and weights 300–800. Everything else: text,
card names, prices, phone numbers, buttons, navigation.
**Logo:** the wordmark is set in Avenir Next and outlined in the SVG; it is not a web font.

The scale has seven steps (desktop / phone; `scale.css`, approved 17 Nov): display 66 / 34, heading 48 / 30, sub 24 / 22,
lead 18 / 17, body 16, small 14, micro 13. 13 px is the minimum.

### Hierarchy
- **Display** (Newsreader 500, clamp(34px, 4.6vw, 66px), line-height about 1.02, tracking -0.018em): the H1 of the hero,
  the assortment, the variety pages, the substrate page and the guarantee page.
- **Headline** (Newsreader 500, clamp(30px, 3.35vw, 48px), line-height about 1.04, tracking -0.014em): section H2s
  ("Wij kweken alleen rhododendrons.", "Andere soorten") and the facts numbers ("10.000").
- **Title** (Newsreader 500, 24 / 22 px): variety names in the price list, article titles in the legal pages and the
  Plantgids, step titles.
- **Figure** (Nunito Sans 650, 24 / 22 px): prices ("€ 19,50"), phone numbers, the Waarom wij reasons.
- **Lead** (Nunito Sans 400, 18 / 17 px, line-height 1.55): the hero line, section leads, the guarantee paragraph.
- **Body** (Nunito Sans 400, 16 px, line-height 1.55): running text, card names (at 650), buttons (at 650).
- **Small** (Nunito Sans 430, 14 px): "vanaf", bloom time, facts labels, form legends (at 650), footer headings.
- **Nav** (Nunito Sans 430, 14 px, tracking 0.01em): header menu items, 40 px tall targets.
- **Micro** (Nunito Sans 430, 13 px): the size line on variety cards, footer small labels.

Nunito Sans weights are tuned at runtime by `tools/font_nunito.py`: declared 600 renders as 650, 14.5 px and smaller at 400
renders as 430, figures are proportional (tabular only in the cart's quantity). The port must declare these final values
directly.

### Named Rules
**The Two Faces Rule.** Newsreader for headings and big figures, Nunito Sans for everything else. No third face, no
capitals labels, no italics for emphasis.

## Layout

- **Frame:** content runs across the full width up to a 1440 px frame, with a fluid page gutter of clamp(20px, 4vw, 80px):
  20 px at 390, 41 px at 1024, 58 px at 1440 (measured on every page).
- **Section rhythm:** clamp(64px, 7vw, 100px) between blocks (about 100 px on desktop, 64 px on phone).
- **Header clearance:** the header is fixed; pages start under a 56 px pill set 12 px from the top.
- **Grids:** the assortment is seven cards in one row on desktop, with the seventh centred on the phone; variety pages are
  photo left, order panel right from 900 px; legal pages and the Plantgids are one calm sheet with a side contents list from
  1024 px.
- **Breakpoints in use** (from the CSS, in order of how many files share them): 860 / 861 (phone ↔ desktop for the home
  blocks and footer), 1024 (header and most page layouts), 768, 600, 900, 1100, 1200, 1280, plus narrow-phone fixes at 360
  and 320–350. The exact edges differ between files; see Discrepancies.
- **Targets:** interactive elements are at least 44 px (cart, phone button, tiles, bin icon), footer links at least 32 px,
  inline phone numbers and the address at least 24 px.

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
- **Cards** have a 28 px radius on desktop and 22 px on the phone (the Waarom wij facts card, the guarantee card, the
  checkout card, the quote form card).
- **Photos** of the varieties, the contents box and the calculator result have a 20 px radius.
- **Choice cards** in the checkout have 16–18 px; **tiles and fields** have 14 px; the active item of the legal contents
  has 12 px; the legal sheet has 10 px.
- **Footer** has a 28 px radius at the top only, so it reads as a card set into the page.

## Components

### Buttons
Soft wine cushions: calm, unmistakable, always text only (no arrows, owner 14 Dec).
- **Primary** (Wine fill, Wine Light label, Nunito Sans 650 16 px, pill): a fine grain and a lighter top-left with depth on
  the right. Heights 52–56 px with 26–40 px side padding, depending on the page (see Discrepancies). Hover: brightness 1.09,
  deeper shadow, lift 1 px. Press: brightness .93, inset shadow, scale .99. Focus: 2 px Logo Wine ring, offset 3 px.
  Disabled: saturation .6, opacity .55.
- **Hero** (Hero Wine fill, white label, 56 px): only on the photo of the home hero, with a light inner rim against the
  scrim.
- **Header "Bestellen"** (Wine, 40 px, 16 px side padding, 14 px label): appears in the header once the hero's own button
  has scrolled away.
- **Outline** (Paper gradient #fbf9f6 → #f3eee8, 1 px wine edge at 50 %, Wine Text label): secondary actions next to a
  primary ("Alle maten en prijzen" on Groothandel, the pdf link on Garantie, the contact pills in the phone menu). Hover
  tints the fill toward wine; press sinks 1 px.
- **Contact pills** (Bellen, WhatsApp) keep their icons because the icon says what they do.

### Header
A frosted paper pill floating over the page. Fixed, centred, 56 px high, 12 px from the top, at most 1024 px wide (100 % − 32
px from 1024 px, 100 % − 22 px below). Fill rgba(252,251,248,.94), 1 px moss edge at 20 %, Header float shadow. Inside: the
logo left, the five menu items in the true centre (gap 20 px, Nav type, 40 px tall), "Bestellen" and the cart (44 px circle,
count in Ink) right. Below 1024 px: a round phone button and the menu button; the menu drops down under the bar, which
returns to full width while it is open. On the phone the header slides out of view on the way down. Shape changes ease
over .45s cubic-bezier(.22,.61,.36,1).

### Cards
- **Field card** (Waarom wij facts, guarantee): 28 / 22 px radius, a radial wash of the field palette (top #dee4d1, sides
  #e4e9d8 and #adbb98, bottom #eae1bf / #e0d7ad / #ede8d4, a touch of blush #ecd6d2), Hairline edge, no shadow.
- **Founder card** (Gert): gradient #e0e1e3 → #d4d8cc → #c5cab2 → #aab696 with a blush glow rgba(224,198,209,.42) at the
  bottom; on the phone a navy card sampled from his jacket (#2c3653 → #232c45 → #1a2135) with light text.
- **Variety card**: photo on Photo Ground, 20 px radius; name in Body 650; "vanaf" in Small; price in Figure; size line in
  Micro. Seven cards, every variety once.
- **Legal sheet**: Paper, 10 px radius, Sheet shadow.

### Choices and fields
- **Tile** (variety page, calculator): Tile Paper, 14 px radius, at least 44 px high, 15 px label. Hover: white. Checked: a
  sage → butter wash (#c3cfae at the left, #eae1bf at the right on #e4e9d8) with a moss tick at the right.
- **Option card** (checkout delivery and payment): white at 62 %, 16–18 px radius, moss inset edge at 50 %. Checked: Sage
  Chosen fill with a 1.5 px moss edge.
- **Calendar day** (checkout): chosen day carries the sage pill gradient (#b3c39b / #e6dcb0 on #d3ddc2).
- **Text field**: white at 62 %, 1 px moss edge at 50 %, 14 px radius, 16 px text, 46–52 px high. Focus: moss ring.
  Error: Error colour text under the field.

### Links
Ink with a thin underline (1 px) in a light tint of ink or moss, offset a few px; hover darkens the underline. Focus: 2 px
moss ring, offset 3 px.

### Footer
The dark "large name" footer (design 4 of `tools/footer.py`), the same on every page: Night ground, 28 px top radius, the
logo centred at the top, then columns for contact (two phone lines as large targets, both addresses, field opening hours),
menu and service; the ways of paying (iDEAL with its mark, transfer, on receipt) as a short list; the name "Top
Rhododendrons" set large at the foot (two lines on the phone). Text Night Text, labels Night Label, dividers Night Text at
20 %.

## Do's and Don'ts

### Do:
- **Do** use Page Cream (#f1efea) as the ground of every page and Ink (#141413) for text.
- **Do** make every action button Wine (#7b2843) with a Wine Light (#fdf3ee) label, Nunito Sans 650, pill-shaped.
- **Do** set H1, H2 and big figures in Newsreader 500 with negative tracking (-0.018em / -0.014em) and everything else in
  Nunito Sans.
- **Do** keep the seven type steps (66/34, 48/30, 24/22, 18/17, 16, 14, 13) and 13 px as the minimum.
- **Do** give cards a 28 px radius (22 px on the phone) and a 1 px moss hairline at 12 % instead of a drop shadow.
- **Do** build washes only from the field colours: sage, butter, blush, cream.
- **Do** keep interactive targets at least 44 px and the focus ring visible (2 px, offset 3 px).
- **Do** use real photos of the field, the varieties and Gert; leave a slot empty rather than fill it with stock.

### Don't:
- **Don't** use 21st.dev colour themes, the Royal Blue store theme, or any palette from outside the field photo.
- **Don't** dissolve the hero photo into the next block, add video or a Ken Burns move to it.
- **Don't** put a dark charcoal band (the rejected trust bar) between light blocks.
- **Don't** use icons in circles, "STAP 1" labels in capitals, payment chips or white cards in step blocks.
- **Don't** put arrows, dots or rolling text on action buttons.
- **Don't** add a "Bekijk alle planten" card to the assortment, or show any variety twice on a page.
- **Don't** add a second action colour, a third typeface, or a struck-through price.
- **Don't** show reviews, ratings or testimonials until real ones exist.

## Discrepancies (not resolved)

The same value is set differently in different files. Nothing below has been chosen; each needs a decision before the
port. Values are as rendered unless stated; files are in `tools/` unless stated.

1. **H1 size on inner pages.** `--t-display` clamp(34px,4.6vw,66px) on index, assortiment, soort-*, substraat, garantie
   (66 px at 1440); clamp(34px,3.6vw,54px) on bestellen, bestellen-bedankt, voorwaarden, privacy, plantgids, annuleren
   (`bestellen_a.css`, `legal.css`, `plantgids.css`, `annuleren.css`; 51.84 px at 1440); clamp(38px,3.4vw,52px) on
   groothandel (`groothandel_d.css`; 48.96 px at 1440). All 34 px at 390.
2. **H2 size.** `--t-h2` 48 / 30 px (index, soort-*, substraat, garantie, assortiment "Goed om te weten."); 37.44 / 23 px
   on groothandel; clamp(26px,2.5vw,36px) for "Een haag of een groep?" on assortiment (`assortiment_a.css`);
   clamp(26px,2.4vw,34px) and clamp(22px,1.9vw,26px) in the checkout (`bestellen_a.css`); 24 / 22 px for "Uw bestelling."
   on annuleren.
3. **Heading line-height.** H1 at 66 px: 0.98 (home hero), 1.02 (assortiment, soort-*, substraat), 1.04 (garantie and the
   inner pages). H2 at 48 px: 1.04, 1.05 (garantie) and 1.08 (assortiment, "Planten kan het hele jaar.").
4. **Body line-height at 16 px.** 1.55 (24.8 px, all 13 measured pages), 1.65 (26.4 px: soort-*, substraat, garantie,
   voorwaarden, privacy, plantgids), 1.6 (25.6 px: index, groothandel, substraat), 1.5 (24 px, a few links).
5. **Sizes outside the seven-step scale.** 21 px (contents "Inhoud" on legal pages and plantgids), 17 px (price list on
   assortiment at 1440; phone numbers at 390), 15 px (tile labels, `soort.css` and `calc3`), 12 px and 11 px (planting
   calendar on the homepage, `planttijd`), below the 13 px minimum stated in `scale.css`. Weight 700 appears once
   (plantgids `.pg-sub`) beside the usual 400 / 430 / 500 / 650.
6. **Secondary text grey.** #45443f (`--color-fg-2`), #3d3c37 (founder card, signature, home FAQ, groothandel, bestellen),
   #4c4b45 (`--mu` in the homepage's own CSS), with #5f5e58 as the muted step.
7. **Light surface.** #fbfaf8 (`--color-surface`, legal sheet), #f9f8f5 (`--so-paper`, `--pa-paper`, `--sx-paper`: tiles
   and price list), rgba(252,251,248,.94) (header pill).
8. **Divider lines.** #d6d3cb (`--color-line`); rgba(20,20,19,.12 / .14 / .16) (`--ln`, `--so-ln`, `--pa-ln`, `--sx-ln`);
   rgba(63,74,55,.2 / .22) (`--bs-ln`, `--d-line`, `--tl-ln`, light footer `--fz-ln`).
9. **Link underline.** Offset 2 px (`soort.css`, `substraat.css`), 3 px (13 files), 4 px (12 files), 5 px (`fase1b`,
   `footer`, `founder-helper`, `groothandel`, `handtekening`). Colour rgba(20,20,19,.3), rgba(20,20,19,.35), moss at .4 /
   .45 / .5 / .55, or currentColor. Thickness 1 px, except 1.5 px in `founder-helper.css`.
10. **Focus ring offset.** 3 px in 20 files; 2 px in `bestellen_a.css`, `fase1c`, `home-faq.css`; 4 px in
    `assortiment.css`. (Colour differs by ground on purpose: moss on light, white on dark, Logo Wine on wine.)
11. **Breakpoint edges.** One breakpoint, several edges:
    - 860 / 861: most home blocks use max-width 860 / min-width 861; the footer uses max-width 859.98 / min-width 860, so at
      exactly 860 px the footer is in its desktop layout while the other blocks are in their phone layout.
    - 600: most files use max-width 599 or 599.98 with min-width 600; `groothandel.css` and the homepage's own CSS use
      max-width 600, which overlaps min-width 600 at exactly 600 px.
    - 1100: `calc3` and the homepage's own CSS use max-width 1100, overlapping min-width 1100 in `assortiment.css` and
      `substraat.css`; others use 1099.98.
    - 700: max-width 699.98 in `footer`, max-width 700 in `founder-helper.css`, min-width 700 in `assortiment_a` and
      `bestellen_a`.
    - The same pattern without overlap: 767 / 767.98, 1023 / 1023.98, 1199 / 1199.98, 1279 / 1279.98, 359 / 359.98, 639 /
      639.98 / 640. Tailwind's own breakpoints are 40 / 48 / 64 / 80 rem (640 / 768 / 1024 / 1280).
12. **Page gutter.** clamp(20px,4vw,80px) (`--gut`, page frame) and clamp(20px,4vw,64px) (`--tc` hero text column,
    `fase1b`, `fase1c`, `hero-bottom-left.css`). Equal up to 1600 px wide; above that, 80 px against 64 px.
13. **Card radius on the phone.** 22 px for the field cards and footer cards (≤ 860 px); 20 px for the checkout step cards
    on the phone; the Tailwind theme's `--radius-panel` / `--radius-img` switch 28 → 20 px at ≤ 640 px (tokens defined, not
    used in the markup). At desktop, other card-like blocks use 24 px (annuleren flow card) and 22 px (plantgids figure).
14. **Primary button size.** Height 40 px (header), 52 px ("Alle maten en prijzen", "Vraag een offerte aan", "Reken het
    aantal planten"), 54 px ("Bekijk de planten", "Bestellen en betalen", "Verder"), 56 px (hero). Side padding 16, 26, 28,
    30, 32 or 40 px.
15. **Text fields.** Height 46 px (bestellen), 50 px (annuleren), 52 px (groothandel). Padding 10px 14px or 13px 16px. Fill
    white at .62 or .7. Edge 1 px moss at .5, or transparent (annuleren).
16. **Chosen state.** Variety page tile: sage → butter wash (`--so-on`). Calculator tile: `--sx-on` is defined twice in
    `calc3`, the second time as a gradient mixed from the variety's own colour with #f1ead4 and #c9d4b5. Checkout option
    card: flat #dde5cf with a 1.5 px moss edge. Checkout calendar day: the sage pill gradient. Tile side padding 18 px
    (variety page) or 14 px (calculator).

Defined in the Tailwind theme but not used in the markup (leftovers, not part of the system): `--color-flower` (#a33a52),
`--color-flower-2` (#e0a3b6), `--radius-panel`, `--radius-img`, `--radius-field`; `--color-accent` duplicates Moss.
