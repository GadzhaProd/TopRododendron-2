# Mockup tool (not site code): new colours for the chosen day in the checkout's calendar and for the cart's count badge
# (owner, 3 Dec: "зелено-грязный … не нравится … придумать новые цвета"). Both are the dark moss #3f4a37 now (the badge is
# --color-accent of the whole site). Reads the built bestellen.html and adds only a style block; five colourings, each the
# day and the badge together:
#   k · Кнопка   the "Verder" pill's sage-to-cream glow with its hairline, dark figures (as the current step of the scale)
#   z · Чёрный   the black of the logo square and the text, white figures
#   s · Шалфей   one light sage, dark figures
#   r · Роза     a dusty rhododendron rose, dark figures
#   c · Сливки   the pill's warm cream with a thin moss line, dark figures
# Writes bestellen-accent-<k>.html and the review pages bestellen-accent-review-<k>.html (a switch at the bottom, the sample
# order, pick-up chosen and Saturday 12 December picked, opening on the calendar step) and bestellen-accent-review.html.
# Usage: python3 tools/build_accent_colors.py [dir]
import pathlib, re, sys
D = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '.')
s = (D / 'bestellen.html').read_text()
PILL = ('radial-gradient(ellipse 46% 160% at 6% 50%,#b3c39b 0%,transparent 72%),'
        'radial-gradient(ellipse 50% 170% at 98% 50%,#e6dcb0 0%,transparent 72%),#d3ddc2')
# (day background, day ring, day figure colour, badge background, badge ring, badge figure colour)
V = {
    'k': ('Кнопка', PILL, 'inset 0 0 0 1px rgba(63,74,55,.45)', '#20261c', PILL, 'inset 0 0 0 1px rgba(63,74,55,.45)', '#20261c'),
    'z': ('Чёрный', '#141413', 'none', '#f7f6f2', '#141413', 'none', '#f7f6f2'),
    's': ('Шалфей', '#c3d0ae', 'none', '#20261c', '#c3d0ae', 'none', '#20261c'),
    'r': ('Роза', 'linear-gradient(135deg,#d7a29c,#ecc9c2)', 'none', '#3a2523', 'linear-gradient(135deg,#d7a29c,#ecc9c2)', 'none', '#3a2523'),
    'c': ('Сливки', '#ece3bf', 'inset 0 0 0 1.5px rgba(63,74,55,.55)', '#20261c', '#ece3bf', 'inset 0 0 0 1px rgba(63,74,55,.5)', '#20261c'),
}


def css(v):
    _, db, dr, dc, bb, br, bc = v
    return ('<style id="accent-css">'
            f'.w3-d input:checked + span::before{{background:{db};box-shadow:{dr}}}'
            f'.w3-d input:checked + span b,.w3-d input:checked + span .w3-mo{{color:{dc}}}'
            f'.hc-n{{background:{bb};box-shadow:{br};color:{bc}}}'
            '</style>')


for k, v in V.items():
    t = s.replace('</head>', css(v) + '</head>', 1)
    assert t.count('href="bestellen.html"') == 1
    t = t.replace('href="bestellen.html"', f'href="bestellen-accent-{k}.html"')
    (D / f'bestellen-accent-{k}.html').write_text(t)
    print(f'bestellen-accent-{k}.html', len(t))

# ---------- the review pages ----------
SEED = ('<script id="rv-seed">try{var c=JSON.parse(sessionStorage.getItem("tb-cart")||"null");'
        'if(!c||!c.lines||!c.lines.length){sessionStorage.setItem("tb-cart",JSON.stringify({lines:['
        '{name:"Catawbiense Boursault",size:"40–50 cm",qty:1,price:19.5},'
        '{name:"Nova Zembla",size:"60–80 cm",qty:18,price:31.5}],bags:0,bagPrice:0}))}'
        'if(!sessionStorage.getItem("tb-bestel"))sessionStorage.setItem("tb-bestel",JSON.stringify({wijze:"afhalen",week:"2026-12-12",betalen:"ideal"}));'
        'if(!location.hash)history.replaceState(null,"",location.pathname+location.search+"#stap-2")}catch(e){}</script>')
