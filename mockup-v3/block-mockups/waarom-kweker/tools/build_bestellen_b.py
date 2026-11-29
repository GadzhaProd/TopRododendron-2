# Mockup tool (not site code): bestellen-b.html, variant B «In drie stappen»: the checkout behind the cart's
# "Verder naar bestellen". One question group at a time, so nothing reads as a long form:
#   1. Bezorgen of afhalen   two choices with their cost; for afhalen the place, the hours and the route
#   2. Uw gegevens           name, e-mail, phone; the address only for bezorgen
#   3. Betalen en controleren  the payment, a short review with a way back per row, the final button
# A quiet progress line (three parts of one hairline) names the steps; a finished step is the way back. The order stays
# in sight: beside the steps from 1024 px, as one compact row with the total that opens on the phone.
# The page reads the mockup's cart (sessionStorage 'tb-cart', tools/fase1c.js); ?voorbeeld=1 fills an empty cart with
# the review sample (1 x Catawbiense Boursault 40-50 cm, 18 x Nova Zembla 60-80 cm: EUR 586,50 before delivery).
# Nothing is sent: the steps validate and the last one shows a confirmation, as the wholesale form does.
# The browser's back button walks the steps (history.pushState per step, #stap-2, #stap-3, #bevestiging); what was
# filled in is kept for this tab (sessionStorage 'tb-bestel-b'), so a reload returns to the same step.
# Built from the finished index.html like assortiment.html (tools/build_assortiment_a.py): header, cart, phone menu and
# footer are kept, <main> is replaced, the homepage anchors become links, the calculator's style and script are dropped.
# Facts: only those already on the site (tools/calc3.py, the homepage's "Hoe het werkt", the footer). Copy: draft.
# Styles: tools/bestellen_b.css. Usage: python3 tools/build_bestellen_b.py [dir]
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
    # as in tools/build_assortiment_a.py: the homepage anchors become links to the homepage, the logo goes home
    parts = re.split(r'(<script\b.*?</script>)', t, flags=re.S)
    for k in range(0, len(parts), 2):
        for a in ['#waarom', '#kweker', '#hoe']:
            parts[k] = re.sub(r'href="' + a + r'"(?![^>]*data-page)', f'href="index.html{a}"', parts[k])
        parts[k] = re.sub(r'href="#assortiment"(?![^>]*data-page)', 'href="assortiment.html"', parts[k])
        parts[k] = parts[k].replace('<a href="/" data-home ', '<a href="index.html" ')
    return ''.join(parts)


head, tail = links(head), links(tail)
assert (head + tail).count('href="assortiment.html"') >= 4

nb = lambda t: t.replace(' ', '&nbsp;')
DELIVERY = 75
ROUTE = 'https://www.google.com/maps/dir/?api=1&amp;destination=52.0914891%2C5.7283254'
EXT = 'target="_blank" rel="noopener noreferrer"'
TEL = '<a class="bb-a nb" href="tel:+31620104312">06&nbsp;20&nbsp;10&nbsp;43&nbsp;12</a>'
WA = f'<a class="bb-a" {calc3.WA}>WhatsApp</a>'
ARROW = ('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" '
         'aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>')
# the photo of a line in the order: the variety's own (tools/soort.py); the bag of substrate has its own
SLUGS = {v['n'].replace('’', "'"): v['slug'] for v in soort.SOORTEN}
SAMPLE = {'lines': [{'name': 'Catawbiense Boursault', 'size': '40–50 cm', 'qty': 1, 'price': 19.5},
                    {'name': 'Nova Zembla', 'size': '60–80 cm', 'qty': 18, 'price': 31.5}], 'bags': 0, 'bagPrice': calc3.BAG}
assert abs(sum(l['qty'] * l['price'] for l in SAMPLE['lines']) - 586.5) < 1e-9


def opt(name, value, title, sub, right='', cls=''):
    return (f'<label class="bb-opt"><input type="radio" name="{name}" value="{value}"><span class="bb-o"><span class="bb-ot"><b>{title}</b>'
            + (f'<em>{sub}</em>' if sub else '') + '</span>' + (f'<span class="bb-op{cls}">{right}</span>' if right else '') + '</span></label>')


