/* The homepage varieties (tools/assortiment.css): each card is a column of its own, so in one row of cards the names are
   made as tall as the tallest (a two-line "Catawbiense Grandiflorum" beside a one-line "Nova Zembla"), and the prices
   line up. Again after a resize and once the web fonts are in. Without it the cards still read well, only the prices may
   stand a line apart. */
(function () {
  var g = document.querySelector('.sd-grid');
  if (!g) return;
  function rows() {
    var hs = [].slice.call(g.querySelectorAll('.sd-it h3')).filter(function (h) { return h.offsetParent; });
    hs.forEach(function (h) { h.style.minHeight = ''; });
    var by = {};
    hs.forEach(function (h) { var t = Math.round(h.getBoundingClientRect().top); (by[t] = by[t] || []).push(h); });
    Object.keys(by).forEach(function (k) {
      var r = by[k], m = 0;
      if (r.length < 2) return;
      r.forEach(function (h) { m = Math.max(m, h.getBoundingClientRect().height); });
      r.forEach(function (h) { h.style.minHeight = m + 'px'; });
    });
  }
  var t;
  function ask() { clearTimeout(t); t = setTimeout(rows, 80); }
  rows();
  window.addEventListener('resize', ask);
  window.addEventListener('load', rows);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(rows);
})();
