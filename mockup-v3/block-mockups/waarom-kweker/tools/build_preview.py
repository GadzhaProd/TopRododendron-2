# Mockup tool (not site code): the whole mockup as ONE html file, for looking at it on a phone (owner, 4 Dec: in the
# Claude app and in Safari on his iPhone the published mockup shows only its first page, without photos, and no link
# opens; in Chrome on a computer it works). The viewer there hands over the first page only, so this file needs nothing
# else: the seventeen pages and their photos are inside it.
# How: each page's html is kept once (the <style> and <script> blocks that every page shares are kept once, by number);
# the photos as base64. A small router opens a page by writing it into a fresh iframe that fills the screen (a fresh
# window per page, as with a real page change), with the photos as blob: addresses. A tap on a link to one of the pages
# opens that page here; the cart (sessionStorage) is shared, so it goes from page to page as on the site. The browser's
# back button goes back a page. Only two script lines are changed: the size from "?maat=" and the jump to the
# confirmation page (see PATCH).
# A pdf the pages link to (the guarantee conditions, owner 7 Dec) cannot be downloaded in the viewer, so a tap on it shows
# its pages as pictures (made with pdftoppm), with a way back; on the site the same tap downloads the file.
# Usage: python3 tools/build_preview.py [dir] [out.html] [variant]   (dir: the folder with the built pages; out: where to
# write; variant: "nunito" sets every page in Nunito Sans, tools/font_nunito.py, a separate mockup to compare typefaces)
import base64, html, json, pathlib, re, subprocess, sys, tempfile

D = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '.')
OUT = pathlib.Path(sys.argv[2] if len(sys.argv) > 2 else D / 'maket-preview.html')
VARIANT = sys.argv[3] if len(sys.argv) > 3 else ''
if VARIANT:
    sys.path.insert(0, str(pathlib.Path(__file__).parent))
    import importlib
    _fv = importlib.import_module('font_' + VARIANT)
PAGES = ['index.html', 'assortiment.html', 'soort-nova-zembla.html', 'soort-catawbiense-grandiflorum.html',
         'soort-cunninghams-white.html', 'soort-catawbiense-boursault.html', 'soort-roseum-elegans.html',
         'soort-ponticum.html', 'soort-ponticum-roseum.html', 'substraat.html', 'bestellen.html',
         'bestellen-bedankt.html', 'garantie.html', 'groothandel.html', 'voorwaarden.html', 'privacy.html', 'plantgids.html',
         'annuleren.html']
IMG = re.compile(r'img/[\w./-]+?\.(?:webp|jpg|png|svg)')
MIME = {'webp': 'image/webp', 'jpg': 'image/jpeg', 'png': 'image/png', 'svg': 'image/svg+xml'}
# (old, new, how many times on a page that has it)
PATCH = [('.exec(location.search)', '.exec(window.__tbQ||location.search)'),
         ('.test(location.search)', '.test(window.__tbQ||location.search)'),
         ('location.href=THANKS', '(window.__tbGo&&window.__tbGo(THANKS)||(location.href=THANKS))')]

blocks, index, pages, imgs = [], {}, {}, set()
for name in PAGES:
    s = (D / name).read_text()
    if VARIANT:
        s = _fv.apply(s)
    for old, new in PATCH:
        s = s.replace(old, new)
    imgs |= set(IMG.findall(s))
    parts, last = [], 0
    for m in re.finditer(r'<(style|script)\b[^>]*>.*?</\1>', s, re.S):
        if m.start() > last:
            parts.append(s[last:m.start()])
        b = m.group(0)
        if b not in index:
            index[b] = len(blocks); blocks.append(b)
        parts.append(index[b]); last = m.end()
    parts.append(s[last:])
    pages[name] = parts
assert all(p in pages for p in PAGES)