def field(k, label, typ='text', ac='', req=True, wide=False, hint='', extra=''):
    opt_ = '' if req else ' <i>(optioneel)</i>'
    desc = (f'h-{k} ' if hint else '') + f'e-{k}'
    inp = (f'<textarea id="{k}" name="{k}" rows="3" aria-describedby="{desc}"></textarea>' if typ == 'textarea' else
           f'<input id="{k}" name="{k}" type="{typ}"' + (' required' if req else '') + f' aria-describedby="{desc}"'
           + (f' autocomplete="{ac}"' if ac else '') + extra + '>')
    return (f'<div class="bb-f{" w" if wide else ""}" data-f="{k}"><label for="{k}">{label}{opt_}</label>{inp}'
            + (f'<p class="bb-hint" id="h-{k}">{hint}</p>' if hint else '') + f'<p class="bb-err" id="e-{k}" aria-live="polite"></p></div>')


def pay(f, alt):
    return f'<img src="img/pay/{f}.svg" alt="{alt}" width="38" height="24">'


# ---------- the head ----------
HEAD = ('<section class="bb-head" aria-labelledby="h-bb"><div class="in">'
        '<nav class="bb-crumb" aria-label="Kruimelpad"><a href="index.html">Home</a><span aria-hidden="true">›</span>'
        '<a href="assortiment.html">Assortiment</a><span aria-hidden="true">›</span><span aria-current="page">Bestellen</span></nav>'
        '<h1 id="h-bb">Uw bestelling, in drie stappen.</h1></div></section>')

# ---------- the progress line ----------
STEPS = [('Bezorgen of afhalen', 'Ontvangen'), ('Uw gegevens', 'Gegevens'), ('Betalen en controleren', 'Betalen')]
PROG = ('<nav class="bb-prog" aria-label="Stappen van uw bestelling"><ol>'
        + ''.join(f'<li><button type="button" data-go="{n}"><i aria-hidden="true">{n}</i><span class="l">{l}</span>'
                  f'<span class="s" aria-hidden="true">{sh}</span></button></li>' for n, (l, sh) in enumerate(STEPS, 1))
        + '</ol></nav>')

# ---------- step 1: bezorgen of afhalen ----------
S1 = ('<section class="bb-step" id="bb-s1" data-step="1" aria-labelledby="h-s1"><h2 id="h-s1" tabindex="-1">Bezorgen of afhalen?</h2>'
      '<div class="bb-opts two" role="radiogroup" aria-labelledby="h-s1" aria-describedby="e-wijze">'
      + opt('wijze', 'bezorgen', 'Bezorgen', 'In Nederland, met ons eigen vervoer. Meestal binnen een&nbsp;week.', nb(calc3.euro(DELIVERY)))
      + opt('wijze', 'afhalen', 'Afhalen', 'Op het veld in Wekerom.', 'Gratis')
      + '</div><p class="bb-err" id="e-wijze" aria-live="polite"></p>'
      '<dl class="bb-ken" data-afhalen hidden>'
      f'<div><dt>Waar</dt><dd>Apeldoornseweg, Wekerom. <a class="bb-a" href="{ROUTE}" {EXT}>Route</a></dd></div>'
      '<div><dt>Open</dt><dd><span>ma–vr 08:00–17:00</span><span>za 09:00–13:00</span></dd></div></dl>'
      '<p class="bb-note">Samen kiezen we de dag, wanneer het u&nbsp;uitkomt.</p>'
      '<div class="bb-do"><button class="bb-pill" type="submit">Verder naar uw gegevens</button></div></section>')

# ---------- step 2: uw gegevens (the address only for bezorgen) ----------
S2 = ('<section class="bb-step" id="bb-s2" data-step="2" aria-labelledby="h-s2" hidden><h2 id="h-s2" tabindex="-1">Uw gegevens.</h2>'
      '<div class="bb-form">'
      + field('naam', 'Naam', ac='name', wide=True)
      + field('email', 'E-mailadres', 'email', 'email')
      + field('tel', 'Telefoonnummer', 'tel', 'tel', hint='Om de dag met u af te spreken.')
      + '<h3 data-adres>Bezorgadres.</h3>'
      + field('straat', 'Straat en huisnummer', ac='address-line1', wide=True).replace('<div class="bb-f w"', '<div data-adres class="bb-f w"')
      + field('postcode', 'Postcode', ac='postal-code', extra=' inputmode="text" autocapitalize="characters" maxlength="7"').replace('<div class="bb-f"', '<div data-adres class="bb-f"')
      + field('plaats', 'Plaats', ac='address-level2').replace('<div class="bb-f"', '<div data-adres class="bb-f"')
      + field('opmerking', 'Opmerking', 'textarea', req=False, wide=True, hint='Bijvoorbeeld een dag die u goed uitkomt.')
      + '</div><div class="bb-do"><button class="bb-pill" type="submit">Verder naar betalen</button>'
      '<button class="bb-back" type="button" data-go="1">Terug naar bezorgen of afhalen</button></div></section>')

