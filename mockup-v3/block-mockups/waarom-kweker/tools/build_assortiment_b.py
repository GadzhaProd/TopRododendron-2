# Mockup tool (not site code): assortiment-b.html, variant B of the catalogue page "Assortiment" («Galerij met maten»).
# A photo-led gallery of the seven varieties in the homepage's card language, on its soft gradient field, larger: a big
# photo, the name, the bloom colour and months, then every size with its price as a quiet chip. A chip opens the variety
# page with that size chosen (soort-<slug>.html?maat=<min>-<max>; the variety page will read it later), the card itself
# opens the variety page. The shared facts stand once, as one line under the heading. The grid closes with the way to the
# homepage calculator, so no cell is empty.
# Built from the finished index.html like the variety pages (tools/build_soorten.py): the header, the cart, the phone menu
# and the footer are kept, <main> is replaced, the homepage anchors become links, the calculator's style and script go.
# Data: prices and size slots from tools/calc3.py, bloom months and the photo focus from tools/soort.py; the colour words
# are those of the variety texts in tools/soort.py (V, "Over"). No new facts.
# Usage: python3 tools/build_assortiment_b.py [dir]
import re, pathlib, sys, html
T = pathlib.Path(__file__).parent
sys.path.insert(0, str(T))
import calc3, soort
D = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '.')
OUT = 'assortiment-b.html'
s = (D / 'index.html').read_text()
i = s.index('<main id="main"'); j = s.index('</main>') + len('</main>')
head, tail = s[:i], s[j:]
head, n1 = re.subn(r'<style id="calc3-css">.*?</style>', '', head, count=1, flags=re.S)
tail, n2 = re.subn(r'<script id="calc3-js">.*?</script>', '', tail, count=1, flags=re.S)
assert n1 == 1 and n2 == 1
assert head.count('</head>') == 1 and tail.count('</body>') == 1 and 'name="description"' not in head


def links(t):
    # as links() in tools/build_soorten.py: the homepage anchors become links to the homepage, the logo goes home; and
    # the links to the catalogue ("Planten", "Bestellen") open this page (only in the markup, not in the scripts)
    parts = re.split(r'(<script\b.*?</script>)', t, flags=re.S)
    for k in range(0, len(parts), 2):
        for a in ['#waarom', '#kweker', '#assortiment', '#hoe']:
            parts[k] = re.sub(r'href="' + a + r'"(?![^>]*data-page)', f'href="index.html{a}"', parts[k])
        parts[k] = parts[k].replace('<a href="/" data-home ', '<a href="index.html" ')
        parts[k] = parts[k].replace('href="/assortiment" data-page="Assortiment"', f'href="{OUT}"')
    return ''.join(parts)


head, tail = links(head), links(tail)

TITLE = 'Assortiment: zeven rhododendrons, alle maten en prijzen | Top Rhododendrons'
DESC = ('Zeven soorten rhododendrons uit eigen kweek, met alle maten en prijzen per plant. Vers gerooid met kluit; '
        'bezorgen in Nederland of gratis afhalen in Wekerom.')
# the bloom colour in a few words, taken from the variety texts (tools/soort.py, V[slug][6])
KLEUR = {'nova-zembla': 'Helderrood', 'catawbiense-grandiflorum': 'Lila-roze', 'cunninghams-white': 'Wit met een lichtroze tint',
         'catawbiense-boursault': 'Paars-lavendel', 'roseum-elegans': 'Warmroze tot lavendelroze', 'ponticum': 'Violetpaars',
         'ponticum-roseum': 'Roze tot lichtpaars'}
for slug, k in KLEUR.items():   # every colour word really stands in the variety's own text
    assert all(w.lower() in soort.V[slug][6].lower() for w in re.split(r' tot | met een |-', k) if w.lower() not in ('tint',)), (slug, k)
NB = '&nbsp;'


def eur(x):
    return calc3.euro(x).replace(' ', NB)


