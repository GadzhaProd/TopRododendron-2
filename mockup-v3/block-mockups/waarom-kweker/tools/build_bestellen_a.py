# Mockup tool (not site code): bestellen.html, variant A «Eén rustige pagina»: the checkout, where the cart's
# "Verder naar bestellen" leads. Everything on one page, the shortest way to "Bestellen en betalen".
#   from 1024 px: the form on the left (Uw gegevens; Bezorgen of afhalen; Betalen; a note), the order on the right, in view
#                 while scrolling: lines, substrate, delivery, total including btw
#   below it:     the order first, compact, with the total (it opens to show the lines), then the form, the total, the button
#   below 1024 px the three sections are three steps on the same page (owner, 29 Nov): open / one line with "Wijzig" / heading
#   last:         "Na uw bestelling." in three short steps (variant C's idea), the one place that says what follows
# Copy and behaviour: docs/bestellen-besluiten-2026-11-29.md ("Что поменять на странице оформления", points 1-25; approved
# 29 Nov): nothing preselected for delivery or pick-up, three payment methods, "Ik bestel zakelijk", the Wadden line, the
# 25+ line, the payment and terms lines above the button, the confirmation with an emptied cart.
# The page reads the mockup's cart (tools/fase1c.js: sessionStorage "tb-cart", {lines, bags, bagPrice}) and follows it when
# the drawer changes it. An empty cart gives a calm empty state; ?voorbeeld=1 fills an empty cart with a sample for review.
# Nothing is sent: the form validates (required fields, Dutch postcode) and shows a confirmation, as the wholesale form does.
# Built from the finished index.html like assortiment.html (tools/build_assortiment_a.py): header, cart, phone menu and
# footer are kept, <main> is replaced, the homepage anchors become links, the calculator's style and script are dropped.
# Facts: tools/calc3.py (delivery, bag), the homepage (pick-up, hours) and the decisions document. Styles: tools/bestellen_a.css.
# Usage: python3 tools/build_bestellen_a.py [dir]
import re, pathlib, sys, html, json
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import calc3, soort
D = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '.')
s = (D / 'index.html').read_text()
i = s.index('<main id="main"'); j = s.index('</main>') + len('</main>')
head, tail = s[:i], s[j:]
head, n1 = re.subn(r'<style id="calc3-css">.*?</style>', '', head, count=1, flags=re.S)
tail, n2 = re.subn(r'<script id="calc3-js">.*?</script>', '', tail, count=1, flags=re.S)
assert n1 == 1 and n2 == 1
head = re.sub(r'<meta name="description" content="[^"]*">', '', head, count=1)   # the homepage's own description (finalize_main.py) is not this page's
assert head.count('</head>') == 1 and tail.count('</body>') == 1 and 'name="description"' not in head


def links(t):
    # as in tools/build_assortiment_a.py: the homepage anchors become links to the homepage, the logo goes home (markup only)
    parts = re.split(r'(<script\b.*?</script>)', t, flags=re.S)
    for k in range(0, len(parts), 2):
        for a in ['#waarom', '#kweker', '#hoe']:
            parts[k] = re.sub(r'href="' + a + r'"(?![^>]*data-page)', f'href="index.html{a}"', parts[k])
        parts[k] = re.sub(r'href="#assortiment"(?![^>]*data-page)', 'href="assortiment.html"', parts[k])   # the cart's "Bekijk de planten"
        parts[k] = parts[k].replace('<a href="/" data-home ', '<a href="index.html" ')
    return ''.join(parts)


head, tail = links(head), links(tail)
# the cart's own button leads to this page; here it closes the drawer (the script below)
a = '<a class="cd-btn" href="bestellen.html">'   # wired in finalize_main.py (30 Nov)
assert tail.count(a) == 1

# on the checkout the header's "Bestellen" (it leads to the catalogue) is confusing: out of the header and the phone menu
head, n3 = re.subn(r'<div class="hb-slot"><div class="hb-in"><a class="[^"]*" href="assortiment.html">Bestellen</a></div></div>', '', head, count=1)
head, n4 = re.subn(r'<a class="mm-cta" href="assortiment.html">Bestellen</a>', '', head, count=1)
tail, n5 = re.subn(r'<a class="mm-cta" href="assortiment.html">Bestellen</a>', '', tail, count=1)
assert n3 == 1 and n4 + n5 == 1 and '>Bestellen</a>' not in head + tail

DELIVERY = 75
# PLACEHOLDER (owner, 3 Dec: "можем сделать фейковые, потом дать нормального"): the bank account for a transfer is a sample
# number until the owner gives his own (docs/anketa-vladelca.md)
IBAN = 'NL91 ABNA 0417 1643 00'
assert '75' in calc3.BEZORGEN[1] and calc3.BAG == 16.5
ROUTE = 'https://www.google.com/maps/dir/?api=1&destination=52.0914891%2C5.7283254'
assert ROUTE.replace('&', '&amp;') in s or ROUTE in s
ARROW = ('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" '
         'aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>')
CHEV = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 6 8 10.5 12.5 6"/></svg>'
EXT = ' target="_blank" rel="noopener noreferrer"'


def field(k, label, typ='text', req=True, auto='', w=False, hint='', extra=''):
    opt = '' if req else ' <i>(optioneel)</i>'
    desc = (f'h-{k} ' if hint else '') + f'e-{k}'
    h = f'<p class="bs-hint" id="h-{k}">{hint}</p>' if hint else ''
    return (f'<div class="bs-f{" w" if w else ""}" data-f="{k}"><label for="{k}">{label}{opt}</label>'
            f'<input id="{k}" name="{k}" type="{typ}"{" required" if req else ""} aria-describedby="{desc}"'
            f'{f" autocomplete={chr(34)}{auto}{chr(34)}" if auto else ""}{extra}>{h}<p class="bs-err" id="e-{k}" aria-live="polite"></p></div>')


def pay(v, title, line, sub='', icons=(), checked=False):
    # a method and, when chosen, its own line (when and how the customer pays)
    ic = ''.join(f'<img src="img/pay/{n}.svg" alt="" width="38" height="24">' for n in icons)
    return (f'<label><input type="radio" name="betalen" value="{v}"{" checked" if checked else ""}><span><i class="bs-dot"></i>'
            f'<span class="bs-pt"><b>{title}</b>' + (f'<small>{sub}</small>' if sub else '') + f'<small class="bs-pl">{line}</small></span>'
            + (f'<span class="bs-pi" aria-hidden="true">{ic}</span>' if ic else '') + '</span></label>')


def tick(k, label):
    return (f'<label class="bs-ck"><input type="checkbox" name="{k}" id="{k}"><span><i class="bs-box" aria-hidden="true">'
            f'<svg viewBox="0 0 16 16"><path d="M3.5 8.5 6.5 11.5 12.5 4.5"/></svg></i>{label}</span></label>')


def address(pre=''):
    # postcode, house number, addition; then street and town (the live site fills these two from the postcode; here they are
    # plain fields, and only the sample postcode 6731 DB fills them, as mock behaviour)
    return ('<div class="bs-fs bs-pc">'
            + field(pre + 'postcode', 'Postcode', auto='postal-code', extra=' maxlength="8" autocapitalize="characters"')
            + field(pre + 'huisnr', 'Huisnummer', extra=' maxlength="6" inputmode="numeric"')
            + field(pre + 'toev', 'Toevoeging', req=False, extra=' maxlength="6"')
            + '</div><div class="bs-fs">'
            + field(pre + 'straat', 'Straat', auto='address-line1')
            + field(pre + 'plaats', 'Plaats', auto='address-level2')
            + '</div>')


TELA = '<a class="bs-u nb" href="tel:+31620104312">06&nbsp;20&nbsp;10&nbsp;43&nbsp;12</a>'
WAA = f'<a class="bs-u" {calc3.WA}>WhatsApp</a>'
OFFERTE = 'groothandel.html#offerte'
assert 'id="offerte"' in (D / 'groothandel.html').read_text()

