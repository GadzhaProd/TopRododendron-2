# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (user's decision, 20 Dec 2026). The approved design exists as static HTML mockups built by Python scripts
(`mockup-v3/block-mockups/waarom-kweker/`, see its `BUILD-MAP.md`); the work now is the port of those pages to Next.js.
The older Vite + React prototype in `mockup-v3/src` is not the visual authority; only its `src/data/content.ts` feeds the
mockup build.

Prices, size classes and delivery terms are provisional and await the owner's confirmation. They live in a `content/`
data layer and are never hard-coded in components.

## Users

- **Primary: private garden owners in the Netherlands.** They want one or a few rhododendrons, or a hedge, and need to
  pick the right variety and size, know the price with delivery, and trust that the plant will take. They often do not know
  varieties by name; they decide by colour, height, sun or shade, and hedge length.
- **Secondary: professionals** (hoveniers, tuinarchitecten, gemeenten, projectontwikkelaars) through a separate
  Groothandel entry: orders from 25 plants, quote within one working day, prices without btw. Garden centres are customers
  of the nursery and are never framed as competitors or as worse.

## Product Purpose

The website and webshop of Top Rhododendrons, a family nursery in Otterlo (Veluwe) run by Gert Top since 2001. It sells
seven varieties grown in open ground on the nursery's own field and dug with a root ball for each order, delivered across
mainland Netherlands or collected at the field in Wekerom. Success: a private buyer orders online without a phone call
needed to understand the offer; a professional sends a quote request; the 3-month aangroeigarantie is understood the same
way everywhere.

## Positioning

A narrow specialist that is its own grower: seven proven varieties from its own field in Otterlo, dug for the delivery
day, with a clear guarantee and a direct line to the grower (Gert). The buyer pays for a plant that will take, not for a
greenhouse pot. Price is not where it competes; the site explains what the price buys. Every claim is a verifiable fact.

## Operating Context

- Ordering flow: cart → checkout (`bestellen`) → confirmation (`bestellen-bedankt`). The nursery calls the buyer within one
  working day to agree the day; the buyer may give a preferred day up to eight weeks ahead (Mon–Fri for delivery, Saturday
  also for pick-up). Phone number required for delivery and pick-up.
