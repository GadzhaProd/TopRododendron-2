# Mockup tool (not site code): bestellen.html, variant A «Eén rustige pagina»: the checkout, where the cart's
# "Verder naar bestellen" leads. Everything on one page, the shortest way to "Bestellen en betalen".
#   from 1024 px: the form on the left (Uw gegevens; Bezorgen of afhalen; Betalen; a note), the order on the right, in view
#                 while scrolling: lines, substrate, delivery, total including btw
#   below it:     the order first, compact, with the total (it opens to show the lines), then the form, the total, the button
#   last:         "Na uw bestelling." in three short steps (variant C's idea), the one place that says what follows
# Copy and behaviour: docs/bestellen-besluiten-2026-11-29.md ("Что поменять на странице оформления", points 1-25; approved
# 29 Nov): nothing preselected for delivery or pick-up, three payment methods, "Ik bestel zakelijk", the Wadden line, the
# 25+ line, the payment and terms lines above the button, the confirmation with an emptied cart.
# The page reads the mockup's cart (tools/fase1c.js: sessionStorage "tb-cart", {lines, bags, bagPrice}) and follows it when
# the drawer changes it. An empty cart gives a calm empty state; ?voorbeeld=1 fills an empty cart with a sample for review.
# Nothing is sent: the form validates (required fields, Dutch postcode) and shows a confirmation, as the wholesale form does.
# Built from the finished index.html like assortiment.html (tools/build_assortiment_a.py): header, cart, phone menu and
# footer are kept, <main> is replaced, the homepage anchors become links, the calculator's style and script are dropped.
# Facts: tools/calc3.py (delivery, bag), the homepage (pick-up, hours) and the decisions document. Styles: tools/bestellen_a.css.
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


def pay(v, title, line, sub='', icons=(), checked=False):
    # a method and, when chosen, its own line (when and how the customer pays)
    ic = ''.join(f'<img src="img/pay/{n}.svg" alt="" width="38" height="24">' for n in icons)
    return (f'<label><input type="radio" name="betalen" value="{v}"{" checked" if checked else ""}><span><i class="bs-dot"></i>'
            f'<span class="bs-pt"><b>{title}</b>' + (f'<small>{sub}</small>' if sub else '') + f'<small class="bs-pl">{line}</small></span>'
            + (f'<span class="bs-pi" aria-hidden="true">{ic}</span>' if ic else '') + '</span></label>')


def tick(k, label):
    return (f'<label class="bs-ck"><input type="checkbox" name="{k}" id="{k}"><span><i class="bs-box" aria-hidden="true">'
            f'<svg viewBox="0 0 16 16"><path d="M3.5 8.5 6.5 11.5 12.5 4.5"/></svg></i>{label}</span></label>')


def address(pre=''):
    # postcode, house number, addition; then street and town (the live site fills these two from the postcode; here they are
    # plain fields, and only the sample postcode 6731 DB fills them, as mock behaviour)
    return ('<div class="bs-fs bs-pc">'
            + field(pre + 'postcode', 'Postcode', auto='postal-code', extra=' maxlength="7" autocapitalize="characters"')
            + field(pre + 'huisnr', 'Huisnummer', extra=' maxlength="6" inputmode="numeric"')
            + field(pre + 'toev', 'Toevoeging', req=False, extra=' maxlength="6"')
            + '</div><div class="bs-fs">'
            + field(pre + 'straat', 'Straat', auto='address-line1')
            + field(pre + 'plaats', 'Plaats', auto='address-level2')
            + '</div>')


TELA = '<a class="bs-u nb" href="tel:+31620104312">06&nbsp;20&nbsp;10&nbsp;43&nbsp;12</a>'
WAA = f'<a class="bs-u" {calc3.WA}>WhatsApp</a>'
OFFERTE = 'groothandel.html#offerte'
assert 'id="offerte"' in (D / 'groothandel.html').read_text()

