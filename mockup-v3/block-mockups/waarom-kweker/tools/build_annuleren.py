# Dropped 7 Dec (owner: "давай уберем эту страницу"), back 12 Dec (owner: "давай тогда вариант один": the law asks for it while
# substrate is sold online to private buyers; a small link in the footer, nothing on the homepage).
# Mockup tool (not site code): annuleren.html, "Koop ongedaan maken", the withdrawal function a web shop must have since
# 19 June 2026 (owner, 7 Dec: "Да, делай так"). Living plants have no withdrawal right after delivery (BW 6:230p, onder f;
# the European Commission's guidance 2021/C 525/01, 5.11.3; to be confirmed by the lawyer), but cancelling costs nothing
# until we dig them, and substrate keeps its 14 days, so the function stays. Linked from the footer of every page
# (tools/footer.py), the confirmation page (with the order number filled in) and the terms (voorwaarden.html#bedenktijd).
# What the law asks of it and how it is met here: easy to find (the footer), no account (only the order number and the
# e-mail), two steps (the order, then "Bevestig annulering"), and at once an acknowledgement with the date and time (on the
# screen, and the e-mail as it will look). A whole order or a part of it, as the two shops that have one do
# (docs/bestellen-concurrenten-2026-11-30.md). In the mockup nothing is sent.
# Built from the finished index.html like the legal pages: header, cart, phone menu and footer kept, <main> replaced.
# Styles: tools/legal.css (the head) + tools/annuleren.css.
# Usage: python3 tools/build_annuleren.py [dir]
import re, pathlib, sys, html
D = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '.')
OWN = 'annuleren.html'
s = (D / 'index.html').read_text()
i = s.index('<main id="main"'); j = s.index('</main>') + len('</main>')
head0, tail0 = s[:i], s[j:]
head0, n1 = re.subn(r'<style id="calc3-css">.*?</style>', '', head0, count=1, flags=re.S)
tail0, n2 = re.subn(r'<script id="calc3-js">.*?</script>', '', tail0, count=1, flags=re.S)
head0 = re.sub(r'<meta name="description" content="[^"]*">', '', head0, count=1)   # the homepage's own description is not this page's
assert n1 == 1 and n2 == 1 and 'name="description"' not in head0
CSS = (D / 'tools' / 'legal.css').read_text() + (D / 'tools' / 'annuleren.css').read_text()
TEL = '<a class="an-tel" href="tel:+31620104312">06&nbsp;20&nbsp;10&nbsp;43&nbsp;12</a>'
WA = '<a href="https://wa.me/31620297849" target="_blank" rel="noopener noreferrer">WhatsApp</a>'


def links(t):
    # as on the legal pages: the homepage anchors lead to the homepage, the logo goes home; this page's footer link is current
    parts = re.split(r'(<script\b.*?</script>)', t, flags=re.S)
    for k in range(0, len(parts), 2):
        for a in ['#waarom', '#kweker', '#hoe']:
            parts[k] = re.sub(r'href="' + a + r'"(?![^>]*data-page)', f'href="index.html{a}"', parts[k])
        parts[k] = re.sub(r'href="#assortiment"(?![^>]*data-page)', 'href="assortiment.html"', parts[k])
        parts[k] = parts[k].replace('<a href="/" data-home ', '<a href="index.html" ')
        parts[k] = parts[k].replace(f'href="{OWN}"', f'href="{OWN}" aria-current="page"')
    return ''.join(parts)


def field(k, label, typ='text', auto='', hint='', extra=''):
    h = f'<p class="an-hint" id="h-{k}">{hint}</p>' if hint else ''
    return (f'<div class="an-f"><label for="{k}">{label}</label>'
            f'<input id="{k}" name="{k}" type="{typ}" required aria-describedby="{"h-" + k + " " if hint else ""}e-{k}"'
            f'{f" autocomplete={chr(34)}{auto}{chr(34)}" if auto else ""}{extra}>{h}<p class="an-err" id="e-{k}" aria-live="polite"></p></div>')


def tile(v, label, checked=False):
    return (f'<label><input type="radio" name="wat" value="{v}"{" checked" if checked else ""}>'
            f'<span><i class="an-dot" aria-hidden="true"></i>{label}</span></label>')


