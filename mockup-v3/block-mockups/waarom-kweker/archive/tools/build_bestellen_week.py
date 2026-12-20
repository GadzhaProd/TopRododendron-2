# Mockup tool (not site code): three other designs for the preferred moment in the checkout's first step (owner, 1 Dec:
# "Мне не нравится дизайн этого решения" about the week tiles). Reads the built bestellen.html (tools/build_bestellen_a.py)
# and swaps only the block's markup, its options script (between /*wk-gen*/ marks) and adds its style:
#   bestellen-week-1.html  1 · Список: the weeks as rows in one soft card, a dot on the left and the dates on the right,
#                          like the approved payment card; "Zo snel mogelijk" first and chosen, four weeks, "Later"
#   bestellen-week-2.html  2 · Одно поле: one field like the address fields, a native list (the phone's own picker):
#                          "Zo snel mogelijk", five weeks with their dates, "Later"; the shortest
#   bestellen-week-3.html  3 · Календарь: a preferred DAY, as the owner first said: two small tiles ("Zo snel mogelijk",
#                          "Later") and a calm work-week calendar of the next four weeks (ma–vr), the chosen day a moss circle
# The texts follow the choice through the receipt, the step's line, "Na uw bestelling." and the confirmation (the options'
# s/t/call words in tools/build_bestellen_a.py). Review pages with a switch: tools/build_bestellen_week_review.py.
# Approved (owner, 2 Dec): variant 4, А «Месяц со стрелками», is now the checkout's own block (tools/build_bestellen_a.py,
# tools/bestellen_a.css), there without "Zo snel mogelijk" and "Later" (owner, 2 Dec); this script still builds the other
# designs from bestellen.html.
# Frozen (2 Dec): the calendar is now its own step in bestellen.html (no data-wk hidden, no label); this script no
# longer matches the page and its pages stay as snapshots.
# Usage: python3 tools/build_bestellen_week.py [dir]
import re, pathlib, sys
D = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '.')
s = (D / 'bestellen.html').read_text()
BLOCK = re.compile(r'<div class="bs-wk" data-wk hidden>.*?<p class="bs-hint" id="h-wkh">[^<]*</p></div>', re.S)
GEN = re.compile(r'/\*wk-gen\*/.*?/\*/wk-gen\*/', re.S)
assert len(BLOCK.findall(s)) == 1 and len(GEN.findall(s)) == 1
HINT = '<p class="bs-hint" id="h-wkh">De precieze dag spreken we telefonisch met u af.</p>'
ZSM = '<label><input type="radio" name="week" value="zsm" checked><span><b>Zo snel mogelijk</b><small>meestal binnen een week</small></span></label>'
TICK = ("url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M2.5 8.6l3.4 3.4 7.6-8.4' "
        "fill='none' stroke='%233f4a37' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\") center/14px 14px no-repeat")

V = {}

