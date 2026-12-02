# Mockup tool (not site code): the dots scale (design Б of tools/build_bestellen_prog.py, chosen by Fable's independent
# check, 2 Dec) in five colourings, for the owner ("сильно тёмный … простенько выглядит. Сделай пару вариантов"). Reads the
# built bestellen.html and swaps only the scale's markup and style; all five keep Fable's refinement (dots 8 px, the coming
# ones clearly visible) and differ in colour only:
#   m · Мох      the dark moss of the site's text and choices (Fable's version)
#   k · Кнопка   the current step drawn as a small piece of the "Verder" pill (its sage-to-cream glow and hairline), the
#                done steps sage, the coming ones pale
#   s · Шалфей   all in sage: a mid sage-green pill, light sage done, warm grey coming; no dark at all
#   r · Кольца   the coming steps as thin rings, the done ones filled sage, the current one a sage-to-cream pill
#   z · Роза     a dusty rhododendron rose for the current step and the done ones, on the green page
# Writes bestellen-dots-<k>.html and the review pages bestellen-dots-review-<k>.html (a switch at the bottom, the sample
# order and address, opening on the third step so done, current and coming dots all show) and bestellen-dots-review.html.
# Approved (owner, 2 Dec): "2 + 4" (kr) is now the checkout's own scale (tools/bestellen_a.css); this script is frozen,
# its pages stay as snapshots.
# Usage: python3 tools/build_bestellen_dots.py [dir]
import pathlib, re, sys
D = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '.')
s = (D / 'bestellen.html').read_text()
OLD = '<div class="bs-prog" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>'
assert s.count(OLD) == 1
HTML = '<div class="bs-prog pb" aria-hidden="true">' + '<em></em>' * 5 + '</div>'
PILL = ('radial-gradient(ellipse 46% 160% at 6% 50%,#b3c39b 0%,transparent 72%),'
        'radial-gradient(ellipse 50% 170% at 98% 50%,#e6dcb0 0%,transparent 72%),#d3ddc2')
BASE = '''
/* the dots scale: coming / done / current from the variables below */
@media (max-width:1023px){
  .bs-prog.pb{display:flex;align-items:center;gap:7px}
  .pb em{display:block;flex:none;width:8px;height:8px;border-radius:999px;background:var(--df);box-shadow:var(--dfr,none);transition:width .3s,height .3s,background .3s,box-shadow .3s}
  ''' + '\n  '.join(f'.bsm[data-cur="{c}"] .pb em:nth-child(-n+{c}){{background:var(--dd);box-shadow:var(--ddr,none)}} '
                     f'.bsm[data-cur="{c}"] .pb em:nth-child({c}){{width:var(--dcw,26px);height:var(--dch,8px);background:var(--dc);box-shadow:var(--dcr,none)}}'
                     for c in range(1, 6)) + '''
}
@media (prefers-reduced-motion:reduce){ .pb em{transition:none} }
'''
V = {
    'm': ('Мох', '--df:rgba(63,74,55,.45);--dd:#3f4a37;--dc:#3f4a37'),
    'k': ('Кнопка', f'--df:rgba(63,74,55,.2);--dd:#a9bb90;--dc:{PILL};--dcr:inset 0 0 0 1px rgba(63,74,55,.4);--dcw:30px;--dch:12px'),
    's': ('Шалфей', '--df:#d6d5ca;--dd:#b7c6a2;--dc:#7d9868;--dcw:28px'),
    'r': ('Кольца', '--df:transparent;--dfr:inset 0 0 0 1.5px rgba(63,74,55,.42);--dd:#9fb386;--dc:linear-gradient(90deg,#9fb386,#e3d7a8);'
                    '--dcr:inset 0 0 0 1px rgba(63,74,55,.3);--dcw:30px;--dch:10px'),
    # (owner, 2 Dec: "Мне нравится 2 либо 4") both in one: the current step the piece of the Verder pill of 2, the coming
    # steps the thin rings of 4, the done ones sage
    'kr': ('Кнопка + кольца', f'--df:transparent;--dfr:inset 0 0 0 1.5px rgba(63,74,55,.42);--dd:#a9bb90;--dc:{PILL};'
                              '--dcr:inset 0 0 0 1px rgba(63,74,55,.4);--dcw:30px;--dch:12px'),
    'z': ('Роза', '--df:rgba(63,74,55,.2);--dd:#dcb4ae;--dc:linear-gradient(90deg,#c48a86,#e3bfb8);--dcw:28px;--dch:10px'),
}
for k, (name, vars_) in V.items():
    css = BASE + '@media (max-width:1023px){ .bs-prog.pb{' + vars_ + '} }\n'
    t = s.replace(OLD, HTML, 1).replace('</head>', f'<style id="bestellen-dots-css">/* {k} · {name} */' + css + '</style></head>', 1)
    assert t.count('href="bestellen.html"') == 1
    t = t.replace('href="bestellen.html"', f'href="bestellen-dots-{k}.html"')
    (D / f'bestellen-dots-{k}.html').write_text(t)
    print(f'bestellen-dots-{k}.html', len(t))

# ---------- the review pages ----------
SEED = ('<script id="rv-seed">try{var c=JSON.parse(sessionStorage.getItem("tb-cart")||"null");'
        'if(!c||!c.lines||!c.lines.length){sessionStorage.setItem("tb-cart",JSON.stringify({lines:['
        '{name:"Catawbiense Boursault",size:"40–50 cm",qty:1,price:19.5},'
        '{name:"Nova Zembla",size:"60–80 cm",qty:18,price:31.5}],bags:0,bagPrice:0}))}'
        'if(!sessionStorage.getItem("tb-bestel"))sessionStorage.setItem("tb-bestel",JSON.stringify({wijze:"bezorgen",postcode:"6731 DB",'
        'huisnr:"2",toev:"",straat:"Esserbroekweg",plaats:"Otterlo",betalen:"ideal"}));'
        'if(!location.hash)history.replaceState(null,"",location.pathname+location.search+"#stap-3")}catch(e){}</script>')