# the pdfs: each page of the file as a picture, on a quiet page of its own under the file's name
PDF_IMGS = {}
for name in sorted({m for n in PAGES for m in re.findall(r'href="([\w-]+\.pdf)"', (D / n).read_text())}):
    with tempfile.TemporaryDirectory() as tmp:
        subprocess.run(['pdftoppm', '-r', '150', '-png', str(D / name), f'{tmp}/p'], check=True)
        shots = sorted(pathlib.Path(tmp).glob('p-*.png'), key=lambda f: int(f.stem.split('-')[-1]))
        keys = []
        for k, f in enumerate(shots, 1):
            key = f'img/pdf/{name[:-4]}-{k}.png'
            PDF_IMGS[key] = ['image/png', base64.b64encode(f.read_bytes()).decode()]
            keys.append(key)
    pages[name] = ['<!doctype html><html lang="nl"><head><meta charset="utf-8">'
                   '<meta name="viewport" content="width=device-width,initial-scale=1">'
                   f'<title>{html.escape(name)}</title><style>'
                   '*{box-sizing:border-box;margin:0}html{background:#f1efea}'
                   'body{min-height:100vh;padding:0 16px 40px;font:400 15px/1.5 Manrope,system-ui,sans-serif;color:#45443f;background:#f1efea}'
                   '.pv-bar{position:sticky;top:0;z-index:1;display:flex;align-items:center;gap:12px;max-width:820px;margin:0 auto;'
                   'padding:max(12px,env(safe-area-inset-top)) 0 12px;background:#f1efea}'
                   '.pv-back{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 18px 0 14px;border:1px solid rgba(20,20,19,.22);'
                   'border-radius:999px;background:#fbfaf8;font:600 15px/1 Manrope,system-ui,sans-serif;color:#141413;cursor:pointer}'
                   '.pv-name{min-width:0;font-weight:600;color:#141413;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
                   '.pv-note{max-width:820px;margin:0 auto 14px;font-size:13px;color:#5f5e58}'
                   '.pv-page{display:block;width:100%;max-width:820px;height:auto;margin:0 auto 18px;border-radius:4px;'
                   'box-shadow:0 0 0 1px rgba(63,74,55,.1),0 2px 4px rgba(63,74,55,.06),0 30px 50px -36px rgba(63,74,55,.45)}'
                   '</style></head><body><div class="pv-bar"><button class="pv-back" type="button" '
                   'onclick="try{parent.history.back()}catch(e){}">‹ Terug</button>'
                   f'<span class="pv-name">{html.escape(name)}</span></div>'
                   '<p class="pv-note">Zo ziet de pdf eruit. Op de site downloadt deze knop het bestand.</p>'
                   + ''.join(f'<img class="pv-page" src="{k}" alt="Pagina {i} van {len(keys)}">' for i, k in enumerate(keys, 1))
                   + '</body></html>']
for old, new in PATCH:
    assert any(new in b for b in blocks if isinstance(b, str)), old
data = {'pages': pages, 'blocks': blocks,
        'imgs': {**{p: [MIME[p.rsplit('.', 1)[1]], base64.b64encode((D / p).read_bytes()).decode()] for p in sorted(imgs)}, **PDF_IMGS}}
# inside <script>: no "<" at all (no "</script>", no "<!--"), so the json is written with <
JSON = json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c')

