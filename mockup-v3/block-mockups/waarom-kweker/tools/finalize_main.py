# Mockup tool (not site code): builds the main mockup index.html from varianten.html with only the approved
# Waarom wij K between the hero and the founder block; review bar removed. Since 10 Nov K carries the approved new copy:
# benefit-led H2, no lead under it, the guarantee first and larger, root ball in the fresh-dug line, phones: reasons before the card.
import re, pathlib, sys
D = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '.')
s = (D / 'varianten.html').read_text()
def cut_section(s, sid):
    i = s.index(f'id="{sid}"'); i = s.rfind('<section', 0, i); j = s.index('</section>', i) + len('</section>')
    return s[:i] + s[j:]
for sid in ['waarom', 'waarom-b', 'waarom-c', 'waarom-p', 'waarom-r']:
    s = cut_section(s, sid)
s = s.replace('id="waarom-k"', 'id="waarom"').replace('id="h-waarom-k"', 'id="h-waarom"').replace('aria-labelledby="h-waarom-k"', 'aria-labelledby="h-waarom"')
# variant switching and review bar are no longer needed
s = s.replace('#waarom,#waarom-k,#waarom-b,#waarom-c,#waarom-p,#waarom-r{display:none}\n', '')
s = s.replace('.d-o #waarom,.d-k #waarom-k,.d-b #waarom-b,.d-c #waarom-c,.d-p #waarom-p,.d-r #waarom-r{display:block}\n', '')
s = s.replace('.rv .rv-gg,.rv .rv-lp{display:none}.d-o .rv .rv-gg,.d-k .rv .rv-lp{display:flex}\n', '')
s = s.replace('body{padding-top:48px}\nheader.fixed{top:48px}\n#hero{min-height:calc(100svh - 48px)}\n', '')
i = s.index('<div class="rv" role="group"'); j = s.index('<div id="root">')
s = s[:i] + s[j:]
s = re.sub(r'<html lang="nl" class="[^"]*">', '<html lang="nl" class="m-n3 t-0 d-k lp-u">', s, count=1)
s = s.replace('<title>Waarom wij · eerdere varianten</title>', '<title>Waarom wij · De kweker</title>', 1)
assert s.count('<section') == 3, s.count('<section')
# approved card colours ("Veld", 9 Nov): appended after the page CSS so they override the baseline card
card = (D / 'tools' / 'card-veld.css').read_text()
s = s.replace('</head>', '<style>' + card + '</style></head>', 1)
# hero text block in the bottom-left corner on desktop + landscape tablets (approved 9 Nov); phones / portrait tablets unchanged
hero = (D / 'tools' / 'hero-bottom-left.css').read_text()
s = s.replace('</head>', '<style id="hero-bottom-left">' + hero + '</style></head>', 1)
def rep(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:70]); s = s.replace(a, b)
# Waarom wij K, new copy (approved 10 Nov; reviewed as k-tekst.html)
rep('<h2 id="h-waarom" class="wh2-h">Wij kweken rhododendrons. <span class="nb">Niet meer, niet minder.</span></h2>',
    '<h2 id="h-waarom" class="wh2-h">Wij kweken alleen rhododendrons. <span class="nb">Dat merkt u aan elke plant.</span></h2>')
rep('<p class="wh2-lead">Onze planten groeien in de volle grond op veenrijke bodem en ontwikkelen daar een sterk wortelstelsel. Gerooid met kluit, direct van het veld naar uw tuin.</p>', '')
rep('<li><div><h3>Aangroeigarantie op elke plant</h3><p>Niet aangeslagen in het eerste seizoen? Wij vervangen kosteloos.</p></div></li>',
    # the guarantee has its own block (the founder card), so this reason no longer repeats it: it says why the plants take
    # (owner, 16 Nov). The fact is the hero's "Gekweekt op veenrijke bodem, met een sterk wortelstelsel".
    # no highlight any more: it marked the guarantee, which now has its own block (owner, 17 Nov: "the same as the others")
    '<li><div><h3>Sterk wortelstelsel uit veenrijke bodem</h3><p>Onze rhododendrons groeien in de volle grond op '
    'veenrijke bodem: de basis om in uw tuin <span class="nb">goed aan te slaan.</span></p></div></li>')
rep('<p>Wij stemmen bezorging of afhaal af op uw planning en rooien uw planten pas vlak daarvoor.</p>',
    '<p>Wij stemmen bezorging of afhaal af op uw planning en rooien uw planten pas vlak daarvoor, met kluit.</p>')