def card(v, first):
    slug, name = v['slug'], html.escape(v['n'])
    bloei, pos = soort.V[slug][0], soort.V[slug][7]
    slots = [k for k, p in enumerate(v['p']) if p is not None]
    chips = ''.join(
        f'<li><a class="ab-chip" href="soort-{slug}.html?maat={calc3.LOWS[k]}-{calc3.TOPS[k]}" '
        f'aria-label="{name}, {calc3.LOWS[k]} tot {calc3.TOPS[k]} cm, {html.escape(calc3.euro(v["p"][k]))}">'
        f'<b>{calc3.LOWS[k]}–{calc3.TOPS[k]}{NB}cm</b><em>{eur(v["p"][k])}</em></a></li>' for k in slots)
    load = ' fetchpriority="high"' if first else ' loading="lazy"'
    return (f'<article class="ab-card"><div class="ab-ph"><img src="img/{slug}-2-sm.webp" alt="{name}, bloeiende struik" '
            f'style="object-position:{pos}"{load}></div>'
            f'<h2 class="ab-n"><a href="soort-{slug}.html">{name}</a></h2>'
            f'<p class="ab-b"><i style="background:{calc3.GLOW[v["n"]]}" aria-hidden="true"></i>{KLEUR[slug]} · bloeit {bloei.lower()}</p>'
            f'<ul class="ab-sizes" data-n="{len(slots)}" aria-label="Maten en prijzen van {name}">{chips}</ul></article>')


ARW = '<svg class="ab-arw" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>'
FACTS = ['Prijzen per plant, incl.' + NB + 'btw', 'Vers gerooid, met kluit', 'Bezorgen in Nederland €' + NB + '75 per bestelling',
         'Afhalen in Wekerom gratis', f'Groter dan {calc3.TOPS[-1]}{NB}cm op aanvraag']
HELP = ('<aside class="ab-help" aria-labelledby="ab-hh"><div class="ab-ph"><img src="img/hero-field.jpg" alt="Het veld met bloeiende rhododendrons" loading="lazy"></div>'
        '<h2 id="ab-hh" class="ab-n">Een haag of een groep? Reken het aantal uit.</h2>'
        '<p class="ab-b">U vult de maten in en ziet hoeveel planten u nodig heeft.</p>'
        f'<p class="ab-act"><a class="ab-pill" href="index.html#haag">Aantal planten berekenen{ARW}</a>'
        '<a class="ab-link" href="groothandel.html">Hovenier? Vraag een prijsopgave aan</a></p></aside>')
MAIN = ('<main id="main" tabindex="-1" class="abm"><section class="ab" aria-labelledby="ab-h"><div class="in">'
        '<div class="sd-field" aria-hidden="true"><span class="sd-fbg"></span><span class="wh-grain"></span></div>'
        '<div class="ab-head"><nav class="ab-crumb" aria-label="Kruimelpad"><a href="index.html">Home</a><span aria-hidden="true">/</span><span aria-current="page">Assortiment</span></nav>'
        '<h1 id="ab-h">Zeven soorten, alle maten en prijzen.</h1>'
        '<p class="ab-lead">Kies een soort, of meteen de maat die u zoekt.</p>'
        '<ul class="ab-facts">' + ''.join(f'<li>{f}</li>' for f in FACTS) + '</ul></div>'
        '<div class="ab-grid">' + ''.join(card(v, k < 2) for k, v in enumerate(soort.SOORTEN)) + HELP + '</div>'
        '</div></section></main>')

head = re.sub(r'<title>[^<]*</title>', '<title>' + html.escape(TITLE) + '</title><meta name="description" content="' + html.escape(DESC, quote=True) + '">', head, count=1)
head = head.replace('</head>', '<style id="assortiment-b-css">' + (T / 'assortiment_b.css').read_text() + '</style></head>')
page = head + MAIN + tail
assert 'srcset' not in MAIN and 'veld-L2' not in page
(D / OUT).write_text(page)
print(OUT, len(page))