HEAD = ('<section class="bs-head" aria-labelledby="h-bs"><div class="in">'
        '<nav class="bs-crumb" aria-label="Kruimelpad"><a href="index.html">Home</a><span aria-hidden="true">›</span>'
        '<a href="assortiment.html">Assortiment</a><span aria-hidden="true">›</span><span aria-current="page">Bestellen</span></nav>'
        '<h1 id="h-bs" tabindex="-1">Bestellen.</h1>'
        # the empty cart (the drawer's own words)
        '<div class="bs-say bs-empty" hidden><p>Kies een soort en een maat. U&nbsp;bestelt vanaf 1&nbsp;plant.</p>'
        '<div class="bs-do"><a class="bs-pill" href="assortiment.html">Bekijk de planten</a></div></div>'
        # the confirmation: number and e-mail, the next step, the payment, the nursery
        '<div class="bs-say bs-done" role="status" hidden><p>Bestelnummer TR-10482. U&nbsp;krijgt een bevestiging op <b data-o="email"></b>.</p>'
        '<p data-o="next"></p><p data-o="paid"></p>'
        f'<p>Een vraag over uw bestelling? Bel {TELA} of stuur een {WAA}.</p>'
        '<div class="bs-do"><a class="bs-go" href="index.html"><span>Terug naar de homepage</span>' + ARROW + '</a></div>'
        '<p class="bs-mock">Dit is een voorbeeld: er is niets verstuurd en niets betaald.</p></div>'
        '</div></section>')

SUM = ('<aside class="bs-sum" aria-labelledby="h-sum"><div class="bs-card">'
       '<div class="bs-sh"><div><h2 id="h-sum">Uw bestelling.</h2><span class="bs-cnt" data-o="count"></span></div>'
       '<button class="bs-tg" type="button" aria-expanded="false" aria-controls="bs-body"><b data-o="total"></b>' + CHEV + '</button></div>'
       '<div class="bs-body" id="bs-body"><ul class="bs-lines"></ul>'
       '<dl class="bs-tot"><div><dt data-o="subl"></dt><dd data-o="sub"></dd></div>'
       '<div><dt data-o="wayl"></dt><dd data-o="wayp"></dd></div>'
       '<div class="bs-total"><dt>Totaal<i>inclusief btw</i></dt><dd data-o="total"></dd></div></dl>'
       # a private order: the guarantee and the withdrawal right; hidden for a business order
       '<p class="bs-gar" data-private>Met 3&nbsp;maanden <a class="bs-u" href="garantie.html">aangroeigarantie</a>.</p>'
       '<p class="bs-gar" data-private>U&nbsp;kunt uw bestelling kosteloos annuleren. Na ontvangst heeft u '
       '<a class="bs-u" href="/bedenktijd" data-page="Bedenktijd en retour">14&nbsp;dagen bedenktijd</a>.</p>'
       # from 25 plants: a price for the whole batch
       '<p class="bs-gar bs-25" hidden>Bestelt u 25 planten of meer, bijvoorbeeld voor een haag? Dan maken wij een prijs voor de hele partij. '
       f'<a class="bs-u" href="{OFFERTE}">Vraag een offerte aan</a>.</p>'
       '<button class="bs-edit bs-u" type="button" data-cart>Winkelwagen wijzigen</button>'
       '</div></div></aside>')

S1 = ('<section class="bs-sec" aria-labelledby="h-s1"><h2 id="h-s1">Uw gegevens.</h2><div class="bs-fs">'
      + field('naam', 'Naam', auto='name', w=True)
      + field('email', 'E-mailadres', 'email', auto='email')
      + field('tel', 'Telefoonnummer', 'tel', auto='tel', hint='Wij bellen u om de dag af te spreken.')
      + '</div>' + tick('zakelijk', 'Ik bestel zakelijk')
      + '<div class="bs-biz" data-biz hidden><p class="bs-hint">U&nbsp;krijgt een factuur op naam van uw bedrijf. De aangroeigarantie geldt voor '
      'particuliere kopers; controleer de planten bij ontvangst en meld het binnen 8&nbsp;dagen als er iets niet klopt.</p>'
      '<div class="bs-fs">' + field('bedrijf', 'Bedrijfsnaam', auto='organization', w=True)
      + field('kvk', 'KvK-nummer', req=False, extra=' inputmode="numeric" maxlength="8"')
      + field('btw', 'Btw-nummer', req=False, extra=' maxlength="14"') + '</div>'
      '<div data-inv-ask hidden>' + tick('factuuradres', 'Factuuradres wijkt af van het bezorgadres') + '</div>'
      '<div data-inv hidden>' + address('f-') + '</div></div>'
      '</section>')