CSS = ('<style id="rv-css">'
       '.rvb{position:fixed;left:50%;bottom:calc(14px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:60;'
       'display:flex;gap:2px;padding:4px;border-radius:999px;background:rgba(32,38,28,.92);box-shadow:0 8px 24px rgba(20,20,19,.22);'
       'font:600 14px/1 Manrope,system-ui,sans-serif;max-width:calc(100vw - 16px)}'
       '.rvb a{display:flex;align-items:center;min-height:44px;padding:0 clamp(8px,2.4vw,16px);border-radius:999px;color:#e9ecdf;text-decoration:none;white-space:nowrap}'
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
    return ('<nav class="rvb" aria-label="Цвета точек">'
            + ''.join(f'<a href="bestellen-dots-review-{k}.html"' + (' aria-current="page"' if k == cur else '') + f'>{V[k][0]}</a>'
                      for k in RV) + '</nav>')


RV = [k for k in V if k != 'kr']
for k in RV:
    t = (D / f'bestellen-dots-{k}.html').read_text()
    t = t.replace(f'href="bestellen-dots-{k}.html"', f'href="bestellen-dots-review-{k}.html"')
    head, body = t.split('</head>', 1)
    head = head.replace('<head>', '<head>' + SEED, 1) if '<head>' in head else head + SEED
    body = OUT.sub(lambda m: f'<a{m.group(1)}data-rv-out href="{m.group(2)}"', body)
    body = body.replace('</body>', bar(k) + JS + '</body>', 1)
    page = head + CSS + '</head>' + body
    (D / f'bestellen-dots-review-{k}.html').write_text(page)
    print(f'bestellen-dots-review-{k}.html', len(page))

CARDS = [('m', 'Мох', 'Тёмный мох, как текст и выбор на сайте. Вариант Фабла: точки крупнее, бледные заметнее.'),
         ('k', 'Кнопка', 'Текущий шаг — маленький кусочек кнопки «Verder»: тот же переход шалфей–сливки и тонкая рамка. Пройденные шалфейные.'),
         ('s', 'Шалфей', 'Всё в шалфее: текущий шаг средне-зелёный, пройденные светлые, будущие тёплые серые. Без тёмного.'),
         ('r', 'Кольца', 'Будущие шаги — тонкие кольца, пройденные — шалфейные точки, текущий — пилюля шалфей–сливки.'),
         ('z', 'Роза', 'Пыльный розовый рододендрона для текущего и пройденных шагов, на зелёной странице.')]
ENTRY = '''<title>Точки · цвета</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&family=Newsreader:opsz,wght@6..72,500&display=swap">
<style>
/* layout: a short head, then the five colourings (three, two, one column), each a close crop of the scale and one button */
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
@media (max-width:1000px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:640px){.grid{grid-template-columns:minmax(0,1fr);max-width:460px}}
.card{display:flex;flex-direction:column;min-width:0;background:var(--card);border:1px solid var(--line);border-radius:22px;overflow:hidden}
.shot{display:block;aspect-ratio:420/150;overflow:hidden;border-bottom:1px solid var(--line);background:#e6e8e2}
.shot img{display:block;width:100%;height:100%;object-fit:cover}
.body{display:flex;flex-direction:column;gap:10px;padding:18px 20px 22px;flex:1}
h2{margin:0;font:500 24px/1.2 var(--serif)}
.body p{margin:0;color:var(--ink2);font-size:15px}
.open{margin-top:auto;padding-top:8px}
.open a{display:inline-flex;align-items:center;min-height:48px;padding:0 22px;border-radius:999px;background:var(--pill);color:var(--pill-ink);font-weight:600;text-decoration:none;box-shadow:inset 0 0 0 1px rgba(63,74,55,.28)}
.open a:focus-visible{outline:2px solid var(--moss);outline-offset:3px}
.note{margin-top:28px;font-size:14px;color:var(--soft);max-width:44em}
</style>
<main class="wrap">
<h1>Точки: пять цветов</h1>
<p class="lead">Шкала шагов на телефоне, третий шаг: два пройдено, третий текущий, два впереди. Пример заказа и адрес уже заполнены; внизу экрана переключатель.</p>
<div class="grid">
''' + ''.join(f'''  <article class="card">
    <a class="shot" href="bestellen-dots-review-{k}.html" tabindex="-1" aria-hidden="true"><img src="img/review/dots-{k}.jpg" alt="" width="420" height="150"></a>
    <div class="body">
      <h2>{h}</h2>
      <p>{p}</p>
      <p class="open"><a href="bestellen-dots-review-{k}.html">Открыть</a></p>
    </div>
  </article>
''' for k, h, p in CARDS) + '''</div>
<p class="note">Это макет: ничего не отправляется и не оплачивается. На компьютере шкалы нет: там все шаги на одной странице.</p>
</main>
'''
if all((D / 'img' / 'review' / f'dots-{k}.jpg').exists() for k in RV):
    (D / 'bestellen-dots-review.html').write_text(ENTRY)
    print('bestellen-dots-review.html', len(ENTRY))
else:
    print('thumbnails missing: img/review/dots-*.jpg')