# ---------- step 3: betalen en controleren ----------
# the payment methods are provisional (the homepage's "Hoe het werkt" and the footer); the owner confirms them later
S3 = ('<section class="bb-step" id="bb-s3" data-step="3" aria-labelledby="h-s3" hidden><h2 id="h-s3" tabindex="-1">Betalen en controleren.</h2>'
      '<div class="bb-opts" role="radiogroup" aria-label="Betaalwijze" aria-describedby="e-betaal">'
      + opt('betaal', 'iDEAL', 'iDEAL', '', pay('ideal', ''))
      + opt('betaal', 'Creditcard', 'Creditcard', 'Visa of Mastercard', pay('visa', '') + pay('mastercard', ''), ' two')
      + opt('betaal', 'Per overschrijving', 'Per overschrijving', '')
      + opt('betaal', 'Bij ontvangst', 'Bij ontvangst', 'Pin of contant')
      + opt('betaal', 'Op factuur', 'Op factuur', 'Voor bedrijven')
      + '</div><p class="bb-err" id="e-betaal" aria-live="polite"></p>'
      '<div class="bb-form" data-factuur hidden style="margin-top:20px">' + field('bedrijf', 'Bedrijfsnaam', ac='organization', wide=True) + '</div>'
      '<h3 class="bb-h3" id="h-rev">Klopt alles?</h3>'
      '<dl class="bb-rev" aria-labelledby="h-rev">'
      '<div class="bb-only-s"><dt>Bestelling</dt><dd data-r="order"></dd></div>'
      '<div><dt data-r="wijze-l">Bezorgen</dt><dd data-r="wijze"></dd><button class="bb-edit" type="button" data-go="1" aria-label="Bezorgen of afhalen wijzigen">Wijzig</button></div>'
      '<div><dt>Gegevens</dt><dd data-r="gegevens"></dd><button class="bb-edit" type="button" data-go="2" aria-label="Uw gegevens wijzigen">Wijzig</button></div>'
      '</dl>'
      '<p class="bb-pay"><span>Totaal, inclusief btw</span><b data-bb-total></b></p>'
      '<p class="bb-legal">Met uw bestelling gaat u akkoord met de <a class="bb-a" href="/voorwaarden" data-page="Algemene voorwaarden">algemene voorwaarden</a>. '
      'Uw gegevens gebruiken wij alleen voor deze bestelling; lees onze <a class="bb-a" href="/privacy" data-page="Privacy">privacyverklaring</a>.</p>'
      '<div class="bb-do"><button class="bb-pill" type="submit">Bestellen en betalen</button>'
      '<button class="bb-back" type="button" data-go="2">Terug naar uw gegevens</button></div></section>')

# ---------- the confirmation (nothing is sent) ----------
OK = ('<div class="bb-ok" role="status"><h2 id="h-ok" tabindex="-1">Dank u. Uw bestelling is ontvangen.</h2>'
      '<p>U krijgt een bevestiging per e-mail op <b data-ok="email"></b>.</p>'
      '<p data-ok="bezorgen">Samen kiezen we de dag van bezorgen, wanneer het u&nbsp;uitkomt.</p>'
      f'<p data-ok="afhalen">Samen kiezen we de dag van afhalen, wanneer het u&nbsp;uitkomt. U&nbsp;haalt af op het veld aan de Apeldoornseweg in Wekerom. '
      f'<a class="bb-a" href="{ROUTE}" {EXT}>Route</a></p>'
      '<p class="bb-mock">Dit is een voorbeeld: er is niets verstuurd en niets betaald.</p>'
      '<a class="bb-go" href="index.html"><span>Terug naar de homepage</span>' + ARROW + '</a></div>')

