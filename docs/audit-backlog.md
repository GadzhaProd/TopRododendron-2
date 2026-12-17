# Homepage audit backlog (12 Nov)

Source: the independent conversion and consumer-psychology review of the main mockup
(`mockup-v3/block-mockups/waarom-kweker/index.html`), 12 Nov. We work through it in order, one item at a time.
Each item gets a status: open, in progress, done, skipped (with the owner's reason), or waiting for owner data.

Evidence labels from the review: strong (Baymard, NN/g, meta-analyses), medium, heuristic.

## Real data already on the current site (`mockup-v3/src/data/content.ts`, mirror of the live site)

- Phones: 06 20 10 43 12 and 06 20 29 78 49; WhatsApp: +31 6 20 29 78 49.
- E-mail: info@toprhododendrons.nl.
- Address: Esserbroekweg 2, 6731 DB Otterlo. Pick-up: "Afhalen in Otterlo mogelijk: wij zetten uw bestelling klaar."
- KvK: 82480273. Founder role: "Oprichter en kweker". Tagline: "Kwekerij in Otterlo, sinds 2001".
- Hours (company data): Monday–Friday 08:00–17:00, Saturday 09:00–13:00, Sunday closed.
- Delivery: own transport throughout the Netherlands; the delivery moment is agreed after ordering; shipping costs "worden berekend bij afrekenen" (the amount is not stated anywhere).
- Planting: all year except frost periods; best March–April and September–October.

## Conflicts in the existing copy (the owner must decide)

- Hours: Waarom wij says "ma–za 09:00–17:00"; the company data says Mon–Fri 08:00–17:00 and Sat 09:00–13:00.
- Guarantee: "Niet aangeslagen in het eerste seizoen? Wij vervangen kosteloos." (Waarom wij, groothandel FAQ), but the
  consumer FAQ says "Groeit een plant niet aan ondanks de juiste verzorging? Neem dan contact met ons op, wij zoeken samen
  naar een passende oplossing", and other copy says "De garantie vervalt bij onjuiste verzorging of buitengewone
  weersomstandigheden" and "100% aangroeigarantie bij correcte aanplant".

> **Статус 07.12.2026** (сверка с макетом): пункты 5, 6, 8, 10, 11, 15, 17 и 19 закрыты этапом 1 плана исправлений (`docs/plan-verbeteringen.md`, статус 18.11), хотя ниже ещё значатся как open; 12 и 14 ждут фото и подтверждения фактов от владельца.

**Status 11 Dec 2026 (full check against the owner's messages and docs/mockup-decisions.md):** this backlog is from November
and is superseded by docs/mockup-decisions.md. Done or decided by the owner since: 1, 2, 3, 4, 5, 6, 7, 8, 9 (17 Dec), 10, 11, 13, 15, 16, 17
(the item texts below keep their old status lines for history). Still open: 12 and 14 (the owner's photos and facts, in docs/anketa-vladelca.md),
18 (code transfer).

## High priority

1. Contact with Gert wherever it is promised: header (number on desktop, icon on phone), the advice reason in Waarom wij
   (tel: and WhatsApp), a button in the founder block, footer.
   Owner (12 Nov): show both numbers; hours Mon–Fri 08:00–17:00, Sat 09:00–13:00 (the old "ma–za 09:00–17:00" was wrong).
   Done: header (06 20 10 43 12 with a phone icon on desktop, a round phone button on ≤1023 px, `tel:`), the advice reason
   ("Bel 06 20 10 43 12 of 06 20 29 78 49, of stuur een WhatsApp." + the hours; all links live). CSS: `tools/contact.css`.
   Owner (12 Nov): numbers in the founder block as a quiet text, no buttons; visitors are welcome without an appointment
   (to look round, to talk, or to buy and take home). Three options on `waarom-kweker/fd-contact.html`
   (`tools/build_fd_contact.py`): A · two lines, B · card-like columns, C · invitation.
   Done (12 Nov): owner chose C; inside the card under the quote on phone and desktop (the strip under the card was tried and
   rejected, 13 Nov) (`tools/founder-contact.css`). Item 1 closed, except:
   later, the look of the number in the header (owner not happy yet). The footer comes with item 13.
2. Delivery (cost, area, timing) and payment visible before the cart: a line by the prices, details in Hoe het werkt.
   Owner (15 Nov):
   - Delivery cost: depends on distance and volume.
     Note: the live site says shipping costs "worden berekend bij afrekenen". The copy says only "naar afstand en aantal",
     not when the customer hears the amount.
   - Area: the Netherlands only. The "NL, DE, BE" in the plan is outdated.
   - Payment (private customers): iDEAL online, bank transfer, card or cash on delivery or pick-up; businesses on invoice
     (30 days, already in the data).
   - Timing: only by agreement, no promised lead time (as in the FAQ: the delivery moment is agreed after ordering).
   Owner (16 Nov):
   - These answers are provisional: the company owner (the founder) still has to confirm every detail.
   - For now the mockup shows the solution and why it is there (it removes the fear of hidden costs before the cart),
     and is changed later if the owner wants something else.
   - Chosen: option 1 (one line under the prices), with the reassurance "u ziet de kosten vóór u betaalt" added
     (to be confirmed by the owner).
   Owner (16 Nov, after Fable's review): remove the delivery/payment line from the assortment. It clutters the block and its
   labels compete with the variety names. Delivery and payment go to the product page (all details there) and to Hoe het
   werkt. The cards get an add-to-cart control with a quantity instead.
   Status: moved. Not in the assortment; to be designed with the product page and Hoe het werkt.
   `sd-lev.html` stays as the record of the tried line.
   Owner (16 Nov): no add-to-cart on the homepage cards either (tried on `sd-cart.html` and Fable's `sd-cart-fable.html`):
   "it doesn't belong here". The cards stay one link each, to the product page, where size, quantity, cart, delivery and
   payment live.
3. Guarantee: exact term, conditions, how to claim; one wording site-wide; a link to the conditions.
   Owner (16 Nov): research first. See `reports/Гарантия приживаемости у конкурентов.md`.
   Then the founder card became the guarantee block: Fable's version, the shorter headline, hours removed from the card.
   Owner (16 Nov): 12–24 months is too long; the term is 3 months after delivery, as most of the market.
   Wording now on the page, a provisional draft: "3 maanden aangroeigarantie (na levering)".
   Status: in the mockup. Still needed:
   - the company owner confirms the term and the promise;
   - a lawyer checks the wording;
   - the conditions page (with item 13 or a later page).
4. Help in choosing: under the grid "Twijfelt u? Gert denkt met u mee" with a real contact. (The review's other idea,
   colour words on the cards, conflicts with the owner's decision to remove colour; not taken.)
   Status: done along the way. The founder helper card stands right after the assortment: "Twijfelt u welke soort past?
   Wij denken met u mee.", "Bel of app met Gert Top, oprichter en kweker, of met zijn team:", phone and WhatsApp.
5. First screen: bring back "Familiekwekerij in Otterlo · sinds 2001" above the H1; break the H1 by meaning:
   "Rhododendrons die aanslaan. / Met aangroeigarantie." Status: open.

## Medium priority

6. Tighten Waarom wij so the range starts higher (facts as a slim strip, reasons 2×2 on desktop, logistics to Hoe het
   werkt). Option B (range right after the hero, Gert after the range) to be tested on people. Status: open.
7. Founder block: a contact button; "Oprichter en kweker"; a smaller name; a concrete quote; later a photo on the field.
   Several of these conflict with approved choices (the name size, the role line, the quote); owner decides. Status: open.
8. Remove repeated facts (the range lead repeats the facts card; transport and "vers gerooid" belong in Hoe het werkt;
   "met kluit" as one shared line only if the owner changes his rule). Status: open.
9. A value line by the prices: "Alle prijzen incl. btw · met kluit · vers gerooid · met aangroeigarantie"
   (owner confirms that prices include btw). Status: done 17 Dec — "incl. btw" under every "Totaal" (variety pages,
   calculator, substrate, cart; the checkout and the price list had it already).
10. Less weight on "Groothandel" for consumers: equal menu weight; the second hero button for consumers or a text link.
    Status: open.
11. Cart in the header on desktop and phone, a phone icon on phone. Status: open.
12. Photo proof: the root ball in Waarom wij; a real 40–60 cm plant to scale on the product page. Status: waiting for
    owner (photos).
13. Footer and legal: address, KvK, BTW, conditions, payment, returns (returns need a legal check). Status (11 Dec): done in
    the mockup (footer 4: logo, contacts, addresses, KvK 82480273, hours, menu, service links incl. Algemene voorwaarden,
    Annuleren en bedenktijd, Privacy, the ways of paying). Open for the live site: BTW number (owner), the lawyer's check.
14. Fact checks: "veenrijke bodem"; "10.000 planten op voorraad" vs "op ons veld"; the delivery area. Status: waiting
    for owner (in docs/anketa-vladelca.md, section 3, since 11 Dec).

## Low priority

15. Quieter headings: H2 44–48 px, the founder's name about 48 px. Status: open.
16. Remove the pink spots and simplify the gradients. Status: closed (11 Dec): the owner approved the current fields (the facts card, the house card) later; nothing to do.
17. "Bekijk alle planten" → "Alle maten en prijzen", and repeat the link under the grid. Status: open.
18. The headline word animation in the production code: static or very short. Status: open (code transfer).
19. Hero photo alt text: "Ons rhododendronveld in Otterlo". Status: open.
20. A seasonal line ("Nu is het plantseizoen"), only if true and kept up to date. Status: done 8 Dec — under the lead of "Zeven soorten", the text picked by month by a script (no manual updates), Fable's texts true to the plant guide; the html default holds in every month.
21. Later: real reviews via an independent platform, the hedge calculator, the 3-question picker. Status: later.

## Do not do

Timers, "only 3 left", "12 people viewing", fake reviews or ratings, "bestseller" badges without sales data,
struck-through old prices, hidden delivery costs, pre-ticked paid add-ons, entry or exit pop-ups, chat bubbles over
content, confirmshaming, an unconditional "100% guarantee", animated counters, carousels in the hero, trust marks the
nursery does not hold, any comparison with garden centres, naming or disparaging any competitor on the site (including
Rhododendronwal in Wekerom, which resells Top's plants). We beat every competitor by being better, not by talking about
them (owner, 16 Nov: "we are number 1").

## Done along the way (13 Nov)

- Item 7 (founder block) and the review's order advice: the founder card became a helper right after the assortment, "Oprichter en kweker", the name as a byline, the generic quote removed, one action (call or WhatsApp). Address and hours moved to the footer placeholder (item 13 still to design).
