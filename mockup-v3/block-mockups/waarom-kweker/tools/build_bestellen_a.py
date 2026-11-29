# Mockup tool (not site code): bestellen.html, variant A «Eén rustige pagina»: the checkout, where the cart's
# "Verder naar bestellen" leads. Everything on one page, the shortest way to "Bestellen en betalen".
#   from 1024 px: the form on the left (Uw gegevens; Bezorgen of afhalen; Betalen; a note), the order on the right, in view
#                 while scrolling: lines, substrate, delivery, total including btw
#   below it:     the order first, compact, with the total (it opens to show the lines), then the form, the total, the button
# The page reads the mockup's cart (tools/fase1c.js: sessionStorage "tb-cart", {lines, bags, bagPrice}) and follows it when
# the drawer changes it. An empty cart gives a calm empty state; ?voorbeeld=1 fills an empty cart with a sample for review.
# Nothing is sent: the form validates (required fields, Dutch postcode) and shows a confirmation, as the wholesale form does.
# Built from the finished index.html like assortiment.html (tools/build_assortiment_a.py): header, cart, phone menu and
# footer are kept, <main> is replaced, the homepage anchors become links, the calculator's style and script are dropped.
# Facts: tools/calc3.py (delivery, bag) and the homepage (payment, pick-up, hours). Styles: tools/bestellen_a.css.
# Usage: python3 tools/build_bestellen_a.py [dir]
import re, pathlib, sys, html, json
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import calc3, soort
D = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '.')
s = (D / 'index.html').read_text()
i = s.index('<main id="main"'); j = s.index('</main>') + len('</main>')
head, tail = s[:i], s[j:]
head, n1 = re.subn(r'<style id="calc3-css">.*?</style>', '', head, count=1, flags=re.S)
tail, n2 = re.subn(r'<script id="calc3-js">.*?</script>', '', tail, count=1, flags=re.S)
assert n1 == 1 and n2 == 1
assert head.count('</head>') == 1 and tail.count('</body>') == 1 and 'name="description"' not in head


def links(t):
    # as in tools/build_assortiment_a.py: the homepage anchors become links to the homepage, the logo goes home (markup only)
    parts = re.split(r'(<script\b.*?</script>)', t, flags=re.S)
    for k in range(0, len(parts), 2):
        for a in ['#waarom', '#kweker', '#hoe']:
            parts[k] = re.sub(r'href="' + a + r'"(?![^>]*data-page)', f'href="index.html{a}"', parts[k])
        parts[k] = re.sub(r'href="#assortiment"(?![^>]*data-page)', 'href="assortiment.html"', parts[k])   # the cart's "Bekijk de planten"
        parts[k] = parts[k].replace('<a href="/" data-home ', '<a href="index.html" ')
    return ''.join(parts)


head, tail = links(head), links(tail)
# the cart's own button leads to this page; here it closes the drawer (the script below)
a = '<a class="cd-btn" href="/bestellen" data-page="Bestellen">'
assert tail.count(a) == 1
tail = tail.replace(a, '<a class="cd-btn" href="bestellen.html">')

DELIVERY = 75
assert '75' in calc3.BEZORGEN[1] and calc3.BAG == 16.5
ROUTE = 'https://www.google.com/maps/dir/?api=1&destination=52.0914891%2C5.7283254'
assert ROUTE.replace('&', '&amp;') in s or ROUTE in s
ARROW = ('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" '
         'aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>')
CHEV = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 6 8 10.5 12.5 6"/></svg>'
EXT = ' target="_blank" rel="noopener noreferrer"'


def field(k, label, typ='text', req=True, auto='', w=False, hint='', extra=''):
    opt = '' if req else ' <i>(optioneel)</i>'
    desc = (f'h-{k} ' if hint else '') + f'e-{k}'
    h = f'<p class="bs-hint" id="h-{k}">{hint}</p>' if hint else ''
    return (f'<div class="bs-f{" w" if w else ""}" data-f="{k}"><label for="{k}">{label}{opt}</label>'
            f'<input id="{k}" name="{k}" type="{typ}"{" required" if req else ""} aria-describedby="{desc}"'
            f'{f" autocomplete={chr(34)}{auto}{chr(34)}" if auto else ""}{extra}>{h}<p class="bs-err" id="e-{k}" aria-live="polite"></p></div>')