kt = (D / 'tools' / 'k-tekst.css').read_text()
s = s.replace('</head>', '<style id="k-tekst">' + kt + '</style></head>', 1)
# Founder block, phone: "Подпись" (approved 10 Nov; reviewed as 4 on fd-fable.html). Desktop unchanged.
rep('<img class="ph-m" src="img/owner-portrait-m.webp" alt="Gert Top, oprichter en kweker van Top Rhododendrons" width="1200" height="1628" loading="lazy">',
    '<img class="ph-m" src="img/fd-podpis-bust.webp" alt="Gert Top, oprichter en kweker van Top Rhododendrons" width="1440" height="1718" loading="lazy">')
s = re.sub(r'<html lang="nl" class="([^"]*)">', lambda m: f'<html lang="nl" class="{m.group(1)} fd-podpis">', s, count=1)
fp = (D / 'tools' / 'fd-podpis.css').read_text()
s = s.replace('</head>', '<style id="fd-podpis">' + fp + '</style></head>', 1)
# the quote's second sentence starts its own line on phones; a span in the markup would shift the desktop glyphs by a fraction of
# a pixel, so it is added by script on phone widths only (for the code transfer: render the span in the phone layout only)
rep('</body>', "<script>(function(){var p=document.querySelector('#kweker .fd-q p'),m=matchMedia('(max-width:860px)');if(!p)return;"
    "function f(){var t=p.textContent,i=t.indexOf('. ');if(m.matches&&i>0){p.textContent=t.slice(0,i+2);var s=document.createElement('span');"
    "s.className='q2';s.textContent=t.slice(i+2);p.appendChild(s)}else{p.textContent=t}}f();m.addEventListener('change',f)})();</script></body>")
# Assortiment «Сад» on the «Дымка, нежнее» field (approved 11 Nov; reviewed as iz-d fp-7 on assortiment-4.html).
# Markup from tools/as3-sad.html (written by tools/build_as3_sad.py from content.ts) plus the field layer; CSS in tools/assortiment.css.
sad = (D / 'tools' / 'as3-sad.html').read_text().replace('<section id="as3-1" class="sd"', '<section class="sd"', 1)
# the field lies behind the cards only (owner, 6 Dec: it ran over the heading, "освободить заголовок и подзаголовок", and then
# half over "Alle maten en prijzen"): it is the grid's last child (so the cards' :nth-child rules stay), put in after the
# substrate tile below; the heading and the line with the button stand on the page
SD_FIELD = '<div class="sd-field" aria-hidden="true"><span class="sd-fbg"></span><span class="wh-grain"></span></div>'
assert 'as3-1' not in sad
rep('<div class="between"><div class="in"><span>… hier volgen Assortiment en Hoe het werkt …</span></div></div>',
    '<div id="assortiment">' + sad + '</div><div class="between"><div class="in"><span>… hier volgt Hoe het werkt …</span></div></div>')
s = s.replace('</head>', '<style id="assortiment-css">' + (D / 'tools' / 'assortiment.css').read_text() + '</style></head>', 1)
# Contact with the grower (audit item 1, 12 Nov): real numbers and hours from the live site, hours confirmed by the owner.
PHONE = ('<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 '
         '19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6'
         'l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>')
rep('<div class="flex items-center gap-3"><div class="hidden lg:block">',
    '<div class="flex items-center gap-3"><a class="hc-tel" href="tel:+31620104312" aria-label="Bel de kweker: 06 20 10 43 12">' + PHONE +
    '<span>06 20 10 43 12</span></a><div class="hidden lg:block">')
rep('<li><div><h3>Persoonlijk advies van de kweker</h3><p>De kweker helpt u persoonlijk, <span class="nb">ma–za 09:00–17:00</span>.</p></div></li>',
    '<li><div><h3>Persoonlijk advies van de kweker</h3><p class="wh-ct">Bel <a href="tel:+31620104312">06 20 10 43 12</a> of '
    '<a href="tel:+31620297849">06 20 29 78 49</a>, of stuur een <a href="https://wa.me/31620297849">WhatsApp</a>.'
    '<span class="wh-hours">Ma–vr 08:00–17:00, za 09:00–13:00.</span></p></div></li>')
