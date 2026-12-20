# Mockup tool (not site code): two other designs for the step scale above the phone's checkout steps (owner, 2 Dec, after
# the 21st.dev step indicators: "Сделай оба"). Reads the built bestellen.html (tools/build_bestellen_a.py) and swaps only
# the scale's markup and its style; ideas only, our code:
#   bestellen-prog-a.html  А · Названия: the five segments across the whole width, a short name under each (Waar,
#                          Wanneer, Gegevens, Betalen, Overzicht); done and current dark, the coming ones pale; "Terug" in
#                          its own row above (the idea of 21st.dev 29801 "Progress Bar Stepper" by sean0205)
#   bestellen-prog-b.html  Б · Точки: five small dots beside "Terug", the current one drawn out into a short pill, the done
#                          ones dark (the idea of 21st.dev 17921 "Reshaped Progress indicator" and 20 "Progress Indicator")
# and the review pages bestellen-prog-review-<k>.html (now, a, b) with a switch at the bottom, the sample order in the
# cart, "Bezorgen" with the sample address filled, opening on the second step so the scale shows its states; the entry
# page bestellen-prog-review.html. No numbers on the scale (owner); the step number is read out to screen readers only.
# Frozen (owner, 2 Dec): the dots were chosen; the checkout's own scale is now "2 + 4" of tools/build_bestellen_dots.py.
# Usage: python3 tools/build_bestellen_prog.py [dir]
import pathlib, re, sys
D = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '.')
s = (D / 'bestellen.html').read_text()
OLD = '<div class="bs-prog" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>'
assert s.count(OLD) == 1
NAMES = ['Waar', 'Wanneer', 'Gegevens', 'Betalen', 'Overzicht']

A_HTML = ('<div class="bs-prog pa" aria-hidden="true">' + ''.join(f'<span><em></em><b>{n}</b></span>' for n in NAMES) + '</div>')
A_CSS = '''
/* А · Названия: the scale across the width with a short name under each segment; "Terug" in its own row above */
@media (max-width:1023px){
  .bs-wiz{flex-wrap:wrap;row-gap:2px}
  .bs-prog.pa{order:2;flex-basis:100%;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));column-gap:6px}
  .pa span{display:flex;flex-direction:column;gap:7px;min-width:0}
  .pa em{display:block;height:4px;border-radius:2px;background:rgba(63,74,55,.2);transition:background .3s}
  .pa b{font-size:12px;line-height:1.2;font-weight:500;color:#8c8a82;white-space:nowrap;overflow:hidden;text-overflow:clip}
  ''' + '\n  '.join(f'.bsm[data-cur="{c}"] .pa span:nth-child(-n+{c}) em{{background:#3f4a37}} '
                     f'.bsm[data-cur="{c}"] .pa span:nth-child(-n+{c}) b{{color:var(--bs-3)}} '
                     f'.bsm[data-cur="{c}"] .pa span:nth-child({c}) b{{color:var(--color-fg);font-weight:600}}' for c in range(1, 6)) + '''
  .bsm[data-cur="1"] .bs-wiz .bs-back{display:none}
}
@media (max-width:359px){ .pa b{font-size:11px;letter-spacing:-.01em} .bs-prog.pa{column-gap:4px} }
'''

B_HTML = '<div class="bs-prog pb" aria-hidden="true">' + '<em></em>' * 5 + '</div>'
B_CSS = '''
/* Б · Точки: five small dots, the current one drawn out into a short pill, the done ones dark */
@media (max-width:1023px){
  .bs-prog.pb{display:flex;align-items:center;gap:7px}
  .pb em{display:block;width:7px;height:7px;border-radius:4px;background:rgba(63,74,55,.24);transition:width .3s,background .3s}
  ''' + '\n  '.join(f'.bsm[data-cur="{c}"] .pb em:nth-child(-n+{c}){{background:#3f4a37}} .bsm[data-cur="{c}"] .pb em:nth-child({c}){{width:24px}}'
                     for c in range(1, 6)) + '''
}
@media (prefers-reduced-motion:reduce){ .pb em{transition:none} }
'''

VARS = {'a': (A_HTML, A_CSS), 'b': (B_HTML, B_CSS)}
for k, (h, css) in VARS.items():
    t = s.replace(OLD, h, 1).replace('</head>', '<style id="bestellen-prog-css">' + css + '</style></head>', 1)
    assert t.count('href="bestellen.html"') == 1
    t = t.replace('href="bestellen.html"', f'href="bestellen-prog-{k}.html"')
    (D / f'bestellen-prog-{k}.html').write_text(t)
    print(f'bestellen-prog-{k}.html', len(t))