ROUTER = r'''
(function () {
  var D = JSON.parse(document.getElementById('tb-data').textContent);
  document.getElementById('tb-data').remove();
  var urls = {}, mem = {}, box = document.getElementById('tb-box');
  function url(p) {                       // a photo as a blob: address, made the first time a page needs it
    if (!urls[p]) {
      var d = D.imgs[p]; if (!d) return p;
      var b = atob(d[1]), a = new Uint8Array(b.length);
      for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i);
      urls[p] = URL.createObjectURL(new Blob([a], { type: d[0] }));
    }
    return urls[p];
  }
  function page(name) {
    return D.pages[name].map(function (x) { return typeof x === 'number' ? D.blocks[x] : x; }).join('')
      .replace(/img\/[\w.\/-]+?\.(?:webp|jpg|png|svg)/g, url);
  }
  // what goes at the top of each page: the size from "?maat=", the jump to another page from a script, a link tapped
  var HEAD = '<script>(function(){var P=parent;window.__tbQ=P.__tbQ||"";window.__tbGo=function(h){return P.__tbGo(h)};' +
    'try{sessionStorage.setItem("__tb","1");sessionStorage.removeItem("__tb")}catch(e){try{Object.defineProperty(window,"sessionStorage",{value:P.__tbMem})}catch(_){}}' +
    'window.addEventListener("click",function(e){if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;' +
    'var a=e.target&&e.target.closest&&e.target.closest("a[href]");if(!a)return;var h=a.getAttribute("href");' +
    'if(/^https?:/i.test(h)){e.preventDefault();try{window.open(h,"_blank","noopener")}catch(_){}return}' +
    'if(P.__tbGo(h))e.preventDefault()})})()<\/script>';
  window.__tbMem = { getItem: function (k) { return k in mem ? mem[k] : null; }, setItem: function (k, v) { mem[k] = String(v); },
                     removeItem: function (k) { delete mem[k]; } };
  function parse(h) {                     // "soort-x.html?maat=50-60#y" -> [page, query, hash]; null when not ours
    if (h === '/' ) h = 'index.html';
    var m = /^([\w-]+\.(?:html|pdf))?(\?[^#]*)?(#.*)?$/.exec(h || '');
    if (!m || !m[1]) return null;
    return [m[1], m[2] || '', m[3] || ''];
  }
  function show(t, push) {
    window.__tbQ = t[1];
    var f = document.createElement('iframe');
    f.title = 'Top Rhododendrons';
    var old = box.firstChild;
    box.appendChild(f);
    var d = f.contentDocument;
    d.open();
    d.write(page(t[0]).replace(/<head>/i, '<head>' + HEAD));
    d.close();
    if (old) box.removeChild(old);
    if (push) try { history.pushState({ tb: t }, ''); } catch (e) {}
    var id = t[2].slice(1);
    if (id) setTimeout(function () { var el = d.getElementById(id); if (el) el.scrollIntoView(); }, 60);
  }
  window.__tbGo = function (h) {
    if (/^(tel:|mailto:|#|javascript:)/i.test(h || '') || !h) return false;
    var t = parse(h);
    // after the tap's own handler has ended: that page's window goes when the next one comes
    if (t && D.pages[t[0]]) { setTimeout(function () { show(t, true); }, 0); return true; }
    return !/^[a-z][\w+.-]*:/i.test(h);  // a page that is not in this mockup (e.g. the plant guide): stay
  };
  window.addEventListener('popstate', function (e) { if (e.state && e.state.tb) show(e.state.tb, false); });
  var start = ['index.html', '', ''];
  try { history.replaceState({ tb: start }, ''); } catch (e) {}
  show(start, false);
})();
'''

doc = ('<!doctype html><html lang="nl"><head><meta charset="utf-8">'
       '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
       '<title>Top Rhododendrons · maket' + (' · ' + VARIANT if VARIANT else '') + '</title>'
       '<meta name="description" content="Het hele mockup in één bestand: alle pagina\'s en foto\'s, ook op een telefoon.">'
       '<style>:root{--bg:#f3f1ec}html,body{margin:0;height:100%;background:var(--bg)}'
       '#tb-box,#tb-box iframe{position:fixed;inset:0;width:100%;height:100%;border:0;display:block;background:var(--bg)}</style>'
       '</head><body><div id="tb-box"></div>'
       '<script type="application/json" id="tb-data">' + JSON + '</script>'
       '<script>' + ROUTER + '</script></body></html>')
OUT.write_text(doc)
print(OUT, round(len(doc.encode()) / 1e6, 2), 'MB;', len(PAGES), 'pages,', len(blocks), 'blocks,', len(imgs), 'photos,', len(PDF_IMGS), 'pdf pages')