# ---------- the order ----------
CHEV = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 6 8 10.5 12.5 6"/></svg>'
MORE = ('<p>Vers gerooid, met kluit. Met <a class="bb-a" href="garantie.html">3&nbsp;maanden aangroeigarantie</a>.</p>'
        f'<p>Liever persoonlijk bestellen? Bel {TEL} of stuur een {WA}.</p>')
SUM = ('<aside class="bb-sum" aria-label="Uw bestelling">'
       '<button class="bb-tog" type="button" aria-expanded="false" aria-controls="bb-sumb"><span>Uw bestelling<i data-bb-count></i></span>'
       '<b data-bb-total></b>' + CHEV + '</button>'
       '<div class="bb-sumb" id="bb-sumb"><h2 class="bb-sumh">Uw bestelling.</h2>'
       '<ul class="bb-ls"></ul>'
       '<dl class="bb-tot"><div><dt>Planten en substraat</dt><dd data-bb-sub></dd></div>'
       '<div><dt data-bb-wl>Bezorgen of afhalen</dt><dd data-bb-w></dd></div>'
       '<div class="t"><dt>Totaal <i>inclusief btw</i></dt><dd data-bb-total></dd></div></dl>'
       '<div class="bb-sumf"><button class="bb-edit" type="button" data-cart>Winkelwagen aanpassen</button></div></div>'
       '<div class="bb-more d">' + MORE + '</div></aside>')

FLOW = ('<section class="bb-flow" aria-label="Bestellen"><div class="in"><div class="bb-grid">'
        '<div class="bb-col">' + PROG + '<form class="bb-steps" novalidate>' + S1 + S2 + S3 + '</form>' + OK
        + '<div class="bb-more m">' + MORE + '</div></div>' + SUM + '</div></div></section>')

# ---------- the empty cart ----------
NONE = ('<section class="bb-nohead" aria-labelledby="h-none"><div class="in"><div class="bb-none"><div>'
        '<h1 id="h-none">Uw winkelwagen is nog leeg.</h1>'
        '<p>Kies een soort en een maat. U&nbsp;bestelt vanaf 1&nbsp;plant.</p>'
        '<div class="bb-do"><a class="bb-pill" href="assortiment.html">Bekijk de planten</a></div>'
        f'<p class="bb-per">Liever persoonlijk bestellen? Bel {TEL} of stuur een {WA}.</p></div>'
        '<div class="bb-nph"><img src="img/hw-fable-veld.webp" alt="Rhododendrons op het veld van de kwekerij" width="1800" height="1004" decoding="async"></div>'
        '</div></div></section>')

# the review sample: before the site's own script reads the cart, so the header's count is right too
SEED = ('<script id="bestellen-b-seed">(function(){try{if(!/[?&]voorbeeld=1(&|$)/.test(location.search))return;'
        "var c=JSON.parse(sessionStorage.getItem('tb-cart')||'null');if(c&&((c.lines&&c.lines.length)||c.bags))return;"
        "sessionStorage.setItem('tb-cart'," + json.dumps(json.dumps(SAMPLE, ensure_ascii=False), ensure_ascii=False) + ')}catch(e){}})()</script>')

