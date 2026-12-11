# Mockup tool (not site code): the site's text face is Nunito Sans (owner, 10 Dec: "переводи на Nunito Sans", after Fable's
# search for a face that suits the new logo; headings stay Newsreader). The LAST step of the build: every built page that
# still loads Manrope gets the transform of tools/font_nunito.py (the Google Fonts link, every Manrope, Fable's settings by a
# small script). Only the pages of the mockup itself (the list in tools/build_preview.py); the older variant and review pages
# in this folder keep their face. Idempotent: a page already in Nunito Sans is left alone.
# Usage: python3 tools/apply_font.py [dir]
import pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import font_nunito as F
D = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '.')
n = 0
import re
_bp = (pathlib.Path(__file__).parent / 'build_preview.py').read_text()
PAGES = re.findall(r"'([\w-]+\.html)'", _bp[_bp.index('PAGES = ['):_bp.index(']', _bp.index('PAGES = ['))])
assert len(PAGES) >= 17, PAGES
for p in [D / x for x in PAGES]:
    s = p.read_text()
    if F.LINK_NEW in s and re.search(r'\bManrope\b', s):
        # a page rebuilt on its own from an index.html that is already in Nunito Sans: the link and the script are there, but
        # the page's own CSS (e.g. legal.css, plantgids.css) still names Manrope, which no longer loads (11 Dec)
        s = re.sub(r'\bManrope\b', 'Nunito Sans', s.replace('"Manrope"', '"Nunito Sans"'))
        p.write_text(s); n += 1
        continue
    if F.LINK_OLD not in s or F.LINK_NEW in s:
        continue
    p.write_text(F.apply(s)); n += 1
print('Nunito Sans on', n, 'pages')
