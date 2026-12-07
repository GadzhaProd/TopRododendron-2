# Mockup tool (not site code): assortiment.html, variant A «Prijslijst»: the catalogue page behind "Planten", "Bestellen"
# and "Alle maten en prijzen". The nursery's calm, complete price list: the seven varieties, each once, with its photo, its
# three key facts and every size with its price. Each size is a link to the variety page with that size chosen
# (soort-<slug>.html?maat=<min>-<max>; the variety page will read the parameter once the owner has chosen a variant).
#   from 1100 px: one ledger. The size classes stand once, as the column heads; a row per variety, so prices compare down a column
#   700–1099 px:  a row per variety: photo, name and facts on the left, its sizes as hairline rows on the right
#   phone:        photo, name and facts, then the sizes as hairline rows (one tap target per size)
# What holds for every variety stands once: "per plant, inclusief btw" in the head's line, the rest under "Goed om te weten.";
# the page closes with the calculator as its own step.
# Nothing here buys or calculates: the variety page does the buying, the homepage calculator the counting.
# Built from the finished index.html like the variety pages (tools/build_soorten.py): header, cart, phone menu and footer are
# kept, <main> is replaced, the homepage anchors become links, the calculator's style and script are dropped.
# Data: tools/calc3.py (sizes, prices, delivery, bag) and tools/soort.py (facts, icons). Styles: tools/assortiment_a.css.
# Usage: python3 tools/build_assortiment_a.py [dir]
import re, pathlib, sys, html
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
    # as in tools/build_soorten.py: the homepage anchors become links to the homepage, the logo goes home (markup only).
    # On this page the links to the catalogue ("Planten", "Bestellen") are real: they point here.
    parts = re.split(r'(<script\b.*?</script>)', t, flags=re.S)
    for k in range(0, len(parts), 2):
        for a in ['#waarom', '#kweker', '#hoe']:
            parts[k] = re.sub(r'href="' + a + r'"(?![^>]*data-page)', f'href="index.html{a}"', parts[k])
        parts[k] = re.sub(r'href="#assortiment"(?![^>]*data-page)', 'href="assortiment.html"', parts[k])   # the cart's "Bekijk de planten"
        parts[k] = parts[k].replace('<a href="/" data-home ', '<a href="index.html" ')
        # "Planten" is this page (marked as current, as groothandel.html does); "Bestellen" leads here too (finalize_main.py)
        parts[k] = re.sub(r'href="assortiment.html"([^>]*>Planten)', r'href="assortiment.html" aria-current="page"\1', parts[k])
    return ''.join(parts)


head, tail = links(head), links(tail)
assert (head + tail).count('href="assortiment.html"') >= 4 and (head + tail).count('aria-current="page"') == 3

nb = lambda t: t.replace(' ', '&nbsp;')
CHEV = '<svg class="pa-chev" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5"/></svg>'
TOP = calc3.TOPS[-1]     # 120 cm: above it the price is on request


def facts(slug):
    # the three key facts, once, with the variety page's own icons (tools/soort.py)
    bloei, hoog, breed, ps, groei, winter, over, pos = soort.V[slug]
    items = [('bloei', 'Bloeit ' + bloei.lower()), ('hoogte', f'Tot {hoog}&nbsp;m hoog'), ('winter', f'Winterhard tot −{winter}&nbsp;°C')]
    return '<ul class="pa-facts">' + ''.join('<li>' + soort._icon(k) + f'<span>{t}</span></li>' for k, t in items) + '</ul>'


