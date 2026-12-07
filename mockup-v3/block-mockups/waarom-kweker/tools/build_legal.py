# Mockup tool (not site code): the two legal pages, voorwaarden.html (Algemene voorwaarden) and privacy.html
# (Privacyverklaring) (owner, 3 Dec: "делай обе страницы"). The checkout, the wholesale form and every footer link here
# (finalize_main.py, build_groothandel.py, build_bestellen_a.py); "bedenktijd" leads to voorwaarden.html#bedenktijd
# ("Annuleren en bedenktijd"; the footer's "Koop ongedaan maken" leads to annuleren.html, tools/build_annuleren.py).
# The look follows the guarantee page's terms (tools/garantie4.css): one calm sheet, "Artikel n" in the margin, the title
# and the text in one reading column. From 1024 px the contents stay beside the sheet; on the phone they fold behind
# "Inhoud". The texts: tools/legal_texts.py. Styles: tools/legal.css.
# Built from the finished index.html like assortiment.html: header, cart, phone menu and footer kept, <main> replaced.
# Usage: python3 tools/build_legal.py [dir]
import re, pathlib, sys, html
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import legal_texts as L
D = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '.')
# the contents mark the section being read (the one whose top has passed 30 % of the screen; at the very end the last
# one in view), as a light paper pill in the card (tools/legal.css, .lg-toc a.on)
SPY = "var ls=[].slice.call(document.querySelectorAll('.lg-toc a')),ss=ls.map(function(a){return document.getElementById(a.getAttribute('href').slice(1))}),tk=0;function spy(){tk=0;var y=innerHeight*.3,k=0;ss.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<=y)k=i});if(innerHeight+scrollY>=document.documentElement.scrollHeight-2){for(var i=ss.length-1;i>=0;i--){if(ss[i]&&ss[i].getBoundingClientRect().top<innerHeight){k=Math.max(k,i);break}}}ls.forEach(function(a,i){a.classList.toggle('on',i===k);if(i===k)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}addEventListener('scroll',function(){if(!tk){tk=1;requestAnimationFrame(spy)}},{passive:true});addEventListener('resize',spy);spy();"
s = (D / 'index.html').read_text()
i = s.index('<main id="main"'); j = s.index('</main>') + len('</main>')
head0, tail0 = s[:i], s[j:]
head0, n1 = re.subn(r'<style id="calc3-css">.*?</style>', '', head0, count=1, flags=re.S)
tail0, n2 = re.subn(r'<script id="calc3-js">.*?</script>', '', tail0, count=1, flags=re.S)
head0 = re.sub(r'<meta name="description" content="[^"]*">', '', head0, count=1)   # the homepage's own description (finalize_main.py) is not this page's
assert n1 == 1 and n2 == 1 and 'name="description"' not in head0
CSS = (D / 'tools' / 'legal.css').read_text()


def links(t, own):
    # as in tools/build_assortiment_a.py: the homepage anchors become links to the homepage, the logo goes home; this page's
    # own footer link is marked as the current page
    parts = re.split(r'(<script\b.*?</script>)', t, flags=re.S)
    for k in range(0, len(parts), 2):
        for a in ['#waarom', '#kweker', '#hoe']:
            parts[k] = re.sub(r'href="' + a + r'"(?![^>]*data-page)', f'href="index.html{a}"', parts[k])
        parts[k] = re.sub(r'href="#assortiment"(?![^>]*data-page)', 'href="assortiment.html"', parts[k])
        parts[k] = parts[k].replace('<a href="/" data-home ', '<a href="index.html" ')
        parts[k] = parts[k].replace(f'href="{own}"', f'href="{own}" aria-current="page"')
    return ''.join(parts)


def block(b):
    if isinstance(b, list):
        return '<ul>' + ''.join(f'<li>{x}</li>' for x in b) + '</ul>'
    return f'<p>{b}</p>'


