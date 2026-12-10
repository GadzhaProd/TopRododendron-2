# Mockup tool (not site code): the typeface variant "Nunito Sans" (Fable's recommendation, owner 10 Dec: "собери …
# отдельным макетом … посмотрим"). A page transform used by tools/build_preview.py (third argument "nunito"): every
# Manrope (text, menu, buttons, labels) becomes Nunito Sans (Google Fonts, SIL OFL; optical size and weight axes), headings
# stay in Newsreader. Fable's settings, applied by a small script after the page is built (and to what the page adds later:
# the cart, the calculator): weight 600 -> 650; text up to 14.5 px at 400 -> 430; proportional figures (tabular only in the
# cart's quantity, .cd-q); big text (22 px+) tracked tighter than -0.025em -> -0.02em; smaller text with negative tracking
# -> -0.005em. The real pages are not changed.
import re

LINK_OLD = 'family=Manrope:wght@300..800'
LINK_NEW = 'family=Nunito+Sans:opsz,wght@6..12,300..800'
TUNE = r'''<script id="font-tune">(function(){
function tune(root){var els=(root||document.body).querySelectorAll('*');
 for(var i=0;i<els.length;i++){var el=els[i];if(el.closest('svg'))continue;
  var own=false;for(var c=el.firstChild;c;c=c.nextSibling){if(c.nodeType===3&&c.textContent.trim()){own=true;break}}
  if(!own&&el.tagName!=='INPUT'&&el.tagName!=='BUTTON')continue;
  var cs=getComputedStyle(el),fam=cs.fontFamily.split(',')[0];if(/Newsreader|mono/i.test(fam))continue;
  var fs=parseFloat(cs.fontSize),w=+cs.fontWeight,ls=parseFloat(cs.letterSpacing)||0;
  if(!el.closest('.cd-q'))el.style.fontVariantNumeric='normal';
  if(fs>=22&&ls/fs<-0.025)el.style.letterSpacing='-.02em';
  if(w===600)el.style.fontWeight=650;
  if(fs<=14.5&&w===400)el.style.fontWeight=430;
  if(fs<22&&ls<0)el.style.letterSpacing='-.005em'}}
tune();var t=0;new MutationObserver(function(){if(t)return;t=setTimeout(function(){t=0;tune()},80)}).observe(document.body,{childList:true,subtree:true});
})();</script>'''


def apply(s):
    assert s.count(LINK_OLD) == 1, 'font link'
    s = s.replace(LINK_OLD, LINK_NEW)
    s = s.replace('"Manrope"', '"Nunito Sans"')
    s = re.sub(r'\bManrope\b', 'Nunito Sans', s)          # unquoted is valid CSS for a family of two words
    s = s.replace('</body>', TUNE + '</body>', 1)
    return s