# ---------- 1 · Список ----------
V[1] = dict(
    block=('<div class="bs-wk" data-wk hidden><p class="bs-wl" id="h-wk">Wanneer komt het u uit?</p>'
           '<div class="w1" data-wkg role="radiogroup" aria-labelledby="h-wk" aria-describedby="h-wkh">' + ZSM + '</div>' + HINT + '</div>'),
    gen="(function(){var d=mon0();for(var k=0;k<4;k++){var w=wkInfo(plus(d,7*k));opt(w.v,['Week '+w.n,w.r])}opt('later',['Later','in overleg'])})();",
    css='''
/* 1 · Список: the weeks as rows in one soft card (the payment card's look) */
.w1{border-radius:18px;overflow:hidden;background:rgba(255,255,255,.62);box-shadow:inset 0 0 0 1px rgba(63,74,55,.32)}
.w1 label{position:relative;display:block}
.w1 label + label{border-top:1px solid var(--bs-ln)}
.w1 input{position:absolute;opacity:0;width:1px;height:1px;margin:0}
.w1 label > span{display:grid;grid-template-columns:22px minmax(0,1fr) auto;column-gap:12px;align-items:center;min-height:52px;padding:8px 18px;cursor:pointer;transition:background .2s}
.w1 label > span::before{content:"";grid-column:1;grid-row:1 / span 2;width:22px;height:22px;border-radius:50%;box-shadow:inset 0 0 0 1.5px rgba(63,74,55,.6);background:rgba(255,255,255,.7);transition:box-shadow .2s}
.w1 b{font-size:var(--t-body);line-height:1.4;font-weight:600}
.w1 small{margin-left:auto;font-size:var(--t-body);line-height:1.4;color:var(--bs-3);font-variant-numeric:tabular-nums;white-space:nowrap}
/* "Zo snel mogelijk": its line under it, so the first row stays one name */
.w1 label:first-child > span{padding-block:10px}
.w1 label:first-child small{grid-column:2;grid-row:2;justify-self:start;margin-left:0;font-size:var(--t-small);line-height:1.4}
.w1 input:checked + span{background:#dde5cf}
.w1 input:checked + span::before{box-shadow:inset 0 0 0 7px #3f4a37}
.w1 input:focus-visible + span{outline:2px solid var(--bs-moss);outline-offset:-3px}
@media (hover:hover){ .w1 label:hover > input:not(:checked) + span{background:rgba(255,255,255,.9)} }
.bs-wk .bs-hint{margin-top:10px}
''')

# ---------- 2 · Одно поле ----------
CHEV = ("url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3.5 6 8 10.5 12.5 6' "
        "fill='none' stroke='%233f4a37' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")")
V[2] = dict(
    block=('<div class="bs-wk" data-wk hidden><div class="bs-f w2"><label for="wk-sel" id="h-wk">Wanneer komt het u uit?</label>'
           '<select id="wk-sel" aria-describedby="h-wkh"></select>'
           # the form's own radios stay (the script reads E.week); the field drives them
           '<div data-wkg hidden></div></div>' + HINT + '</div>'),
    gen=("(function(){var sel=document.getElementById('wk-sel'),d=mon0();"
         "function o(v,t){opt(v,[t]);var x=document.createElement('option');x.value=v;x.textContent=t;sel.appendChild(x)}"
         "o('zsm','Zo snel mogelijk');"
         "for(var k=0;k<5;k++){var w=wkInfo(plus(d,7*k));o(w.v,'Week '+w.n+' \\u00b7 '+w.r)}o('later','Later, in overleg');"
         "wg.querySelector('input').checked=true;"
         "sel.addEventListener('change',function(){var r=wg.querySelector('input[value=\"'+sel.value+'\"]');r.checked=true;r.dispatchEvent(new Event('change',{bubbles:true}))});"
         "f.addEventListener('change',function(){if(E.week.value&&sel.value!==E.week.value)sel.value=E.week.value});"
         "setTimeout(function(){if(E.week.value)sel.value=E.week.value},0)})();"),
    css='''
/* 2 · Одно поле: one field like the address fields, the phone's own list */
.w2 select{width:100%;min-height:52px;margin:0;padding:13px 44px 13px 16px;border:1px solid rgba(63,74,55,.5);border-radius:14px;
  background:rgba(255,255,255,.62) ''' + CHEV + ''' right 16px center/16px 16px no-repeat;color:#141413;font:inherit;font-size:16px;line-height:1.45;
  -webkit-appearance:none;appearance:none;cursor:pointer;transition:border-color .2s,background-color .2s}
.w2 select:focus{background-color:#fff;border-color:#3f4a37;outline:2px solid rgba(63,74,55,.25);outline-offset:0}
@media (min-width:520px){ .w2{max-width:calc(50% - 8px)} .w2 select{min-width:0} }
@media (min-width:520px) and (max-width:1023px){ .w2{max-width:none} }
''')
# the native field holds the value; the hidden radios need no focus
V[2]['css'] += '.w2 [data-wkg]{display:none}\n'