HEAD = ('<section class="bs-head" aria-labelledby="h-bs"><div class="in">'
        '<nav class="bs-crumb" aria-label="Kruimelpad"><a href="index.html">Home</a><span aria-hidden="true">›</span>'
        '<a href="assortiment.html">Assortiment</a><span aria-hidden="true">›</span><span aria-current="page">Bestellen</span></nav>'
        '<h1 id="h-bs" tabindex="-1">Bestellen.</h1>'
        # the empty cart (the drawer's own words)
        '<div class="bs-say bs-empty" hidden><p>Kies een soort en een maat. U&nbsp;bestelt vanaf 1&nbsp;plant.</p>'
        '<div class="bs-do"><a class="bs-pill" href="assortiment.html">Bekijk de planten</a></div></div>'
        '</div></section>')
# the confirmation (the receipt idea of 21st.dev 30337, in our language): number, e-mail and the next step; then the order
# card as the receipt (its lines, two small cards for the address or the pick-up and for the payment, the total); then the
# nursery, the way home and the mock note. On desktop the words stand left of the receipt.
DONE1 = ('<div class="bs-say bs-done" role="status" hidden><p>Bestelnummer <span data-o="nr"></span>. U&nbsp;krijgt een bevestiging op <b data-o="email"></b>.</p>'
         '<p data-o="next"></p></div>')
assert all((D / 'img' / n).exists() for n in ('owner-portrait-m.webp', 'handtekening-gert-top.svg', 'hero-field.jpg'))
DONE2 = ('<div class="bs-say bs-done2" hidden><div class="bs-q"><img src="img/owner-portrait-m.webp" alt="Gert Top, oprichter en kweker" '
         f'width="56" height="56" loading="lazy"><p>Een vraag over uw bestelling? Bel {TELA} of stuur een {WAA}.</p></div>'
         # his signature under it, whole and modest, as in the homepage's founder card (tools/handtekening.py)
         '<img class="bs-sig" src="img/handtekening-gert-top.svg" alt="Handtekening van Gert Top" width="4804" height="1700" loading="lazy" decoding="async">'
         # until the day they come: how to plant them (owner, 7 Dec: the plant guide where a buyer needs it)
         '<p class="bs-pg">Zo plant en verzorgt u uw rhododendrons: <a class="bs-u" href="plantgids.html#planten">lees de plantgids</a>.</p>'
         # (owner, 7 Dec) the withdrawal function where the buyer looks for it after ordering (also in the footer)
         '<p class="bs-pg" data-private>Toch anders besloten? <a class="bs-u" href="annuleren.html">Koop ongedaan maken</a>.</p>'
         '<div class="bs-do"><a class="bs-go" href="index.html"><span>Terug naar de homepage</span>' + ARROW + '</a></div>'
         '<p class="bs-mock">Dit is een voorbeeld: er is niets verstuurd en niets betaald.</p></div>')
RC = ('<div class="bs-rc" hidden><div><h3 data-o="rcwt"></h3><p data-o="rcw1"></p><p data-o="rcw2"></p><p data-o="rcw3"></p><p class="bs-rcw4" data-o="rcw4"></p></div>'
      '<div><h3>Betaling</h3><p data-o="rcp"></p><p data-o="paid"></p></div>'
      # (QA, 2 Dec) a business order: the company, its numbers and the invoice address; and the note, when there is one
      '<div data-rcf hidden><h3>Factuur</h3><p data-o="rcf1"></p><p data-o="rcf2"></p><p data-o="rcf3"></p><p data-o="rcf4"></p></div>'
      '<div data-rcn hidden><h3>Opmerking</h3><p data-o="rcn"></p></div></div>')

# a private order: the guarantee and the withdrawal right; hidden for a business order (in the card, and on the phone in the
# receipt above the button)
# (text review, owner 3 Dec) one line; "kosteloos annuleren" off
# the growth guarantee is for plants: an order of substrate only keeps just the withdrawal (owner, 4 Dec: substrate alone)
# (owner, 7 Dec: "Да, делай так") plants: free cancellation until they are dug, no withdrawal right for living plants after
# delivery (said before the order, as the law asks); substrate: 14 days. Three cases: plants (data-pl), plants and substrate
# (data-sb inside it), substrate alone (data-sbo)
GAR = ('<p class="bs-gar" data-private><span data-pl>3&nbsp;maanden <a class="bs-u" href="garantie.html">aangroeigarantie</a>. '
       'Annuleren kan kosteloos tot wij rooien; voor levende planten geldt geen <a class="bs-u" href="voorwaarden.html#bedenktijd">bedenktijd</a>'
       '<span data-sb>, voor substraat 14&nbsp;dagen</span>.</span>'
       '<span data-sbo><a class="bs-u" href="voorwaarden.html#bedenktijd">14&nbsp;dagen bedenktijd</a> na ontvangst.</span></p>')
# from 25 plants: a price for the whole batch (in the card, and on the phone in the last step's receipt: QA, 2 Dec)
B25 = ('<p class="bs-gar bs-25" hidden>Bestelt u 25 planten of meer, bijvoorbeeld voor een haag? Dan maken wij een prijs voor de hele partij. '
       f'<a class="bs-u" href="{OFFERTE}">Vraag een offerte aan</a>.</p>')
SUM = ('<aside class="bs-sum" aria-labelledby="h-sum"><div class="bs-card">'
       '<div class="bs-sh"><div><h2 id="h-sum">Uw bestelling.</h2><span class="bs-cnt"><span data-o="count"></span></span></div>'
       # "Wijzigen" opens the cart drawer (on the phone it shows once the bar is opened)
       '<button class="bs-edit bs-u" type="button" data-cart>Wijzig</button>'
       '<button class="bs-tg" type="button" aria-expanded="false" aria-controls="bs-body"><b data-o="total"></b>' + CHEV + '</button></div>'
       '<div class="bs-body" id="bs-body"><ul class="bs-lines"></ul>' + RC +
       '<dl class="bs-tot"><div><dt data-o="subl"></dt><dd data-o="sub"></dd></div>'
       '<div><dt data-o="wayl"></dt><dd data-o="wayp"></dd></div>'
       '<div class="bs-total"><dt>Totaal<i>inclusief btw</i></dt><dd data-o="total"></dd></div></dl>'
       + GAR + B25 + '</div></div></aside>')

S1 = ('<div class="bs-fs">'
      + field('naam', 'Naam', auto='name', w=True)
      + field('email', 'E-mailadres', 'email', auto='email')
      + field('tel', 'Telefoonnummer', 'tel', auto='tel', hint='Wij bellen u om de dag af te spreken.')
      + '</div>' + tick('zakelijk', 'Ik bestel zakelijk')
      # (text review, owner 3 Dec) the company hint one sentence; the 8 days to report a fault move to the business terms;
      # the batch-quote line only for a business order, after its fields
      + '<div class="bs-biz" data-biz hidden><p class="bs-hint">U&nbsp;krijgt een factuur op naam van uw bedrijf. '
      'De aangroeigarantie geldt alleen voor particulieren.</p>'
      '<div class="bs-fs">' + field('bedrijf', 'Bedrijfsnaam', auto='organization', w=True)
      + field('kvk', 'KvK-nummer', req=False, extra=' inputmode="numeric" maxlength="8"')
      + field('btw', 'Btw-nummer', req=False, extra=' maxlength="14"') + '</div>'
      '<div data-inv-ask hidden>' + tick('factuuradres', 'Factuuradres wijkt af van het bezorgadres') + '</div>'
      # (QA point 7, 2 Dec) for pick-up there is no delivery address, so a business order asks for the invoice address
      '<div data-inv hidden><p class="bs-wl" data-inv-h>Factuuradres</p>' + address('f-') + '</div>'
      f'<p class="bs-hint bs-b2b">Vanaf 25 planten, of op rekening? <a class="bs-u" href="{OFFERTE}">Vraag een offerte aan</a>.</p></div>')