# ---------- the review pages: a switch, the sample order and address, opening on the second step ----------
V = {'now': (D / 'bestellen.html', 'Сейчас'), 'a': (D / 'bestellen-prog-a.html', 'А · Названия'), 'b': (D / 'bestellen-prog-b.html', 'Б · Точки')}
SEED = ('<script id="rv-seed">try{var c=JSON.parse(sessionStorage.getItem("tb-cart")||"null");'
        'if(!c||!c.lines||!c.lines.length){sessionStorage.setItem("tb-cart",JSON.stringify({lines:['
        '{name:"Catawbiense Boursault",size:"40–50 cm",qty:1,price:19.5},'
        '{name:"Nova Zembla",size:"60–80 cm",qty:18,price:31.5}],bags:0,bagPrice:0}))}'
        'if(!sessionStorage.getItem("tb-bestel"))sessionStorage.setItem("tb-bestel",JSON.stringify({wijze:"bezorgen",postcode:"6731 DB",'
        'huisnr:"2",toev:"",straat:"Esserbroekweg",plaats:"Otterlo",betalen:"ideal"}));'
        'if(!location.hash)history.replaceState(null,"",location.pathname+location.search+"#stap-2")}catch(e){}</script>')
CSS = ('<style id="rv-css">'
       '.rvb{position:fixed;left:50%;bottom:calc(14px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:60;'
       'display:flex;gap:4px;padding:4px;border-radius:999px;background:rgba(32,38,28,.92);box-shadow:0 8px 24px rgba(20,20,19,.22);'
       'font:600 14px/1 Manrope,system-ui,sans-serif}'
       '.rvb a{display:flex;align-items:center;min-height:44px;padding:0 clamp(10px,3vw,18px);border-radius:999px;color:#e9ecdf;text-decoration:none;white-space:nowrap}'
       '.rvb a[aria-current="page"]{background:#e4ead7;color:#20261c}'
       '.rvb a:focus-visible{outline:2px solid #e4ead7;outline-offset:2px}'
       'body{padding-bottom:84px}'
       '.rv-note{position:fixed;left:50%;bottom:calc(76px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:61;'
       'max-width:calc(100vw - 32px);padding:12px 16px;border-radius:14px;background:#20261c;color:#f1efe8;font:500 14px/1.4 Manrope,system-ui,sans-serif;'
       'opacity:0;pointer-events:none;transition:opacity .2s}'
       '.rv-note.on{opacity:1}'
       '@media (prefers-reduced-motion:reduce){.rv-note{transition:none}}'
       '</style>')
OUT = re.compile(r'<a\b([^>]*?)href="((?:index|assortiment|groothandel|garantie|soort-[a-z-]+)\.html[^"]*)"')
JS = ('<script id="rv-js">(function(){var n;document.addEventListener("click",function(e){var a=e.target.closest("a[data-rv-out]");if(!a)return;'
      'e.preventDefault();e.stopPropagation();if(!n){n=document.createElement("div");n.className="rv-note";n.setAttribute("role","status");document.body.appendChild(n)}'
      'n.textContent="В этой ссылке только оформление заказа. Остальные страницы — в основном макете.";n.classList.add("on");'
      'clearTimeout(n._t);n._t=setTimeout(function(){n.classList.remove("on")},2600)},true)})();</script>')


def bar(cur):
    return ('<nav class="rvb" aria-label="Варианты шкалы шагов">'
            + ''.join(f'<a href="bestellen-prog-review-{k}.html"' + (' aria-current="page"' if k == cur else '') + f'>{V[k][1]}</a>'
                      for k in V) + '</nav>')


for k, (src, _) in V.items():
    t = src.read_text()
    own = src.name
    assert t.count(f'href="{own}"') == 1, own
    t = t.replace(f'href="{own}"', f'href="bestellen-prog-review-{k}.html"')
    head, body = t.split('</head>', 1)
    head = head.replace('<head>', '<head>' + SEED, 1) if '<head>' in head else head + SEED
    body = OUT.sub(lambda m: f'<a{m.group(1)}data-rv-out href="{m.group(2)}"', body)
    body = body.replace('</body>', bar(k) + JS + '</body>', 1)
    page = head + CSS + '</head>' + body
    (D / f'bestellen-prog-review-{k}.html').write_text(page)
    print(f'bestellen-prog-review-{k}.html', len(page))

CARDS = [('now', 'Сейчас', 'Пять полосок.', 'Пять коротких полосок справа от «Terug», пройденные и текущая тёмные.'),
         ('a', 'А · Названия', 'Полоски с названиями.', 'Полоски во всю ширину, под каждой короткое название шага: видно, что впереди. «Terug» строкой выше.'),
         ('b', 'Б · Точки', 'Точки.', 'Пять маленьких точек справа от «Terug», текущая вытянута в короткую пилюлю. Самый тихий вариант.')]
