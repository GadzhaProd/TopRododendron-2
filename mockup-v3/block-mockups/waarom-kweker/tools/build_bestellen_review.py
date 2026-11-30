# Mockup tool (not site code): a review link for the checkout versions (29–30 Nov). The owner asked for a ready switcher
# instead of editing the address by hand. Reads bestellen.html (version 1) and bestellen-2.html (version 2, payment in one
# card) and writes:
#   bestellen-review.html    the entry page (published as its own artifact): two cards with a phone thumbnail
#                            (img/review/bestellen-1.jpg, -2.jpg) that open each version
#   bestellen-review-1.html  version 1 \  each with a fixed switch "Версия 1 | Версия 2" at the bottom, the sample cart filled
#   bestellen-review-2.html  version 2 /  when the cart is empty (the artifact address passes no ?voorbeeld=1), and the links
#                            to pages that are not in this review artifact answering with a short note instead of a 404
# The entry page is written without doctype/html/head/body (the artifact skeleton wraps it); the two versions are full pages.
# Usage: python3 tools/build_bestellen_review.py [dir]
import pathlib, re, sys
D = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '.')
# (owner, 30 Nov: Fable designed the page in three directions; the switch now holds the current page, version 2, and D1–D3)
V = {'2': (D / 'bestellen-2.html', 'Сейчас'), 'd1': (D / 'bestellen-d1.html', 'Поле'),
     'd2': (D / 'bestellen-d2.html', 'Письмо'), 'd3': (D / 'bestellen-d3.html', 'Тихо')}

# the sample order of ?voorbeeld=1 (tools/build_bestellen_a.py), in the cart's own shape (tools/fase1c.js, sessionStorage "tb-cart")
SEED = ('<script id="rv-seed">try{var c=JSON.parse(sessionStorage.getItem("tb-cart")||"null");'
        'if(!c||!c.lines||!c.lines.length){sessionStorage.setItem("tb-cart",JSON.stringify({lines:['
        '{name:"Catawbiense Boursault",size:"40–50 cm",qty:1,price:19.5},'
        '{name:"Nova Zembla",size:"60–80 cm",qty:18,price:31.5}],bags:0,bagPrice:0}))}}catch(e){}</script>')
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
NOTE_JS = ('<script id="rv-js">(function(){var n;document.addEventListener("click",function(e){var a=e.target.closest("a[data-rv-out]");if(!a)return;'
           'e.preventDefault();e.stopPropagation();if(!n){n=document.createElement("div");n.className="rv-note";n.setAttribute("role","status");document.body.appendChild(n)}'
           'n.textContent="В этой ссылке только оформление заказа. Остальные страницы — в основном макете.";n.classList.add("on");'
           'clearTimeout(n._t);n._t=setTimeout(function(){n.classList.remove("on")},2600)},true)})();</script>')


def bar(cur):
    return ('<nav class="rvb" aria-label="Версии оформления заказа">'
            + ''.join(f'<a href="bestellen-review-{k}.html"' + (' aria-current="page"' if k == cur else '') + f'>{V[k][1]}</a>'
                      for k in V) + '</nav>')


for k, (src, _) in V.items():
    s = src.read_text()
    own = src.name
    assert s.count(f'href="{own}"') == 1, own          # the cart drawer's "Verder naar bestellen"
    s = s.replace(f'href="{own}"', f'href="bestellen-review-{k}.html"')
    head, body = s.split('</head>', 1)
    head = head.replace('<head>', '<head>' + SEED, 1) if '<head>' in head else head + SEED
    body = OUT.sub(lambda m: f'<a{m.group(1)}data-rv-out href="{m.group(2)}"', body)
    assert 'data-rv-out' in body
    body = body.replace('</body>', bar(k) + NOTE_JS + '</body>', 1)
    page = head + CSS + '</head>' + body
    (D / f'bestellen-review-{k}.html').write_text(page)
    print(f'bestellen-review-{k}.html', len(page))

ENTRY = '''<title>Оформление заказа · варианты</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&family=Newsreader:opsz,wght@6..72,500&display=swap">
<style>
/* layout: a short head, then the two versions side by side (one column on the phone), each a phone shot and one button */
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
.shot{display:block;aspect-ratio:420/600;overflow:hidden;border-bottom:1px solid var(--line);background:#e6e8e2}
.shot img{display:block;width:100%;height:auto}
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
<h1>Оформление заказа: варианты дизайна</h1>
<p class="lead">Одни и те же тексты и шаги, четыре вида. Откройте любой: пример заказа уже в корзине, внизу экрана переключатель между вариантами.</p>
<div class="grid">
  <article class="card">
    <a class="shot" href="bestellen-review-2.html" tabindex="-1" aria-hidden="true"><img src="img/review/bestellen-2.jpg" alt="" width="420" height="909"></a>
    <div class="body">
      <span class="tag">Сейчас</span>
      <h2>Нынешняя страница.</h2>
      <p>Тёплое поле с главной, поля в мягких рамках, оплата в одной карточке. С неё начинали три новых дизайна.</p>
      <p class="open"><a href="bestellen-review-2.html">Открыть</a></p>
    </div>
  </article>
  <article class="card">
    <a class="shot" href="bestellen-review-d1.html" tabindex="-1" aria-hidden="true"><img src="img/review/bestellen-d1.jpg" alt="" width="420" height="909"></a>
    <div class="body">
      <span class="tag">D1 · Поле и фото</span>
      <h2>Поле питомника и фото растений.</h2>
      <p>Сверху полоса с фото поля в цвету, карточка заказа начинается с фото заказанных сортов, при самовывозе показано поле.</p>
      <p class="open"><a href="bestellen-review-d1.html">Открыть</a></p>
    </div>
  </article>
  <article class="card">
    <a class="shot" href="bestellen-review-d2.html" tabindex="-1" aria-hidden="true"><img src="img/review/bestellen-d2.jpg" alt="" width="420" height="909"></a>
    <div class="body">
      <span class="tag">D2 · Письмо</span>
      <h2>Заказ как письмо от Герта.</h2>
      <p>Один лист тёплой бумаги, сверху портрет Герта, поля как строки бланка, заказ как записка, подтверждение закрывает его подпись.</p>
      <p class="open"><a href="bestellen-review-d2.html">Открыть</a></p>
    </div>
  </article>
  <article class="card">
    <a class="shot" href="bestellen-review-d3.html" tabindex="-1" aria-hidden="true"><img src="img/review/bestellen-d3.jpg" alt="" width="420" height="909"></a>
    <div class="body">
      <span class="tag">D3 · Тихо</span>
      <h2>Спокойно и компактно.</h2>
      <p>Крупный шрифт, почти без рамок, выбор тонкими строками, заказ одной строкой с фото и суммой. Самый короткий путь.</p>
      <p class="open"><a href="bestellen-review-d3.html">Открыть</a></p>
    </div>
  </article>
</div>
<p class="note">Это макет: ничего не отправляется и не оплачивается. Ссылки на другие страницы сайта работают в основном макете.</p>
</main>
'''
(D / 'bestellen-review.html').write_text(ENTRY)
print('bestellen-review.html', len(ENTRY))