# (owner, 2 Dec) the delivery line shortened to "In heel Nederland"; pick-up without "Gratis" (it is plainly free; the
# receipt shows no amount for it either)
S2 = ('<div class="bs-way" role="radiogroup" aria-labelledby="h-s2" aria-describedby="e-wijze">'
      '<label><input type="radio" name="wijze" value="bezorgen"><span><i class="bs-dot"></i><span><b>Bezorgen</b>'
      '<small>In heel Nederland</small></span><em>€&nbsp;75</em></span></label>'
      '<label><input type="radio" name="wijze" value="afhalen"><span><i class="bs-dot"></i><span><b>Afhalen</b>'
      '<small>Op ons veld in Wekerom</small></span></span></label></div>'
      '<p class="bs-err" id="e-wijze" aria-live="polite"></p>'
      # substrate is not delivered (owner, 4 Dec): with substrate only, pick-up is the only way and the line says why
      '<p class="bs-hint bs-subo" data-subonly hidden>Alleen substraat bezorgen wij niet; u haalt het af in Wekerom.</p>'
      '<div data-way="bezorgen" hidden>' + address()
      # the Wadden islands (postcode ranges to be confirmed): delivery is agreed by phone
      + f'<p class="bs-isl" id="n-isl" role="status" hidden>Bezorgen op de Waddeneilanden spreken wij persoonlijk af. Bel {TELA} of stuur een {WAA}.</p></div>'
      # pick-up: the field itself, whole, beside the place and the hours (loaded only when chosen)
      '<div class="bs-pk" data-way="afhalen" hidden><img src="img/hero-field.jpg" alt="Ons rhododendronveld in Wekerom, in bloei" '
      'width="2048" height="1143" loading="lazy" decoding="async"><dl class="bs-pick">'
      '<div><dt>Waar</dt><dd><span>Apeldoornseweg, Wekerom</span>'
      f'<a class="bs-go" href="{html.escape(ROUTE)}"{EXT}><span>Route</span>' + ARROW + '</a></dd></div>'
      # (owner, 3 Dec, corrected) an order can also be picked up on Saturday, in the nursery's hours
      '<div><dt>Afhaaltijden</dt><dd><span>ma–vr 08:00–17:00, za 09:00–13:00</span><span>op de afgesproken dag</span></dd></div></dl></div>')

# owner, 1-2 Dec: a preferred DAY in a calendar (variant А «Месяц со стрелками», after the 21st.dev calendars 31350
# "Calendar" by wensity, 16358 "Apple Calendar Picker" and 25128 "Appointment Booking Calendar"; ideas only, our code):
# the whole month, the weekend and the days that cannot be chosen faint, December and January behind two arrows (eight weeks from next Monday); the chosen day read back under
# the grid. The day itself is still agreed by phone (decision 1 of 29 Nov, amended). The days are written by the
# script below from today's date, so the mockup never offers a day that has passed. Other designs of this choice:
# tools/build_bestellen_week.py
# (owner, 2 Dec, "по шагам, чтобы не было ленты") its own step
SW = ('<div class="bs-wk" data-wk>'
      '<div class="w3 w4" data-wkg role="radiogroup" aria-labelledby="h-sw" aria-describedby="h-wkh">'
      # (owner, 2 Dec) no "Zo snel mogelijk" and no "Later" above it: the calendar alone, nothing chosen; no day means as
      # soon as possible (the line under it says so); a chosen day can be cleared with "Wissen" or by tapping it again
      '<div class="w3-cal w4-cal"><div class="w4-nav">'
      '<button class="w4-ar" type="button" data-prev aria-label="Vorige maand"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3.5 5.5 8 10 12.5"/></svg></button>'
      '<p class="w4-cap" aria-live="polite"></p>'
      '<button class="w4-ar" type="button" data-next aria-label="Volgende maand"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5"/></svg></button></div>'
      '<div class="w4-hd" aria-hidden="true"><span>ma</span><span>di</span><span>wo</span><span>do</span><span>vr</span><span>za</span><span>zo</span></div>'
      '<div class="w4-grs"></div><div class="w-sum" hidden><p aria-live="polite"></p>'
      '<button class="w-clr" type="button">Wissen</button></div></div></div>'
      '<p class="bs-hint bs-satg" id="h-satg" role="status" hidden>Zaterdag kan alleen bij afhalen. Kies een andere dag.</p>'
      '<p class="bs-hint" id="h-wkh">Geen dag gekozen? Dan zo snel mogelijk, meestal binnen een week.</p></div>')

S3 = ('<div class="bs-pay" role="radiogroup" aria-labelledby="h-s3">'
      + pay('ideal', 'iDEAL | Wero', 'U&nbsp;betaalt direct via uw eigen bank.', icons=('ideal',), checked=True)
      + pay('overschrijving', 'Per overschrijving', 'U&nbsp;krijgt onze rekeninggegevens in de bevestiging. Wij rooien zodra uw betaling binnen is.')
      + pay('ontvangst', 'Bij ontvangst', 'U&nbsp;betaalt met pin of contant, bij bezorgen of afhalen.', 'pin of contant')
      + '</div>')

S4 = ('<div class="bs-note"><button class="bs-nt bs-u" type="button" aria-expanded="false" aria-controls="bs-nf">Opmerking toevoegen</button>'
      '<div class="bs-fs" id="bs-nf" hidden><div class="bs-f w" data-f="opmerking">'
      '<label for="opmerking">Opmerking <i>(optioneel)</i></label>'
      '<textarea id="opmerking" name="opmerking" rows="3" aria-describedby="h-opmerking"></textarea>'
      '<p class="bs-hint" id="h-opmerking">Bijvoorbeeld een smalle straat, of waar wij de planten kunnen neerzetten.</p></div></div></div>')

# the end: the total (below 1024 px), when and how the customer pays, the terms, then the button
# below 1024 px the order stands here once more as an open receipt, directly above the button (BW 6:230v lid 2: the main
# characteristics and the total price directly before ordering); from 1024 px the card beside the button is that receipt
END = ('<div class="bs-end">'
       # (owner, 2 Dec, QA point 9: "как проверить, правильно ли ты заполнил") where, when, who and how, read back above
       # the receipt on the phone, each with "Wijzig" (back to that step; "Verder" then returns here)
       '<dl class="bs-rv">'
       '<div><dt data-o="rvl1"></dt><dd><span data-o="rv1"></span><button class="bs-wz bs-u" type="button" data-wz="1" aria-label="Wijzig: bezorgen of afhalen">Wijzig</button></dd></div>'
       '<div><dt>Voorkeur</dt><dd><span data-o="rv2"></span><button class="bs-wz bs-u" type="button" data-wz="2" aria-label="Wijzig: voorkeur">Wijzig</button></dd></div>'
       '<div><dt>Gegevens</dt><dd><span data-o="rv3"></span><button class="bs-wz bs-u" type="button" data-wz="3" aria-label="Wijzig: uw gegevens">Wijzig</button></dd></div>'
       '</dl>'
       '<div class="bs-rcp"><div class="bs-rh"><span>U bestelt</span>'
       '<button class="bs-edit bs-u" type="button" data-cart>Wijzig</button></div><ul class="bs-lines"></ul>'
       '<dl class="bs-tot"><div><dt data-o="subl"></dt><dd data-o="sub"></dd></div>'
       '<div><dt data-o="wayl"></dt><dd data-o="wayp"></dd></div>'
       '<div class="bs-total"><dt>Totaal<i>inclusief btw</i></dt><dd data-o="total"></dd></div></dl>'
       + GAR + B25 + '</div>'
       '<div class="bs-pl2"><p class="bs-paid" data-o="pay" aria-live="polite"></p>'
       '<button class="bs-wz bs-u" type="button" data-wz="4" aria-label="Wijzig: betalen">Wijzig</button></div>'
       # (text review, owner 3 Dec) the terms line in two lines, both links kept
       '<p class="bs-legal">Met uw bestelling gaat u akkoord met onze <a class="bs-u" href="voorwaarden.html">algemene voorwaarden</a>. '
       'Zie ook onze <a class="bs-u" href="privacy.html">privacyverklaring</a>.</p>'
       '<div class="bs-send"><button class="bs-pill" type="submit">Bestellen en betalen</button></div>'
       # under the button the phone number only on desktop (owner, 3 Dec: on the phone it is in the header)
       f'<p class="bs-ask">Vragen? Bel {TELA}.</p>'
       '<p class="bs-err" id="e-send" aria-live="polite"></p></div>')