S1 = ('<form class="an-step an-s1" novalidate aria-labelledby="h-s1"><p class="an-no">Stap 1 van 2</p><h2 id="h-s1">Uw bestelling.</h2><div class="an-fs">'
      + field('nr', 'Bestelnummer', auto='off', hint='Staat in uw orderbevestiging, bijvoorbeeld TR-10423.', extra=' autocapitalize="characters" spellcheck="false"')
      + field('email', 'E-mailadres', 'email', auto='email', hint='Waarmee u bestelde.')
      + '</div><fieldset class="an-what"><legend>Wat wilt u annuleren?</legend><div class="an-tiles">'
      + tile('heel', 'De hele bestelling', True) + tile('deel', 'Een deel') + '</div></fieldset>'
      '<div class="an-f an-deel" data-deel hidden><label for="deel">Welke planten of hoeveel substraat?</label>'
      '<textarea id="deel" name="deel" rows="3" aria-describedby="e-deel" placeholder="Bijvoorbeeld: 2 × Nova Zembla, 80–100 cm"></textarea>'
      '<p class="an-err" id="e-deel" aria-live="polite"></p></div>'
      '<div class="an-do"><button class="an-pill" type="submit">Verder</button></div></form>')
S2 = ('<div class="an-step an-s2" hidden><p class="an-no">Stap 2 van 2</p><h2 id="h-s2" tabindex="-1">Klopt dit?</h2>'
      '<dl class="an-sum"><div><dt>Bestelnummer</dt><dd data-v="nr"></dd></div><div><dt>E-mailadres</dt><dd data-v="email"></dd></div>'
      '<div><dt>U annuleert</dt><dd data-v="wat"></dd></div></dl>'
      '<div class="an-do"><button class="an-pill" type="button" data-confirm>Bevestig annulering</button>'
      '<button class="an-back" type="button" data-back>Wijzig</button></div></div>')
MAIL = ('<figure class="an-mail"><figcaption>Zo ziet de e-mail eruit</figcaption><div class="an-mh">'
        '<p><span class="an-ml">Van</span><span>Top Rhododendrons</span></p><p><span class="an-ml">Aan</span><span data-v="email"></span></p>'
        '<p><span class="an-ml">Onderwerp</span><span>Uw annulering is ontvangen, <span data-v="nr"></span></span></p></div>'
        '<div class="an-mb"><p>Goedendag,</p><p>Wij hebben uw annulering ontvangen op <span data-v="when"></span>.</p>'
        '<p>Bestelnummer: <span data-v="nr"></span><br>U annuleert: <span data-v="wat"></span></p>'
        '<p>Heeft u al betaald, dan betalen wij u binnen 14 dagen terug.</p>'
        '<p>Vragen? Bel 06&nbsp;20&nbsp;10&nbsp;43&nbsp;12 of stuur een WhatsApp naar 06&nbsp;20&nbsp;29&nbsp;78&nbsp;49.</p>'
        '<p>Met vriendelijke groet,<br>Top Rhododendrons</p></div></figure>')
S3 = ('<div class="an-step an-s3" hidden><h2 id="h-s3" tabindex="-1">Ontvangen.</h2>'
      '<p>Uw annulering is ontvangen op <b data-v="when"></b>. Wij hebben een bevestiging gestuurd naar <b data-v="email"></b>.</p>'
      + MAIL   # the refund is in the e-mail and in the rules beside it (review, 12 Dec: it stood there three times)
      + '<p class="an-mock">Dit is een voorbeeld: er is niets verstuurd.</p></div>')   # mockup only: the live site sends the e-mail and drops this line
# the rules as four moments on a line (owner, 12 Dec: the timeline; designed by an independent review, the line and the dots
# in the brand's sage-to-sand at the owner's word); "rooien" is about plants only, substrate has its own 14 days
HOW = ('<aside class="an-how" aria-labelledby="h-how">'
       '<h2 id="h-how">Zo werkt het.</h2><ol class="tl"><li><h3>Tot het rooien</h3><p><b>Planten</b> annuleert u kosteloos, de hele bestelling of een deel. Wij rooien vlak voor de afgesproken dag.</p></li><li><h3>Na de levering</h3><p><b>Planten</b> hebben geen bedenktijd: het zijn levende planten. Wel geldt de aangroeigarantie van 3&nbsp;maanden.</p></li><li><h3>Tot 14 dagen na ontvangst</h3><p><b>Substraat</b> mag terug. U brengt het op eigen kosten naar de kwekerij in Wekerom.</p></li><li><h3>Binnen 14 dagen na uw melding</h3><p><b>Uw geld terug,</b> als u al betaald had. Bij substraat mogen wij wachten tot het terug is.</p></li></ol><div class="tl-end"><p class="tl-more"><a href="voorwaarden.html#bedenktijd">Alles over annuleren en bedenktijd</a></p><p class="tl-contact"><span>Liever persoonlijk?</span> Bel <a class="an-tel" href="tel:+31620104312">06&nbsp;20&nbsp;10&nbsp;43&nbsp;12</a> of stuur een <a href="https://wa.me/31620297849">WhatsApp</a>.</p></div>'
       '</aside>')