s = s.replace('</head>', '<style id="contact-css">' + (D / 'tools' / 'contact.css').read_text() + '</style></head>', 1)
# Founder block: walk-in invitation and contact (variant C, approved 12 Nov; reviewed on fd-contact.html). Real data:
# both numbers, WhatsApp on the second, hours Mon–Fri 08:00–17:00 and Sat 09:00–13:00, walk-in welcome (owner, 12 Nov).
FC = ('<div class="fd-ct"><p class="fd-inv">Kom gerust langs, ook zonder afspraak: rondkijken, advies vragen of direct meenemen.</p>'
      '<dl class="fd-dl">'
      '<div class="fd-adr"><dt>Adres</dt><dd><a href="https://www.google.com/maps/search/Esserbroekweg+2+Otterlo">Esserbroekweg&nbsp;2, Otterlo</a></dd></div>'
      '<div class="fd-open"><dt>Open</dt><dd><span class="nb">ma–vr 08:00–17:00</span><span class="fd-sep"> · </span><span class="nb">za 09:00–13:00</span></dd></div>'
      '<div class="fd-tel"><dt>Bellen</dt><dd><a href="tel:+31620104312">06&nbsp;20&nbsp;10&nbsp;43&nbsp;12</a><span class="fd-sep"> · </span>'
      '<a href="tel:+31620297849">06&nbsp;20&nbsp;29&nbsp;78&nbsp;49</a></dd></div>'
      '<div class="fd-wa"><dt>WhatsApp</dt><dd><a href="https://wa.me/31620297849">06&nbsp;20&nbsp;29&nbsp;78&nbsp;49</a></dd></div>'
      '</dl></div>')
rep('</blockquote></div></div></div></div></section>', '</blockquote></div>' + FC + '</div></div></div></section>')
s = s.replace('</head>', '<style id="founder-contact-css">' + (D / 'tools' / 'founder-contact.css').read_text() + '</style></head>', 1)
# Founder card, desktop only (861 px and up): the text panel re-set with more air (owner, 13 Nov). Phones unchanged.
s = s.replace('</head>', '<style id="founder-desktop-css">' + (D / 'tools' / 'founder-desktop.css').read_text() + '</style></head>', 1)
# Founder card as a helper right after the assortment (owner chose option 1, 13 Nov; reviewed on fd-plan.html, designed by
# Fable). The approved portrait figure is kept; the text panel is replaced; the address and hours move to the footer.
MAPS = 'https://www.google.com/maps/search/Esserbroekweg+2+Otterlo'
# the field, where customers visit and pick up (owner, 19 Nov: his map pin 52.0914891, 5.7283254, Apeldoornseweg, Wekerom);
# Esserbroekweg 2, Otterlo is the office (in the footer as "Kantoor"; owner, 19 Nov: link it to the map too, the labels say
# which is which). Both use the Google Maps URL scheme, which opens the place with its route button (app or browser).
# (owner, 23 Nov: the search link opened the office; a route to the exact pin of the field instead)
FIELD = 'https://www.google.com/maps/dir/?api=1&amp;destination=52.0914891%2C5.7283254'
OFFICE = 'https://www.google.com/maps/search/?api=1&amp;query=Esserbroekweg%202%2C%206731%20DB%20Otterlo'
T1 = '<a href="tel:+31620104312">06&nbsp;20&nbsp;10&nbsp;43&nbsp;12</a>'
T2 = '<a href="tel:+31620297849">06&nbsp;20&nbsp;29&nbsp;78&nbsp;49</a>'
WA2 = '<a href="https://wa.me/31620297849">06&nbsp;20&nbsp;29&nbsp;78&nbsp;49</a>'
# the founder card is the guarantee block (owner, 16 Nov; Fable's version on fd-gar-fable.html with the shorter headline):
# the promise leads, one paragraph says what you get and links to the conditions, the lead-in to the numbers covers
# questions about the variety and the guarantee, so the help before the purchase stays. Phone and WhatsApp only: the hours
# live in the footer (owner, 16 Nov). Term: 3 months after delivery, as most of the market (owner, 16 Nov: 12–24 months is
# too long). The guarantee is provisional until the company owner confirms it; Dutch copy = draft.
P1 = ('<p class="fp-txt"><b>3 maanden aangroeigarantie na levering.</b> Dezelfde soort en maat, kosteloos bezorgd of klaargezet '
      'in Wekerom. De oorzaak hoeft u niet aan te tonen: een paar foto’s volstaan. '
      '<a class="fp-more" href="#garantievoorwaarden">Lees de voorwaarden</a></p>'
      '<p class="fp-lead">Vragen over soort of garantie? Bel of app met <b class="nb">Gert Top</b>, oprichter en kweker, '
      '<span class="nb">of met zijn team:</span></p>'
      '<div class="fp-act"><dl>'
      '<div><dt>Bellen</dt><dd class="fp-num">' + T1 + '</dd></div>'
      '<div><dt>WhatsApp</dt><dd class="fp-num">' + WA2 + '</dd></div>'
      '</dl></div>')