# what follows the order, once on the page (variant C's idea): three short steps, worded for the choice
# as the order's path (the idea of 21st.dev 641 "Order tracking"), without pictograms (owner): three small moss dots on a
# thin line, the title and its line beside each
NEXT = ('<section class="bs-next" aria-labelledby="h-next"><div class="in"><h2 id="h-next">Na uw bestelling.</h2><ol class="bs-path">'
        '<li><h3>Afspreken</h3><p data-o="st1"></p></li><li><h3>Rooien</h3><p data-o="st2"></p></li>'
        '<li><h3>Ontvangen</h3><p data-o="st3"></p></li></ol></div></section>')



LAST = 5


def step(n, hid, title, body):
    # one section on desktop; below 1024 px a step: open (its content and "Verder"), done (one line and "Wijzig") or not
    # reached yet (its heading only). The last step ends with the order button, so it has no line and no "Verder".
    line = (f'<div class="bs-sl"><p data-o="sum{n}"></p><button class="bs-wz bs-u" type="button" data-wz="{n}" '
            f'aria-label="Wijzig: {title}">Wijzig</button></div>') if n < LAST else ''
    more = '<div class="bs-vd"><button class="bs-pill" type="button" data-verder>Verder</button></div>' if n < LAST else ''
    return (f'<section class="bs-sec bs-step" data-step="{n}" data-st="{"open" if n == 1 else "todo"}" aria-labelledby="{hid}">'
            f'<h2 id="{hid}" tabindex="-1">{title}</h2>{line}<div class="bs-sb">{body}{more}</div></section>')


# below 1024 px one step per screen (owner, 2 Dec: "по шагам, чтобы не было ленты"): above the open step "Terug" and five
# quiet segments, the step's place without numbers (owner); the finished and the coming steps are not shown. The last
# step, "Overzicht.", is the receipt with the order button (the overview step of several sellers); from 1024 px it has
# no heading of its own and reads as the end of the payment section
WIZ = ('<div class="bs-wiz"><button class="bs-back" type="button" data-back><svg viewBox="0 0 16 16" aria-hidden="true">'
       '<path d="M10 3.5 5.5 8 10 12.5"/></svg>Terug</button><div class="bs-prog" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>'
       '<p class="bs-sr" data-o="stap" aria-live="polite"></p></div>')
# one DOM order for every width: where, when, who, the payment (with the button)
FLOW = ('<section class="bs-flow" aria-label="Bestelling" hidden><div class="in bs-grid">' + DONE1 + SUM
        + '<form class="bs-form" novalidate>' + WIZ + step(1, 'h-s2', 'Bezorgen of afhalen.', S2)
        + step(2, 'h-sw', 'Wanneer komt het u uit?', SW) + step(3, 'h-s1', 'Uw gegevens.', S1 + S4)
        + step(4, 'h-s3', 'Betalen.', S3) + step(5, 'h-s5', 'Overzicht.', END) + '</form>' + DONE2 + '</div></section>')

MAIN = '<main id="main" tabindex="-1" class="bsm" data-state="load">' + HEAD + FLOW + NEXT + '</main>'
assert 'srcset' not in MAIN

# name -> photo (the catalogue's small portrait) and its focus point
PH = {v['n']: [f'img/{v["slug"]}-2-sm.webp', soort.V[v['slug']][7]] for v in soort.SOORTEN}
for p, _ in PH.values():
    assert (D / p).exists(), p
SAMPLE = [{'name': 'Catawbiense Boursault', 'size': '40–50 cm', 'qty': 1, 'price': 19.5},
          {'name': 'Nova Zembla', 'size': '60–80 cm', 'qty': 18, 'price': 31.5}]
assert all(l['name'] in PH for l in SAMPLE)