CSS = ('<style id="rv-css">'
       '.rvb{position:fixed;left:50%;bottom:calc(14px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:60;'
       'display:flex;gap:2px;padding:4px;border-radius:999px;background:rgba(32,38,28,.92);box-shadow:0 8px 24px rgba(20,20,19,.22);'
       'font:600 14px/1 Manrope,system-ui,sans-serif;max-width:calc(100vw - 16px)}'
       '.rvb a{display:flex;align-items:center;min-height:44px;padding:0 clamp(8px,2.4vw,16px);border-radius:999px;color:#e9ecdf;text-decoration:none;white-space:nowrap}'
       '.rvb a[aria-current="page"]{background:#e4ead7;color:#20261c}'
       '.rvb a:focus-visible{outline:2px solid #e4ead7;outline-offset:2px}'
       'body{padding-bottom:84px}'
       '</style>')


def bar(cur):
    return ('<nav class="rvb" aria-label="Цвета выбранного дня и корзины">'
            + ''.join(f'<a href="bestellen-accent-review-{k}.html"' + (' aria-current="page"' if k == cur else '') + f'>{V[k][0]}</a>'
                      for k in V) + '</nav>')


for k in V:
    t = (D / f'bestellen-accent-{k}.html').read_text()
    t = t.replace(f'href="bestellen-accent-{k}.html"', f'href="bestellen-accent-review-{k}.html"')
    head, body = t.split('</head>', 1)
    head = head.replace('<head>', '<head>' + SEED, 1) if '<head>' in head else head + SEED
    body = body.replace('</body>', bar(k) + '</body>', 1)
    (D / f'bestellen-accent-review-{k}.html').write_text(head + CSS + '</head>' + body)
    print(f'bestellen-accent-review-{k}.html')

CARDS = [(k, V[k][0]) for k in V]
NOTES = {'k': 'Как кнопка «Verder» и текущий шаг на шкале: переход шалфей–сливки и тонкая рамка.',
         'z': 'Чёрный, как квадрат логотипа и текст. Самый чёткий.',
         's': 'Один светлый шалфей, тёмные цифры. Самый мягкий.',
         'r': 'Пыльный розовый рододендрона. Тёплый акцент на зелёной странице.',
         'c': 'Тёплые сливки с тонкой зелёной линией.'}
ENTRY = '''<title>Выбранный день и корзина · цвета</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&family=Newsreader:opsz,wght@6..72,500&display=swap">
<style>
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
.shot{display:block;aspect-ratio:420/300;overflow:hidden;border-bottom:1px solid var(--line);background:#e6e8e2}
.shot img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 0}
.body{display:flex;flex-direction:column;gap:10px;padding:18px 20px 22px;flex:1}
h2{margin:0;font:500 24px/1.2 var(--serif)}
.body p{margin:0;color:var(--ink2);font-size:15px}
.open{margin-top:auto;padding-top:8px}
.open a{display:inline-flex;align-items:center;min-height:48px;padding:0 22px;border-radius:999px;background:var(--pill);color:var(--pill-ink);font-weight:600;text-decoration:none;box-shadow:inset 0 0 0 1px rgba(63,74,55,.28)}
.open a:focus-visible{outline:2px solid var(--moss);outline-offset:3px}
.note{margin-top:28px;font-size:14px;color:var(--soft);max-width:44em}
</style>
<main class="wrap">
<h1>Выбранный день и цифра корзины: пять цветов</h1>
<p class="lead">Шаг с календарём на телефоне: выбрана суббота 12 декабря, в шапке цифра корзины. Внизу экрана переключатель.</p>
<div class="grid">
''' + ''.join(f'''  <article class="card">
    <a class="shot" href="bestellen-accent-review-{k}.html" tabindex="-1" aria-hidden="true"><img src="img/review/accent-{k}.jpg" alt="" width="420" height="300"></a>
    <div class="body">
      <h2>{n}</h2>
      <p>{NOTES[k]}</p>
      <p class="open"><a href="bestellen-accent-review-{k}.html">Открыть</a></p>
    </div>
  </article>
''' for k, n in CARDS) + '''</div>
<p class="note">Это макет: ничего не отправляется и не оплачивается.</p>
</main>
'''
if all((D / 'img' / 'review' / f'accent-{k}.jpg').exists() for k in V):
    (D / 'bestellen-accent-review.html').write_text(ENTRY)
    print('bestellen-accent-review.html', len(ENTRY))
else:
    print('thumbnails missing: img/review/accent-*.jpg')