FOOT = ('<footer class="ft"><div class="in"><div class="ft-g">'
        '<div class="ft-b"><b>Top Rhododendrons</b><p>Familiekwekerij in Otterlo, sinds 2001.</p></div>'
        '<div><h3>Bezoek</h3><p><span>Kwekerij</span><a href="' + FIELD + '" target="_blank" rel="noopener noreferrer">Apeldoornseweg<br>Wekerom</a></p>'
        '<p>Ma–vr 08:00–17:00<br>Za 09:00–13:00</p><p>Zonder afspraak welkom</p></div>'
        '<div><h3>Contact</h3><p><span>Bellen</span>' + T1 + '<br>' + T2 + '</p><p><span>WhatsApp</span>' + WA2 + '</p>'
        '<p><span>Kantoor</span><a href="' + OFFICE + '" target="_blank" rel="noopener noreferrer">Esserbroekweg&nbsp;2<br>6731&nbsp;DB Otterlo</a></p></div>'
        '</div></div></footer>')
i = s.index('<section class="fd" id="kweker"'); j = s.index('</section>', i) + len('</section>')
cur = s[i:j]
m = re.search(r'<div class="fd-pn">.*</div>(?=</div></div></section>$)', cur, re.S)
assert m
helper = cur[:m.start()] + '<div class="fd-pn">' + P1 + '</div>' + cur[m.end():]
helper = helper.replace('<section class="fd" id="kweker" aria-labelledby="h-kweker">', '<section class="fd fp fp-1" id="kweker" aria-labelledby="h-kweker">')
assert 'fp-1' in helper
s = s[:i] + s[j:]
rep('</section></div><div class="between">', '</section></div>' + helper + '<div class="between">')
rep('<div style="height:96px;background:#f1efea"></div></main>', '</main>' + FOOT)
rep('<span>… hier volgt Hoe het werkt …</span>', '<span>… hier volgt Hoe het werkt: bij de stap «afhalen» staan het adres en de openingstijden …</span>')
k = s.index('<p class="wh-ct">'); k2 = s.index('</p>', k) + 4
s = s[:k] + '<p>Twijfelt u over soort of maat? U spreekt de kweker zelf: per telefoon, WhatsApp of op de kwekerij.</p>' + s[k2:]
s = s.replace('</head>', '<style id="founder-helper-css">' + (D / 'tools' / 'founder-helper.css').read_text() + '</style></head>', 1)
# the three surfaces woven together: facts card edges and palette, one hairline in both cards, air above Gert's head
# (owner approved Fable's refinement on sv-fable.html, 16 Nov)
s = s.replace('</head>', '<style id="surfaces-css">' + (D / 'tools' / 'surfaces.css').read_text() + '</style></head>', 1)
# typeface: Newsreader for the headings and the facts numbers, Manrope for the rest (owner, 17 Nov; Fable's ff-5)
rep('<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@300..800&display=swap" rel="stylesheet">',
    '<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@300..800&family=Newsreader:opsz,wght@6..72,500&display=swap" rel="stylesheet">')
s = s.replace('</head>', '<style id="fonts-css">' + (D / 'tools' / 'fonts.css').read_text() + '</style></head>', 1)
# phase 1 step A: seven type steps and one section rhythm (owner approved fase1a.html, 17 Nov)
s = s.replace('</head>', '<style id="scale-css">' + (D / 'tools' / 'scale.css').read_text().replace('__R__', ':root').replace('__S__', '') + '</style></head>', 1)
# Waarom wij reason 3: "Persoonlijk advies" repeated the card's "Bel of app" (owner, 16 Nov) and became "Welkom op de
# kwekerij". Phase 1 step B (owner approved fase1b.html, 17 Nov) merges it with reason 4, "Eigen transport of afhalen":
# one reason for both ways to get the plants, so the list is shorter and the range starts higher
rep('<li><div><h3>Persoonlijk advies van de kweker</h3><p>Twijfelt u over soort of maat? U spreekt de kweker zelf: per telefoon, WhatsApp of op de kwekerij.</p></div></li>',
    '<li><div><h3>Bezorgd of zelf uitzoeken</h3><p>Wij bezorgen met eigen transport door heel Nederland. '
    'Of kies uw planten zelf uit in Wekerom, <span class="nb">ook zonder afspraak.</span></p></div></li>')