JS = r"""<script id="bestellen-a-js">(function(){
var SAMPLE=__SAMPLE__,DELIVERY=__DELIVERY__,IBAN='__IBAN__',THANKS='bestellen-bedankt.html';
var m=document.querySelector('.bsm');if(!m)return;
var h1=m.querySelector('h1'),flow=m.querySelector('.bs-flow'),empty=m.querySelector('.bs-empty'),done=m.querySelector('.bs-done'),
 f=m.querySelector('.bs-form'),lists=all('.bs-lines'),tg=m.querySelector('.bs-tg'),cd=document.getElementById('winkelwagen'),
 ways=m.querySelector('.bs-way'),isl=document.getElementById('n-isl'),E=f.elements;
var eur=new Intl.NumberFormat('nl-NL',{style:'currency',currency:'EUR'});
/* the preferred moment (owner, 1 Dec): helpers, then the options (between the wk-gen marks; the review builder
   tools/build_bestellen_week.py swaps them). Each option knows its receipt words (s), its short line (t) and the call
   sentence (call); "Zo snel mogelijk" has none */
var MON=['jan','feb','mrt','apr','mei','jun','jul','aug','sep','okt','nov','dec'],MONL=['januari','februari','maart','april','mei','juni','juli','augustus','september','oktober','november','december'],
 DAY=['zo','ma','di','wo','do','vr','za'],DAYL=['zondag','maandag','dinsdag','woensdag','donderdag','vrijdag','zaterdag'],
 WK={later:{s:', later in overleg',t:'later, in overleg'}},wg=m.querySelector('[data-wkg]');
function plus(a,n){var d=new Date(a);d.setDate(a.getDate()+n);return d}
function mon0(){var d=new Date();d.setHours(12,0,0,0);return plus(d,(8-d.getDay())%7||7)}                 /* next Monday */
function isoW(a){var t=plus(a,3-(a.getDay()+6)%7),y=t.getFullYear(),j=new Date(y,0,4,12);j=plus(j,3-(j.getDay()+6)%7);   /* its Thursday's year; week 1 holds 4 January */
 return{y:y,n:1+Math.round((t-j)/6048e5)}}
function range(a,e){return a.getMonth()===e.getMonth()?a.getDate()+'–'+e.getDate()+' '+MON[e.getMonth()]:a.getDate()+' '+MON[a.getMonth()]+'–'+e.getDate()+' '+MON[e.getMonth()]}
function wkInfo(a){var w=isoW(a),r=range(a,plus(a,4));WK[w.y+'-W'+w.n]={s:' in week '+w.n,t:'week '+w.n,call:'om een dag in week '+w.n+' ('+r+') af te spreken'};return{v:w.y+'-W'+w.n,n:w.n,r:r}}
function dayInfo(a){var v=a.getFullYear()+'-'+(a.getMonth()+1)+'-'+a.getDate(),sh=DAY[a.getDay()]+' '+a.getDate()+' '+MON[a.getMonth()];
 var lg=DAYL[a.getDay()]+' '+a.getDate()+' '+MONL[a.getMonth()];WK[v]={s:', liefst '+sh,t:'liefst '+sh,d:lg,m:DAY[a.getDay()]+' '+a.getDate()+' '+MONL[a.getMonth()],call:'om de dag af te spreken; uw voorkeur is '+lg};return{v:v}}
/* the Dutch public holidays (owner's answer, 3 Dec: "не возим по праздникам"; frost is rare): New Year, Good Friday,
   Easter Monday, King's Day (26 April when the 27th is a Sunday), Liberation Day, Ascension, Whit Monday, Christmas */
function easter(y){var a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),
 h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,mm=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*mm+114)/31),da=((h+l-7*mm+114)%31)+1;
 return new Date(y,mo-1,da,12)}
function hol(a){var y=a.getFullYear(),md=(a.getMonth()+1)*100+a.getDate(),e=easter(y),dd=Math.round((a-e)/864e5),kd=new Date(y,3,27,12).getDay()===0?426:427;
 return md===101||md===kd||md===505||md===1225||md===1226||dd===-2||dd===1||dd===39||dd===50}
function opt(v,parts,box,cls){var l=document.createElement('label'),i=document.createElement('input'),sp=document.createElement('span');i.type='radio';i.name='week';i.value=v;
 if(cls)l.className=cls;parts.forEach(function(p,k){var e=document.createElement(k===0?'b':'small');e.textContent=p;sp.appendChild(e)});l.appendChild(i);l.appendChild(sp);(box||wg).appendChild(l);return l}
/*wk-gen*/(function(){var d=mon0(),end=plus(d,55),cal=wg.querySelector('.w4-cal'),capE=cal.querySelector('.w4-cap'),prev=cal.querySelector('[data-prev]'),next=cal.querySelector('[data-next]'),grs=cal.querySelector('.w4-grs'),sum=cal.querySelector('.w-sum'),months=[],cur=0;function cap(t){return t.charAt(0).toUpperCase()+t.slice(1)}function dead(gr,t,we){var x=document.createElement('span');x.className='w4-x'+(we?' w4-we':'');x.textContent=t;x.setAttribute('aria-hidden','true');gr.appendChild(x)}for(var mi=0;;mi++){var m1=new Date(d.getFullYear(),d.getMonth()+mi,1,12);if(m1>end)break;var gr=document.createElement('div');gr.className='w4-gr';gr.setAttribute('data-m',mi);for(var e=0;e<(m1.getDay()+6)%7;e++)dead(gr,'',false);var dim=new Date(m1.getFullYear(),m1.getMonth()+1,0,12).getDate();for(var dd=1;dd<=dim;dd++){var a=new Date(m1.getFullYear(),m1.getMonth(),dd,12),wd=a.getDay();if(a>=d&&a<=end&&wd>0&&!hol(a)){var l=opt(dayInfo(a).v,[String(dd)],gr,'w3-d'+(wd===6?' w4-sat':''));l.querySelector('input').setAttribute('aria-label',DAYL[wd]+' '+dd+' '+MONL[a.getMonth()])}else dead(gr,String(dd),wd===0||wd===6||hol(a))}grs.appendChild(gr);months.push(m1)}function show(i){cur=i;[].forEach.call(grs.children,function(g){g.hidden=+g.getAttribute('data-m')!==i});capE.textContent=cap(MONL[months[i].getMonth()])+' '+months[i].getFullYear();prev.disabled=i===0;next.disabled=i===months.length-1}prev.addEventListener('click',function(){show(cur-1)});next.addEventListener('click',function(){show(cur+1)});var sumP=sum.querySelector('p'),was=null;function upd(){var x=WK[E.week.value];sum.hidden=!(x&&x.m);if(x&&x.m)sumP.textContent='Voorkeur: '+x.m;document.getElementById('h-wkh').hidden=!!(x&&x.m)}function clear(){var c=wg.querySelector('input:checked');if(c){c.checked=false;c.dispatchEvent(new Event('change',{bubbles:true}))}}sum.querySelector('button').addEventListener('click',function(){clear();var fi=grs.querySelector('.w4-gr:not([hidden]) input');if(fi)fi.focus()});grs.addEventListener('pointerdown',function(e){var l=e.target.closest('label');was=l&&l.querySelector('input').checked?l:null});grs.addEventListener('click',function(e){var l=e.target.closest('label');if(l&&l===was){e.preventDefault();was=null;clear();l.querySelector('input').focus()}});var sg=document.getElementById('h-satg');f.addEventListener('change',function(e){if(e.target.name==='week'){upd();if(e.isTrusted)sg.hidden=true}if(e.target.name==='wijze')sat()});
/* Saturday: pick-up only (owner, 3 Dec); a chosen Saturday goes when delivery is chosen */
function sat(){var on=E.wijze.value==='afhalen',gone=false;cal.classList.toggle('w4-satok',on);
 [].forEach.call(grs.querySelectorAll('.w4-sat input'),function(i){i.disabled=!on;if(!on&&i.checked){i.checked=false;gone=true}});if(on)sg.hidden=true;if(gone)sg.hidden=false;
 if(gone){upd();var c0=grs.querySelector('input');if(c0)c0.dispatchEvent(new Event('change',{bubbles:true}))}}show(0);sat();setTimeout(function(){sat();var c=wg.querySelector('.w4-gr input:checked');if(c)show(+c.closest('.w4-gr').getAttribute('data-m'));upd()},0)})();/*/wk-gen*/
function week(){return WK[E.week.value]||null}
function all(q){return [].slice.call(m.querySelectorAll(q))}
function out(k,t){all('[data-o="'+k+'"]').forEach(function(e){e.textContent=t})}
function read(){try{var c=JSON.parse(sessionStorage.getItem('tb-cart'));if(c&&c.lines)return c}catch(e){}return{lines:[],bags:0,bagPrice:0}}
/* review: ?voorbeeld=1 fills an empty cart with a sample, through the cart's own function */
var c0=read();
if(/[?&]voorbeeld=1\b/.test(location.search)&&!c0.lines.length&&!c0.bags&&typeof window.tbCartAdd==='function')SAMPLE.forEach(function(l){window.tbCartAdd(l)});
/* the confirmation page (bestellen-bedankt.html): the order's snapshot from this tab, nothing else of the checkout runs */
function thanks(){var S=null;try{S=JSON.parse(sessionStorage.getItem('tb-order'))}catch(e){}
 if(!S){m.setAttribute('data-state','empty');empty.hidden=false;flow.hidden=true;h1.textContent='Er is geen bestelling gevonden.';
  empty.querySelector('p').textContent='Bestellen gaat via de winkelwagen: kies een soort en een maat.';return}
 S.lines.forEach(function(l){row(l[0],l[1],l[2],l[3])});
 Object.keys(S.o).forEach(function(k){out(k,S.o[k])});
 all('[data-private]').forEach(function(e){e.hidden=S.biz});all('.bs-25').forEach(function(e){e.hidden=true});
 var pl=S.lines.some(function(l){return l[1]!=='Tuinturf-substraat'}),sb=S.lines.some(function(l){return l[1]==='Tuinturf-substraat'});
 all('[data-pl]').forEach(function(e){e.hidden=!pl});all('[data-sb]').forEach(function(e){e.hidden=!sb});all('[data-sbo]').forEach(function(e){e.hidden=pl||!sb});
 /* "Koop ongedaan maken" opens with this order's number filled in */
 var ca=m.querySelector('a[href="annuleren.html"]');if(ca&&S.o.nr)ca.href='annuleren.html?nr='+encodeURIComponent(S.o.nr);
 m.querySelector('[data-rcf]').hidden=!S.rcf;m.querySelector('[data-rcn]').hidden=!S.rcn;
 m.setAttribute('data-state','done');flow.hidden=false;h1.textContent='Dank u. Uw bestelling is ontvangen.';
 done.hidden=false;m.querySelector('.bs-done2').hidden=false;m.querySelector('.bs-rc').hidden=false}
function way(){return E.wijze.value}
/* the Wadden islands, by postcode (checked per postcode area on allecijfers.nl, 3 Dec; the official table at launch):
   Texel 1791-1797, Terschelling 8881-8897, Vlieland 8899, Ameland 9161-9164, Schiermonnikoog 9166 */
/* a Dutch postcode, spaces ignored (QA: "6731  DB" with two spaces) */
var PC=/^[1-9][0-9]{3}[A-Za-z]{2}$/;function pc(v){return v.replace(/\s/g,'')}
function island(v){v=pc(v);if(!PC.test(v))return false;var n=+v.slice(0,4);return(n>=1791&&n<=1797)||(n>=8881&&n<=8897)||n===8899||(n>=9161&&n<=9164)||n===9166}
function normPC(k){var el=E[k],v=pc(el.value).toUpperCase();if(PC.test(v)&&el.value!==v.slice(0,4)+' '+v.slice(4)){el.value=v.slice(0,4)+' '+v.slice(4);return true}return false}
/* a line of the receipt, no photo: the quantity (muted, tabular), the name with its size, the amount; in every receipt */
function row(qty,name,size,amount){
 lists.forEach(function(list){var li=document.createElement('li'),q=document.createElement('span'),p=document.createElement('p'),b=document.createElement('b'),s=document.createElement('span'),a=document.createElement('p');
 q.className='bs-q';q.textContent=qty+'\u00a0×';b.textContent=name;s.textContent=size;p.appendChild(b);p.appendChild(document.createTextNode(' '));p.appendChild(s);a.className='bs-am';a.textContent=eur.format(amount);
 li.setAttribute('data-am',amount);li.setAttribute('data-name',name);li.appendChild(q);li.appendChild(p);li.appendChild(a);list.appendChild(li)})}
/* the receipt above the phone's button (point 1 of the competitor review, owner 1 Dec): up to four lines in full; with more,
   the first three and one line "en nog 3 soorten" with their amount, which opens the rest. The card keeps every line. */
var moreOpen=false,rl=m.querySelector('.bs-rcp .bs-lines');
function fold(){var it=[].slice.call(rl.children);if(moreOpen||it.length<=4)return;
 var hid=it.slice(3),am=0,bag=false,names={};hid.forEach(function(li){li.hidden=true;am+=+li.getAttribute('data-am');if(li.hasAttribute('data-bag'))bag=true;else names[li.getAttribute('data-name')]=1});
 var p=Object.keys(names).length,li=document.createElement('li'),bt=document.createElement('button'),a=document.createElement('p');
 li.className='bs-more';bt.type='button';bt.className='bs-u';bt.setAttribute('aria-expanded','false');
 bt.textContent='en nog '+(p?p+(p===1?' soort':' soorten'):'')+(bag?(p?' en ':'')+'substraat':'');a.className='bs-am';a.textContent=eur.format(am);
 li.appendChild(document.createElement('span'));li.appendChild(bt);li.appendChild(a);rl.appendChild(li);
 bt.addEventListener('click',function(){moreOpen=true;var first=hid[0];li.remove();hid.forEach(function(x){x.hidden=false});first.tabIndex=-1;first.focus()})}
var total=0;
if(m.hasAttribute('data-thanks')){thanks();return}
function draw(){
 if(m.getAttribute('data-state')==='done')return;
 var c=read(),plants=0,sum=0,any=c.lines.length>0||c.bags>0;
 m.setAttribute('data-state',any?'order':'empty');m.setAttribute('data-w',way());flow.hidden=!any;empty.hidden=any;
 h1.textContent=any?'Bestellen.':'Uw winkelwagen is nog leeg.';
 if(!any)return;
 lists.forEach(function(l){l.textContent=''});
 c.lines.forEach(function(l){plants+=l.qty;sum+=l.qty*l.price;row(l.qty,l.name,l.size,l.qty*l.price)});
 if(c.bags){sum+=c.bags*c.bagPrice;row(c.bags,'Tuinturf-substraat','40 L',c.bags*c.bagPrice);lists.forEach(function(l){l.lastChild.setAttribute('data-bag','')})}
 /* substrate only (owner, 4 Dec: not delivered): the delivery tile goes and pick-up is chosen */
 var only=!c.lines.length&&c.bags>0,bz=E.wijze[0];bz.closest('label').hidden=only;bz.disabled=only;all('[data-subonly]').forEach(function(e){e.hidden=!only});document.getElementById('h-s2').textContent=only?'Afhalen.':'Bezorgen of afhalen.';
 if(only&&!E.wijze[1].checked){E.wijze[1].checked=true;save();setTimeout(function(){E.wijze[1].dispatchEvent(new Event('change',{bubbles:true}))},0)}   /* the others (the calendar's Saturdays) hear it once they listen */
 var w=way(),del=w==='bezorgen',pick=w==='afhalen',biz=E.zakelijk.checked,pay=E.betalen.value,t;
 total=sum+(del?DELIVERY:0);t=eur.format(total);
 out('count',[plants?plants+(plants===1?' plant':' planten'):'',c.bags?c.bags+(c.bags===1?' zak':' zakken')+' substraat':''].filter(Boolean).join(', '));
 out('sub',eur.format(sum));out('subl',!c.lines.length?'Substraat':c.bags?'Planten en substraat':'Planten');
 var wk=week();
 out('wayl',!w?'Bezorgen of afhalen':del?'Bezorgen':'Afhalen in Wekerom');out('wayp',del?eur.format(DELIVERY):pick?'':'nog te kiezen');   /* pick-up: no amount, no "Gratis" (owner, 2 Dec) */
 out('total',t);
 tg.setAttribute('aria-label','Uw bestelling '+(tg.getAttribute('aria-expanded')==='true'?'verbergen':'tonen')+', totaal '+t);
 all('[data-way]').forEach(function(e){e.hidden=e.getAttribute('data-way')!==w});
 /* a business order: its fields; the guarantee and the withdrawal lines are for private buyers */
 m.querySelector('[data-biz]').hidden=!biz;all('[data-private]').forEach(function(e){e.hidden=biz});
 m.querySelector('[data-inv-ask]').hidden=!del;m.querySelector('[data-inv]').hidden=!((del&&E.factuuradres.checked)||pick);
 m.querySelector('[data-inv-h]').hidden=del;
 all('.bs-25').forEach(function(e){e.hidden=plants<25});all('[data-pl]').forEach(function(e){e.hidden=!plants});
 all('[data-sb]').forEach(function(e){e.hidden=!c.bags});all('[data-sbo]').forEach(function(e){e.hidden=!!plants||!c.bags});
 isl.hidden=!(del&&island(E.postcode.value.trim()));
 /* when and how the customer pays, directly above the button (once the way is chosen) */
 out('pay',!w?'':pay==='ideal'?'U betaalt nu '+t+' met iDEAL.':pay==='overschrijving'?'U betaalt '+t+' per overschrijving, binnen 7 dagen.':
  'U betaalt '+t+(del?' bij bezorging':' bij het afhalen')+', met pin of contant.');
 /* "Na uw bestelling.": worded for the choice */
 out('st1','Wij bellen u binnen één werkdag om de dag af te spreken.');
 out('st2',pick?'Wij rooien uw planten en zetten ze voor u klaar.':'Wij rooien uw planten vlak voor de levering, met kluit.');
 sums();
 out('st3',wk?(del?'Wij bezorgen op de afgesproken dag.':'U haalt ze af op de afgesproken dag, op ons veld in Wekerom.'):
  del?'Meestal bezorgen wij binnen een week.':pick?'Meestal haalt u ze binnen een week af, op ons veld in Wekerom.':'Meestal binnen een week: bezorgd, of afgehaald in Wekerom.');
 fold();
}
/* the form is kept for this tab, so a reload keeps what was filled in (and with it the step) */
var KEY='tb-bestel';
function save(){var o={};[].forEach.call(E,function(el){if(!el.name)return;if(el.type==='radio'){if(el.checked)o[el.name]=el.value}else if(el.type==='checkbox')o[el.name]=el.checked;else o[el.name]=el.value});
 try{sessionStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
try{var o0=JSON.parse(sessionStorage.getItem(KEY))||{};Object.keys(o0).forEach(function(k){var el=E[k];if(!el)return;
 if(!el.tagName)[].forEach.call(el,function(r){r.checked=r.value===o0[k]});else if(el.type==='checkbox')el.checked=!!o0[k];else el.value=o0[k]})}catch(e){}
f.addEventListener('input',save);f.addEventListener('change',save);
/* the note waits behind a quiet link; it is open when it already has text */
var nt=m.querySelector('.bs-nt'),nf=document.getElementById('bs-nf');
function note(on,go){nf.hidden=!on;nt.hidden=on;nt.setAttribute('aria-expanded',on?'true':'false');if(on&&go)E.opmerking.focus()}
nt.addEventListener('click',function(){note(true,true)});note(!!E.opmerking.value.trim(),false);
draw();
/* the drawer changes the cart: follow it */
var tot=cd&&cd.querySelector('[data-cd-total]');
if(tot&&'MutationObserver' in window)new MutationObserver(draw).observe(tot,{childList:true,characterData:true,subtree:true});
/* on this page the drawer's "Verder naar bestellen" closes the drawer */
if(cd)cd.addEventListener('click',function(e){var a=e.target.closest('.cd-btn');if(a&&!/assortiment/.test(a.getAttribute('href')||'')){e.preventDefault();var x=cd.querySelector('.cd-x');if(x)x.click()}});
tg.addEventListener('click',function(){tg.setAttribute('aria-expanded',tg.getAttribute('aria-expanded')==='true'?'false':'true');draw()});
f.addEventListener('change',function(e){var n=e.target.name;
 if(n==='wijze'){ways.removeAttribute('aria-invalid');document.getElementById('e-wijze').textContent=''}
 if(n==='wijze'||n==='betalen'||n==='zakelijk'||n==='factuuradres'||n==='week')draw()});

/* the form: required fields, e-mail, phone, Dutch postcode; an error line clears while typing */
var REQ=function(v){return v.length>0},NUM=function(v){return /^\d+$/.test(v)},PCR=function(v){return PC.test(pc(v))},
 PCM=function(v){return v?'Wij bezorgen alleen in Nederland. Vul een Nederlandse postcode in, bijvoorbeeld 6731 DB.':'Vul uw postcode in.'},
 HNM=function(v){return v?'Vul alleen het nummer in; een letter of toevoeging hoort bij Toevoeging.':'Vul een huisnummer in.'};
var RULES={naam:['Vul uw naam in.',REQ],email:['Vul een geldig e-mailadres in.',function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)}],
 tel:['Vul een geldig telefoonnummer in.',function(v){var d=v.replace(/\D/g,'').length;return /^\+?[\d\s().-]+$/.test(v)&&d>=9&&d<=15}],bedrijf:['Vul een bedrijfsnaam in.',REQ],
 kvk:['Een KvK-nummer heeft 8 cijfers.',function(v){return !v||/^\d{8}$/.test(v.replace(/\s/g,''))}],
 btw:['Een btw-nummer ziet eruit als NL123456789B01.',function(v){return !v||/^NL\d{9}B\d{2}$/i.test(v.replace(/[\s.]/g,''))}],
 postcode:[PCM,PCR],huisnr:[HNM,NUM],straat:['Vul een straat in.',REQ],plaats:['Vul een plaats in.',REQ],
 'f-postcode':[PCM,PCR],'f-huisnr':[HNM,NUM],'f-straat':['Vul een straat in.',REQ],'f-plaats':['Vul een plaats in.',REQ]};
var STEP={1:['postcode','huisnr','straat','plaats'],2:[],3:['naam','email','tel','bedrijf','kvk','btw','f-postcode','f-huisnr','f-straat','f-plaats'],4:[],5:[]},LAST=5;
function ok(k){var el=E[k];return el.closest('[hidden]')?true:RULES[k][1](el.value.trim())}
function check(k){var el=E[k],g=ok(k),msg=RULES[k][0];el.setAttribute('aria-invalid',g?'false':'true');document.getElementById('e-'+k).textContent=g?'':typeof msg==='function'?msg(el.value.trim()):msg;return g}
/* a step's wrong fields, in order; mark shows the errors. Step 1 also wants a choice, and no Wadden postcode for delivery
   (that is agreed by phone; pick-up stays possible) */
function bad(n,mark){var r=[];
 if(n===1&&!way()){r.push(E.wijze[0]);if(mark){ways.setAttribute('aria-invalid','true');document.getElementById('e-wijze').textContent='Kies bezorgen of afhalen.'}}
 STEP[n].forEach(function(k){if(!(mark?check(k):ok(k)))r.push(E[k])});
 if(n===1&&!r.length&&way()==='bezorgen'&&island(E.postcode.value.trim())){r.push(E.postcode);if(mark){isl.hidden=false;E.postcode.setAttribute('aria-invalid','true');document.getElementById('e-postcode').textContent='Dit is een postcode op de Waddeneilanden.'}}
 return r}
/* the mockup has no address service: only the sample postcode 6731 DB (the nursery's office) fills street and town */
function lookup(pre){var pc=E[pre+'postcode'].value.replace(/\s/g,'').toUpperCase(),st=E[pre+'straat'],pl=E[pre+'plaats'];
 if(document.activeElement===st||document.activeElement===pl)return;   /* never write into a field the customer is typing in */
 if(pc==='6731DB'&&E[pre+'huisnr'].value.trim()&&!st.value&&!pl.value){st.value='Esserbroekweg';pl.value='Otterlo';st.setAttribute('data-auto','');check(pre+'straat');check(pre+'plaats');save()}}
/* a house number with its letter ("12a", "12-b", "12 2"): the letter moves to "Toevoeging" when that is empty (QA, 2 Dec);
   digits alone stay the number (review, 3 Dec: "12" became 1 and 2) */
function splitNr(pre){var h=E[pre+'huisnr'],t=E[pre+'toev'],x=/^(\d+)\s*(?:[-\s]\s*([A-Za-z0-9]{1,4})|([A-Za-z][A-Za-z0-9]{0,3}))$/.exec(h.value.trim());if(x&&!t.value.trim()){h.value=x[1];t.value=(x[2]||x[3]).toUpperCase();save()}}
Object.keys(RULES).forEach(function(k){var el=E[k];
 el.addEventListener('input',function(){if(el.getAttribute('aria-invalid')==='true')check(k);if(k==='postcode')isl.hidden=!island(el.value.trim());
  var pre=k.slice(0,k.indexOf('-')+1),st=E[pre+'straat'];
  if(/(postcode|huisnr)$/.test(k)&&st&&st.hasAttribute('data-auto')){st.value='';E[pre+'plaats'].value='';st.removeAttribute('data-auto')}
  if(/(straat|plaats)$/.test(k))E[pre+'straat'].removeAttribute('data-auto')});
 el.addEventListener('blur',function(){if(/postcode$/.test(k)&&normPC(k))save();
  if(/huisnr$/.test(k))splitNr(k.slice(0,k.indexOf('-')+1));
  if(/(postcode|huisnr)$/.test(k)){var pre=k.slice(0,k.indexOf('-')+1);setTimeout(function(){lookup(pre)},0)}
  if(el.value.trim()||el.getAttribute('aria-invalid')==='true')check(k)})});

/* below 1024 px the three sections are three steps on this page: the open one, the finished ones as one line with "Wijzig",
   the ones not reached as a heading. The step is in the address (#stap-2), so the browser's back goes one step back.
   From 1024 px the same attributes are simply not styled: everything is open, nothing is lost when the window is resized. */
var mq=matchMedia('(max-width:1023.98px)'),secs=all('.bs-step'),cur=1,maxR=1;
function sums(){var v=function(k){return E[k].value.trim()};
 var wk=week(),wt=wk?wk.t:'zo snel mogelijk';
 out('sum1',way()==='bezorgen'?['Bezorgen',v('straat')+' '+v('huisnr')+(v('toev')?' '+v('toev'):'')+', '+v('postcode')+' '+v('plaats'),'€ '+DELIVERY].join(' · '):'Afhalen in Wekerom');
 out('sum2',wk&&wk.m?'Voorkeur: '+wk.m:'Zo snel mogelijk');
 out('sum4',{ideal:'iDEAL | Wero',overschrijving:'Per overschrijving',ontvangst:'Bij ontvangst'}[E.betalen.value]||'');
 out('sum3',[v('naam'),v('email'),v('tel')].concat(E.zakelijk.checked?['zakelijk: '+v('bedrijf')]:[]).join(' · '));
 var del=way()==='bezorgen';
 out('rvl1',del?'Bezorgen':'Afhalen');
 out('rv1',del?v('straat')+' '+v('huisnr')+(v('toev')?' '+v('toev'):'')+', '+v('postcode')+' '+v('plaats'):'Op ons veld in Wekerom');
 out('rv2',wk&&wk.m?wk.m:'Zo snel mogelijk');
 out('rv3',[E.zakelijk.checked?v('bedrijf'):'',v('naam'),v('email'),v('tel')].filter(Boolean).join(' · '));
}
function render(){m.setAttribute('data-cur',cur);secs.forEach(function(s){var n=+s.getAttribute('data-step');s.setAttribute('data-st',n===cur?'open':(n<LAST&&n<=maxR)?'done':'todo')});out('stap','Stap '+cur+' van '+LAST);sums()}
function hashN(){var x=/^#stap-([1-5])$/.exec(location.hash);return x?+x[1]:1}
var ret=0,stack=[],pushing=0;                                            /* ret: the overview to return to after "Wijzig"; stack: this page's steps in the history */
function show(n,move){
 for(var k=1;k<n;k++)if(bad(k,false).length){n=k;break}          /* never past a step that is not right yet */
 if(n!==hashN())try{history.replaceState(null,'',location.pathname+location.search+'#stap-'+n)}catch(e){}
 if(stack.length)stack[stack.length-1]=n;else stack.push(n);
 cur=n;if(n>maxR)maxR=n;render();
 if(move&&mq.matches){try{window.scrollTo({top:0,behavior:'instant'})}catch(e){window.scrollTo(0,0)}secs[n-1].querySelector('h2').focus({preventScroll:true})}}   /* one step per screen: from the top */
function to(n){if(n!==cur){pushing=n;location.hash='stap-'+n}}                /* the hashchange below shows it */
window.addEventListener('hashchange',function(){if(m.getAttribute('data-state')!=='order')return;var n=hashN();
 if(pushing===n)stack.push(n);else if(stack.length>1&&stack[stack.length-2]===n)stack.pop();else stack.push(n);pushing=0;   /* our own step forward, or the browser's back / forward */
 if(n!==cur)show(n,true)});
function next(){var r=bad(cur,true);if(r.length){r[0].focus();return}
 var t=ret>cur?ret:cur+1;if(cur===1&&ret&&!document.getElementById('h-satg').hidden)t=2;else ret=0;   /* a Saturday just cleared: the calendar first */
 if(t>maxR)maxR=t;to(t)}             /* the next step; after "Wijzig" on the overview straight back to it */
f.addEventListener('click',function(e){var z=e.target.closest('[data-wz]');
 if(e.target.closest('[data-verder]'))next();
 else if(z){var n=+z.getAttribute('data-wz');ret=n<cur?cur:0;to(n)}
 else if(e.target.closest('[data-back]')&&cur>1){ret=0;if(stack.length>1&&stack[stack.length-2]===cur-1)history.back();else to(cur-1)}});
/* Enter in a field never places the order (QA, 2 Dec: on desktop it did); on the phone it is "Verder" */
f.addEventListener('keydown',function(e){var t=e.target;if(e.key!=='Enter'||e.isComposing||t.tagName!=='INPUT')return;
 e.preventDefault();if(mq.matches&&cur<LAST)next()});
/* the message beside the button goes as soon as something is changed */
function clearSend(){var x=document.getElementById('e-send');if(x.textContent)x.textContent=''}
f.addEventListener('input',clearSend);f.addEventListener('change',clearSend);
if(m.getAttribute('data-state')==='order'){var n0=hashN();show(n0,false)}

f.addEventListener('submit',function(e){e.preventDefault();
 if(mq.matches&&cur<LAST){next();return}                          /* the phone's earlier steps: "Verder" */
 normPC('postcode');normPC('f-postcode');splitNr('');splitNr('f-');
 var w=way(),send=document.getElementById('e-send'),r=bad(1,true).concat(bad(3,true)),n=r.length;
 if(n){send.textContent=n===1&&r[0]===E.wijze[0]?'Kies bezorgen of afhalen.':n===1&&r[0]===E.postcode&&PCR(E.postcode.value)?'Bezorgen op de Waddeneilanden gaat niet via de site.':
   n===1?'Nog 1 veld om in te vullen.':'Nog '+n+' velden om in te vullen.';
  var st=+r[0].closest('.bs-step').getAttribute('data-step');if(mq.matches&&st!==cur)show(st,false);
  r[0].focus();return}
 send.textContent='';
 /* the mockup sends nothing: the confirmation, the order as it was placed, and an emptied cart */
 var del=w==='bezorgen',pay=E.betalen.value,t=eur.format(total);
 out('email',E.email.value.trim());
 var wk=week();
 out('next','Wij bellen u binnen één werkdag om de dag af te spreken.');
 var nr='TR-'+(10000+Math.floor(Math.random()*90000));out('nr',nr);
 out('paid',pay==='ideal'?'Betaald met iDEAL.':pay==='overschrijving'?'Maak '+t+' binnen 7 dagen over naar '+IBAN+' t.n.v. Top Rhododendrons, onder vermelding van '+nr+'.':
  'U betaalt'+(del?' bij bezorging':' bij het afhalen')+', met pin of contant.');
  var v=function(k){return E[k].value.trim()};
 out('rcwt',del?'Bezorgadres':'Afhalen');out('rcw1',del?v('naam'):'Apeldoornseweg, Wekerom');
 out('rcw2',del?v('straat')+' '+v('huisnr')+(v('toev')?' '+v('toev'):''):'');out('rcw3',del?v('postcode')+' '+v('plaats'):'');
 out('rcp',pay==='overschrijving'?'Per overschrijving':'');out('rcw4',wk&&wk.m?'Voorkeur: '+wk.m:'Zo snel mogelijk');
 var biz=E.zakelijk.checked,inv=biz&&(!del||E.factuuradres.checked),nums=[v('kvk')?'KvK '+v('kvk'):'',v('btw')?'btw '+v('btw').toUpperCase():''].filter(Boolean).join(' · ');
 m.querySelector('[data-rcf]').hidden=!biz;
 out('rcf1',biz?v('bedrijf'):'');out('rcf2',nums);
 out('rcf3',inv?v('f-straat')+' '+v('f-huisnr')+(v('f-toev')?' '+v('f-toev'):''):biz?'Factuuradres gelijk aan het bezorgadres':'');
 out('rcf4',inv?v('f-postcode')+' '+v('f-plaats'):'');
 m.querySelector('[data-rcn]').hidden=!v('opmerking');out('rcn',v('opmerking'));
 var c=read(),O={};all('[data-o]').forEach(function(e){O[e.getAttribute('data-o')]=e.textContent});
 var snap={o:O,biz:E.zakelijk.checked,rcf:!m.querySelector('[data-rcf]').hidden,rcn:!m.querySelector('[data-rcn]').hidden,
  lines:c.lines.map(function(l){return[l.qty,l.name,l.size,l.qty*l.price]}).concat(c.bags?[[c.bags,'Tuinturf-substraat','40 L',c.bags*c.bagPrice]]:[])};
 try{sessionStorage.setItem('tb-order',JSON.stringify(snap));sessionStorage.removeItem(KEY)}catch(e){}
 if(cd){var rm,guard=200;while((rm=cd.querySelector('[data-rm]'))&&guard--)rm.click()}   /* the cart's own buttons empty it */
 location.href=THANKS});
})();</script>"""
JS = (JS.replace('__PH__', json.dumps(PH, ensure_ascii=False)).replace('__SAMPLE__', json.dumps(SAMPLE, ensure_ascii=False))
      .replace('__DELIVERY__', str(DELIVERY)).replace('__IBAN__', IBAN))

