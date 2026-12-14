# Mockup tool (not site code): bestellen-c.html, the checkout page, variant C «Eerst de keuze» (the big choice first).
# The cart's "Verder naar bestellen" will lead here once the owner has chosen a variant.
# The one decision that shapes the rest comes first: does the nursery deliver, or does the customer pick up at the field?
#   1  "Bezorgen of zelf afhalen?": two large choices, each a whole photo and its cost. Nothing is pre-chosen.
#   2  the short form that follows the choice (it appears with the choice): the customer's details, then the address
#      (delivery) or the place, hours and route (pick-up), then the payment methods, worded for that choice
#   3  "Uw bestelling.": the cart's lines, the delivery row, the sum, "Bestellen en betalen" under it on the left;
#      beside it from 1000 px, under it on the phone: "Na uw bestelling." in three short steps
# It reads the cart of tools/fase1c.js (sessionStorage "tb-cart": {lines, bags, bagPrice}); empty cart: a calm empty state.
# ?voorbeeld=1 fills an empty cart with a sample (1 x Catawbiense Boursault 40–50 cm, 18 x Nova Zembla 60–80 cm: € 586,50).
# Nothing is sent: the form validates and shows a confirmation, as the wholesale form does.
# Built from the finished index.html like tools/build_assortiment_a.py: header, cart, phone menu and footer are kept,
# <main> is replaced, the homepage anchors become links, the calculator's style and script are dropped.
# Facts: only those already on the site (tools/calc3.py, the homepage's "Hoe het werkt", the footer). Styles: tools/bestellen_c.css.
# Usage: python3 tools/build_bestellen_c.py [dir]
import re, pathlib, sys, html, json
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import calc3
D = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '.')
OUT = 'bestellen-c.html'
s = (D / 'index.html').read_text()
i = s.index('<main id="main"'); j = s.index('</main>') + len('</main>')
head, tail = s[:i], s[j:]
head, n1 = re.subn(r'<style id="calc3-css">.*?</style>', '', head, count=1, flags=re.S)
tail, n2 = re.subn(r'<script id="calc3-js">.*?</script>', '', tail, count=1, flags=re.S)
assert n1 == 1 and n2 == 1
assert head.count('</head>') == 1 and tail.count('</body>') == 1 and 'name="description"' not in head


def links(t):
    # as in tools/build_assortiment_a.py: the homepage anchors become links to the homepage, the logo goes home (markup only)
    parts = re.split(r'(<script\b.*?</script>)', t, flags=re.S)
    for k in range(0, len(parts), 2):
        for a in ['#waarom', '#kweker', '#hoe']:
            parts[k] = re.sub(r'href="' + a + r'"(?![^>]*data-page)', f'href="index.html{a}"', parts[k])
        parts[k] = re.sub(r'href="#assortiment"(?![^>]*data-page)', 'href="assortiment.html"', parts[k])
        parts[k] = parts[k].replace('<a href="/" data-home ', '<a href="index.html" ')
    return ''.join(parts)


head, tail = links(head), links(tail)
# on this page the cart's "Verder naar bestellen" closes the cart and lands on the order (the in-page link of tools/fase1c.js)
_old = '<a class="cd-btn" href="/bestellen" data-page="Bestellen">'
assert tail.count(_old) == 1
tail = tail.replace(_old, '<a class="cd-btn" href="#bestelling">')

# the footer's own drawings for bank transfer and cash (the other methods are files in img/pay/)
_foot = s[j:]


def foot_svg(label):
    m = re.search(r'<svg viewBox="0 0 38 24" role="img" aria-label="' + label + r'">.*?</svg>', _foot, flags=re.S); assert m, label
    return re.sub(r'<title>.*?</title>', '', m.group(0)).replace(f'role="img" aria-label="{label}"', 'aria-hidden="true" focusable="false"')


def pay_img(name):
    return f'<img src="img/pay/{name}.svg" alt="" width="38" height="24" loading="lazy">'


ARROW = ('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" '
         'aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>')