S2 = ('<section class="bs-sec" aria-labelledby="h-s2"><h2 id="h-s2">Bezorgen of afhalen.</h2>'
      '<div class="bs-way" role="radiogroup" aria-labelledby="h-s2" aria-describedby="e-wijze">'
      '<label><input type="radio" name="wijze" value="bezorgen"><span><i class="bs-dot"></i><span><b>Bezorgen</b>'
      '<small>In heel Nederland, met eigen transport</small></span><em>€&nbsp;75</em></span></label>'
      '<label><input type="radio" name="wijze" value="afhalen"><span><i class="bs-dot"></i><span><b>Afhalen</b>'
      '<small>Op ons veld in Wekerom</small></span><em>Gratis</em></span></label></div>'
      '<p class="bs-err" id="e-wijze" aria-live="polite"></p>'
      '<div data-way="bezorgen" hidden>' + address()
      # the Wadden islands (postcode ranges to be confirmed): delivery is agreed by phone
      + f'<p class="bs-isl" id="n-isl" role="status" hidden>Bezorgen op de Waddeneilanden spreken wij persoonlijk af. Bel {TELA} of stuur een {WAA}.</p></div>'
      '<dl class="bs-pick" data-way="afhalen" hidden>'
      '<div><dt>Waar</dt><dd><span>Apeldoornseweg, Wekerom</span>'
      f'<a class="bs-go" href="{html.escape(ROUTE)}"{EXT}><span>Route</span>' + ARROW + '</a></dd></div>'
      '<div><dt>Open</dt><dd><span>ma–vr 08:00–17:00</span><span>za 09:00–13:00</span></dd></div></dl>'
      '</section>')

S3 = ('<section class="bs-sec" aria-labelledby="h-s3"><h2 id="h-s3">Betalen.</h2>'
      '<div class="bs-pay" role="radiogroup" aria-labelledby="h-s3">'
      + pay('ideal', 'iDEAL | Wero', 'U&nbsp;betaalt direct, in de omgeving van uw eigen bank.', icons=('ideal',), checked=True)
      + pay('overschrijving', 'Per overschrijving', 'U&nbsp;krijgt onze rekeninggegevens in de bevestiging. Wij rooien zodra uw betaling binnen is.')
      + pay('ontvangst', 'Bij ontvangst', 'U&nbsp;betaalt met pin of contant, bij bezorgen of afhalen.', 'pin of contant')
      + f'</div><p class="bs-hint bs-b2b">Zakelijk vanaf 25 planten, of op rekening? <a class="bs-u" href="{OFFERTE}">Vraag een offerte aan</a>.</p>'
      '</section>')

S4 = ('<section class="bs-sec bs-note" aria-label="Opmerking"><div class="bs-fs"><div class="bs-f w" data-f="opmerking">'
      '<label for="opmerking">Opmerking <i>(optioneel)</i></label>'
      '<textarea id="opmerking" name="opmerking" rows="3" aria-describedby="h-opmerking"></textarea>'
      '<p class="bs-hint" id="h-opmerking">Bijvoorbeeld een week die u goed uitkomt, of een smalle straat.</p></div></div></section>')

# the end: the total (below 1024 px), when and how the customer pays, the terms, then the button
END = ('<div class="bs-end"><dl><div><dt>Totaal<i>inclusief btw</i></dt><dd data-o="total"></dd></div></dl>'
       '<p class="bs-paid" data-o="pay" aria-live="polite"></p>'
       '<p class="bs-legal">Met uw bestelling gaat u akkoord met onze <a class="bs-u" href="/voorwaarden" data-page="Algemene voorwaarden">algemene voorwaarden</a>. '
       'Uw gegevens gebruiken wij voor uw bestelling en de garantie; lees onze <a class="bs-u" href="/privacy" data-page="Privacy">privacyverklaring</a>.</p>'
       '<div class="bs-send"><button class="bs-pill" type="submit">Bestellen en betalen</button></div>'
       '<p class="bs-err" id="e-send" aria-live="polite"></p></div>')

# what follows the order, once on the page (variant C's idea): three short steps, worded for the choice
NEXT = ('<section class="bs-next" aria-labelledby="h-next"><div class="in"><h2 id="h-next">Na uw bestelling.</h2><ol class="bs-steps">'
        '<li><h3>Afspreken</h3><p data-o="st1"></p></li><li><h3>Rooien</h3><p data-o="st2"></p></li>'
        '<li><h3>Ontvangen</h3><p data-o="st3"></p></li></ol></div></section>')

