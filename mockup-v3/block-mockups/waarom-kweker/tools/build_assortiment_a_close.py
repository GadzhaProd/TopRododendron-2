# Mockup tool (not site code): two options for the closing step of assortiment.html (variant A), in review (owner, 29 Nov:
# with the pill under its heading, as on the other pages, the right side of the closing step on desktop is a lot of air).
# Reads the built assortiment.html (tools/build_assortiment_a.py) and writes:
#   assortiment-close-1.html  1 · Два пути: two next steps side by side, each with its action under its own heading:
#                             "Een haag of een groep?" with the pill to the calculator, and "Hovenier of grootverbruiker?"
#                             with "Een offerte per partij, binnen één werkdag." (facts from the approved wholesale copy; owner, 29 Nov: not
#                             "Vanaf 25 planten krijgt u een partijprijs.", since 25 plants is about one private hedge) and the hero's
#                             text link with an arrow to groothandel.html. From 700 px two equal halves (in the facts' third
#                             column the wholesale heading broke in two); stacked on the phone
#   assortiment-close-2.html  2 · Фото: the closing step as it is, with a garden photo beside it (img/hw-tuin.webp, a
#                             Cunningham's White in a garden, 1200 x 804, not used elsewhere on the site) in the facts' last
#                             column; on the phone the photo comes first, full width
# Frozen (29 Nov): the owner took option 1, now in tools/build_assortiment_a.py; the review pages stay as snapshots and this
# script no longer matches the built assortiment.html.
# Usage: python3 tools/build_assortiment_a_close.py [dir]
import re, pathlib, sys
D = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '.')
s = (D / 'assortiment.html').read_text()
m = re.search(r'<section class="pa-close".*?</section>(?=</main>)', s, flags=re.S)
assert m
old = m.group(0)

PILL = '<a class="pa-pill" href="index.html#haag">Reken het aantal planten uit</a>'
ARROW = ('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" '
         'aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>')
ONE = ('<section class="pa-close pc1" aria-labelledby="h-pc"><div class="in">'
       '<div class="pc-s"><h2 id="h-pc">Een haag of een groep?</h2><p class="pc-p">Vul de maten in en zie hoeveel planten u nodig heeft.</p>'
       '<div class="pc-do">' + PILL + '</div></div>'
       '<div class="pc-s"><h2 id="h-pg">Hovenier of grootverbruiker?</h2><p class="pc-p">Een offerte per partij, binnen één werkdag.</p>'
       '<div class="pc-do"><a class="pc-link" href="groothandel.html"><span>Vraag een prijsopgave aan</span>' + ARROW + '</a></div></div>'
       '</div></section>')
TWO = old.replace('<section class="pa-close"', '<section class="pa-close pc2"', 1).replace(
    '<div class="pa-ct">', '<figure class="pc-ph"><img src="img/hw-tuin.webp" alt="Een Cunningham’s White in een tuin" width="1200" height="804" '
    'loading="lazy" decoding="async"></figure><div class="pa-ct">', 1)
assert TWO != old

CSS_ONE = '''
/* 1 · Два пути: two next steps on the facts' grid, each action under its own heading */
.pc1 .pc-s + .pc-s{margin-top:clamp(44px,10vw,56px)}
.pc1 .pc-p{margin-top:10px;font-size:var(--t-lead);line-height:1.5;color:var(--pa-2);text-wrap:pretty}
.pc1 .pc-do{display:flex;align-items:center;min-height:52px;margin-top:24px}
.pc1 .pc-link{display:inline-flex;align-items:center;gap:8px;min-height:44px;font-size:var(--t-body);font-weight:600;color:var(--color-fg)}
.pc1 .pc-link span{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px;text-decoration-color:rgba(63,74,55,.55)}
.pc1 .pc-link svg{flex:none;width:16px;height:16px;transition:transform .3s}
@media (hover:hover){ .pc1 .pc-link:hover svg{transform:translateX(4px)} .pc1 .pc-link:hover span{text-decoration-color:currentColor} }
@media (min-width:700px){
  .pc1 > .in{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:clamp(28px,3.4vw,56px)}
  .pc1 .pc-s + .pc-s{margin-top:0}
  .pc1 .pc-do{margin-top:28px}
}
@media (max-width:559px){ .pc1 .pc-do .pa-pill{flex:1} }
'''
CSS_TWO = '''
/* 2 · Фото: a garden photo beside the closing step, in the facts' last column; first and full width on the phone */
.pc2 .pc-ph{margin:0 0 clamp(24px,6vw,32px);border-radius:16px;overflow:hidden;aspect-ratio:3/2;background:#e6e8e2}
.pc2 .pc-ph img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 45%}
@media (min-width:700px){
  .pc2 > .in{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:clamp(28px,3.4vw,56px);align-items:center}
  .pc2 .pc-ph{grid-column:2;grid-row:1 / span 2;margin:0}
  .pc2 .pa-ct{grid-column:1;grid-row:1;align-self:end}
  .pc2 .pa-act{grid-column:1;grid-row:2;align-self:start}
}
@media (min-width:1100px){
  .pc2 > .in{grid-template-columns:repeat(3,minmax(0,1fr))}
  .pc2 .pc-ph{grid-column:3}
  .pc2 .pa-ct,.pc2 .pa-act{grid-column:1 / span 2}
}
'''
for name, block, css in [('assortiment-close-1.html', ONE, CSS_ONE), ('assortiment-close-2.html', TWO, CSS_TWO)]:
    t = s.replace(old, block)
    t = t.replace('</head>', '<style id="assortiment-close-css">' + css + '</style></head>', 1)
    t = t.replace('href="assortiment.html"', 'href="' + name + '"')
    (D / name).write_text(t)
    print(name, len(t))