ROUTE = 'https://www.google.com/maps/dir/?api=1&amp;destination=52.0914891%2C5.7283254'
TEL = '<a class="bs-a" href="tel:+31620104312">06&nbsp;20&nbsp;10&nbsp;43&nbsp;12</a>'
WA = f'<a class="bs-a" {calc3.WA}>WhatsApp</a>'
DELIVERY = 75
assert '75' in calc3.BEZORGEN[1] and calc3.BAG == 16.5

# ---------- the head and 1. the choice ----------
HEAD = ('<section class="bs-head" aria-labelledby="h-bs"><div class="in">'
        '<nav class="bs-crumb" aria-label="Kruimelpad"><a href="index.html">Home</a><span aria-hidden="true">›</span>'
        '<span aria-current="page">Bestellen</span></nav>'
        '<h1 id="h-bs">Bezorgen of zelf afhalen?</h1>'
        '<p class="bs-lead">Kies eerst hoe u uw planten ontvangt.</p>')


def opt(value, img, w, h, alt, name, price, sub):
    return (f'<label class="bs-opt"><input type="radio" name="wijze" value="{value}"><span class="bs-card">'
            f'<span class="bs-ph"><img src="img/{img}" alt="{alt}" width="{w}" height="{h}" decoding="async"></span>'
            f'<span class="bs-ot"><span class="bs-dot" aria-hidden="true"></span><span class="bs-on">{name}</span><span class="bs-pr">{price}</span></span>'
            f'<span class="bs-os">{sub}</span></span></label>')


# gh-truck.webp is the generated placeholder of the wholesale page until the owner's own photo of the lorry
CHOICE = ('<div class="bs-choice" role="radiogroup" aria-labelledby="h-bs" aria-describedby="e-wijze">'
          + opt('bezorgen', 'gh-truck.webp', 2000, 1116, 'Vrachtwagen van Top Rhododendrons', 'Bezorgen', '€&nbsp;75',
                'In heel Nederland, met eigen transport.')
          + opt('afhalen', 'hero-field.jpg', 2048, 1143, 'Bloeiende rhododendrons op het veld in Wekerom', 'Zelf afhalen in Wekerom', 'Gratis',
                'Op ons veld, zes dagen per week.')
          + '</div><p class="bs-err" id="e-wijze" aria-live="polite"></p></div></section>')


# ---------- 2. the form that follows the choice ----------
def field(k, label, typ='text', auto='', cls='', extra=''):
    return (f'<div class="bs-f{cls}" data-f="{k}"><label for="f-{k}">{label}</label>'
            f'<input id="f-{k}" name="{k}" type="{typ}" required aria-describedby="e-{k}"' + (f' autocomplete="{auto}"' if auto else '') + extra + '>'
            f'<p class="bs-err" id="e-{k}" aria-live="polite"></p></div>')


WHO = ('<div class="bs-col"><h3>Uw gegevens</h3><div class="bs-fields">'
       + field('naam', 'Naam', auto='name') + field('email', 'E-mailadres', 'email', 'email', extra=' inputmode="email"')
       + field('tel', 'Telefoonnummer', 'tel', 'tel') + '</div></div>')
ADDR = ('<div class="bs-col" data-for="bezorgen"><h3>Bezorgadres</h3><div class="bs-fields">'
        + field('postcode', 'Postcode', auto='postal-code', cls=' h', extra=' autocapitalize="characters" placeholder="1234 AB"')
        + field('huisnr', 'Huisnummer', auto='address-line2', cls=' h')
        + field('straat', 'Straat', auto='address-line1') + field('plaats', 'Plaats', auto='address-level2') + '</div></div>')
PLACE = ('<div class="bs-col" data-for="afhalen"><h3>Afhalen op ons veld</h3><dl class="bs-place">'
         '<div><dt>Plek</dt><dd>Apeldoornseweg, Wekerom</dd></div>'
         '<div><dt>Open</dt><dd><span>ma–vr 08:00–17:00</span><span>za 09:00–13:00</span></dd></div></dl>'
         f'<a class="bs-go" href="{ROUTE}" target="_blank" rel="noopener noreferrer"><span>Route naar het veld</span>' + ARROW + '</a></div>')