FLOW = ('<section class="bs-flow" aria-label="Bestelling" hidden><div class="in bs-grid">' + SUM
        + '<form class="bs-form" novalidate>' + S1 + S2 + S3 + S4 + END + '</form></div></section>')

MAIN = '<main id="main" tabindex="-1" class="bsm" data-state="load">' + HEAD + FLOW + NEXT + '</main>'
assert 'srcset' not in MAIN

# name -> photo (the catalogue's small portrait) and its focus point
PH = {v['n']: [f'img/{v["slug"]}-2-sm.webp', soort.V[v['slug']][7]] for v in soort.SOORTEN}
for p, _ in PH.values():
    assert (D / p).exists(), p
SAMPLE = [{'name': 'Catawbiense Boursault', 'size': '40–50 cm', 'qty': 1, 'price': 19.5},
          {'name': 'Nova Zembla', 'size': '60–80 cm', 'qty': 18, 'price': 31.5}]
assert all(l['name'] in PH for l in SAMPLE)

JS = r"""<script id="bestellen-a-js">(function(){
var PH=__PH__,SAMPLE=__SAMPLE__,DELIVERY=__DELIVERY__;
var m=document.querySelector('.bsm');if(!m)return;
var h1=m.querySelector('h1'),flow=m.querySelector('.bs-flow'),empty=m.querySelector('.bs-empty'),done=m.querySelector('.bs-done'),
 f=m.querySelector('.bs-form'),list=m.querySelector('.bs-lines'),tg=m.querySelector('.bs-tg'),cd=document.getElementById('winkelwagen'),
 ways=m.querySelector('.bs-way'),isl=document.getElementById('n-isl'),E=f.elements;
var eur=new Intl.NumberFormat('nl-NL',{style:'currency',currency:'EUR'});
function all(q){return [].slice.call(m.querySelectorAll(q))}
function out(k,t){all('[data-o="'+k+'"]').forEach(function(e){e.textContent=t})}
function read(){try{var c=JSON.parse(sessionStorage.getItem('tb-cart'));if(c&&c.lines)return c}catch(e){}return{lines:[],bags:0,bagPrice:0}}
/* review: ?voorbeeld=1 fills an empty cart with a sample, through the cart's own function */
var c0=read();
if(/[?&]voorbeeld=1\b/.test(location.search)&&!c0.lines.length&&!c0.bags&&typeof window.tbCartAdd==='function')SAMPLE.forEach(function(l){window.tbCartAdd(l)});
function way(){return E.wijze.value}
/* the Wadden islands, by postcode (ranges from memory, TO BE CONFIRMED against the official table before launch):
   Texel 1791-1797, Terschelling 8881-8897, Vlieland 8899, Ameland 9161-9164, Schiermonnikoog 9166 */
var PC=/^[1-9][0-9]{3} ?[A-Za-z]{2}$/;
function island(v){if(!PC.test(v))return false;var n=+v.slice(0,4);return(n>=1791&&n<=1797)||(n>=8881&&n<=8897)||n===8899||(n>=9161&&n<=9164)||n===9166}
function row(title,sub,amount,ph){
 var li=document.createElement('li'),p=document.createElement('p'),b=document.createElement('b'),s=document.createElement('span'),a=document.createElement('p'),pic;
 if(ph){pic=document.createElement('img');pic.src=ph[0];pic.alt='';pic.width=48;pic.height=60;pic.style.objectPosition=ph[1]}
 else{pic=document.createElement('i');pic.setAttribute('aria-hidden','true');pic.innerHTML='<svg viewBox="0 0 24 24"><path d="M7 8h10l1.5 12h-13L7 8Z"/><path d="M9 8c0-2 1-4 3-4s3 2 3 4"/></svg>'}
 b.textContent=title;s.textContent=sub;p.appendChild(b);p.appendChild(s);a.className='bs-am';a.textContent=eur.format(amount);
 li.appendChild(pic);li.appendChild(p);li.appendChild(a);list.appendChild(li)}
var total=0;
function draw(){
 if(m.getAttribute('data-state')==='done')return;
 var c=read(),plants=0,sum=0,any=c.lines.length>0||c.bags>0;
 m.setAttribute('data-state',any?'order':'empty');flow.hidden=!any;empty.hidden=any;
 h1.textContent=any?'Bestellen.':'Uw winkelwagen is nog leeg.';
 if(!any)return;
 list.textContent='';
 c.lines.forEach(function(l){plants+=l.qty;sum+=l.qty*l.price;row(l.qty+' × '+l.name,l.size+', '+eur.format(l.price)+' per plant',l.qty*l.price,PH[l.name])});
 if(c.bags){sum+=c.bags*c.bagPrice;row(c.bags+' × Tuinturf-substraat','zak van 40 L, '+eur.format(c.bagPrice)+' per zak',c.bags*c.bagPrice,null)}
 var w=way(),del=w==='bezorgen',pick=w==='afhalen',biz=E.zakelijk.checked,pay=E.betalen.value,t;
 total=sum+(del?DELIVERY:0);t=eur.format(total);
 out('count',plants+(plants===1?' plant':' planten')+(c.bags?', '+c.bags+(c.bags===1?' zak':' zakken')+' substraat':''));
 out('sub',eur.format(sum));out('subl',c.bags?'Planten en substraat':'Planten');
 out('wayl',del?'Bezorgen':pick?'Afhalen in Wekerom':'Bezorgen of afhalen');out('wayp',del?eur.format(DELIVERY):pick?'Gratis':'nog te kiezen');out('total',t);
 tg.setAttribute('aria-label','Uw bestelling '+(tg.getAttribute('aria-expanded')==='true'?'verbergen':'tonen')+', totaal '+t);
 all('[data-way]').forEach(function(e){e.hidden=e.getAttribute('data-way')!==w});
 /* a business order: its fields; the guarantee and the withdrawal lines are for private buyers */
 m.querySelector('[data-biz]').hidden=!biz;all('[data-private]').forEach(function(e){e.hidden=biz});
 m.querySelector('[data-inv-ask]').hidden=!del;m.querySelector('[data-inv]').hidden=!(del&&E.factuuradres.checked);
 m.querySelector('.bs-25').hidden=plants<25;
 isl.hidden=!(del&&island(E.postcode.value.trim()));
 /* when and how the customer pays, directly above the button (once the way is chosen) */
 out('pay',!w?'':pay==='ideal'?'U betaalt nu '+t+' met iDEAL.':pay==='overschrijving'?'U betaalt '+t+' per overschrijving, binnen 7 dagen.':
  'U betaalt '+t+(del?' bij bezorging':' bij het afhalen')+', met pin of contant.');
 /* "Na uw bestelling.": worded for the choice */
 out('st1','Wij bellen u binnen één werkdag om de dag '+(del?'van bezorgen ':pick?'van afhalen ':'')+'af te spreken.');
 out('st2',pick?'Wij rooien uw planten en zetten ze voor u klaar.':'Wij rooien uw planten vlak voor de levering, met kluit.');
 out('st3',del?'Meestal bezorgen wij binnen een week.':pick?'Meestal haalt u ze binnen een week af, op ons veld in Wekerom.':'Meestal binnen een week: bezorgd, of afgehaald in Wekerom.');
}
draw();
/* the drawer changes the cart: follow it */
var tot=cd&&cd.querySelector('[data-cd-total]');
if(tot&&'MutationObserver' in window)new MutationObserver(draw).observe(tot,{childList:true,characterData:true,subtree:true});
/* on this page the drawer's "Verder naar bestellen" closes the drawer */
if(cd)cd.addEventListener('click',function(e){var a=e.target.closest('.cd-btn');if(a){e.preventDefault();var x=cd.querySelector('.cd-x');if(x)x.click()}});
tg.addEventListener('click',function(){tg.setAttribute('aria-expanded',tg.getAttribute('aria-expanded')==='true'?'false':'true');draw()});
f.addEventListener('change',function(e){var n=e.target.name;
 if(n==='wijze'){ways.removeAttribute('aria-invalid');document.getElementById('e-wijze').textContent=''}
 if(n==='wijze'||n==='betalen'||n==='zakelijk'||n==='factuuradres')draw()});

/* the form: required fields, e-mail, phone, Dutch postcode; an error line clears while typing */
var REQ=function(v){return v.length>0},NUM=function(v){return /^\d+$/.test(v)},PCR=function(v){return PC.test(v)},
 PCM='Wij bezorgen alleen in Nederland. Vul een Nederlandse postcode in, bijvoorbeeld 6731 DB.';
var RULES={naam:['Vul uw naam in.',REQ],email:['Vul een geldig e-mailadres in.',function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)}],
 tel:['Vul een telefoonnummer in.',function(v){return v.replace(/\D/g,'').length>=9}],bedrijf:['Vul een bedrijfsnaam in.',REQ],
 postcode:[PCM,PCR],huisnr:['Vul een huisnummer in.',NUM],straat:['Vul een straat in.',REQ],plaats:['Vul een plaats in.',REQ],
 'f-postcode':['Vul een Nederlandse postcode in, bijvoorbeeld 6731 DB.',PCR],'f-huisnr':['Vul een huisnummer in.',NUM],'f-straat':['Vul een straat in.',REQ],'f-plaats':['Vul een plaats in.',REQ]};
function check(k){var el=E[k],v=el.value.trim(),r=RULES[k],ok=el.closest('[hidden]')?true:r[1](v);
 el.setAttribute('aria-invalid',ok?'false':'true');document.getElementById('e-'+k).textContent=ok?'':r[0];return ok}
/* the mockup has no address service: only the sample postcode 6731 DB (the nursery's office) fills street and town */
function lookup(pre){var pc=E[pre+'postcode'].value.replace(/\s/g,'').toUpperCase(),st=E[pre+'straat'],pl=E[pre+'plaats'];
 if(pc==='6731DB'&&E[pre+'huisnr'].value.trim()&&!st.value&&!pl.value){st.value='Esserbroekweg';pl.value='Otterlo';check(pre+'straat');check(pre+'plaats')}}
Object.keys(RULES).forEach(function(k){var el=E[k];
 el.addEventListener('input',function(){if(el.getAttribute('aria-invalid')==='true')check(k);if(k==='postcode')isl.hidden=!island(el.value.trim())});
 el.addEventListener('blur',function(){if(/postcode$/.test(k)){var v=el.value.trim();if(PC.test(v))el.value=v.slice(0,4)+' '+v.slice(-2).toUpperCase()}
  if(/(postcode|huisnr)$/.test(k))lookup(k.slice(0,k.indexOf('-')+1));
  if(el.value.trim()||el.getAttribute('aria-invalid')==='true')check(k)})});
f.addEventListener('submit',function(e){e.preventDefault();
 var w=way(),send=document.getElementById('e-send'),bad=Object.keys(RULES).filter(function(k){return !check(k)}),n=bad.length+(w?0:1),first=bad.length?E[bad[0]]:null;
 if(!w){ways.setAttribute('aria-invalid','true');document.getElementById('e-wijze').textContent='Kies bezorgen of afhalen.';
  if(!first||(first.compareDocumentPosition(ways)&Node.DOCUMENT_POSITION_PRECEDING))first=E.wijze[0]}
 /* a Wadden postcode: delivery is agreed by phone, pick-up stays possible */
 if(!n&&w==='bezorgen'&&island(E.postcode.value.trim())){isl.hidden=false;E.postcode.setAttribute('aria-invalid','true');
  send.textContent='Bezorgen op de Waddeneilanden gaat niet via de site.';E.postcode.focus();return}
 if(n){send.textContent=n===1&&!w?'Kies bezorgen of afhalen.':n===1?'Nog 1 veld om in te vullen.':'Nog '+n+' velden om in te vullen.';first.focus();return}
 send.textContent='';
 /* the mockup sends nothing: the confirmation, the order as it was placed, and an emptied cart */
 var del=w==='bezorgen',pay=E.betalen.value,t=eur.format(total);
 out('email',E.email.value.trim());
 out('next','Wij bellen u binnen één werkdag om de dag van '+(del?'bezorgen af te spreken. Wij rooien uw planten vlak voor de levering.':
  'afhalen af te spreken. U haalt uw planten af op ons veld aan de Apeldoornseweg in Wekerom.'));
 out('paid',pay==='ideal'?'U heeft '+t+' betaald met iDEAL.':pay==='overschrijving'?'U betaalt '+t+' per overschrijving. De rekeninggegevens staan in uw bevestiging.':
  'U betaalt '+t+' bij ontvangst, met pin of contant.');
 m.setAttribute('data-state','done');h1.textContent='Dank u. Uw bestelling is ontvangen.';done.hidden=false;
 document.title='Bestelling ontvangen | Top Rhododendrons';
 if(cd){var rm,guard=200;while((rm=cd.querySelector('[data-rm]'))&&guard--)rm.click()}   /* the cart's own buttons empty it */
 window.scrollTo(0,0);h1.focus({preventScroll:true})});
})();</script>"""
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