rep('<li><div><h3>Eigen transport of afhalen</h3><p>Bezorgd met eigen transport door heel Nederland, of af te halen in Otterlo.</p></div></li>', '')
# the move from the assortment to the guarantee card (Fable, option 2 on fd-kop-fable.html, owner 16 Nov): clean page after
# the field, then the promise as the section heading, then the card (CSS in founder-helper.css)
rep('<section class="fd fp fp-1" id="kweker" aria-labelledby="h-kweker"><div class="in"><div class="fd-card">',
    '<section class="fd fp fp-1" id="kweker" aria-labelledby="h-kweker"><div class="in">'
    '<div class="fb-hd"><h2 id="h-kweker" class="fb-h"><span>Slaat een plant niet aan?</span> <span>Dan krijgt u een nieuwe.</span></h2></div>'
    '<div class="fd-card">')
# the facts card: the real size range (owner, 16 Nov; docs/maten-per-soort.md)
rep('<li><b>7 soorten</b><span>in 4 maten, 40 tot 120&nbsp;cm</span></li>', '<li><b>7 soorten</b><span>van 40 tot 225&nbsp;cm</span></li>')
# phase 1 step B (owner approved fase1b.html with hero line A, 17 Nov); CSS in tools/fase1b.css
# 1.1 the H1 by meaning: a break after "aanslaan." and two groups that never split, "die aanslaan." and "Met aangroeigarantie."
W = lambda t, m='0.26em': f'<span class="inline-block" style="margin-right: {m}; opacity: 1; transform: none;">{t}</span>'
rep(W('die') + W('aanslaan.'), '<span class="h1-g">' + W('die') + W('aanslaan.') + '</span><span class="h1-br" aria-hidden="true"></span>')
rep(W('Met') + W('aangroeigarantie.', '0px'), '<span class="h1-g">' + W('Met') + W('aangroeigarantie.', '0px') + '</span>')
# 1.2 the hero line no longer repeats Waarom wij (veenrijke bodem, vers gerooid and eigen transport are all there)
rep('Gekweekt op veenrijke bodem, met een sterk wortelstelsel. Vers gerooid voor uw levering, bezorgd met eigen transport of af te halen in Otterlo.',
    'Rechtstreeks van onze familiekwekerij in Otterlo, <span class="nb">sinds 2001.</span>')
# 1.7 "Groothandel": in the hero a text link instead of a second button, with the main button's arrow
ARROW = ('<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
         'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>')
rep('<a class="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all duration-300 disabled:opacity-60 disabled:pointer-events-none select-none border border-white/70 text-white hover:bg-white hover:text-[#141414] hover:border-white h-12 text-[14px] rounded-ui group/btn px-5 split:h-14 split:px-8 split:text-[15px]" href="#">Groothandel</a>',
    '<a class="hero-link" href="#"><span>Groothandel</span>' + ARROW + '</a>')
#     and in the menu the same weight and colour as the other items
rep('class="text-[14px] tracking-[0.01em] transition-colors hover:text-fg font-medium text-fg">Groothandel</a>',
    'class="text-[14px] tracking-[0.01em] transition-colors text-fg-2 hover:text-fg">Groothandel</a>')
