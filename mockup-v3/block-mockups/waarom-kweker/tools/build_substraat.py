# Mockup tool (not site code): the page of the substrate, substraat.html (owner, 4 Dec: "Субстрат надо сделать так, чтобы
# можно было покупать его отдельно … много кто приезжает, просто покупает субстрат"). Until now the bags could only be added
# with plants (the "Ja, erbij" tile on a variety page and in the calculator). The page follows a variety page's layout "nu"
# (tools/soort.py, soort.css): the photo on the left, one calm column on the right with the price, the number of bags, the
# total and "In winkelwagen"; the delivery facts under it; the product facts and the seven varieties below.
# The way in: a tile beside the varieties on the homepage (phone and tablet; on desktop a line under the row,
# tools/finalize_main.py with tools/substraat-home.css), a row at the end of the catalogue (tools/build_assortiment_a.py)
# and "Substraat" in the footer's menu.
# Facts: the price per bag of 40 L from tools/calc3.py (BAG, Rhododendronwal's price for now); 1 bag per plant
# (docs/normen-haag.md); pH, composition and use from the live site (rhododendrons/app/assortiment/tuinturf-substraat),
# without its claims ("optimale groei"); the owner confirms them (docs/anketa-vladelca.md). The photo is the live site's.
# Built from the finished index.html like the variety pages. Usage: python3 tools/build_substraat.py [dir]
import re, pathlib, sys, html, json
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import calc3, soort
D = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '.')
s = (D / 'index.html').read_text()
i = s.index('<main id="main"'); j = s.index('</main>') + len('</main>')
head, tail = s[:i], s[j:]
head, n1 = re.subn(r'<style id="calc3-css">.*?</style>', '', head, count=1, flags=re.S)
tail, n2 = re.subn(r'<script id="calc3-js">.*?</script>', '', tail, count=1, flags=re.S)
head = re.sub(r'<meta name="description" content="[^"]*">', '', head, count=1)   # the homepage's own description (finalize_main.py) is not this page's
assert n1 == 1 and n2 == 1 and 'name="description"' not in head


def links(t):
    # as on the variety pages: the homepage anchors lead to the homepage, the logo goes home; the footer's "Substraat" is
    # this page
    parts = re.split(r'(<script\b.*?</script>)', t, flags=re.S)
    for k in range(0, len(parts), 2):
        for a in ['#waarom', '#kweker', '#hoe']:
            parts[k] = re.sub(r'href="' + a + r'"(?![^>]*data-page)', f'href="index.html{a}"', parts[k])
        parts[k] = re.sub(r'href="#assortiment"(?![^>]*data-page)', 'href="assortiment.html"', parts[k])
        parts[k] = parts[k].replace('<a href="/" data-home ', '<a href="index.html" ')
        parts[k] = parts[k].replace('<a href="substraat.html">', '<a href="substraat.html" aria-current="page">')
    return ''.join(parts)


BAG = calc3.euro(calc3.BAG)
NB = lambda t: t.replace(' ', '&nbsp;')
NAME = 'Tuinturf-substraat'
CRUMB = ('<nav class="so-crumb" aria-label="Kruimelpad"><a href="index.html">Home</a><span aria-hidden="true">›</span>'
         f'<a href="assortiment.html">Assortiment</a><span aria-hidden="true">›</span><span aria-current="page">{NAME}</span></nav>')
HEAD = (f'<div class="so-head"><h1>{NAME}</h1>'
        '<p class="sb-lead">Zure grond voor het plantgat van uw rhododendron. Ook los te koop, zonder planten.</p>'
        f'<p class="sb-price"><b>{NB(BAG)}</b><span>per zak van 40&nbsp;liter</span></p></div>')
QTY = ('<div class="so-qty"><label class="so-lab" for="so-qty">Aantal zakken</label><div class="so-step">'
       f'<button type="button" data-step="-1" aria-label="Eén zak minder">{soort.MINUS}</button>'
       '<span class="so-val"><input id="so-qty" data-c="qty" type="text" inputmode="numeric" autocomplete="off" value="1" role="spinbutton" aria-valuemin="1" aria-valuemax="999" aria-valuenow="1"></span>'
       f'<button type="button" data-step="1" aria-label="Eén zak meer">{soort.PLUS}</button></div></div>')
BUY = ('<div class="so-buy" role="group" aria-label="Bestellen">' + QTY
       + f'<div class="so-tot"><p class="so-totl">Totaal<small>Incl. btw, afhalen in Wekerom</small></p><p class="so-totv" data-o="total">{NB(BAG)}</p></div>'
       '<button type="button" class="so-add" data-add>In winkelwagen</button><p class="so-vh" data-o="status" role="status"></p></div>')