ENTRY = '''<title>Шкала шагов · варианты</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&family=Newsreader:opsz,wght@6..72,500&display=swap">
<style>
/* layout: a short head, then the three designs side by side (one column on the phone), each a phone crop and one button */
:root{--bg:#f1efea;--card:#fbfaf7;--ink:#141413;--ink2:#45443f;--soft:#5f5e58;--line:rgba(63,74,55,.18);--moss:#3f4a37;
  --pill:radial-gradient(ellipse 46% 160% at 6% 50%,#b3c39b 0%,transparent 72%),radial-gradient(ellipse 50% 170% at 98% 50%,#e6dcb0 0%,transparent 72%),#d3ddc2;--pill-ink:#2f3829;
  --serif:Newsreader,Georgia,"Times New Roman",serif;--sans:Manrope,system-ui,-apple-system,"Segoe UI",sans-serif}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#1b1e19;--card:#242822;--ink:#f1efe8;--ink2:#d6d4cc;--soft:#b3b1a8;--line:rgba(233,232,226,.16);--moss:#c8d3b6;color-scheme:dark}}
:root[data-theme="dark"]{--bg:#1b1e19;--card:#242822;--ink:#f1efe8;--ink2:#d6d4cc;--soft:#b3b1a8;--line:rgba(233,232,226,.16);--moss:#c8d3b6;color-scheme:dark}
*{box-sizing:border-box}
body{background:var(--bg);color:var(--ink);font:16px/1.55 var(--sans)}
.wrap{max-width:1240px;margin:0 auto;padding-block:40px 64px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}
h1{margin:0;font:500 clamp(30px,4vw,44px)/1.1 var(--serif);letter-spacing:-.015em;text-wrap:balance}
.lead{margin:12px 0 0;max-width:38em;color:var(--ink2)}
.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin-top:32px}
@media (max-width:900px){.grid{grid-template-columns:minmax(0,1fr);max-width:460px}}
.card{display:flex;flex-direction:column;min-width:0;background:var(--card);border:1px solid var(--line);border-radius:22px;overflow:hidden}
.shot{display:block;aspect-ratio:420/300;overflow:hidden;border-bottom:1px solid var(--line);background:#e6e8e2}
.shot img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 0}
.body{display:flex;flex-direction:column;gap:10px;padding:20px 20px 22px;flex:1}
.tag{font-size:14px;font-weight:600;color:var(--moss)}
h2{margin:0;font:500 24px/1.2 var(--serif);text-wrap:balance}
.body p{margin:0;color:var(--ink2);font-size:15px}
.open{margin-top:auto;padding-top:8px}
.open a{display:inline-flex;align-items:center;min-height:48px;padding:0 22px;border-radius:999px;background:var(--pill);color:var(--pill-ink);font-weight:600;text-decoration:none;box-shadow:inset 0 0 0 1px rgba(63,74,55,.28)}
.open a:focus-visible{outline:2px solid var(--moss);outline-offset:3px}
.note{margin-top:28px;font-size:14px;color:var(--soft);max-width:44em}
</style>
<main class="wrap">
<h1>Шкала шагов: три вида</h1>
<p class="lead">Оформление на телефоне, второй шаг. Пример заказа и адрес уже заполнены. Нажимайте «Verder» и «Terug», чтобы увидеть шкалу на других шагах; внизу экрана переключатель.</p>
<div class="grid">
''' + ''.join(f'''  <article class="card">
    <a class="shot" href="bestellen-prog-review-{k}.html" tabindex="-1" aria-hidden="true"><img src="img/review/prog-{k}.jpg" alt="" width="420" height="300"></a>
    <div class="body">
      <span class="tag">{tag}</span>
      <h2>{h}</h2>
      <p>{p}</p>
      <p class="open"><a href="bestellen-prog-review-{k}.html">Открыть</a></p>
    </div>
  </article>
''' for k, tag, h, p in CARDS) + '''</div>
<p class="note">Это макет: ничего не отправляется и не оплачивается. На компьютере шкалы нет: там все шаги на одной странице.</p>
</main>
'''
if all((D / 'img' / 'review' / f'prog-{k}.jpg').exists() for k in V):
    (D / 'bestellen-prog-review.html').write_text(ENTRY)
    print('bestellen-prog-review.html', len(ENTRY))
else:
    print('thumbnails missing: img/review/prog-*.jpg (run the screenshot step, then this script again)')
