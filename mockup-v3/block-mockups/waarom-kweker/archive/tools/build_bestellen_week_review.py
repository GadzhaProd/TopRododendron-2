# Mockup tool (not site code): a review link for the four designs of the preferred moment in the checkout (owner, 1 Dec).
# Reads bestellen.html (the tiles) and bestellen-week-1/2/3.html (tools/build_bestellen_week.py) and writes:
#   bestellen-week-review.html      the entry page (published as its own artifact): four cards with a phone crop of the
#                                   block (img/review/week-0..3.jpg) that open each design
#   bestellen-week-review-<k>.html  each design with a fixed switch at the bottom; the sample order in the cart and
#                                   "Bezorgen" with the sample address already filled, so the block shows at once, and the
#                                   page opens scrolled to it; links to pages outside this artifact answer with a short note
# The entry page is written without doctype/html/head/body (the artifact skeleton wraps it).
# Second set (owner, 2 Dec, two refinements of the calendar): bestellen-kal-review.html and bestellen-kal-review-<k>.html for
# the calendar (3), А «Месяц со стрелками» (4) and Б «Крупный месяц» (5); the entry page links back to the first set.
# Frozen (owner, 2 Dec: variant А chosen and moved into bestellen.html): the published review pages stay as snapshots; run
# again, the set's first page ("Плитки", read from bestellen.html) would show the calendar instead of the tiles.
# Usage: python3 tools/build_bestellen_week_review.py [dir]
import pathlib, re, sys
D = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '.')
SETS = {'week': {'0': (D / 'bestellen.html', 'Плитки'), '1': (D / 'bestellen-week-1.html', 'Список'),
                 '2': (D / 'bestellen-week-2.html', 'Поле'), '3': (D / 'bestellen-week-3.html', 'Календарь')},
        'kal': {'3': (D / 'bestellen-week-3.html', 'Было'), '4': (D / 'bestellen-week-4.html', 'А · Месяц'),
                '5': (D / 'bestellen-week-5.html', 'Б · Крупный')}}
SEED = ('<script id="rv-seed">try{var c=JSON.parse(sessionStorage.getItem("tb-cart")||"null");'
        'if(!c||!c.lines||!c.lines.length){sessionStorage.setItem("tb-cart",JSON.stringify({lines:['
        '{name:"Catawbiense Boursault",size:"40–50 cm",qty:1,price:19.5},'
        '{name:"Nova Zembla",size:"60–80 cm",qty:18,price:31.5}],bags:0,bagPrice:0}))}'
        'if(!sessionStorage.getItem("tb-bestel"))sessionStorage.setItem("tb-bestel",JSON.stringify({wijze:"bezorgen",postcode:"6731 DB",'
        'huisnr:"2",toev:"",straat:"Esserbroekweg",plaats:"Otterlo",betalen:"ideal"}))}catch(e){}</script>')
CSS = ('<style id="rv-css">'
       '.rvb{position:fixed;left:50%;bottom:calc(14px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:60;'
       'display:flex;gap:4px;padding:4px;border-radius:999px;background:rgba(32,38,28,.92);box-shadow:0 8px 24px rgba(20,20,19,.22);'
       'font:600 14px/1 Manrope,system-ui,sans-serif}'
       '.rvb a{display:flex;align-items:center;min-height:44px;padding:0 clamp(9px,2.6vw,18px);border-radius:999px;color:#e9ecdf;text-decoration:none;white-space:nowrap}'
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
      'clearTimeout(n._t);n._t=setTimeout(function(){n.classList.remove("on")},2600)},true);'
      # open at the block: its label about a third down the screen (only on the first step, without a step in the address)
      'if(!location.hash)setTimeout(function(){var w=document.querySelector(".bs-wk");if(w&&!w.hidden){document.documentElement.style.scrollBehavior="auto";'
      'scrollTo(0,w.getBoundingClientRect().top+scrollY-Math.round(innerHeight*.3))}},120)})();</script>')


def bar(name, V, cur):
    return ('<nav class="rvb" aria-label="Варианты выбора недели">'
            + ''.join(f'<a href="bestellen-{name}-review-{k}.html"' + (' aria-current="page"' if k == cur else '') + f'>{V[k][1]}</a>'
                      for k in V) + '</nav>')


for name, V in SETS.items():
  for k, (src, _) in V.items():
      s = src.read_text()
      own = src.name
      assert s.count(f'href="{own}"') == 1, own          # the cart drawer's "Verder naar bestellen"
      s = s.replace(f'href="{own}"', f'href="bestellen-{name}-review-{k}.html"')
      head, body = s.split('</head>', 1)
      head = head.replace('<head>', '<head>' + SEED, 1) if '<head>' in head else head + SEED
      body = OUT.sub(lambda m: f'<a{m.group(1)}data-rv-out href="{m.group(2)}"', body)
      assert 'data-rv-out' in body
      body = body.replace('</body>', bar(name, V, k) + JS + '</body>', 1)
      page = head + CSS + '</head>' + body
      (D / f'bestellen-{name}-review-{k}.html').write_text(page)
      print(f'bestellen-{name}-review-{k}.html', len(page))

