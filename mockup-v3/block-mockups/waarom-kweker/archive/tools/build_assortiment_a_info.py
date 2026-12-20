# Mockup tool (not site code): two options for the end of assortiment.html (variant A), in review (owner, 29 Nov: the
# "Goed om te weten." column lacks a step: a heading, then straight a button, then empty space; "maybe a subheading, or
# solve it another way"). Reads the built assortiment.html (tools/build_assortiment_a.py) and writes:
#   assortiment-info-1.html  1 · Подзаголовок: "Goed om te weten." gets a lead; the calculator becomes its own step in the
#                            same column (a hairline, "Een haag of een groep?", one line, the pill, the wholesale link),
#                            set at the bottom of the column so it ends with the last row of the list (desktop)
#   assortiment-info-2.html  2 · Отдельный шаг: "Goed om te weten." with its lead above the six facts, which stand in three
#                            columns on desktop (two on tablets, one list on the phone); the calculator closes the page as
#                            its own band below a hairline: heading and line on the left, the pill and the wholesale link right
# Copy: the lead is new; the calculator line paraphrases the homepage calculator's own lead. All Dutch copy is a draft.
# Frozen (29 Nov): the owner took option 2 with Fable's fixes, now in tools/build_assortiment_a.py; the two review pages stay as
# snapshots and this script no longer matches the built assortiment.html.
# Usage: python3 tools/build_assortiment_a_info.py [dir]
import re, pathlib, sys
D = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '.')
s = (D / 'assortiment.html').read_text()
m = re.search(r'<section class="pa-info".*?</section>(?=</main>)', s, flags=re.S)
assert m
old = m.group(0)
ken = re.search(r'<dl class="pa-ken">.*?</dl>', old, flags=re.S).group(0)

LEAD = '<p class="pi-lead">Dit geldt voor alle soorten en maten.</p>'
CTA_H, CTA_P = 'Een haag of een groep?', 'Vul de maten in en zie hoeveel planten u nodig heeft.'
PILL = '<a class="pa-pill" href="index.html#haag">Reken het aantal planten uit</a>'
B2B = '<p class="pi-b2b">Hovenier of grootverbruiker? <a href="groothandel.html">Vraag een prijsopgave aan</a></p>'

ONE = ('<section class="pa-info pi1" aria-labelledby="h-pi"><div class="in"><div class="pa-ih">'
       '<div class="pi-top"><h2 id="h-pi">Goed om te weten.</h2>' + LEAD + '</div>'
       '<div class="pi-cta"><h3>' + CTA_H + '</h3><p>' + CTA_P + '</p><div class="pi-do">' + PILL + B2B + '</div></div></div>'
       + ken + '</div></section>')
TWO = ('<section class="pa-info pi2" aria-labelledby="h-pi"><div class="in"><div class="pi-top"><h2 id="h-pi">Goed om te weten.</h2>'
       + LEAD + '</div>' + ken.replace('class="pa-ken"', 'class="pa-ken pi-grid"') + '</div></section>'
       '<section class="pi-close" aria-labelledby="h-pc"><div class="in"><div class="pi-ct"><h2 id="h-pc">' + CTA_H + '</h2><p>' + CTA_P
       + '</p></div><div class="pi-do">' + PILL + B2B + '</div></div></section>')

CSS_COMMON = '''
.pam .pi-lead{margin-top:12px;font-size:var(--t-lead);line-height:1.5;color:var(--pa-2);text-wrap:pretty}
.pam .pi-b2b{margin-top:14px;font-size:var(--t-small);line-height:1.5;color:var(--pa-2)}
.pam .pi-b2b a{color:var(--color-fg);white-space:nowrap;padding-block:13px;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px;text-decoration-color:rgba(63,74,55,.55)}
'''
CSS_ONE = CSS_COMMON + '''
/* 1 · Подзаголовок: the heading with its lead, then the calculator as a second step in the same column */
.pi1 .pi-top{order:0}
.pi1 .pa-ken{order:1}
.pi1 .pi-cta{order:2;margin-top:clamp(36px,4vw,48px)}
.pi1 .pi-cta h3{margin:0;font-family:Newsreader,Georgia,serif;font-weight:500;font-size:var(--t-sub);line-height:1.2;letter-spacing:-.01em}
.pi1 .pi-cta > p{margin-top:6px;font-size:var(--t-body);line-height:1.5;color:var(--pa-2);text-wrap:pretty}
.pi1 .pi-do{margin-top:20px}
@media (min-width:900px){
  .pi1 .pa-ih{display:flex;flex-direction:column;justify-content:space-between;align-self:stretch;gap:28px}
  .pi1 .pi-cta{margin-top:0;padding-top:20px;border-top:1px solid var(--pa-ln)}
  .pi1 .pi-do{margin-top:18px}
  .pi1 .pi-b2b{margin-top:10px}
  .pi1 .pa-ken{margin-top:0}
}
'''
CSS_TWO = CSS_COMMON + '''
/* 2 · Отдельный шаг: the facts under their heading in columns, the calculator as the page's closing band */
.pi2 > .in{display:block}
.pi2 .pa-ken{margin-top:clamp(22px,2.6vw,32px)}
@media (min-width:700px){
  .pi2 .pi-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:clamp(28px,3.4vw,56px)}
  .pi2 .pi-grid > div{display:block;padding:16px 0 18px;border-top:1px solid var(--pa-ln);border-bottom:0}
  .pi2 .pi-grid dt{font-size:var(--t-small);line-height:1.4}
  .pi2 .pi-grid dd{margin-top:4px}
  .pi2 .pi-grid > div:nth-last-child(-n+2){border-bottom:1px solid var(--pa-ln)}
}
@media (min-width:1100px){
  .pi2 .pi-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
  .pi2 .pi-grid > div:nth-last-child(-n+2){border-bottom:0}
  .pi2 .pi-grid > div:nth-last-child(-n+3){border-bottom:1px solid var(--pa-ln)}
}
.pi-close{margin-top:clamp(56px,6vw,88px)}
.pi-close h2{font-size:var(--t-h2);line-height:1.08;text-wrap:balance}
.pi-close .pi-ct p{margin-top:12px;font-size:var(--t-lead);line-height:1.5;color:var(--pa-2);text-wrap:pretty}
.pi-close .pi-do{margin-top:24px}
@media (min-width:900px){
  .pi-close > .in{display:flex;align-items:flex-end;justify-content:space-between;gap:48px}
  .pi-close .pi-do{margin-top:0;flex:none;text-align:right}
  .pi-close .pa-pill{display:inline-flex}
}
'''

for name, block, css in [('assortiment-info-1.html', ONE, CSS_ONE), ('assortiment-info-2.html', TWO, CSS_TWO)]:
    t = s.replace(old, block)
    t = t.replace('</head>', '<style id="assortiment-info-css">' + css + '</style></head>', 1)
    t = t.replace('href="assortiment.html"', 'href="' + name + '"')
    (D / name).write_text(t)
    print(name, len(t))