def page(own, crumb, h1, lead, arts, label, extra='', title='', desc=''):
    toc = ''.join(f'<li><a href="#{a}">{t}</a></li>' for a, t, _ in arts)
    body = ''.join(
        f'<section class="lg-art" id="{a}" aria-labelledby="h-{a}"><h2 id="h-{a}"><span class="lg-an">{(label + " ") if label else ""}{n}</span>'
        f'<span class="lg-at">{t}</span></h2><div class="lg-ab">{"".join(block(b) for b in bs)}</div></section>'
        for n, (a, t, bs) in enumerate(arts, 1))
    main = ('<main id="main" tabindex="-1" class="lg">'
            '<section class="lg-head" aria-labelledby="h-lg"><div class="in">'
            f'<nav class="lg-crumb" aria-label="Kruimelpad"><a href="index.html">Home</a><span aria-hidden="true">›</span><span aria-current="page">{crumb}</span></nav>'
            f'<h1 id="h-lg">{h1}</h1><p class="lg-lead">{lead}</p>'
            f'<p class="lg-ver">Versie {L.VERSION} · concept</p></div></section>'
            '<section class="lg-body" aria-label="Tekst"><div class="in lg-grid">'
            f'<details class="lg-toc" open><summary>Inhoud</summary><ol>{toc}</ol></details>'
            f'<article class="lg-doc">{body}{extra}'
            f'<p class="lg-foot">Top Rhododendrons · Esserbroekweg 2, 6731 DB Otterlo · KvK 82480273 · versie {L.VERSION}</p></article>'
            '</div></section></main>')
    head = re.sub(r'<title>[^<]*</title>', '<title>' + html.escape(title) + '</title><meta name="description" content="'
                  + html.escape(desc, quote=True) + '">', head0, count=1)
    head = head.replace('</head>', '<style id="legal-css">' + CSS + '</style></head>', 1)
    # the contents fold on the phone, open beside the sheet from 1024 px (no script needed for the rest)
    js = ('<script id="legal-js">(function(){var d=document.querySelector(".lg-toc");if(!d)return;var mq=matchMedia("(min-width:1024px)");'
          'function set(){d.open=mq.matches}set();mq.addEventListener("change",set);'
          'd.addEventListener("click",function(e){if(e.target.closest("a")&&!mq.matches)d.open=false});' + SPY + '})();</script>')
    t = links(head + main + tail0.replace('</body>', js + '</body>', 1), own)
    assert t.count('name="description"') == 1 and 'srcset' not in main
    (D / own).write_text(t)
    print(own, len(t))


FORM = ('<section class="lg-art lg-form" id="modelformulier" aria-labelledby="h-mf"><h2 id="h-mf"><span class="lg-an">Bijlage</span>'
        '<span class="lg-at">Modelformulier voor herroeping</span></h2><div class="lg-ab">'
        '<p>Dit formulier alleen invullen en terugsturen als u de overeenkomst wilt herroepen.</p>'
        '<div class="lg-mf">' + ''.join(f'<p>{x}</p>' for x in L.MODELFORMULIER) + '<p class="lg-mfn">(*) Doorhalen wat niet van toepassing is.</p></div>'
        '</div></section>')

page('voorwaarden.html', 'Algemene voorwaarden', 'Algemene voorwaarden.',
     'De afspraken als u bij ons bestelt: bestellen, betalen, bezorgen of afhalen, annuleren en garantie.',
     L.VOORWAARDEN, 'Artikel', FORM,
     'Algemene voorwaarden | Top Rhododendrons',
     'De algemene voorwaarden van Top Rhododendrons: prijzen, betalen, bezorgen of afhalen, annuleren, bedenktijd en de aangroeigarantie.')
page('privacy.html', 'Privacyverklaring', 'Privacyverklaring.',
     'Welke gegevens wij van u gebruiken, waarvoor en hoe lang. Zonder kleine lettertjes.',
     L.PRIVACY, '', '',
     'Privacyverklaring | Top Rhododendrons',
     'Hoe Top Rhododendrons met uw gegevens omgaat: welke gegevens, waarvoor, hoe lang, met wie, en uw rechten.')