def pay(v, title, sub='', icons=(), checked=False):
    ic = ''.join(f'<img src="img/pay/{n}.svg" alt="" width="38" height="24">' for n in icons)
    return (f'<label><input type="radio" name="betalen" value="{v}"{" checked" if checked else ""}><span><i class="bs-dot"></i>'
            f'<span class="bs-pt"><b>{title}</b>' + (f'<small>{sub}</small>' if sub else '') + '</span>'
            + (f'<span class="bs-pi" aria-hidden="true">{ic}</span>' if ic else '') + '</span></label>')


HEAD = ('<section class="bs-head" aria-labelledby="h-bs"><div class="in">'
        '<nav class="bs-crumb" aria-label="Kruimelpad"><a href="index.html">Home</a><span aria-hidden="true">›</span>'
        '<a href="assortiment.html">Assortiment</a><span aria-hidden="true">›</span><span aria-current="page">Bestellen</span></nav>'
        '<h1 id="h-bs" tabindex="-1">Bestellen.</h1>'
        # the empty cart (the drawer's own words)
        '<div class="bs-say bs-empty" hidden><p>Kies een soort en een maat. U&nbsp;bestelt vanaf 1&nbsp;plant.</p>'
        '<div class="bs-do"><a class="bs-pill" href="assortiment.html">Bekijk de planten</a></div></div>'
        # the confirmation
        '<div class="bs-say bs-done" role="status" hidden><p>Uw bestelling is ontvangen. U&nbsp;krijgt een bevestiging op <b data-o="email"></b>.</p>'
        '<p data-o="next"></p>'
        '<div class="bs-do"><a class="bs-go" href="index.html"><span>Terug naar de homepage</span>' + ARROW + '</a></div></div>'
        '</div></section>')

SUM = ('<aside class="bs-sum" aria-labelledby="h-sum"><div class="bs-card">'
       '<div class="bs-sh"><div><h2 id="h-sum">Uw bestelling.</h2><span class="bs-cnt" data-o="count"></span></div>'
       '<button class="bs-tg" type="button" aria-expanded="false" aria-controls="bs-body"><b data-o="total"></b>' + CHEV + '</button></div>'
       '<div class="bs-body" id="bs-body"><ul class="bs-lines"></ul>'
       '<dl class="bs-tot"><div><dt data-o="subl"></dt><dd data-o="sub"></dd></div>'
       '<div><dt data-o="wayl"></dt><dd data-o="wayp"></dd></div>'
       '<div class="bs-total"><dt>Totaal<i>inclusief btw</i></dt><dd data-o="total"></dd></div></dl>'
       '<div class="bs-foot"><p class="bs-gar">Met 3&nbsp;maanden <a class="bs-u" href="garantie.html">aangroeigarantie</a>.</p>'
       '<button class="bs-edit bs-u" type="button" data-cart>Wijzigen</button></div>'
       '</div></div></aside>')

S1 = ('<section class="bs-sec" aria-labelledby="h-s1"><h2 id="h-s1">Uw gegevens.</h2><div class="bs-fs">'
      + field('naam', 'Naam', auto='name', w=True)
      + field('email', 'E-mailadres', 'email', auto='email')
      + field('tel', 'Telefoonnummer', 'tel', auto='tel', hint='Om de dag met u af te spreken.')
      + '</div></section>')

S2 = ('<section class="bs-sec" aria-labelledby="h-s2"><h2 id="h-s2">Bezorgen of afhalen.</h2>'
      '<div class="bs-way" role="radiogroup" aria-labelledby="h-s2">'
      '<label><input type="radio" name="wijze" value="bezorgen" checked><span><i class="bs-dot"></i><span><b>Bezorgen</b>'
      '<small>In Nederland, met eigen vervoer</small></span><em>€&nbsp;75</em></span></label>'
      '<label><input type="radio" name="wijze" value="afhalen"><span><i class="bs-dot"></i><span><b>Afhalen</b>'
      '<small>Op het veld in Wekerom</small></span><em>Gratis</em></span></label></div>'
      '<p class="bs-day" data-o="day"></p>'
      '<div data-way="bezorgen"><div class="bs-fs bs-pc">'
      + field('postcode', 'Postcode', auto='postal-code', extra=' inputmode="text" maxlength="7" autocapitalize="characters"')
      + field('huisnr', 'Huisnummer', auto='address-line2', extra=' maxlength="10"')
      + '</div><div class="bs-fs">'
      + field('straat', 'Straat', auto='address-line1')
      + field('plaats', 'Plaats', auto='address-level2')
      + '</div></div>'
      '<dl class="bs-pick" data-way="afhalen" hidden>'
      '<div><dt>Waar</dt><dd><span>Apeldoornseweg, Wekerom</span>'
      f'<a class="bs-go" href="{html.escape(ROUTE)}"{EXT}><span>Route</span>' + ARROW + '</a></dd></div>'
      '<div><dt>Open</dt><dd><span>ma–vr 08:00–17:00</span><span>za 09:00–13:00</span></dd></div></dl>'
      '</section>')

