# Mockup tool (not site code): a test copy of a page with the typeface Allo instead of Manrope (owner, 10 Dec: "давай
# попробуем сделать пробную страницу … с этим шрифтом … и потом сравним"). Allo 1.2.4 by Josh Puckett (based on Inter),
# SIL Open Font License 1.1, https://github.com/joshpuckett/allo — the variable font with roundness fixed at 50
# ("Friendly"), fonts/allo/ with its licence. Headings stay in Newsreader; every Manrope (text, menu, buttons, labels)
# becomes Allo. The page itself is not changed.
# Usage: python3 tools/build_font_test.py [dir] [page.html]   -> <page>-allo.html
import re, pathlib, sys
D = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '.')
SRC = sys.argv[2] if len(sys.argv) > 2 else 'index.html'
s = (D / SRC).read_text()
FACE = ('<style id="allo-face">/* Allo 1.2.4, Josh Puckett, SIL OFL 1.1 (fonts/allo/OFL.txt) */'
        '@font-face{font-family:"Allo";src:url("fonts/allo/AlloVariableFriendly.woff2") format("woff2");'
        'font-weight:100 900;font-style:normal;font-display:swap}</style>')
n0 = len(re.findall(r'Manrope', s))
s = s.replace('"Manrope"', '"Allo"')
s = re.sub(r"(?<![=:])\bManrope\b(?!:wght)", 'Allo', s)          # the Google Fonts link keeps loading Newsreader
s = s.replace('</head>', FACE + '</head>', 1)
s = re.sub(r'<title>([^<]*)</title>', r'<title>\1 · Allo</title>', s, count=1)
out = SRC.replace('.html', '-allo.html')
(D / out).write_text(s)
print(out, 'Manrope before', n0, 'after', len(re.findall(r'Manrope', s)))