CARDS = [('0', 'Сейчас', 'Плитки.', 'Ближайшие недели плитками в два ряда, «Zo snel mogelijk» во всю ширину.'),
         ('1', '1 · Список', 'Список в одной карточке.', 'Недели строками с кружком слева и датами справа, как способы оплаты.'),
         ('2', '2 · Одно поле', 'Одно поле.', 'Как поля адреса: нажатие открывает список недель. На iPhone — родное колесо выбора. Самый короткий.'),
         ('3', '3 · Календарь', 'Календарь, выбор дня.', 'Покупатель отмечает удобный день в календаре на четыре недели (пн–пт). Над ним «Zo snel mogelijk» и «Later».')]
ENTRY = '''<title>Выбор недели · варианты</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&family=Newsreader:opsz,wght@6..72,500&display=swap">
<style>
/* layout: a short head, then the four designs side by side (two, then one column), each a phone crop and one button */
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
.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px;margin-top:32px}
@media (max-width:1100px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:720px){.grid{grid-template-columns:minmax(0,1fr);max-width:460px}}
.card{display:flex;flex-direction:column;min-width:0;background:var(--card);border:1px solid var(--line);border-radius:22px;overflow:hidden}
.shot{display:block;aspect-ratio:420/520;overflow:hidden;border-bottom:1px solid var(--line);background:#e6e8e2}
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
<h1>Выбор недели: четыре вида</h1>
<p class="lead">Шаг «Bezorgen of afhalen» на телефоне. Пример заказа и адрес уже заполнены, страница открывается на этом блоке. Внизу экрана переключатель между вариантами.</p>
<div class="grid">
''' + ''.join(f'''  <article class="card">
    <a class="shot" href="bestellen-week-review-{k}.html" tabindex="-1" aria-hidden="true"><img src="img/review/week-{k}.jpg" alt="" width="420" height="520"></a>
    <div class="body">
      <span class="tag">{tag}</span>
      <h2>{h}</h2>
      <p>{p}</p>
      <p class="open"><a href="bestellen-week-review-{k}.html">Открыть</a></p>
    </div>
  </article>
''' for k, tag, h, p in CARDS) + '''</div>
<p class="note">Это макет: ничего не отправляется и не оплачивается. Точный день во всех вариантах согласуется звонком.</p>
</main>
'''
assert all((D / 'img' / 'review' / f'week-{k}.jpg').exists() for k in SETS['week']), 'run the thumbnails first'
(D / 'bestellen-week-review.html').write_text(ENTRY)
print('bestellen-week-review.html', len(ENTRY))

# the calendar set's entry page: the same page with its own head, three cards and a link back to the first four
KCARDS = [('3', 'Было', 'Календарь рабочих недель.', 'Четыре недели, пн–пт, «December – januari» сверху. Выбранный день виден только в кружке.'),
          ('4', 'А · Месяц со стрелками', 'Полный месяц.', 'Все семь дней, выходные и прошедшие дни бледные, стрелками на январь. Под сеткой выбранный день словами.'),
          ('5', 'Б · Крупный месяц', 'Крупное название месяца.', '«December» шрифтом заголовков, пять рабочих недель с номерами недель слева. Под сеткой выбранный день словами.')]
head, rest = ENTRY.split('<div class="grid">', 1)
grid_tail = rest[rest.index('</div>\n<p class="note">'):]
KENTRY = (head.replace('<title>Выбор недели · варианты</title>', '<title>Календарь · два вида</title>')
          .replace('<h1>Выбор недели: четыре вида</h1>', '<h1>Календарь: два новых вида</h1>')
          .replace('repeat(4,minmax(0,1fr))', 'repeat(3,minmax(0,1fr))')
          .replace('.note{', '.back{margin-top:12px;font-size:15px}.back a{color:var(--ink);text-decoration-thickness:1px;text-underline-offset:4px}.note{')
          + '<div class="grid">\n' + ''.join(f'''  <article class="card">
    <a class="shot" href="bestellen-kal-review-{k}.html" tabindex="-1" aria-hidden="true"><img src="img/review/kal-{k}.jpg" alt="" width="420" height="520"></a>
    <div class="body">
      <span class="tag">{tag}</span>
      <h2>{h}</h2>
      <p>{p}</p>
      <p class="open"><a href="bestellen-kal-review-{k}.html">Открыть</a></p>
    </div>
  </article>
''' for k, tag, h, p in KCARDS) + grid_tail.replace('</main>', '<p class="back"><a href="bestellen-week-review-0.html">Первые четыре вида: плитки, список, поле, календарь</a></p>\n</main>'))
assert KENTRY.count('<article') == 3 and 'week-review-0' in KENTRY
assert all((D / 'img' / 'review' / f'kal-{k}.jpg').exists() for k in SETS['kal']), 'run the thumbnails first'
(D / 'bestellen-kal-review.html').write_text(KENTRY)
print('bestellen-kal-review.html', len(KENTRY))