def item(v):
    slug, name = v['slug'], html.escape(v['n']); url = f'soort-{slug}.html'
    pos = soort.V[slug][7]
    cells = ''
    for k, p in enumerate(v['p']):
        lo, hi = calc3.LOWS[k], calc3.TOPS[k]
        if p is None:   # not grown in this size: an empty place in the ledger, no row elsewhere
            cells += f'<li class="pa-no" style="--k:{k}" aria-hidden="true"><i></i></li>'
            continue
        cells += (f'<li style="--k:{k}"><a href="{url}?maat={lo}-{hi}"><span class="pa-m">{lo}–{hi}&nbsp;cm</span>'
                  f'<b>{nb(calc3.euro(p))}</b>{CHEV}</a></li>')
    if v['m'] > TOP:    # the large sizes: the variety's own range, the price on request (the variety page says how)
        cells += (f'<li class="pa-big" style="--k:5"><a href="{url}"><span class="pa-m">{TOP}–{v["m"]}&nbsp;cm</span>'
                  f'<em><span class="pa-tot">tot {v["m"]}&nbsp;cm</span><span class="pa-req">op aanvraag</span></em>{CHEV}</a></li>')
    else:
        cells += '<li class="pa-no" style="--k:5" aria-hidden="true"><i></i></li>'
    return (f'<li class="pa-it" style="--g:{calc3.GLOW[v["n"]]}">'
            f'<a class="pa-ph" href="{url}" tabindex="-1" aria-hidden="true"><img src="img/{slug}-2-sm.webp" alt="" width="672" height="900" '
            f'loading="lazy" decoding="async" style="object-position:{pos}"></a>'
            f'<div class="pa-id"><h2><a href="{url}">{name}</a></h2>' + facts(slug) + '</div>'
            f'<ul class="pa-sizes" aria-label="Maten en prijzen van {name}">{cells}</ul></li>')


# the substrate closes the list (owner, 4 Dec: it is also sold on its own; tools/build_substraat.py): the ledger's row with
# its photo and name, "Ook los te koop" over the name, and one price cell for the bag that spans the size columns on desktop
# (it is no size). The "Substraat" row of "Goed om te weten" now leads to its page and no longer repeats the price.
SUB = ('<li class="pa-it pa-sub" style="--g:#ece4cf">'
       '<a class="pa-ph" href="substraat.html" tabindex="-1" aria-hidden="true"><img src="img/tuinturf-sm.webp" alt="" width="900" height="900" '
       'loading="lazy" decoding="async" style="object-position:50% 70%"></a>'
       '<div class="pa-id"><p class="pa-kick">Ook los te koop</p><h2><a href="substraat.html">Tuinturf-substraat</a></h2>'
       '<p class="pa-sl">Voor het plantgat, 1&nbsp;zak per plant</p></div>'
       '<ul class="pa-sizes" aria-label="Prijs van Tuinturf-substraat"><li class="pa-one"><a href="substraat.html">'
       f'<span class="pa-m">Zak van 40&nbsp;liter</span><b>{nb(calc3.euro(calc3.BAG))}</b>{CHEV}</a></li></ul></li>')


# the head of the ledger (from 1100 px): the size classes once
COLS = ('<div class="pa-cols" aria-hidden="true"><span class="pa-cl">Hoogte bij levering</span>'
        + ''.join(f'<span style="--k:{k}">{lo}–{hi}&nbsp;cm</span>' for k, (lo, hi) in enumerate(zip(calc3.LOWS, calc3.TOPS)))
        + f'<span style="--k:5">Boven {TOP}&nbsp;cm</span></div>')
FIELD = '<div class="sd-field" aria-hidden="true"><span class="sd-fbg"></span><span class="wh-grain"></span></div>'
LIST = ('<section class="pa-list" aria-label="Prijslijst"><div class="in">' + FIELD + COLS
        + '<ul class="pa-rows">' + ''.join(item(v) for v in soort.SOORTEN) + SUB + '</ul></div></section>')

HEAD = ('<section class="pa-head" aria-labelledby="h-pa"><div class="in">'
        '<nav class="pa-crumb" aria-label="Kruimelpad"><a href="index.html">Home</a><span aria-hidden="true">›</span>'
        '<span aria-current="page">Assortiment</span></nav>'
        '<h1 id="h-pa">Alle soorten, maten en prijzen.</h1>'
        '<p class="pa-lead">Prijzen per plant, inclusief btw. Kies een maat om te bestellen.</p></div></section>')