def pay(value, name, sub, icons):
    return (f'<label class="bs-pay"><input type="radio" name="betaal" value="{value}"><span><span class="bs-dot" aria-hidden="true"></span>'
            f'<span class="bs-pt"><span data-pn>{name}</span>' + (f'<i>{sub}</i>' if sub else '') + f'</span><span class="bs-pi">{icons}</span></span></label>')


# the methods are provisional (the owner confirms them); the row "on receipt" is worded for the choice by the script
PAY = ('<div class="bs-col pay"><h3>Betalen</h3>'
       '<div class="bs-pays" role="radiogroup" aria-label="Betalen" aria-describedby="e-betaal">'
       + pay('ideal', 'iDEAL', '', pay_img('ideal'))
       + pay('kaart', 'Creditcard', 'Visa of Mastercard', pay_img('visa') + pay_img('mastercard'))
       + pay('overschrijving', 'Per overschrijving', '', foot_svg('Overschrijving'))
       + pay('ontvangst', '<span data-recv>Bij ontvangst</span>', 'Pin of contant', foot_svg('Contant bij ontvangst'))
       + '</div><p class="bs-err" id="e-betaal" aria-live="polite"></p>'
       '<p class="bs-biz">Zakelijk op factuur? <a class="bs-a" href="groothandel.html">Vraag een offerte aan</a></p></div>')
FORM = ('<section class="bs-sec bs-form" aria-labelledby="h-form" hidden><div class="in"><h2 id="h-form">Uw gegevens en het bezorgadres.</h2>'
        '<div class="bs-cols">' + WHO + ADDR + PLACE + PAY + '</div></div></section>')

# ---------- 3. the order and what happens next ----------
SUM = ('<div class="bs-sum" id="bestelling"><h2 id="h-sum">Uw bestelling.</h2><ul class="bs-lines" aria-label="Uw planten"></ul>'
       '<dl class="bs-rows"><div class="q" data-row="wijze"><dt>Bezorgen of afhalen</dt><dd>Kies hierboven</dd></div>'
       '<div class="tot"><dt>Totaal<i>inclusief btw</i></dt><dd data-total aria-live="polite"></dd></div></dl>'
       '<button type="button" class="bs-edit" data-cart>Winkelwagen wijzigen</button>'
       '<div class="bs-do"><button type="submit" class="bs-pill">Bestellen en betalen</button></div>'
       '<p class="bs-err" id="e-send" aria-live="polite"></p>'
       '<p class="bs-legal">Met uw bestelling gaat u akkoord met de <a class="bs-a" href="/voorwaarden" data-page="Algemene voorwaarden">algemene voorwaarden</a>. '
       'Lees ook onze <a class="bs-a" href="/privacy" data-page="Privacy">privacyverklaring</a>.</p></div>')
# only the approved facts of "Hoe het werkt" and of the variety pages ("Gerooid vlak voor levering, met kluit", "meestal
# binnen een week", "3 maanden aangroeigarantie"); the words in [data-w] follow the choice
NEXT = ('<div class="bs-next" aria-labelledby="h-next"><h2 id="h-next">Na uw bestelling.</h2><ol class="bs-steps">'
        '<li><h3>Afspreken</h3><p>Samen kiezen we de dag van <span data-w="dag">bezorgen of afhalen</span>, wanneer het u&nbsp;uitkomt.</p></li>'
        '<li><h3>Rooien</h3><p>Wij rooien uw planten vlak voor <span data-w="rooi">levering</span>, met kluit.</p></li>'
        '<li><h3>Ontvangen</h3><p><span data-w="ontv">Bezorgd of afgehaald.</span> Daarna geldt 3&nbsp;maanden '
        '<a class="bs-a" href="garantie.html">aangroeigarantie</a>.</p></li></ol></div>')
END = '<section class="bs-sec" aria-labelledby="h-sum"><div class="in bs-end">' + SUM + NEXT + '</div></section>'