# ---------- 3 · Календарь ----------
V[3] = dict(
    block=('<div class="bs-wk" data-wk hidden><p class="bs-wl" id="h-wk">Wanneer komt het u uit?</p>'
           '<div class="w3" data-wkg role="radiogroup" aria-labelledby="h-wk" aria-describedby="h-wkh">'
           '<div class="w3-top">' + ZSM + '</div>'
           '<p class="w3-or" id="h-w3">Of kies een dag die u goed uitkomt</p>'
           '<div class="w3-cal"><div class="w3-cap" aria-hidden="true"></div>'
           '<div class="w3-hd" aria-hidden="true"><span>ma</span><span>di</span><span>wo</span><span>do</span><span>vr</span></div>'
           '<div class="w3-gr"></div></div></div>' + HINT + '</div>'),
    gen=("(function(){var d=mon0(),top=wg.querySelector('.w3-top'),gr=wg.querySelector('.w3-gr'),cap=wg.querySelector('.w3-cap'),m0=null;"
         "opt('later',['Later','in overleg'],top);"
         "for(var k=0;k<20;k++){var a=plus(d,7*Math.floor(k/5)+k%5),x=dayInfo(a),"
         "l=opt(x.v,[String(a.getDate())],gr,'w3-d'+(a.getDate()===1||k===0?' w3-m':''));"
         "l.querySelector('input').setAttribute('aria-label',DAYL[a.getDay()]+' '+a.getDate()+' '+MONL[a.getMonth()]);"
         "if(a.getDate()===1||k===0){var mm=document.createElement('small');mm.className='w3-mo';mm.textContent=MON[a.getMonth()];l.querySelector('span').appendChild(mm)}"
         "if(m0===null)m0=a.getMonth();var last=a}"
         "cap.textContent=MONL[m0].charAt(0).toUpperCase()+MONL[m0].slice(1)+(last.getMonth()!==m0?' \\u2013 '+MONL[last.getMonth()]:'')})();"),
    css='''
/* 3 · Календарь: "Zo snel mogelijk" and "Later" as two small tiles, then a calm work-week calendar for a preferred day */
.w3 input{position:absolute;opacity:0;width:1px;height:1px;margin:0}
.w3 label{position:relative;display:block}
.w3-top{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:8px}
.w3-top label > span{position:relative;display:flex;flex-direction:column;justify-content:center;gap:1px;height:100%;min-height:58px;padding:8px 14px;border-radius:14px;
  background:rgba(255,255,255,.62);box-shadow:inset 0 0 0 1px rgba(63,74,55,.5);cursor:pointer;transition:background .2s,box-shadow .2s}
.w3-top b{font-size:var(--t-body);line-height:1.3;font-weight:600}
.w3-top small{font-size:var(--t-small);line-height:1.35;color:var(--bs-3)}
.w3-top input:checked + span{background:#dde5cf;box-shadow:inset 0 0 0 1.5px #3f4a37}
.w3-top input:checked + span::after{content:"";position:absolute;top:11px;right:10px;width:14px;height:14px;background:''' + TICK + '''}
.w3-or{margin:20px 0 10px;font-size:var(--t-small);line-height:1.4;color:var(--bs-3)}
.w3-cal{padding:14px 12px 10px;border-radius:18px;background:rgba(255,255,255,.62);box-shadow:inset 0 0 0 1px rgba(63,74,55,.32)}
.w3-cap{padding:0 6px 10px;font-family:'Newsreader',Georgia,serif;font-optical-sizing:auto;font-weight:500;font-size:20px;line-height:1.2;letter-spacing:-.01em}
.w3-hd,.w3-gr{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));column-gap:4px}
.w3-hd span{padding:4px 0 6px;text-align:center;font-size:var(--t-small);line-height:1.3;color:var(--bs-2)}
.w3-gr{row-gap:2px}
.w3-d > span{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;height:48px;cursor:pointer}
.w3-d > span::before{content:"";position:absolute;left:50%;top:50%;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:transparent;transition:background .2s}
.w3-d b{position:relative;font-family:'Newsreader',Georgia,serif;font-optical-sizing:auto;font-variant-numeric:lining-nums;font-weight:500;font-size:20px;line-height:1;color:var(--color-fg)}
.w3-mo{position:relative;margin-top:2px;font-size:11px;line-height:1;font-weight:600;letter-spacing:.02em;color:var(--bs-moss)}
.w3-d input:checked + span::before{background:#3f4a37}
.w3-d input:checked + span b,.w3-d input:checked + span .w3-mo{color:#f1efe8}
.w3 input:focus-visible + span{outline:2px solid var(--bs-moss);outline-offset:2px;border-radius:14px}
@media (hover:hover){ .w3-d:hover > input:not(:checked) + span::before{background:#e6eadf} .w3-top label:hover > input:not(:checked) + span{background:#fff} }
@media (min-width:520px){ .w3-top{grid-template-columns:repeat(2,minmax(0,1fr))} .w3-cal{max-width:420px} }
.bs-wk .bs-hint{margin-top:10px}
''')