s = s.replace('</head>', '<style id="fase1b-css">' + (D / 'tools' / 'fase1b.css').read_text() + '</style></head>', 1)
# phase 1 step C (owner approved 17-18 Nov): links, header actions, cart, phone menu, accessibility (tools/fase1c.py)
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import fase1c
s = fase1c.apply(s)
# phase 2 item 2.1: Hoe het werkt, variant D open (owner approved 19 Nov; tools/hoe_werkt.py)
import hoe_werkt
s = hoe_werkt.apply(s)
# the header: a full-width bar at the top, a pill after scrolling; on the phone it slides away on the way down (owner
# approved 22 Nov, header2.html version 2; tools/header_pill.py)
import header_pill
s = header_pill.apply(s)
# the footer, item 2.3 (owner approved 23 Nov: variant 4 "Большое имя" of footer-fable.html; tools/footer.py, footer.css)
import footer
s = footer.apply(s, 4)
# the plant calculator, between the assortment and the guarantee block (owner approved 24 Nov: «Смета», tiles, compact,
# the glow, no drawing, round or rectangular beds; reviewed twice; tools/calc3.py, calc3.css, calc3.js)
import calc3
s = calc3.apply(s)
# Gert's signature in the founder card, with the advice first and the guarantee he signs last (owner approved variant E,
# 26 Nov; reviewed on handtekening.html, independently reviewed by Fable; tools/handtekening.py)
import handtekening
s = handtekening.apply(s)
# the wholesale page is in the mockup now (owner, 29 Nov): "Groothandel" in the header, the phone menu, the hero and the footer
# leads to groothandel.html (tools/build_groothandel_d.py) instead of the mockup's note for pages that are not here; no extra
# block on the homepage (owner: B2B buyers come in at the top, not at the bottom)
_n = s.count('href="/groothandel" data-page="Groothandel"')
assert _n == 4, _n
s = s.replace('href="/groothandel" data-page="Groothandel"', 'href="groothandel.html"')
# the catalogue is in the mockup now (owner approved variant A of assortiment.html, 29 Nov): "Planten" (header, phone menu,
# footer), "Bestellen" (header, phone menu) and "Alle maten en prijzen" (the assortment block) lead to it (tools/build_assortiment_a.py)
_n = s.count('href="/assortiment" data-page="Assortiment"')
assert _n == 6, _n
s = s.replace('href="/assortiment" data-page="Assortiment"', 'href="assortiment.html"')
# the checkout is in the mockup now (owner chose version 2, the payment methods in one card, 30 Nov): the cart's
# "Verder naar bestellen" opens bestellen.html (tools/build_bestellen_a.py) on every page built from this one
_b = '<a class="cd-btn" href="/bestellen" data-page="Bestellen">'
assert s.count(_b) == 1
s = s.replace(_b, '<a class="cd-btn" href="bestellen.html">')
# the hero photo shows the field, which is in Wekerom (owner, 19 Nov); Otterlo is the office address
assert s.count('alt="Ons rhododendronveld in Otterlo, in bloei"') == 1
s = s.replace('alt="Ons rhododendronveld in Otterlo, in bloei"', 'alt="Ons rhododendronveld in Wekerom, in bloei"')
# the legal pages are in the mockup (owner, 3 Dec: tools/build_legal.py): the footer's "Algemene voorwaarden" and "Privacy"
# lead there on every page built from this one
for _a, _b in [('href="/voorwaarden" data-page="Algemene voorwaarden"', 'href="voorwaarden.html"'),
               ('href="/privacy" data-page="Privacy"', 'href="privacy.html"')]:
    assert s.count(_a) == 1, _a
    s = s.replace(_a, _b)
# the plant guide is in the mockup (owner, 5 Dec: tools/build_plantgids.py): "Advies" in the header, the phone menu and the
# footer leads there on every page built from this one
_n = s.count('href="/plantgids" data-page="Plantgids"')
assert _n == 3, _n
s = s.replace('href="/plantgids" data-page="Plantgids"', 'href="plantgids.html"')
# the substrate is sold on its own too (owner, 4 Dec: many come only for it; tools/build_substraat.py): an eighth tile after
# the seven varieties on the phone and the tablet, where it fills the grid's last row; on desktop, where the seven stand in
# one row, a line under it beside "Alle maten en prijzen" (tools/substraat-home.css). "Substraat" in the footer's menu.
import calc3 as _c3
_bag = _c3.euro(_c3.BAG).replace(' ', '&nbsp;')
_t = ('<article class="sd-it sd-sub"><a href="substraat.html" aria-label="Tuinturf-substraat, ' + _c3.euro(_c3.BAG) + ' per zak van 40 liter, ook los te koop">'
      '<div class="sd-ph"><img src="img/tuinturf-sm.webp" alt="Tuinturf-substraat" loading="lazy"></div><h3>Tuinturf-substraat</h3>'
      '<p class="sd-b">Voor het plantgat</p><p class="sd-pr"><span class="sd-v">per zak</span><b>' + _bag + '</b>'
      '<span class="sd-s">40 liter, ook los te koop</span></p></a></article>')
_l = ('<a class="sd-subl" href="substraat.html"><img src="img/tuinturf-sm.webp" alt="" loading="lazy" width="44" height="44">'
      '<span>Ook los te koop: <u>Tuinturf-substraat</u>, ' + _bag + ' per zak van 40&nbsp;liter</span></a>')
