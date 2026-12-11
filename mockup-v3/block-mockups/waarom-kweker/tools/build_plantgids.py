# Mockup tool (not site code): plantgids.html, the plant guide behind "Advies" in the header, the phone menu and the footer
# (owner, 5 Dec: "Да, делай Plantgids"; useful for buyers: planting, when and how to prune, taking off the spent flower
# trusses and why). The texts: tools/plantgids_texts.py, checked against open sources (docs/plantgids-bronnen.md) and the
# nursery's old site (rhododendrons/app/plantgids, components/faq-section.tsx), without its claims that the sources do not
# carry. The look: the calm sheet of the legal pages (tools/legal.css) with tools/plantgids.css: the contents beside the
# sheet from 1024 px, folded behind "Inhoud" on the phone; in a section's margin when it is due. One picture: "Het jaar
# rond", twelve months with a bar for each job, the month we are in marked by a small script.
# Built from the finished index.html like the legal pages: header, cart, phone menu and footer kept, <main> replaced.
# Usage: python3 tools/build_plantgids.py [dir]
import re, pathlib, sys, html
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import plantgids_texts as T
import soort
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
CSS = (D / 'tools' / 'legal.css').read_text() + (D / 'tools' / 'plantgids.css').read_text()
OWN = 'plantgids.html'
MONTHS = 'JFMAMJJASOND'


def links(t):
    # as on the legal pages: the homepage anchors lead to the homepage, the logo goes home; "Advies" is this page
    parts = re.split(r'(<script\b.*?</script>)', t, flags=re.S)
    for k in range(0, len(parts), 2):
        for a in ['#waarom', '#kweker', '#hoe']:
            parts[k] = re.sub(r'href="' + a + r'"(?![^>]*data-page)', f'href="index.html{a}"', parts[k])
        parts[k] = re.sub(r'href="#assortiment"(?![^>]*data-page)', 'href="assortiment.html"', parts[k])
        parts[k] = parts[k].replace('<a href="/" data-home ', '<a href="index.html" ')
        parts[k] = parts[k].replace(f'href="{OWN}"', f'href="{OWN}" aria-current="page"')
    return ''.join(parts)


def cal(rows):
    # the months on top (for the eye), then one row per job: its name, the bar (for the eye) and in words what the bar says
    cur = '<u hidden></u>'
    head = ('<li class="pg-mh" aria-hidden="true"><span class="pg-cl"></span><span class="pg-cb">' + cur
            + ''.join(f'<b style="grid-column:{m + 1}">{c}</b>' for m, c in enumerate(MONTHS)) + '</span></li>')
    body = ''
    for label, spans, words in rows:
        bars = ''.join(f'<i class="{"" if strong else "pg-lt"}" style="grid-column:{a}/{b + 1}"></i>' for a, b, strong in spans)
        body += (f'<li><span class="pg-cl">{label}</span><span class="pg-cb" aria-hidden="true">{cur}{bars}</span>'
                 f'<span class="pg-vh">: {words}</span></li>')
    return f'<ol class="pg-cal" aria-label="Het jaar rond">{head}{body}</ol>'


def table(cls, heads, rows):
    th = ''.join(f'<th scope="col">{h}</th>' for h in heads)
    tr = ''.join('<tr>' + ''.join(f'<td{"" if k == 0 else f" data-l=\"{html.escape(heads[k])}\""}>{c}</td>' for k, c in enumerate(r)) + '</tr>' for r in rows)
    return f'<div class="pg-tw"><table class="pg-t {cls}"><thead><tr>{th}</tr></thead><tbody>{tr}</tbody></table></div>'


def soorten():
    # the seven varieties side by side, from the variety pages' own facts (tools/soort.py), each name to its page
    rows = []
    for slug in soort.SLUGS:
        bloei, hoog, breed, ps, groei, winter = soort.V[slug][:6]
        rows.append([f'<a href="soort-{slug}.html">{html.escape(soort.BY[slug]["n"])}</a>', bloei,
                     f'<span class="pg-n">tot {hoog}&nbsp;m</span>', soort.PLACE[ps], f'<span class="pg-n">tot −{winter}&nbsp;°C</span>'])
    return table('pg-st', ['Soort', 'Bloei', 'Hoogte, volgroeid', 'Standplaats', 'Winterhard'], rows)


