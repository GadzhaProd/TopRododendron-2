# Mockup tool (not site code): assortiment-c.html, variant C of the catalogue page "Assortiment" ("Vergelijken": see the
# differences, then choose). Built from the finished index.html like the variety pages (tools/build_soorten.py): the
# header, the cart, the phone menu and the footer are kept, <main> is replaced, the homepage anchors become links to
# index.html, the calculator's style and script are dropped, the page gets its own <title> and meta description.
#
# The page:
#   1 · the comparison: the seven varieties as rows, the earliest bloomer first. Each fact is a small chart in the same
#       grammar, a calm bar in the variety's own flower colour: the bloom calendar (April to June, the bar carries the
#       colour's name), the height when grown, the hardiness, the position (shade to sun). From 1280 px the four charts
#       stand side by side; below that one chart at a time, chosen with four tiles. A row is one link to its variety page.
#   2 · sizes and prices: one price list, a size is a link to the variety page with that size chosen (?maat=60-80; the
#       variety page will read it once the owner has chosen a variant). What all varieties share stands beside it, once.
#   3 · the way on to the homepage calculator: the glowing pill.
# Every value comes from the repo: prices, size slots, the bag and the delivery rows from tools/calc3.py; bloom, height,
# position and hardiness from tools/soort.py (V); the colour names are the words of V's own descriptions.
# Usage: python3 tools/build_assortiment_c.py [dir]
import re, pathlib, sys, html
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import soort, calc3
D = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '.')
OUT = 'assortiment-c.html'
s = (D / 'index.html').read_text()
i = s.index('<main id="main"'); j = s.index('</main>') + len('</main>')
head, tail = s[:i], s[j:]
head, n1 = re.subn(r'<style id="calc3-css">.*?</style>', '', head, count=1, flags=re.S)
tail, n2 = re.subn(r'<script id="calc3-js">.*?</script>', '', tail, count=1, flags=re.S)
assert n1 == 1 and n2 == 1
assert head.count('</head>') == 1 and tail.count('</body>') == 1 and 'name="description"' not in head


def links(t):
    # the homepage anchors become real links to the homepage, the logo goes home; "Planten", "Bestellen" and "Alle maten
    # en prijzen" lead to this page (only in the markup, not in the scripts)
    parts = re.split(r'(<script\b.*?</script>)', t, flags=re.S)
    for k in range(0, len(parts), 2):
        for a in ['#waarom', '#kweker', '#assortiment', '#hoe']:
            parts[k] = re.sub(r'href="' + a + r'"(?![^>]*data-page)', f'href="index.html{a}"', parts[k])
        parts[k] = parts[k].replace('<a href="/" data-home ', '<a href="index.html" ')
        parts[k] = parts[k].replace('href="/assortiment" data-page="Assortiment"', f'href="{OUT}"')
    return ''.join(parts)


head, tail = links(head), links(tail)

# ---------- the data ----------
# the flower colour of each variety: sampled from our own flower photos (img/<slug>-sm.webp), a little calmer; the bar's
# text is white on the three deep colours and ink on the four light ones (checked below: 4.5 : 1 or more)
COLOUR = {'nova-zembla': '#bd2f49', 'catawbiense-grandiflorum': '#c9abe0', 'cunninghams-white': '#fbf8ef', 'catawbiense-boursault': '#8f5fb4',
          'roseum-elegans': '#d98ac0', 'ponticum': '#7a5cc0', 'ponticum-roseum': '#eab4d2'}
# the colour in the words of the variety's own description (tools/soort.py, V)
KLEUR = {'nova-zembla': 'Helderrood', 'catawbiense-grandiflorum': 'Lila-roze', 'cunninghams-white': 'Wit', 'catawbiense-boursault': 'Paars-lavendel',
         'roseum-elegans': 'Warmroze', 'ponticum': 'Violetpaars', 'ponticum-roseum': 'Roze tot lichtpaars'}
MONTHS = ['April', 'Mei', 'Juni']
INK = '#141413'


def _lum(c):
    f = lambda v: v / 12.92 if v <= .03928 else ((v + .055) / 1.055) ** 2.4
    r, g, b = (f(int(c[k:k + 2], 16) / 255) for k in (1, 3, 5))
    return .2126 * r + .7152 * g + .0722 * b


def _on(c):
    # the text colour on a bar: the one with the better contrast
    w = 1.05 / (_lum(c) + .05); k = (_lum(c) + .05) / (_lum(INK) + .05)
    assert max(w, k) >= 4.5, (c, w, k)
    return '#fff' if w > k else INK


def _tint(c, k=.4):
    # the same hue, lighter: the bars of the three facts stand back behind the bloom calendar; their text is ink
    t = '#' + ''.join('%02x' % round(255 - (255 - int(c[n:n + 2], 16)) * k) for n in (1, 3, 5))
    assert _on(t) == INK
    return t