# ---------- the calendar, two refinements (owner, 2 Dec: "Сделай оба", after the 21st.dev calendars) ----------
# Both keep the two tiles and the work-week rule, and add the chosen day in words under the grid (the idea of 21st.dev
# 25128 "Appointment Booking Calendar" and 47780 "Booking Calendar": the selection read back at the bottom).
SUM = '<p class="w-sum" aria-live="polite" hidden></p>'
UPD = ("function upd(){var x=WK[E.week.value];sum.hidden=!(x&&x.d);if(x&&x.d)sum.textContent='Uw voorkeur: '+x.d+'.'}"
       "f.addEventListener('change',function(e){if(e.target.name==='week')upd()});")
CAP = "function cap(t){return t.charAt(0).toUpperCase()+t.slice(1)}"
ARR = ('<svg viewBox="0 0 16 16" aria-hidden="true"><path d="{}"/></svg>')
BASE_CSS = V[3]['css'].replace('/* 3 · Календарь:', '/* the calendar\'s base (3 · Календарь):')
SUM_CSS = '''
.w-sum{margin:10px 6px 0;padding-top:12px;border-top:1px solid var(--bs-ln);font-size:var(--t-body);line-height:1.45;font-weight:600;text-wrap:pretty}
'''

# 4 · А «Месяц со стрелками» (21st.dev 31350 "Calendar" by wensity, 16358 "Apple Calendar Picker": the whole month, the
# month name between two arrows, airy figures, the chosen day a filled circle): seven columns, the weekend and the days
# that cannot be chosen faint, December and January behind the arrows (eight weeks from next Monday; later is "Later")
V[4] = dict(
    block=('<div class="bs-wk" data-wk hidden><p class="bs-wl" id="h-wk">Wanneer komt het u uit?</p>'
           '<div class="w3 w4" data-wkg role="radiogroup" aria-labelledby="h-wk" aria-describedby="h-wkh">'
           '<div class="w3-top">' + ZSM + '</div>'
           '<p class="w3-or">Of kies een dag die u goed uitkomt</p>'
           '<div class="w3-cal w4-cal"><div class="w4-nav">'
           '<button class="w4-ar" type="button" data-prev aria-label="Vorige maand">' + ARR.format('M10 3.5 5.5 8 10 12.5') + '</button>'
           '<p class="w4-cap" aria-live="polite"></p>'
           '<button class="w4-ar" type="button" data-next aria-label="Volgende maand">' + ARR.format('M6 3.5 10.5 8 6 12.5') + '</button></div>'
           '<div class="w4-hd" aria-hidden="true"><span>ma</span><span>di</span><span>wo</span><span>do</span><span>vr</span><span>za</span><span>zo</span></div>'
           '<div class="w4-grs"></div>' + SUM + '</div></div>' + HINT + '</div>'),
    gen=("(function(){var d=mon0(),end=plus(d,55),top=wg.querySelector('.w3-top'),cal=wg.querySelector('.w4-cal'),capE=cal.querySelector('.w4-cap'),"
         "prev=cal.querySelector('[data-prev]'),next=cal.querySelector('[data-next]'),grs=cal.querySelector('.w4-grs'),sum=cal.querySelector('.w-sum'),months=[],cur=0;"
         + CAP + "opt('later',['Later','in overleg'],top);"
         "function dead(gr,t,we){var x=document.createElement('span');x.className='w4-x'+(we?' w4-we':'');x.textContent=t;x.setAttribute('aria-hidden','true');gr.appendChild(x)}"
         "for(var mi=0;;mi++){var m1=new Date(d.getFullYear(),d.getMonth()+mi,1,12);if(m1>end)break;"
         "var gr=document.createElement('div');gr.className='w4-gr';gr.setAttribute('data-m',mi);"
         "for(var e=0;e<(m1.getDay()+6)%7;e++)dead(gr,'',false);"
         "var dim=new Date(m1.getFullYear(),m1.getMonth()+1,0,12).getDate();"
         "for(var dd=1;dd<=dim;dd++){var a=new Date(m1.getFullYear(),m1.getMonth(),dd,12),wd=a.getDay();"
         "if(a>=d&&a<=end&&wd>0&&wd<6){var l=opt(dayInfo(a).v,[String(dd)],gr,'w3-d');l.querySelector('input').setAttribute('aria-label',DAYL[wd]+' '+dd+' '+MONL[a.getMonth()])}"
         "else dead(gr,String(dd),wd===0||wd===6)}"
         "grs.appendChild(gr);months.push(m1)}"
         "function show(i){cur=i;[].forEach.call(grs.children,function(g){g.hidden=+g.getAttribute('data-m')!==i});"
         "capE.textContent=cap(MONL[months[i].getMonth()])+' '+months[i].getFullYear();prev.disabled=i===0;next.disabled=i===months.length-1}"
         "prev.addEventListener('click',function(){show(cur-1)});next.addEventListener('click',function(){show(cur+1)});"
         + UPD + "show(0);"
         "setTimeout(function(){var c=wg.querySelector('.w4-gr input:checked');if(c)show(+c.closest('.w4-gr').getAttribute('data-m'));upd()},0)})();"),
    css=BASE_CSS + SUM_CSS + '''
/* 4 · А «Месяц со стрелками» */
.w4-cal{padding:10px 10px 14px}
.w4-nav{display:grid;grid-template-columns:44px minmax(0,1fr) 44px;align-items:center;margin-bottom:4px}
.w4-cap{text-align:center;font-family:'Newsreader',Georgia,serif;font-optical-sizing:auto;font-weight:500;font-size:21px;line-height:1.2;letter-spacing:-.01em}
.w4-ar{display:grid;place-items:center;width:44px;height:44px;margin:0;padding:0;border:0;border-radius:50%;background:none;color:var(--bs-moss);cursor:pointer;transition:background .2s,opacity .2s}
.w4-ar svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.w4-ar:disabled{opacity:.28;cursor:default}
@media (hover:hover){ .w4-ar:not(:disabled):hover{background:#e6eadf} }
.w4-hd,.w4-gr{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));column-gap:2px}
.w4-hd span{padding:4px 0 6px;text-align:center;font-size:var(--t-small);line-height:1.3;color:var(--bs-2)}
.w4-hd span:nth-child(n+6){color:#a9a79f}
.w4-gr{row-gap:2px}
.w4-x{display:flex;align-items:center;justify-content:center;height:46px;font-family:'Newsreader',Georgia,serif;font-optical-sizing:auto;font-variant-numeric:lining-nums;font-weight:500;font-size:19px;line-height:1;color:#b1afa7}
.w4-we{color:#c9c7bf}
.w4 .w3-d > span{height:46px}
.w4 .w3-d b{font-size:19px}
.w4 .w3-d > span::before{width:42px;height:42px;margin:-21px 0 0 -21px}
@media (max-width:359px){ .w4 .w3-d > span::before{width:36px;height:36px;margin:-18px 0 0 -18px} .w4-x,.w4 .w3-d b{font-size:17px} }
''')