def block(b):
    kind = b[0]
    if kind == 'p':
        return f'<p>{b[1]}</p>'
    if kind == 'sub':
        return f'<p class="pg-sub">{b[1]}</p>'
    if kind == 'ul':
        return '<ul>' + ''.join(f'<li>{x}</li>' for x in b[1]) + '</ul>'
    if kind == 'steps':
        return '<ol class="pg-steps">' + ''.join(f'<li>{x}</li>' for x in b[1]) + '</ol>'
    if kind == 'note':
        return f'<p class="pg-note">{b[1]}</p>'
    if kind == 'cal':
        return cal(T.CAL) + '<p class="pg-key"><span>Het beste moment</span><span class="pg-lt">Kan ook</span></p>'
    if kind == 'table':
        return table(b[1], b[2], b[3])
    if kind == 'soorten':
        return soorten()
    if kind == 'fig':   # a photo of ours in the house card (the facts card's moss-and-sand field, its grain), upright 3:4: beside the
                        # text where the column is wide enough, else under it
        _, name, alt, cap = b
        return (f'<figure class="pg-fig"><img src="img/{name}-lg.webp" srcset="img/{name}-sm.webp 576w, img/{name}-lg.webp 864w" '
                f'sizes="(min-width:1024px) 340px, 92vw" width="864" height="1152" alt="{html.escape(alt, quote=True)}" loading="lazy">'
                f'<figcaption>{cap}</figcaption><span class="wh-grain" aria-hidden="true"></span></figure>')
    raise ValueError(kind)


toc = ''.join(f'<li><a href="#{a}">{t}</a></li>' for a, t, _, _ in T.SECTIONS)
body = ''.join(
    f'<section class="lg-art" id="{a}" aria-labelledby="h-{a}"><h2 id="h-{a}"><span class="lg-an">{when}</span>'
    f'<span class="lg-at">{t}</span></h2><div class="lg-ab">{"".join(block(b) for b in bs)}</div></section>'
    for a, t, when, bs in T.SECTIONS)
MAIN = ('<main id="main" tabindex="-1" class="lg pg">'
        '<section class="lg-head" aria-labelledby="h-lg"><div class="in">'
        '<nav class="lg-crumb" aria-label="Kruimelpad"><a href="index.html">Home</a><span aria-hidden="true">›</span><span aria-current="page">Plantgids</span></nav>'
        f'<h1 id="h-lg">Plantgids.</h1><p class="lg-lead">{T.LEAD}</p></div></section>'
        '<section class="lg-body" aria-label="Tekst"><div class="in lg-grid">'
        f'<details class="lg-toc" open><summary>Inhoud</summary><ol>{toc}</ol></details>'
        f'<article class="lg-doc">{body}<div class="pg-end"><p>{T.END}</p></div></article>'
        '</div></section></main>')
head = re.sub(r'<title>[^<]*</title>', '<title>' + html.escape(T.TITLE) + '</title><meta name="description" content="'
              + html.escape(T.DESC, quote=True) + '">', head0, count=1)
head = head.replace('</head>', '<style id="plantgids-css">' + CSS + '</style></head>', 1)
# the contents fold on the phone and stay open beside the sheet from 1024 px (as on the legal pages); the month we are in
# gets its pale cell in every row of "Het jaar rond", and its letter is set in moss
JS = ('<script id="plantgids-js">(function(){var d=document.querySelector(".lg-toc");if(d){var mq=matchMedia("(min-width:1024px)");'
      'function set(){d.open=mq.matches}set();mq.addEventListener("change",set);'
      'd.addEventListener("click",function(e){if(e.target.closest("a")&&!mq.matches)d.open=false});' + SPY + '}'
      'var m=new Date().getMonth()+1;document.querySelectorAll(".pg-cb > u").forEach(function(u){u.style.gridColumn=m;u.hidden=false});'
      'var b=document.querySelectorAll(".pg-mh b")[m-1];if(b)b.className="pg-now"})();</script>')
t = links(head + MAIN + tail0.replace('</body>', JS + '</body>', 1))
assert t.count('name="description"') == 1 and t.count('aria-current="page"') >= 2
(D / OWN).write_text(t)
print(OWN, len(t))