_a = '</article></div><div class="sd-ft"><a class="sd-more"'
assert s.count(_a) == 1
s = s.replace(_a, '</article>' + _t + SD_FIELD + '</div><div class="sd-ft">' + _l + '<a class="sd-more"')
assert s.count('class="sd-field"') == 1
_a = '<li><a href="assortiment.html">Planten</a></li><li><a href="#waarom">Over ons</a></li>'
assert s.count(_a) == 1
s = s.replace(_a, '<li><a href="assortiment.html">Planten</a></li><li><a href="substraat.html">Substraat</a></li><li><a href="#waarom">Over ons</a></li>')
s = s.replace('</head>', '<style id="substraat-home-css">' + (D / 'tools' / 'substraat-home.css').read_text() + '</style></head>', 1)
# the homepage cards are columns of their own; the names of one row are made equally tall (owner, 5 Dec: on his iPhone the
# former row subgrid let the name run over the photo). tools/sd-rows.js, before </body>
s = s.replace('</body>', '<script id="sd-rows-js">' + (D / 'tools' / 'sd-rows.js').read_text() + '</script></body>', 1)
# "Veelgestelde vragen" after "Van ons veld naar uw tuin" (Fable's plan, owner 8 Dec): four questions a buyer still has
# here, none of them said by the blocks above (price, delivery, payment, guarantee are); the facts from the plant guide
# (tools/plantgids_texts.py), the guarantee (tools/build_garantie4.py) and the terms (tools/legal_texts.py); no figures that
# no source carries (owner: facts yes, numbers no). Styles: tools/home-faq.css. The seasonal line's script below.
HQ = [
    ('Groeit een rhododendron in mijn grond?',
     'Rhododendrons willen zure, losse grond met veel humus. Zandgrond en veengrond zijn goed. Op zware klei plant u op een verhoogd bed, '
     'op kalkrijke grond in een verhoogd bed van zure grond of substraat. Meer daarover in de <a href="plantgids.html#grond">plantgids</a>.'),
    ('Zon of schaduw: waar staat hij het best?',
     'Het liefst in lichte halfschaduw, uit de wind. Nova Zembla, Catawbiense Grandiflorum, Catawbiense Boursault en Roseum Elegans '
     'verdragen ook volle zon, als de grond niet uitdroogt. Ponticum en Ponticum Roseum staan ook goed in de schaduw.'),
    ('Heb ik substraat nodig?',
     'Is uw grond al zuur en humusrijk, dan niet. Anders mengt u de grond uit het plantgat met zuur substraat, zoals ons '
     '<a href="substraat.html">tuinturf-substraat</a>; reken op 1&nbsp;zak van 40&nbsp;liter per plant. Dat is dan ook een voorwaarde voor de '
     '<a href="garantie.html">aangroeigarantie</a>.'),
    ('Kan ik mijn bestelling nog annuleren?',
     'Ja, kosteloos, tot wij rooien, vlak voor de afgesproken dag; helemaal of voor een deel. Na de levering geldt voor planten geen '
     'bedenktijd: het zijn levende planten. Annuleren doet u via <a href="annuleren.html">Koop ongedaan maken</a>, per e-mail of telefonisch.'),
]
_qs = [f'<details><summary>{q}</summary><p>{a}</p></details>' for q, a in HQ]
HQ_HTML = ('<section class="hq" id="vragen" aria-labelledby="h-vragen"><div class="in"><h2 id="h-vragen">Veelgestelde vragen.</h2>'
           '<div class="hq-faq"><div>' + ''.join(_qs[:2]) + '</div><div>' + ''.join(_qs[2:]) + '</div></div></div></section>')
assert s.count('</main>') == 1
s = s.replace('</main>', HQ_HTML + '</main>', 1)
s = s.replace('</head>', '<style id="home-faq-css">' + (D / 'tools' / 'home-faq.css').read_text() + '</style></head>', 1)
# the seasonal line: the month of the visitor's device picks the text (Fable's texts, true to the plant guide's calendar)
# "Planten kan het hele jaar." (owner, 9 Dec: a visitor must see what this month is good for and the seasons of the year,
# without crowding the cards; Fable's design, owner: "переноси", the bloom pink, no line about digging all year, the bloom
# row stays). Its own section right after "Zeven soorten", before the hedge calculator. Without the script: the heading,
# the calendar and its caption (true in every month); the script adds the line for now and marks the month.
_MS = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec']
_u = '<u hidden></u>'
def _seg(a, b, c):
    return f'<i class="{c}" style="grid-column:{a}/{b + 1}"></i>'
JR_HTML = ('<section class="jr" id="planttijd" aria-labelledby="h-jaar"><div class="in"><div class="jr-g">'
           '<div><h2 id="h-jaar">Planten kan<br>het hele jaar.</h2><p class="jr-now" hidden></p></div>'
           '<div class="jr-r"><ol class="jr-cal" aria-hidden="true">'
           '<li class="jr-mh"><span></span><span class="jr-b">' + _u
           + ''.join(f'<b style="grid-column:{i + 1}"><span class="c">{m[0].upper()}</span><span class="s">{m}</span></b>' for i, m in enumerate(_MS))
           + '</span></li>'
           '<li><span class="jr-l">Planten</span><span class="jr-b">' + _u + _seg(1, 12, 'lt') + _seg(3, 4, '') + _seg(9, 10, '') + '</span></li>'
           '<li><span class="jr-l">Bloei</span><span class="jr-b">' + _u + _seg(4, 4, 'bl lt') + _seg(5, 6, 'bl') + '</span></li>'
           '</ol><p class="jr-cap"><span>Planten: het best in maart–april en september–oktober.</span> '
           '<span>Bloei: mei–juni; Cunningham’s White al in april.</span></p></div>'
           '<p class="jr-more"><a href="plantgids.html#jaar">De hele kalender in de plantgids</a></p></div></div></section>')