S3 = ('<section class="bs-sec" aria-labelledby="h-s3"><h2 id="h-s3">Betalen.</h2>'
      '<div class="bs-pay" role="radiogroup" aria-labelledby="h-s3">'
      + pay('ideal', 'iDEAL', icons=('ideal',), checked=True)
      + pay('kaart', 'Creditcard', icons=('visa', 'mastercard'))
      + pay('overschrijving', 'Per overschrijving')
      + pay('ontvangst', 'Bij ontvangst', 'pin of contant')
      + pay('factuur', 'Op factuur', 'zakelijk')
      + '</div><div class="bs-fs" data-pay="factuur" hidden>' + field('bedrijf', 'Bedrijfsnaam', auto='organization', w=True) + '</div>'
      '</section>')

S4 = ('<section class="bs-sec bs-note" aria-label="Opmerking"><div class="bs-fs"><div class="bs-f w" data-f="opmerking">'
      '<label for="opmerking">Opmerking <i>(optioneel)</i></label>'
      '<textarea id="opmerking" name="opmerking" rows="3" aria-describedby="h-opmerking"></textarea>'
      '<p class="bs-hint" id="h-opmerking">Bijvoorbeeld een dag die u goed uitkomt.</p></div></div></section>')

END = ('<div class="bs-end"><dl><div><dt>Totaal<i>inclusief btw</i></dt><dd data-o="total"></dd></div></dl>'
       '<div class="bs-send"><button class="bs-pill" type="submit">Bestellen en betalen</button></div>'
       '<p class="bs-err" id="e-send" aria-live="polite"></p>'
       '<p class="bs-legal">Met uw bestelling gaat u akkoord met de <a class="bs-u" href="/voorwaarden" data-page="Algemene voorwaarden">algemene voorwaarden</a>. '
       'Zo gaan wij om met uw gegevens: <a class="bs-u" href="/privacy" data-page="Privacy">privacy</a>.</p>'
       '<p class="bs-help">Liever persoonlijk bestellen? Bel <a class="bs-u nb" href="tel:+31620104312">06&nbsp;20&nbsp;10&nbsp;43&nbsp;12</a> of stuur een '
       f'<a class="bs-u" {calc3.WA}>WhatsApp</a>.</p></div>')

FLOW = ('<section class="bs-flow" aria-label="Bestelling" hidden><div class="in bs-grid">' + SUM
        + '<form class="bs-form" novalidate>' + S1 + S2 + S3 + S4 + END + '</form></div></section>')

MAIN = '<main id="main" tabindex="-1" class="bsm" data-state="load">' + HEAD + FLOW + '</main>'
assert 'srcset' not in MAIN

# name -> photo (the catalogue's small portrait) and its focus point
PH = {v['n']: [f'img/{v["slug"]}-2-sm.webp', soort.V[v['slug']][7]] for v in soort.SOORTEN}
for p, _ in PH.values():
    assert (D / p).exists(), p
SAMPLE = [{'name': 'Catawbiense Boursault', 'size': '40–50 cm', 'qty': 1, 'price': 19.5},
          {'name': 'Nova Zembla', 'size': '60–80 cm', 'qty': 18, 'price': 31.5}]
assert all(l['name'] in PH for l in SAMPLE)