def _months(text):
    # "Mei–juni" -> (2, 3): the first and the last column of the calendar
    a, b = (MONTHS.index(m.strip().capitalize()) + 1 for m in text.split('–'))
    return a, b


ROWS = []
for slug in soort.SLUGS:
    bloei, hoog, breed, ps, groei, winter, over, pos = soort.V[slug]
    ROWS.append(dict(slug=slug, s=soort.BY[slug], bloei=bloei, m=_months(bloei), hoog=hoog, h=float(hoog.replace(',', '.')), ps=ps, winter=winter))
# the earliest bloomer first, then the order of the homepage cards
ROWS.sort(key=lambda r: r['m'])
assert ROWS[0]['slug'] == 'cunninghams-white'
HMAX = 4; assert max(r['h'] for r in ROWS) == HMAX
WMAX = 30; assert max(r['winter'] for r in ROWS) <= WMAX   # the scale (ticks −10, −20, −30); the RHS ratings since 5 Dec are at most −20
PCOL = {'schaduw': (1, 2), 'half': (2, 2), 'zon': (2, 3)}   # the columns shade · half shade · sun


def nb(t):
    return t.replace(' ', '&nbsp;')


def esc(t):
    return html.escape(t, quote=True)


def cell(view, inner):
    return f'<span class="ac-cell" data-v="{view}">{inner}</span>'


def row(r):
    s_ = r['s']; slug = r['slug']; name = esc(s_['n'])
    c = COLOUR[slug]; edge = ' ac-edge' if _lum(c) > .85 else ''
    a, b = r['m']; pa, pb = PCOL[r['ps']]
    place = soort.PLACE[r['ps']]
    label = (f'{s_["n"]}: {KLEUR[slug].lower()}, bloeit {r["bloei"].lower()}, volgroeid tot {r["hoog"]} m hoog, '
             f'winterhard tot −{r["winter"]} °C, {place.lower()}')
    bar = lambda cls, style, text: f'<span class="ac-tr {cls}"><span class="ac-bar{edge}" style="{style}">{text}</span></span>'
    cells = (cell('bloei', bar('ac-t3', f'grid-column:{a}/{b + 1}', KLEUR[slug]))
             + cell('hoogte', bar('ac-t4 ac-p', f'width:{r["h"] / HMAX * 100:g}%', f'Tot {r["hoog"]}&nbsp;m'))
             + cell('winter', bar('ac-t3 ac-p', f'width:{r["winter"] / WMAX * 100:.4g}%', f'Tot −{r["winter"]}&nbsp;°C'))
             + cell('plek', bar('ac-t3', f'grid-column:{pa}/{pb + 1}', place)))
    return (f'<li><a class="ac-row" href="soort-{slug}.html" aria-label="{esc(label)}" style="--c:{c};--ct:{_on(c)};--c2:{_tint(c)}">'
            f'<span class="ac-ph"><img src="img/{slug}-sm.webp" alt="" loading="lazy" width="{s_["w"][0][0]}" height="900"></span>'
            f'<span class="ac-n">{name}</span>{cells}</a></li>')


def axis():
    tick = lambda cls, items: f'<span class="ac-tk {cls}">' + ''.join(f'<i>{t}</i>' for t in items) + '</span>'
    cols = [('bloei', 'bloei', 'Bloei en kleur', tick('ac-t3 ac-mid', MONTHS)),
            ('hoogte', 'hoogte', 'Hoogte, volgroeid', tick('ac-t4', [f'{k}&nbsp;m' for k in range(1, HMAX + 1)])),
            ('winter', 'winter', 'Winterhard', tick('ac-t3', [f'−{k}&nbsp;°C' for k in (10, 20, 30)])),
            ('plek', 'zon', 'Standplaats', tick('ac-t3 ac-mid', ['Schaduw', 'Halfschaduw', 'Zon']))]
    return ('<div class="ac-ax" aria-hidden="true">' + ''.join(
        f'<span class="ac-axc" data-v="{v}"><b>{soort._icon(k).replace("so-ic", "ac-ic")}{t}</b>{ticks}</span>' for v, k, t, ticks in cols) + '</div>')


def pick():
    # below 1280 px one chart at a time: four tiles in the language of the variety page's size tiles (real radio buttons)
    items = [('bloei', 'Bloei en kleur'), ('hoogte', 'Hoogte, volgroeid'), ('winter', 'Winterhard'), ('plek', 'Standplaats')]
    return ('<fieldset class="ac-pick"><legend class="ac-vh">Vergelijk op</legend><div>' + ''.join(
        f'<label><input type="radio" name="ac-view" value="{v}"{" checked" if k == 0 else ""}><span>{t}</span></label>' for k, (v, t) in enumerate(items))
        + '</div></fieldset>')