JS = r'''<script id="bestellen-b-js">(function(){
var main=document.getElementById('main'),form=main.querySelector('.bb-steps'),cd=document.getElementById('winkelwagen');
var eur=new Intl.NumberFormat('nl-NL',{style:'currency',currency:'EUR'});
var SLUGS=__SLUGS__,DELIVERY=__DELIVERY__,FKEY='tb-bestel-b';
var reduce=matchMedia('(prefers-reduced-motion: reduce)');
var step=1,done=false,sub=0,plants=0,lines=[];
function $(q,r){return (r||main).querySelector(q)}
function $$(q,r){return [].slice.call((r||main).querySelectorAll(q))}
function val(k){var el=form.elements[k];return el?String(el.value||'').trim():''}
function wijze(){return val('wijze')}

/* ---- the order: the mockup's cart (tools/fase1c.js keeps it in sessionStorage) ---- */
function readCart(){try{var c=JSON.parse(sessionStorage.getItem('tb-cart'));if(c&&c.lines)return c}catch(e){}return {lines:[],bags:0,bagPrice:0}}
function draw(){
  var c=readCart(),ul=$('.bb-ls');ul.textContent='';sub=0;plants=0;lines=[];
  function row(img,title,note,amount){
    var li=document.createElement('li'),im=document.createElement('img'),p=document.createElement('p'),b=document.createElement('b'),s=document.createElement('span'),a=document.createElement('span');
    im.src=img;im.alt='';im.width=96;im.height=120;im.decoding='async';
    b.textContent=title;s.textContent=note;p.appendChild(b);p.appendChild(s);a.className='am';a.textContent=eur.format(amount);
    li.appendChild(im);li.appendChild(p);li.appendChild(a);ul.appendChild(li);
  }
  c.lines.forEach(function(l){
    var slug=SLUGS[String(l.name).replace('’',"'")];
    plants+=l.qty;sub+=l.qty*l.price;lines.push(l.qty+' × '+l.name+', '+l.size);
    row(slug?'img/'+slug+'-2-sm.webp':'img/tuinturf-sm.webp',l.qty+' × '+l.name,l.size+', '+eur.format(l.price)+' per plant',l.qty*l.price);
  });
  if(c.bags){sub+=c.bags*c.bagPrice;lines.push(c.bags+' × Tuinturf-substraat, zak van 40 L');
    row('img/tuinturf-sm.webp',c.bags+' × Tuinturf-substraat','zak van 40 L, '+eur.format(c.bagPrice)+' per zak',c.bags*c.bagPrice)}
  var any=c.lines.length>0||c.bags>0;
  main.classList.toggle('is-empty',!any&&!done);
  document.title=(!any&&!done?'Uw winkelwagen is leeg':'Bestellen')+' | Top Rhododendrons';
  var cnt=[];if(plants)cnt.push(plants+(plants===1?' plant':' planten'));if(c.bags)cnt.push(c.bags+(c.bags===1?' zak':' zakken')+' substraat');
  $('[data-bb-count]').textContent=cnt.join(', ');
  $('[data-bb-sub]').textContent=eur.format(sub);
  $('[data-r=order]').innerHTML='';lines.forEach(function(t){var s=document.createElement('span');s.textContent=t;$('[data-r=order]').appendChild(s)});
  totals();
}
function totals(){
  var w=wijze(),ship=w==='bezorgen'?DELIVERY:0,dd=$('[data-bb-w]');
  $('[data-bb-wl]').textContent=w==='bezorgen'?'Bezorgen':w==='afhalen'?'Afhalen in Wekerom':'Bezorgen of afhalen';
  dd.textContent=w==='bezorgen'?eur.format(DELIVERY):w==='afhalen'?'Gratis':'nog te kiezen';dd.className=w?'':'q';
  $$('[data-bb-total]').forEach(function(b){b.textContent=eur.format(sub+ship)});
  $('[data-afhalen]').hidden=w!=='afhalen';
  $$('[data-adres]').forEach(function(el){el.hidden=w==='afhalen'});
  $('[data-factuur]').hidden=val('betaal')!=='Op factuur';
}

/* ---- validation, per step ---- */
function setErr(k,msg){
  var e=document.getElementById('e-'+k);if(e)e.textContent=msg||'';
  var el=form.elements[k];if(!el)return;
  if(el.length&&!el.tagName){var g=el[0].closest('[role=radiogroup]');if(msg)g.setAttribute('aria-invalid','true');else g.removeAttribute('aria-invalid')}
  else if(msg)el.setAttribute('aria-invalid','true');else el.removeAttribute('aria-invalid');
}
var RULES={
  naam:function(v){return v?'':'Vul uw naam in.'},
  email:function(v){return !v?'Vul uw e-mailadres in.':/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)?'':'Dit e-mailadres klopt niet. Bijvoorbeeld: naam@voorbeeld.nl.'},
  tel:function(v){return !v?'Vul uw telefoonnummer in.':v.replace(/\D/g,'').length>=9?'':'Dit telefoonnummer is te kort.'},
  straat:function(v){return !v?'Vul uw straat en huisnummer in.':/\d/.test(v)?'':'Vul ook uw huisnummer in.'},
  postcode:function(v){return !v?'Vul uw postcode in.':/^[1-9]\d{3}\s?[A-Za-z]{2}$/.test(v)?'':'Een postcode heeft vier cijfers en twee letters, bijvoorbeeld 6733 AB.'},
  plaats:function(v){return v?'':'Vul uw plaats in.'},
  bedrijf:function(v){return v?'':'Vul uw bedrijfsnaam in.'}
};
function fieldsOf(n){
  if(n===1)return ['wijze'];
  if(n===2)return ['naam','email','tel'].concat(wijze()==='afhalen'?[]:['straat','postcode','plaats']);
  return ['betaal'].concat(val('betaal')==='Op factuur'?['bedrijf']:[]);
}
function check(k){
  var v=val(k);
  if(k==='wijze')return v?'':'Kies bezorgen of afhalen.';
  if(k==='betaal')return v?'':'Kies hoe u wilt betalen.';
  return RULES[k](v);
}
function valid(n,show){
  var first=null;
  fieldsOf(n).forEach(function(k){var m=check(k);if(show)setErr(k,m);if(m&&!first)first=k});
  if(first&&show){var el=form.elements[first];el=el.tagName?el:el[0];el.focus()}
  return !first;
}
function reach(){return !valid(1)?1:!valid(2)?2:3}

/* ---- the steps ---- */
function review(){
  var w=wijze();
  $('[data-r=wijze-l]').textContent=w==='afhalen'?'Afhalen':'Bezorgen';
  function fill(dd,rows){dd.textContent='';rows.forEach(function(t){if(!t)return;var s=document.createElement('span');s.textContent=t;dd.appendChild(s)})}
  fill($('[data-r=wijze]'),w==='afhalen'?['Op het veld, Apeldoornseweg, Wekerom','Gratis']:['In Nederland, met ons eigen vervoer',eur.format(DELIVERY)]);
  var pc=val('postcode').toUpperCase().replace(/\s+/g,'').replace(/^(\d{4})/,'$1 ');
  fill($('[data-r=gegevens]'),[val('naam'),w==='afhalen'?'':val('straat')+', '+pc+' '+val('plaats'),val('email'),val('tel')]);
}
function paint(){
  $$('.bb-prog button').forEach(function(b){
    var n=+b.getAttribute('data-go'),max=reach();
    b.removeAttribute('aria-current');b.removeAttribute('data-s');b.toggleAttribute('data-past',n<step);b.disabled=false;
    if(n===step)b.setAttribute('aria-current','step');
    else if(n<step||n<=max){b.setAttribute('data-s','done');b.setAttribute('aria-label',b.querySelector('.l').textContent+', terug naar deze stap')}
    else b.disabled=true;
    if(n===step||b.disabled)b.removeAttribute('aria-label');
  });
}
function show(n,focus){
  step=n;done=false;main.classList.remove('is-done');
  $$('.bb-step').forEach(function(sec){sec.hidden=+sec.getAttribute('data-step')!==n});
  if(n===3)review();
  paint();
  if(focus)land($('#h-s'+n));
}
function land(h){
  var top=h.closest('.bb-step')?$('.bb-prog'):h;
  var hd=document.querySelector('header.fixed'),y=top.getBoundingClientRect().top+scrollY-(hd?hd.getBoundingClientRect().bottom:0)-20;
  if(scrollY>y||top.getBoundingClientRect().top>innerHeight*.5)scrollTo({top:Math.max(0,y),behavior:reduce.matches?'auto':'smooth'});
  h.focus({preventScroll:true});
}
function go(n,push){
  n=Math.min(n,reach());
  if(push!==false){try{history.pushState({bb:n},'',n===1?location.pathname+location.search:'#stap-'+n)}catch(e){}}
  show(n,true);
}
function confirm_(push){
  done=true;main.classList.add('is-done');
  $('[data-ok=email]').textContent=val('email');
  $('[data-ok=bezorgen]').hidden=wijze()==='afhalen';$('[data-ok=afhalen]').hidden=wijze()!=='afhalen';
  $('.bb-sum').classList.add('open');tog.setAttribute('aria-expanded','true');
  if(push!==false){try{history.pushState({bb:'ok'},'','#bevestiging')}catch(e){}}
  land($('#h-ok'));
}
form.addEventListener('submit',function(e){
  e.preventDefault();
  if(!valid(step,true))return;
  if(step<3)go(step+1);else if(valid(1)&&valid(2))confirm_();else go(reach());
});
main.addEventListener('click',function(e){
  var b=e.target.closest('[data-go]');if(!b||b.disabled||b.hasAttribute('aria-current'))return;
  go(+b.getAttribute('data-go'));
});
/* the browser's back and forward walk the steps; the confirmation is one step further (nothing was sent, so going back from it shows the last step again) */
addEventListener('popstate',function(e){
  var s=e.state&&e.state.bb;
  if(s==='ok'){if(valid(1)&&valid(2)&&valid(3))confirm_(false);else show(reach(),true);return}
  show(Math.min(+s||1,reach()),true);
});

/* ---- the form: choices update the total at once; an error clears while typing; what is filled in is kept for this tab ---- */
function keep(){try{var o={};['wijze','betaal','naam','email','tel','straat','postcode','plaats','opmerking','bedrijf'].forEach(function(k){o[k]=form.elements[k].value});
  sessionStorage.setItem(FKEY,JSON.stringify(o))}catch(e){}}
form.addEventListener('change',function(e){
  var k=e.target.name;
  if(k==='wijze'||k==='betaal'){setErr(k,'');totals();paint()}
  if(k==='postcode'){var v=e.target.value.toUpperCase().replace(/\s+/g,'');if(/^[1-9]\d{3}[A-Z]{2}$/.test(v))e.target.value=v.slice(0,4)+' '+v.slice(4)}
  keep();
});
form.addEventListener('input',function(e){
  var el=e.target,k=el.name;
  if(RULES[k]&&el.getAttribute('aria-invalid')==='true'&&!RULES[k](el.value.trim()))setErr(k,'');
});
try{var o=JSON.parse(sessionStorage.getItem(FKEY))||{};Object.keys(o).forEach(function(k){var el=form.elements[k];if(el&&o[k])el.value=o[k]})}catch(e){}

/* ---- the order on the phone: one row that opens ---- */
var tog=$('.bb-tog');
tog.addEventListener('click',function(){var on=$('.bb-sum').classList.toggle('open');tog.setAttribute('aria-expanded',on?'true':'false')});

/* ---- the cart drawer on this page: removing a line redraws the order; its "Verder naar bestellen" is this page ---- */
if(cd){
  cd.addEventListener('click',function(e){if(e.target.closest('[data-rm]'))setTimeout(function(){draw();paint()},0)});
  var nx=cd.querySelector('.cd-sum .cd-btn');
  if(nx){nx.removeAttribute('data-page');nx.setAttribute('href','#main');
    nx.addEventListener('click',function(e){e.preventDefault();var x=cd.querySelector('.cd-x');if(x)x.click()})}
}

/* ---- start: the step of the address, as far as the earlier steps are filled in ---- */
draw();
var m=/^#stap-([23])$/.exec(location.hash),start=Math.min(m?+m[1]:1,reach());
try{history.replaceState({bb:start},'',start===1?location.pathname+location.search:'#stap-'+start)}catch(e){}
show(start,false);
})();</script>'''
JS = JS.replace('__SLUGS__', json.dumps(SLUGS, ensure_ascii=False)).replace('__DELIVERY__', str(DELIVERY))

MAIN = '<main id="main" tabindex="-1" class="bbm">' + HEAD + NONE + FLOW + '</main>'
assert 'srcset' not in MAIN and 'veld-L2' not in MAIN
TITLE = 'Bestellen | Top Rhododendrons'
DESC = ('Rond uw bestelling bij Top Rhododendrons af in drie stappen: bezorgen in Nederland of gratis afhalen in Wekerom, '
        'uw gegevens, betalen en controleren.')
head = re.sub(r'<title>[^<]*</title>', '<title>' + html.escape(TITLE) + '</title><meta name="description" content="'
              + html.escape(DESC, quote=True) + '"><meta name="robots" content="noindex">', head, count=1)
head = head.replace('</head>', '<style id="bestellen-b-css">' + (D / 'tools' / 'bestellen_b.css').read_text() + '</style></head>')
assert tail.count('</body>') == 1
tail = tail.replace('</body>', JS + '</body>')
page = head + MAIN + SEED + tail
(D / 'bestellen-b.html').write_text(page)
print('bestellen-b.html', len(page))