JS = r'''<script id="bestellen-a-js">(function(){
var PH=__PH__,SAMPLE=__SAMPLE__,DELIVERY=__DELIVERY__;
var m=document.querySelector('.bsm');if(!m)return;
var h1=m.querySelector('h1'),flow=m.querySelector('.bs-flow'),empty=m.querySelector('.bs-empty'),done=m.querySelector('.bs-done'),
 f=m.querySelector('.bs-form'),list=m.querySelector('.bs-lines'),tg=m.querySelector('.bs-tg'),cd=document.getElementById('winkelwagen');
var eur=new Intl.NumberFormat('nl-NL',{style:'currency',currency:'EUR'});
function out(k,t){[].forEach.call(m.querySelectorAll('[data-o="'+k+'"]'),function(e){e.textContent=t})}
function read(){try{var c=JSON.parse(sessionStorage.getItem('tb-cart'));if(c&&c.lines)return c}catch(e){}return{lines:[],bags:0,bagPrice:0}}
/* review: ?voorbeeld=1 fills an empty cart with a sample, through the cart's own function */
var c0=read();
if(/[?&]voorbeeld=1\b/.test(location.search)&&!c0.lines.length&&!c0.bags&&typeof window.tbCartAdd==='function')SAMPLE.forEach(function(l){window.tbCartAdd(l)});
function way(){return f.elements.wijze.value}
function row(title,sub,amount,ph){
 var li=document.createElement('li'),p=document.createElement('p'),b=document.createElement('b'),s=document.createElement('span'),a=document.createElement('p'),pic;
 if(ph){pic=document.createElement('img');pic.src=ph[0];pic.alt='';pic.width=48;pic.height=60;pic.style.objectPosition=ph[1]}
 else{pic=document.createElement('i');pic.setAttribute('aria-hidden','true');pic.innerHTML='<svg viewBox="0 0 24 24"><path d="M7 8h10l1.5 12h-13L7 8Z"/><path d="M9 8c0-2 1-4 3-4s3 2 3 4"/></svg>'}
 b.textContent=title;s.textContent=sub;p.appendChild(b);p.appendChild(s);a.className='bs-am';a.textContent=eur.format(amount);
 li.appendChild(pic);li.appendChild(p);li.appendChild(a);list.appendChild(li)}
function draw(){
 if(m.getAttribute('data-state')==='done')return;
 var c=read(),plants=0,sum=0,any=c.lines.length>0||c.bags>0;
 m.setAttribute('data-state',any?'order':'empty');flow.hidden=!any;empty.hidden=any;
 h1.textContent=any?'Bestellen.':'Uw winkelwagen is nog leeg.';
 if(!any)return;
 list.textContent='';
 c.lines.forEach(function(l){plants+=l.qty;sum+=l.qty*l.price;row(l.qty+' × '+l.name,l.size+', '+eur.format(l.price)+' per plant',l.qty*l.price,PH[l.name])});
 if(c.bags){sum+=c.bags*c.bagPrice;row(c.bags+' × Tuinturf-substraat','zak van 40 L, '+eur.format(c.bagPrice)+' per zak',c.bags*c.bagPrice,null)}
 var del=way()==='bezorgen',total=sum+(del?DELIVERY:0);
 out('count',plants+(plants===1?' plant':' planten')+(c.bags?', '+c.bags+(c.bags===1?' zak':' zakken')+' substraat':''));
 out('sub',eur.format(sum));out('subl',c.bags?'Planten en substraat':'Planten');out('wayl',del?'Bezorgen':'Afhalen in Wekerom');out('wayp',del?eur.format(DELIVERY):'Gratis');out('total',eur.format(total));
 out('day','Samen kiezen we de dag van '+(del?'bezorgen':'afhalen')+', wanneer het u uitkomt.'+(del?' Meestal binnen een week.':''));
 tg.setAttribute('aria-label','Uw bestelling '+(tg.getAttribute('aria-expanded')==='true'?'verbergen':'tonen')+', totaal '+eur.format(total));
 [].forEach.call(m.querySelectorAll('[data-way]'),function(e){e.hidden=e.getAttribute('data-way')!==way()});
 var fac=f.elements.betalen.value==='factuur';
 m.querySelector('[data-pay="factuur"]').hidden=!fac;m.querySelector('.bs-gar').hidden=fac;   /* the guarantee is for private buyers */
}
draw();
/* the drawer changes the cart: follow it */
var tot=cd&&cd.querySelector('[data-cd-total]');
if(tot&&'MutationObserver' in window)new MutationObserver(draw).observe(tot,{childList:true,characterData:true,subtree:true});
/* on this page the drawer's "Verder naar bestellen" closes the drawer */
if(cd)cd.addEventListener('click',function(e){var a=e.target.closest('.cd-btn');if(a){e.preventDefault();var x=cd.querySelector('.cd-x');if(x)x.click()}});
tg.addEventListener('click',function(){tg.setAttribute('aria-expanded',tg.getAttribute('aria-expanded')==='true'?'false':'true');draw()});
f.addEventListener('change',function(e){if(e.target.name==='wijze'||e.target.name==='betalen')draw()});

/* the form: required fields, e-mail, phone, Dutch postcode; an error line clears while typing */
var PC=/^[1-9][0-9]{3} ?[A-Za-z]{2}$/;
var RULES={naam:['Vul uw naam in.'],email:['Vul een geldig e-mailadres in.',function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)}],
 tel:['Vul een telefoonnummer in.',function(v){return v.replace(/\D/g,'').length>=9}],
 postcode:['Vul een postcode in, bijvoorbeeld 6733 AB.',function(v){return PC.test(v)}],huisnr:['Vul een huisnummer in.',function(v){return /\d/.test(v)}],
 straat:['Vul een straat in.'],plaats:['Vul een plaats in.'],bedrijf:['Vul een bedrijfsnaam in.']};
function check(k){var el=f.elements[k],v=el.value.trim(),r=RULES[k],ok=el.closest('[hidden]')?true:(r[1]?r[1](v):v.length>0);
 el.setAttribute('aria-invalid',ok?'false':'true');document.getElementById('e-'+k).textContent=ok?'':r[0];return ok}
Object.keys(RULES).forEach(function(k){var el=f.elements[k];
 el.addEventListener('input',function(){if(el.getAttribute('aria-invalid')==='true')check(k)});
 el.addEventListener('blur',function(){if(k==='postcode'){var v=el.value.trim();if(PC.test(v))el.value=v.slice(0,4)+' '+v.slice(-2).toUpperCase()}
  if(el.value.trim()||el.getAttribute('aria-invalid')==='true')check(k)})});
f.addEventListener('submit',function(e){e.preventDefault();
 var bad=Object.keys(RULES).filter(function(k){return !check(k)}),send=document.getElementById('e-send');
 if(bad.length){send.textContent=bad.length===1?'Nog 1 veld om in te vullen.':'Nog '+bad.length+' velden om in te vullen.';f.elements[bad[0]].focus();return}
 send.textContent='';
 /* the mockup sends nothing: the confirmation, the order as it was placed */
 var del=way()==='bezorgen';
 out('email',f.elements.email.value.trim());
 out('next','Samen kiezen we de dag van '+(del?'bezorgen':'afhalen')+', wanneer het u uitkomt.');
 m.setAttribute('data-state','done');h1.textContent='Dank u wel.';done.hidden=false;
 document.title='Bestelling ontvangen | Top Rhododendrons';
 window.scrollTo(0,0);h1.focus({preventScroll:true})});
})();</script>'''
JS = (JS.replace('__PH__', json.dumps(PH, ensure_ascii=False)).replace('__SAMPLE__', json.dumps(SAMPLE, ensure_ascii=False))
      .replace('__DELIVERY__', str(DELIVERY)))

TITLE = 'Bestellen | Top Rhododendrons'
DESC = ('Rond uw bestelling bij Top Rhododendrons af: bezorgen in Nederland voor € 75 per bestelling of gratis afhalen in Wekerom. '
        'Prijzen inclusief btw; de dag kiezen we samen.')
head = re.sub(r'<title>[^<]*</title>', '<title>' + html.escape(TITLE) + '</title><meta name="description" content="'
              + html.escape(DESC, quote=True) + '">', head, count=1)
head = head.replace('</head>', '<style id="bestellen-a-css">' + (D / 'tools' / 'bestellen_a.css').read_text() + '</style></head>')
tail = tail.replace('</body>', JS + '</body>')
page = head + MAIN + tail
assert page.count('name="description"') == 1
(D / 'bestellen.html').write_text(page)
print('bestellen.html', len(page))