def prices():
    slots = list(zip(calc3.LOWS, calc3.TOPS))
    hd = '<div class="ap-hd" aria-hidden="true">' + ''.join(f'<span style="--k:{k + 1}">{a}–{b}<i>&nbsp;cm</i></span>' for k, (a, b) in enumerate(slots)) + '</div>'
    items = ''
    for r in ROWS:
        s_ = r['s']; slug = r['slug']; name = esc(s_['n'])
        cells = ''.join(
            f'<a class="ap-c" style="--k:{k + 1}" href="soort-{slug}.html?maat={a}-{b}" aria-label="{name}, {a}–{b} cm, {calc3.euro(s_["p"][k])} per plant">'
            f'<span>€&nbsp;</span>{calc3.euro(s_["p"][k])[2:]}</a>'
            for k, (a, b) in enumerate(slots) if s_['p'][k] is not None)
        items += (f'<li style="--c:{COLOUR[slug]}"><a class="ap-n" href="soort-{slug}.html"><i class="ap-dot{" ac-edge" if _lum(COLOUR[slug]) > .85 else ""}" aria-hidden="true"></i>'
                  f'<b>{name}</b><span>{s_["a"]} tot {s_["m"]}&nbsp;cm</span></a>{cells}</li>')
    return hd + f'<ul class="ap-list">{items}</ul>'


def shared():
    # what all seven share, once: the rows of the variety page (tools/soort.py info()), with the prices' own line first
    contact = f'<a {soort.WA}>WhatsApp</a> of bel {soort.TEL}'
    rows = [('Prijzen', 'Per plant, inclusief btw'), ('Met kluit', 'Gerooid vlak voor levering'), calc3.BEZORGEN, calc3.AFHALEN,
            ('Grotere maten', f'Boven {calc3.TOPS[-1]}&nbsp;cm op aanvraag: {contact}'),
            ('Substraat', 'Tuinturf-substraat, zak van 40&nbsp;L: ' + nb(calc3.euro(calc3.BAG)))]
    return '<dl class="ap-ken">' + ''.join(f'<div><dt>{a}</dt><dd>{b}</dd></div>' for a, b in rows) + '</dl>'


ARW = '<svg class="ac-arw" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>'
MAIN = ('<main id="main" tabindex="-1" class="acm">'
        '<section class="ac" aria-labelledby="h-ac" data-view="bloei"><div class="in">'
        '<div class="sd-field" aria-hidden="true"><span class="sd-fbg"></span><span class="wh-grain"></span></div>'
        '<div class="ac-hd"><h1 id="h-ac">Zeven soorten, naast elkaar.</h1>'
        '<p class="ac-lead">Vergelijk bloei, hoogte, winterhardheid en standplaats. Kies daarna uw soort.</p></div>'
        + pick() + '<div class="ac-cmp">' + axis() + '<ol class="ac-rows">' + ''.join(row(r) for r in ROWS) + '</ol></div>'
        '</div></section>'
        '<section class="ap" id="prijzen" aria-labelledby="h-ap"><div class="in"><div class="ap-grid">'
        '<div class="ap-tx"><h2 id="h-ap">Maten en prijzen.</h2>'
        '<p class="ap-lead">Hoogte bij levering, gemeten vanaf de kluit. Kies een maat om te bestellen.</p></div>'
        '<div class="ap-tb">' + prices() + '</div>' + shared() + '</div></div></section>'
        '<section class="az" aria-labelledby="h-az"><div class="in"><div class="az-row">'
        '<div><h2 id="h-az">Een haag of een groep?</h2><p>Reken uit hoeveel planten u nodig heeft.</p></div>'
        f'<a class="az-pill" href="index.html#haag">Aantal planten berekenen{ARW}</a></div></div></section>'
        '</main>')

JS = '''(function(){var s=document.querySelector('.ac');if(!s)return;
s.addEventListener('change',function(e){if(e.target.name==='ac-view')s.setAttribute('data-view',e.target.value)});
var c=s.querySelector('input[name="ac-view"]:checked');if(c)s.setAttribute('data-view',c.value)})();'''

TITLE = 'Assortiment: zeven rhododendrons vergelijken | Top Rhododendrons'
DESC = ('Vergelijk onze zeven rhododendrons op bloei, kleur, hoogte, winterhardheid en standplaats, met alle maten en prijzen. '
        'Rechtstreeks van de kwekerij, vers gerooid met kluit.')
head = re.sub(r'<title>[^<]*</title>', '<title>' + html.escape(TITLE) + '</title><meta name="description" content="' + esc(DESC) + '">', head, count=1)
css = (pathlib.Path(__file__).parent / 'assortiment_c.css').read_text()
head = head.replace('</head>', '<style id="assortiment-c-css">' + css + '</style></head>')
tail = tail.replace('</body>', '<script id="assortiment-c-js">' + JS + '</script></body>')
page = head + MAIN + tail
assert 'srcset' not in MAIN and 'veld-L2' not in MAIN
(D / OUT).write_text(page)
print(OUT, len(page))