DONE = ('<section class="bs-done" role="status" tabindex="-1" aria-labelledby="h-done"><div class="in"><h1 id="h-done">Dank u wel. Uw bestelling is ontvangen.</h1>'
        '<p class="bs-dp">Samen kiezen we de dag van <span data-w="dag">bezorgen of afhalen</span>, wanneer het u&nbsp;uitkomt.</p>'
        '<dl class="bs-recap"><div><dt data-d="wl"></dt><dd data-d="wijze"></dd></div><div><dt>Betalen</dt><dd data-d="betaal"></dd></div>'
        '<div><dt>Totaal</dt><dd data-d="totaal"></dd></div></dl>'
        f'<p class="bs-dp">Een vraag over uw bestelling? Bel {TEL} of stuur een {WA}.</p>'
        '<div class="bs-do"><a class="bs-pill" href="index.html">Terug naar de homepage</a></div></div></section>')

EMPTY = ('<section class="bs-head bs-empty" hidden><div class="in">'
         '<nav class="bs-crumb" aria-label="Kruimelpad"><a href="index.html">Home</a><span aria-hidden="true">›</span>'
         '<span aria-current="page">Bestellen</span></nav>'
         '<h1>Uw winkelwagen is nog leeg.</h1><p class="bs-lead">Kies een soort en een maat. U&nbsp;bestelt vanaf 1&nbsp;plant.</p>'
         '<div class="bs-do"><a class="bs-pill" href="assortiment.html">Bekijk de planten<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a></div>'
         '<figure class="bs-band"><img src="img/hw-veld.webp" alt="Het veld van Top Rhododendrons in bloei" width="2048" height="615" decoding="async"></figure>'
         '</div></section>')

MAIN = ('<main id="main" tabindex="-1" class="bsc"><form class="bs-live" novalidate hidden>' + HEAD + CHOICE + FORM + END + '</form>'
        + DONE + EMPTY + '</main>')
assert 'srcset' not in MAIN