TITLE = 'Bestellen | Top Rhododendrons'
DESC = ('Rond uw bestelling bij Top Rhododendrons af: bezorgen in Nederland voor € 75 per bestelling of gratis afhalen in Wekerom. '
        'Prijzen inclusief btw; de dag kiezen we samen.')
head = re.sub(r'<title>[^<]*</title>', '<title>' + html.escape(TITLE) + '</title><meta name="description" content="'
              + html.escape(DESC, quote=True) + '">', head, count=1)
head = head.replace('</head>', '<style id="bestellen-a-css">' + (D / 'tools' / 'bestellen_a.css').read_text() + '</style></head>')
tail = tail.replace('</body>', JS + '</body>')
# two versions that differ only in the payment block: 1 = the hairline list; 2 = the methods in one soft card (the idea of
# 21st.dev 28339 "Radio Group in Card with Separators")
# owner, 30 Nov: version 2 is the checkout; it is written as bestellen.html (version 1, the hairline list, is in the history)
for ver, name in ((2, 'bestellen.html'),):
    main = MAIN
    if ver == 2:
        assert main.count('<div class="bs-pay" ') == 1
        main = main.replace('<div class="bs-pay" ', '<div class="bs-pay bs-payc" ')
    page = head + main + tail
    if ver == 2:
        pass
    assert page.count('name="description"') == 1
    (D / name).write_text(page)
    print(name, len(page))

# the confirmation page (owner, 3 Dec): the same page in its "done" state, drawn from the order's snapshot; not for search
t = page.replace('<main id="main" tabindex="-1" class="bsm" data-state="load">', '<main id="main" tabindex="-1" class="bsm" data-state="load" data-thanks>', 1)
t = t.replace('<title>' + html.escape(TITLE) + '</title>', '<title>Bestelling ontvangen | Top Rhododendrons</title><meta name="robots" content="noindex">', 1)
t = t.replace(html.escape(DESC, quote=True), 'Uw bestelling bij Top Rhododendrons is ontvangen.', 1)
assert 'data-thanks' in t and 'noindex' in t
(D / 'bestellen-bedankt.html').write_text(t)
print('bestellen-bedankt.html', len(t))