# what a buyer needs besides the price, as under a variety's button: pick-up first (on its own the only way)
CONTACT = f'<a {soort.WA}>WhatsApp</a> of bel {soort.TEL}'
# (owner, 4 Dec) not delivered on its own, picked up; with plants it comes along; any amount, also loose on a trailer;
# a price for a large amount by agreement
INFO = [('Afhalen', 'Gratis, in Wekerom; ook zonder bestelling'),
        ('Bezorgen', 'Alleen samen met planten'),
        ('Elke hoeveelheid', 'In zakken, of los in uw aanhanger. Voor een grote hoeveelheid maken wij een prijs: stuur een ' + CONTACT),
        ('Gebruik', '1 zak per plant, in het plantgat; <a href="plantgids.html#planten">zo plant u</a>'),
        # (owner, 8 Dec) the guarantee's condition, any acid substrate
        ('Garantie', 'Is uw grond niet van zichzelf zuur en humusrijk, dan is substraat een voorwaarde voor de <a href="garantie.html">aangroeigarantie</a>.')]
INFO_HTML = ('<h2 class="so-vh">Afhalen, bezorgen, hoeveelheid en gebruik</h2><dl class="so-ken so-info-l">'
             + ''.join(f'<div><dt>{l}</dt><dd>{v}</dd></div>' for l, v in INFO) + '</dl>')
KEN = [('Inhoud', '40 liter'), ('Zuurgraad', 'pH 4,5–5,5'), ('Samenstelling', 'Veenmos, perliet en organische bark'),
       ('Geschikt voor', 'Rhododendrons, azalea’s en hortensia’s')]
OVER = ('<section class="so-over" aria-labelledby="so-ho"><div><h2 id="so-ho" class="so-vh">Over tuinturf</h2>'
        '<p>Rhododendrons willen zure, losse grond. Met tuinturf in het plantgat heeft de plant dat vanaf het begin.</p></div>'
        '<div><h3 class="so-vh">Kenmerken</h3><dl class="so-ken">' + ''.join(f'<div><dt>{l}</dt><dd>{v}</dd></div>' for l, v in KEN) + '</dl>'
        '</div></section>')
PICS = ('<div class="so-pics sb-pics" role="group" aria-label="Foto"><figure><img src="img/tuinturf-sm.webp" width="900" height="900" '
        'alt="Tuinturf-substraat van dichtbij" fetchpriority="high"></figure></div>')
# the seven varieties under it, in the cards of a variety page's "Andere soorten"
OTH = soort.others('').replace('>Andere soorten</h2>', '>Onze rhododendrons</h2>', 1)
assert 'Onze rhododendrons' in OTH and OTH.count('class="so-it"') == 7
# the small bar at the bottom of the phone, as on a variety page (owner, 5 Dec: "Сделай такую же плашку на странице
# субстрата"): the total, the number of bags and "In winkelwagen", once the real button has gone up, until the footer
BAR = ('<div class="so-bar" data-bar><span><b data-o="total"></b><i data-o="barline"></i></span>'
       '<button type="button" class="so-add" data-add>In winkelwagen</button></div>')
DATA = html.escape(json.dumps({'name': NAME, 'bag': calc3.BAG}), quote=True)
MAIN = (f'<main id="main" tabindex="-1" class="som sbm" data-sb="{DATA}"><div class="so so-n sb"><div class="in">' + CRUMB
        + '<div class="so-grid">' + PICS + '<div class="so-info">' + HEAD + BUY + INFO_HTML + '</div>' + OVER + '</div></div>' + BAR + '</div>'
        + OTH + '<p class="so-vh" data-o="said" aria-live="polite"></p></main>')
TITLE = 'Tuinturf-substraat kopen | Top Rhododendrons'
DESC = (f'Tuinturf-substraat voor rhododendrons: {BAG} per zak van 40 liter, of los in uw aanhanger. '
        'Af te halen op de kwekerij in Wekerom, ook zonder bestelling; met planten bezorgd.')
CSS = soort.css() + (D / 'tools' / 'substraat.css').read_text()
JS = (D / 'tools' / 'substraat.js').read_text()
h = re.sub(r'<title>[^<]*</title>', '<title>' + html.escape(TITLE) + '</title><meta name="description" content="'
           + html.escape(DESC, quote=True) + '">', head, count=1)
h = h.replace('</head>', '<style id="soort-css">' + CSS + '</style></head>', 1)
t = links(h + MAIN + tail.replace('</body>', '<script id="substraat-js">' + JS + '</script></body>', 1))
assert t.count('name="description"') == 1 and t.count('aria-current="page"') >= 2
(D / 'substraat.html').write_text(t)
print('substraat.html', len(t))