# 5 · Б «Крупный месяц» (21st.dev 48284 "Editorial Calendar" by whosmariiia: the month in oversized type above a compact
# grid): the month name in the headings' serif, large; under it the work weeks of the next five weeks with their week
# numbers (a Dutch habit) in a quiet column on the left
V[5] = dict(
    block=('<div class="bs-wk" data-wk hidden><p class="bs-wl" id="h-wk">Wanneer komt het u uit?</p>'
           '<div class="w3 w5" data-wkg role="radiogroup" aria-labelledby="h-wk" aria-describedby="h-wkh">'
           '<div class="w3-top">' + ZSM + '</div>'
           '<p class="w3-or">Of kies een dag die u goed uitkomt</p>'
           '<div class="w3-cal w5-cal"><div class="w5-head" aria-hidden="true"><span class="w5-big"></span><span class="w5-yr"></span></div>'
           '<div class="w5-hd" aria-hidden="true"><span>wk</span><span>ma</span><span>di</span><span>wo</span><span>do</span><span>vr</span></div>'
           '<div class="w5-gr"></div>' + SUM + '</div></div>' + HINT + '</div>'),
    gen=("(function(){var d=mon0(),top=wg.querySelector('.w3-top'),gr=wg.querySelector('.w5-gr'),sum=wg.querySelector('.w-sum'),last;"
         + CAP + "opt('later',['Later','in overleg'],top);"
         "for(var r=0;r<5;r++){var a0=plus(d,7*r),wn=document.createElement('span');wn.className='w5-wn';wn.textContent=isoW(a0).n;wn.setAttribute('aria-hidden','true');gr.appendChild(wn);"
         "for(var c=0;c<5;c++){var a=plus(a0,c),l=opt(dayInfo(a).v,[String(a.getDate())],gr,'w3-d');"
         "l.querySelector('input').setAttribute('aria-label',DAYL[a.getDay()]+' '+a.getDate()+' '+MONL[a.getMonth()]);"
         "if(a.getDate()===1||(r===0&&c===0)){var mm=document.createElement('small');mm.className='w3-mo';mm.textContent=MON[a.getMonth()];l.querySelector('span').appendChild(mm)}last=a}}"
         "wg.querySelector('.w5-big').textContent=cap(MONL[d.getMonth()]);"
         "wg.querySelector('.w5-yr').textContent=(last.getMonth()!==d.getMonth()?'en '+MONL[last.getMonth()]+' ':'')+last.getFullYear();"
         + UPD + "setTimeout(upd,0)})();"),
    css=BASE_CSS + SUM_CSS + '''
/* 5 · Б «Крупный месяц» */
.w5-cal{padding:16px 12px 14px}
.w5-head{display:flex;align-items:baseline;justify-content:space-between;column-gap:12px;padding:0 6px 12px}
.w5-big{font-family:'Newsreader',Georgia,serif;font-optical-sizing:auto;font-weight:500;font-size:clamp(38px,11vw,48px);line-height:.95;letter-spacing:-.025em}
.w5-yr{font-size:var(--t-small);line-height:1.3;color:var(--bs-2);white-space:nowrap}
.w5-hd,.w5-gr{display:grid;grid-template-columns:30px repeat(5,minmax(0,1fr));column-gap:4px}
.w5-hd span{padding:4px 0 6px;text-align:center;font-size:var(--t-small);line-height:1.3;color:var(--bs-2)}
.w5-hd span:first-child,.w5-wn{color:#a19f97;font-size:12px}
.w5-gr{row-gap:2px}
.w5-wn{display:flex;align-items:center;justify-content:center;font-variant-numeric:tabular-nums;line-height:1}
''')

for n, v in V.items():
    t = BLOCK.sub(lambda _m: v['block'], s, count=1)
    t = GEN.sub(lambda _m: '/*wk-gen*/' + v['gen'] + '/*/wk-gen*/', t, count=1)
    t = t.replace('</head>', '<style id="bestellen-week-css">' + v['css'] + '</style></head>', 1)
    assert t.count('href="bestellen.html"') == 1
    t = t.replace('href="bestellen.html"', f'href="bestellen-week-{n}.html"')
    (D / f'bestellen-week-{n}.html').write_text(t)
    print(f'bestellen-week-{n}.html', len(t))