_calc = '<section class="sx" id="haag"'
assert s.count(_calc) == 1
s = s.replace(_calc, JR_HTML + _calc, 1)
s = s.replace('</head>', '<style id="planttijd-css">' + (D / 'tools' / 'planttijd.css').read_text() + '</style></head>', 1)
s = s.replace('</body>', '<script id="planttijd-js">(function(){var s=document.getElementById("planttijd");if(!s)return;'
              'var m=new Date().getMonth()+1,N=["januari","februari","maart","april","mei","juni","juli","augustus","september","oktober","november","december"],'
              't=m>=11||m<=2?"planten kan, zolang de grond niet bevroren is.":m===3?"het beste moment om te planten."'
              ':m===4?"het beste moment om te planten. Cunningham’s White bloeit al.":m<=6?"de rhododendrons bloeien. Planten kan ook nu."'
              ':m<=8?"planten kan; geef bij droog weer ruim water.":"het beste moment om te planten.";'
              'var p=s.querySelector(".jr-now");p.innerHTML="<b>Nu, in "+N[m-1]+":</b> "+t;p.hidden=false;'
              '[].forEach.call(s.querySelectorAll(".jr-b > u"),function(u){u.style.gridColumn=m;u.hidden=false});'
              'var b=s.querySelectorAll(".jr-mh .jr-b > b")[m-1];if(b)b.className="now"})();</script></body>', 1)
# (owner, 9 Dec: "поменяли у нас на сайте логотип везде") the logo r13 "01 lijn" in the header, its own colour (#5e1d31);
# the link keeps its label, so the image is decoration; the monogram is the site's icon. Files: img/logo/ (the drawing's own
# box), the full set in docs/brand/logo-r13/. Styles: tools/logo.css
s, _nl = re.subn(r'<span class="inline-flex items-center gap-2\.5 text-fg"><svg viewBox="0 0 40 40".*?</svg><span class="flex flex-col leading-none">'
                 r'<span[^>]*>Top Rhododendrons</span></span></span>',
                 '<img class="hd-logo" src="img/logo/top-rhododendrons-web.svg" alt="" width="208" height="42">', s, flags=re.S)
assert _nl == 1, _nl
# (10 Dec) the logo's web version (owner's own, docs/brand/logo-r13-web/): heavier lines that hold at 32–56 px; the icon is
# the burgundy tile with the light monogram (svg, a 32 px png for older browsers, 180 px for the iPhone home screen)
s = s.replace('</head>', '<link rel="icon" type="image/svg+xml" href="img/logo/favicon.svg">'
              '<link rel="icon" type="image/png" sizes="32x32" href="img/logo/favicon-32.png">'
              '<link rel="icon" type="image/png" sizes="16x16" href="img/logo/favicon-16.png">'   # (owner, 13 Dec) the T and the R apart from 32 px up; at 16 px still joined
              '<link rel="apple-touch-icon" href="img/logo/apple-touch-icon.png">'
              '<style id="logo-css">' + (D / 'tools' / 'logo.css').read_text() + '</style></head>', 1)
# the primary action buttons, "Goudrand" (owner, 13 Dec): tools/buttons.css, last in the shared head
s = s.replace('</head>', '<style id="buttons-css">' + (D / 'tools' / 'buttons.css').read_text() + '</style></head>', 1)
# the homepage's description for search (audit, 7 Dec: it had none); the pages built from index.html take it out and put
# their own in (their builders strip it)
assert 'name="description"' not in s
s = re.sub(r'(<title>[^<]*</title>)', r'\1<meta name="description" content="Rhododendrons van de kweker: zeven soorten van 40 tot 225 cm, '
           r'vers gerooid met kluit, met 3 maanden aangroeigarantie. Familiekwekerij in Otterlo sinds 2001; bezorgd in heel Nederland of af '
           r'te halen in Wekerom.">', s, count=1)
(D / 'index.html').write_text(s)
print('ok', len(s))