# one grid for the whole page (owner, 12 Dec: "подтяни текст, выровняй"): the title and the form on the left, the rules
# beside both from the title down, so no empty corner above them; on the phone: title, form, rules
MAIN = ('<main id="main" tabindex="-1" class="lg an">'
        '<section class="lg-head" aria-labelledby="h-lg"><div class="in an-grid">'
        '<div class="an-intro"><nav class="lg-crumb" aria-label="Kruimelpad"><a href="index.html">Home</a><span aria-hidden="true">›</span><span aria-current="page">Koop ongedaan maken</span></nav>'
        '<h1 id="h-lg">Koop ongedaan maken.</h1><p class="lg-lead">Toch anders besloten? Hier annuleert u uw bestelling, helemaal of voor een deel. '
        'U krijgt meteen een bevestiging per e-mail.</p></div>'
        '<div class="an-flow">' + S1 + S2 + S3 + '</div>' + HOW + '</div></section></main>')
# the steps: the order (validated as in the checkout), "Klopt dit?", and on "Bevestig annulering" the moment it was received
JS = r'''<script id="annuleren-js">(function(){var m=document.querySelector('.an');if(!m)return;
var f=m.querySelector('.an-s1'),s2=m.querySelector('.an-s2'),s3=m.querySelector('.an-s3'),deel=m.querySelector('[data-deel]'),V={};
function q(n){return f.elements[n]}
var pre=/[?&]nr=([^&#]*)/.exec(location.search);if(pre)q('nr').value=decodeURIComponent(pre[1]).toUpperCase();
function wat(){return q('wat').value}
function sync(){deel.hidden=wat()!=='deel'}
[].forEach.call(f.querySelectorAll('input[name="wat"]'),function(r){r.addEventListener('change',sync)});sync();
function err(el,t){var e=document.getElementById('e-'+el.name);e.textContent=t;if(t)el.setAttribute('aria-invalid','true');else el.removeAttribute('aria-invalid');return !t}
function check(){var ok=true,first=null;
 [[q('nr'),q('nr').value.trim()?'':'Vul uw bestelnummer in.'],
  [q('email'),!q('email').value.trim()?'Vul uw e-mailadres in.':/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(q('email').value.trim())?'':'Vul een geldig e-mailadres in.'],
  [q('deel'),wat()==='deel'&&!q('deel').value.trim()?'Schrijf welke planten of hoeveel substraat u wilt annuleren.':'']
 ].forEach(function(x){if(!err(x[0],x[1])){ok=false;if(!first)first=x[0]}});
 if(first)first.focus();return ok}
[q('nr'),q('email'),q('deel')].forEach(function(el){el.addEventListener('input',function(){if(el.getAttribute('aria-invalid'))err(el,'')})});
function fill(){[].forEach.call(m.querySelectorAll('[data-v]'),function(e){e.textContent=V[e.getAttribute('data-v')]||''})}
function show(a,b,h){a.hidden=true;b.hidden=false;var t=b.querySelector('h2');t.focus({preventScroll:true});
 var y=b.getBoundingClientRect().top+scrollY-110;if(y<scrollY)scrollTo(0,Math.max(0,y))}
f.addEventListener('submit',function(e){e.preventDefault();if(!check())return;
 V.nr=q('nr').value.trim().toUpperCase();V.email=q('email').value.trim();V.wat=wat()==='deel'?q('deel').value.trim():'de hele bestelling';fill();show(f,s2)});
s2.querySelector('[data-back]').addEventListener('click',function(){show(s2,f)});
s2.querySelector('[data-confirm]').addEventListener('click',function(){var d=new Date();
 V.when=d.toLocaleDateString('nl-NL',{weekday:'long',day:'numeric',month:'long',year:'numeric'})+' om '+('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2);
 fill();m.classList.add('an-done');show(s2,s3)});
})();</script>'''
head = re.sub(r'<title>[^<]*</title>', '<title>Koop ongedaan maken | Top Rhododendrons</title><meta name="description" content="'
              + html.escape('Toch anders besloten? Annuleer uw bestelling bij Top Rhododendrons, helemaal of voor een deel. '
                            'U krijgt meteen een bevestiging per e-mail.', quote=True) + '">', head0, count=1)
head = head.replace('</head>', '<style id="annuleren-css">' + CSS + '</style></head>', 1)
t = links(head + MAIN + tail0.replace('</body>', JS + '</body>', 1))
assert t.count('name="description"') == 1 and t.count(f'href="{OWN}" aria-current="page"') >= 1
(D / OWN).write_text(t)
print(OWN, len(t))