- Payment: iDEAL (default), bank transfer within 7 days (digging after payment; the site shows no account number, "De
  betaalgegevens ontvangt u per e-mail."), or on receipt (cash or a payment request; no portable card terminal). One button: "Bestellen en betalen". Terms accepted by a line of links above the button, no
  checkbox.
- Business orders under 25 plants go through the normal checkout with "Ik bestel zakelijk" (company, KvK, btw, invoice
  address) and pay like everyone else; from 25 plants, a quote request. Paying afterwards on invoice ("zakelijk op
  factuur", "op rekening") is only offered on the Groothandel page, through the quote request; the homepage, the cart and
  the checkout do not mention it (decided 21 Dec 2026, the owner reviews it on the site).
- Substrate (tuinturf, 40 L) is sold separately too, collected at the field only; it travels with plants when delivered.
- Seasonal guidance lives in the Plantgids; the hedge calculator turns a length in metres into plant count, price and
  substrate.

## Capabilities and Constraints

- **Launch scope: a full webshop.** Cart, checkout and all three payment methods work for real from day one. Needed for the
  live site (`docs/live-site-backlog.md`): payment provider for iDEAL | Wero, postcode + house number address lookup (BAG),
  order confirmation emails to buyer and nursery (SPF/DKIM), order storage with simple statuses for the nursery, invoices
  with btw (business invoices with KvK and btw number), cookie consent only if cookies/analytics are used, HTTPS and backups.
- **Language: Dutch only** (`lang="nl"`), no language switch. Formal "u" address.
- **Delivery: mainland Netherlands only**, € 75 per order, no zones or thresholds; Wadden islands by phone only (line shown
  for island postcodes). Pick-up at the field in Wekerom is free. No delivery abroad on the site.
- **Range:** seven varieties (Nova Zembla, Catawbiense Grandiflorum, Cunningham's White, Catawbiense Boursault, Roseum
  Elegans, Ponticum, Ponticum Roseum), size classes 40–120 cm in the shop; larger on request. Every plant sold with a root
  ball. From one plant, no minimum order.
- **Pricing rules:** one price per size, always shown with the size; no struck-through "old" prices; plants at 9 % btw.
  Price list values are provisional (`docs/prijzen.md`).
- **Guarantee:** "3 maanden aangroeigarantie na levering", one wording on every page, on top of statutory rights; not shown
  for business orders (business gets a quality check at delivery, claims within 8 days).
- **Cancellation:** free until the plants are dug; no bedenktijd for live plants; substrate has 14 days. A small
  "Koop ongedaan maken" link in the footer with a short form (`annuleren.html`) is required by law.
- **Not offered:** planting service, other varieties, a downloadable catalogue, reviews or ratings (none exist yet).
- **Legal pages** (voorwaarden, privacy, guarantee terms) are drafts marked "concept" until the owner, and optionally a
  lawyer, approve them.
- **Open, awaiting the owner (Gert):** real IBAN and payee name (needed for the shop's e-mails; the site shows none); final
  prices and bulk substrate price; whether "10.000 planten" is exact; flowering periods of Cunningham's White and
  Catawbiense Boursault; plantenpaspoort registration; whether Goede Vrijdag and 5 May are working days; Saturday
  delivery; who calls buyers in season. Full list: `docs/anketa-vladelca.md`.

## Brand Commitments

- **The approved mockup is the binding visual authority.** The pages listed in
  `mockup-v3/block-mockups/waarom-kweker/BUILD-MAP.md` are approved by the owner; the port reproduces them, it does not
  reinterpret them.
- **Every owner decision is in `docs/mockup-decisions.md`.** Nothing from its "Rejected (do not offer again)" section, or
  any option marked rejected elsewhere in that file, is ever proposed again.
- Name: Top Rhododendrons. Founder and grower: Gert Top ("Oprichter van Top Rhododendrons"). Nursery since 2001, Otterlo,
  Veluwe; field and pick-up in Wekerom.
- Logo r13 (`docs/brand/logo-r13-web/`, `img/logo/top-rhododendrons-web.svg`); wordmark set in Avenir Next, licence held.
- Voice: short, concrete, factual Dutch; only verifiable claims; no hype, no comparisons that put garden centres down; the
  homepage stays brief and detail goes to the Plantgids.

## Evidence on Hand

- Real photos of all seven varieties (confirmed by the owner, 11 Dec) and Gert's portrait (`img/owner-portrait-ext.webp`,
  `img/owner-portrait-m.webp`) in the mockup's `img/`.
- Hero field photo `mockup-v3/src/assets/hero-field.jpg`.
- Facts in use: since 2001; 7 varieties, 4 sizes; from 1 plant; "10.000 planten" (to be recounted).
- Absent, do not fabricate: customer reviews and ratings, garden photos from customers, team or family photos, delivery van
  photos, the own field photo for "Van ons veld naar uw tuin" (a stock photo stands in until the owner supplies one), a real
  substrate bag photo.

## Product Principles

1. Only verifiable facts. If the owner has not confirmed it, it is marked provisional or left out.
2. One wording per promise across the whole site: guarantee, delivery price, response time.
3. Seven varieties and help to choose, never a catalogue to dig through.
4. Price always visible, always with size and root ball; no hidden extras, no fake discounts.
5. The grower is reachable: a person and a phone number, not a ticket form.

## Accessibility & Inclusion

WCAG 2.2 AA across the whole site, including text on photos (the mockup measures contrast at 360–1440 px), reduced motion
respected, and the WhatsApp button never covering text or forms.