# ---------- the script: the cart, the choice, the sum, the validation, the confirmation ----------
JS = r"""
(function () {
  var main = document.querySelector('.bsc'); if (!main) return;
  var f = main.querySelector('form.bs-live'), empty = main.querySelector('.bs-empty'), done = main.querySelector('.bs-done');
  var DELIVERY = __DELIVERY__;
  var eur = new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' });
  var $ = function (q, r) { return (r || main).querySelector(q); };
  function read() { try { var c = JSON.parse(sessionStorage.getItem('tb-cart')); if (c && c.lines) return c; } catch (e) {} return { lines: [], bags: 0, bagPrice: 0 }; }
  /* review: ?voorbeeld=1 fills an empty cart with a sample */
  var c0 = read();
  if (/[?&]voorbeeld=1\b/.test(location.search) && !c0.lines.length && !c0.bags && window.tbCartAdd) {
    window.tbCartAdd({ name: 'Catawbiense Boursault', size: '40–50 cm', qty: 1, price: 19.5 });
    window.tbCartAdd({ name: 'Nova Zembla', size: '60–80 cm', qty: 18, price: 31.5 });
  }
  var sum = 0;
  function wijze() { var r = f.querySelector('input[name=wijze]:checked'); return r ? r.value : ''; }
  function total() { return sum + (wijze() === 'bezorgen' ? DELIVERY : 0); }
  function line(title, sub, amount, img) {
    var li = document.createElement('li'), th = document.createElement('span'), t = document.createElement('p'), b = document.createElement('b'),
      s = document.createElement('span'), a = document.createElement('p'), im = document.createElement('img');
    th.className = 'bs-th'; im.alt = ''; im.loading = 'lazy'; im.onerror = function () { im.remove(); }; im.src = 'img/' + img + '-sm.webp'; th.appendChild(im);
    t.className = 'bs-lt'; b.textContent = title; s.textContent = sub; t.appendChild(b); t.appendChild(s);
    a.className = 'bs-am'; a.textContent = eur.format(amount);
    li.appendChild(th); li.appendChild(t); li.appendChild(a); return li;
  }
  function slug(n) { return n.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function draw() {
    var c = read(), list = $('.bs-lines'); list.textContent = ''; sum = 0;
    c.lines.forEach(function (l) {
      sum += l.qty * l.price;
      list.appendChild(line(l.qty + ' × ' + l.name, l.size + ', ' + eur.format(l.price) + ' per plant', l.qty * l.price, slug(l.name)));
    });
    if (c.bags) { sum += c.bags * c.bagPrice; list.appendChild(line(c.bags + ' × Tuinturf-substraat', 'zak van 40 L, ' + eur.format(c.bagPrice) + ' per zak', c.bags * c.bagPrice, 'tuinturf')); }
    var any = c.lines.length > 0 || c.bags > 0, sent = main.classList.contains('bs-sent');
    f.hidden = !any; empty.hidden = any || sent;
    money();
  }
  function money() {
    var w = wijze(), row = $('[data-row=wijze]');
    row.className = w ? '' : 'q';
    row.firstChild.textContent = w === 'bezorgen' ? 'Bezorgen' : w === 'afhalen' ? 'Afhalen in Wekerom' : 'Bezorgen of afhalen';
    row.lastChild.textContent = w === 'bezorgen' ? eur.format(DELIVERY) : w === 'afhalen' ? 'Gratis' : 'Kies hierboven';
    $('[data-total]').textContent = eur.format(total());
  }
  /* the choice shapes the form, the payment row "on receipt", the sum and the three steps */
  var W = {
    bezorgen: { h: 'Uw gegevens en het bezorgadres.', recv: 'Bij bezorging', dag: 'bezorgen', rooi: 'het bezorgen', ontv: 'Wij bezorgen meestal binnen een week.' },
    afhalen: { h: 'Uw gegevens en de afhaalplek.', recv: 'Bij afhalen', dag: 'afhalen', rooi: 'het afhalen', ontv: 'U haalt uw planten af op ons veld.' }
  };
  function choose() {
    var w = wijze(); if (!w) return;
    var t = W[w], sec = $('.bs-form');
    $('#h-form').textContent = t.h; $('[data-recv]').textContent = t.recv;
    main.querySelectorAll('[data-for]').forEach(function (el) { el.hidden = el.getAttribute('data-for') !== w; });
    main.querySelectorAll('[data-w]').forEach(function (el) { el.textContent = t[el.getAttribute('data-w')]; });
    sec.hidden = false; setErr('wijze', ''); document.getElementById('e-send').textContent = ''; money();
  }
  var MSG = { wijze: 'Kies bezorgen of afhalen.', naam: 'Vul uw naam in.', email: 'Vul een geldig e-mailadres in.', tel: 'Vul een geldig telefoonnummer in.',
    postcode: 'Vul een postcode in, zoals 1234 AB.', huisnr: 'Vul uw huisnummer in.', straat: 'Vul uw straat in.', plaats: 'Vul uw plaats in.', betaal: 'Kies hoe u wilt betalen.' };
  var GROUP = { wijze: '.bs-choice', betaal: '.bs-pays' };
  var TEST = { email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, postcode: /^[1-9][0-9]{3}\s?[A-Za-z]{2}$/, tel: /^\+?[0-9][0-9\s\-()]{7,}$/, huisnr: /^[0-9]/ };
  function setErr(k, m) {
    var e = document.getElementById('e-' + k); if (e) e.textContent = m || '';
    var el = GROUP[k] ? $(GROUP[k]) : f.elements[k]; if (el) el.setAttribute('aria-invalid', m ? 'true' : 'false');
  }
  function ok(k) {
    if (GROUP[k]) return !!f.querySelector('input[name=' + k + ']:checked');
    var v = (f.elements[k].value || '').trim(); return TEST[k] ? TEST[k].test(v) : v.length > 0;
  }
  function check(k) { var r = ok(k); setErr(k, r ? '' : MSG[k]); return r; }
  function keys() { var w = wijze(); return ['wijze'].concat(w ? ['naam', 'email', 'tel'] : [], w === 'bezorgen' ? ['postcode', 'huisnr', 'straat', 'plaats'] : [], w ? ['betaal'] : []); }
  f.addEventListener('change', function (e) {
    if (e.target.name === 'wijze') choose();
    if (e.target.name === 'betaal') setErr('betaal', '');
  });
  ['naam', 'email', 'tel', 'postcode', 'huisnr', 'straat', 'plaats'].forEach(function (k) {
    var el = f.elements[k];
    el.addEventListener('blur', function (e) {
      if (k === 'postcode') { var m = el.value.trim().match(/^([1-9][0-9]{3})\s?([A-Za-z]{2})$/); if (m) el.value = m[1] + ' ' + m[2].toUpperCase(); }
      /* only when the next field takes over: a line appearing under a tap on a choice or the button would move it away */
      if (e.relatedTarget && e.relatedTarget.matches && e.relatedTarget.matches('.bs-f input') && (el.value.trim() || el.getAttribute('aria-invalid') === 'true')) check(k);
    });
    /* an error line clears while typing, so the form does not jump under the next tap */
    el.addEventListener('input', function () { if (el.getAttribute('aria-invalid') === 'true' && ok(k)) setErr(k, ''); });
  });
  var btn = f.querySelector('button[type=submit]');
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var first = null; keys().forEach(function (k) { if (!check(k) && !first) first = k; });
    document.getElementById('e-send').textContent = first ? (first === 'wijze' ? MSG.wijze : 'Nog niet alles is ingevuld.') : '';
    if (first) { var t = GROUP[first] ? f.querySelector('input[name=' + first + ']') : f.elements[first]; t.focus(); t.closest('label,.bs-f').scrollIntoView({ block: 'center' }); return; }
    btn.disabled = true; btn.textContent = 'Bezig met verzenden…';
    setTimeout(function () {
      var w = wijze(), v = function (k) { return f.elements[k].value.trim(); };
      $('[data-d=wl]', done).textContent = w === 'bezorgen' ? 'Bezorgen' : 'Afhalen';
      $('[data-d=wijze]', done).textContent = w === 'bezorgen' ? v('straat') + ' ' + v('huisnr') + ', ' + v('postcode') + ' ' + v('plaats') : 'Op ons veld aan de Apeldoornseweg, Wekerom';
      var p = f.querySelector('input[name=betaal]:checked').closest('label').querySelector('[data-pn]');
      $('[data-d=betaal]', done).textContent = p.textContent;
      $('[data-d=totaal]', done).textContent = eur.format(total()) + ', inclusief btw';
      main.classList.add('bs-sent'); btn.disabled = false; btn.textContent = 'Bestellen en betalen';
      window.scrollTo(0, 0); done.focus({ preventScroll: true });
    }, 700);
  });
  /* the cart drawer can change the order while this page is open */
  var cd = document.getElementById('winkelwagen');
  if (cd) cd.addEventListener('click', function (e) { if (e.target.closest('[data-rm]')) setTimeout(draw, 0); });
  /* a browser that restores the form (back, reload) restores the choice too */
  draw(); choose();
  addEventListener('pageshow', function () { choose(); });
})();
""".replace('__DELIVERY__', str(DELIVERY))

TITLE = 'Bestellen: bezorgen of zelf afhalen | Top Rhododendrons'
DESC = ('Rond uw bestelling af bij Top Rhododendrons: kies bezorgen in Nederland (€ 75 per bestelling) of gratis afhalen op het veld '
        'in Wekerom, vul uw gegevens in en kies hoe u betaalt.')
head = re.sub(r'<title>[^<]*</title>', '<title>' + html.escape(TITLE) + '</title><meta name="description" content="'
              + html.escape(DESC, quote=True) + '">', head, count=1)
assert TITLE in head
head = head.replace('</head>', '<style id="bestellen-c-css">' + (D / 'tools' / 'bestellen_c.css').read_text() + '</style></head>')
tail = tail.replace('</body>', '<script id="bestellen-c-js">' + JS + '</script></body>')
page = head + MAIN + tail
(D / OUT).write_text(page)
print(OUT, len(page))