# what holds for every variety, once (the rows of the variety page and of the calculator, tools/calc3.py).
# Owner, 29 Nov: the end of the page "lacks a step"; he took option 2 (reviewed on assortiment-info-1/-2.html, Fable agreed)
# with Fable's fixes: the facts under their heading with a lead, in columns as wide as the list; the calculator closes the
# page as its own step with a smaller heading; "Grotere maten" keeps only the action (the table already says "op aanvraag").
ROWS = [('Hoogte', 'Bij levering, gemeten vanaf de bovenkant van de kluit'),
        ('Vers', 'Gerooid vlak voor levering, met kluit'),
        calc3.BEZORGEN, calc3.AFHALEN,
        ('Substraat', '<a href="substraat.html">Tuinturf-substraat</a>, <span class="nb">1 zak per plant</span>'),
        ('Grotere maten', f'Stuur een <a {calc3.WA}>WhatsApp</a> of <span class="nb">bel {soort.TEL}</span>')]
INFO = ('<section class="pa-info" aria-labelledby="h-pi"><div class="in"><div class="pa-ih"><h2 id="h-pi">Goed om te weten.</h2>'
        '<p class="pa-il">Dit geldt voor alle soorten en maten.</p></div>'
        '<dl class="pa-ken">' + ''.join(f'<div><dt>{l}</dt><dd>{t}</dd></div>' for l, t in ROWS) + '</dl></div></section>')
# the closing step: two next steps side by side, each action under its own heading (owner, 29 Nov: the pill on the right
# read as foreign, and with it under the heading the right side was empty; option 1 of assortiment-close-1/-2.html): the
# calculator for a hedge or a group, and the wholesale page with a quiet text link (the hero's "Groothandel" link). No
# "Vanaf 25 planten" here: 25 plants is about one private hedge, next to the hedge calculator it would read as theirs.
ARROW = ('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" '
         'aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>')
CLOSE = ('<section class="pa-close" aria-label="Verder"><div class="in">'
         '<div class="pa-step"><h2>Een haag of een groep?</h2><p>Vul de maten in en zie hoeveel planten u nodig heeft.</p>'
         '<div class="pa-do"><a class="pa-pill" href="index.html#haag">Reken het aantal planten uit</a></div></div>'
         '<div class="pa-step"><h2>Hovenier of grootverbruiker?</h2><p>Een offerte per partij, binnen één werkdag.</p>'
         '<div class="pa-do"><a class="pa-go" href="groothandel.html"><span>Vraag een prijsopgave aan</span>' + ARROW + '</a></div></div>'
         '</div></section>')

MAIN = '<main id="main" tabindex="-1" class="pam">' + HEAD + LIST + INFO + CLOSE + '</main>'
assert 'srcset' not in MAIN and 'veld-L2' not in MAIN
TITLE = 'Assortiment: alle maten en prijzen | Top Rhododendrons'
DESC = ('De prijslijst van Top Rhododendrons: zeven soorten rhododendrons met alle maten en prijzen per plant, inclusief btw. '
        'Vers gerooid met kluit; bezorgen in Nederland of gratis afhalen in Wekerom.')
head = re.sub(r'<title>[^<]*</title>', '<title>' + html.escape(TITLE) + '</title><meta name="description" content="'
              + html.escape(DESC, quote=True) + '">', head, count=1)
# the variety page's icon strokes come from tools/soort.css (.so-ic), which this page does not load: the few rules are in our own sheet
head = head.replace('</head>', '<style id="assortiment-a-css">' + (D / 'tools' / 'assortiment_a.css').read_text() + '</style></head>')
page = head + MAIN + tail
(D / 'assortiment.html').write_text(page)
print('assortiment.html', len(page))
