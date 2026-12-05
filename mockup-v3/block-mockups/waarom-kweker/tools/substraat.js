/* The substrate's page (tools/build_substraat.py): only the buying. The number of bags, the total, the cart
   (tools/fase1c.js: bags without plants), the small bar at the bottom of the phone (as tools/soort.js). The bag price
   comes from the build (data-sb, from tools/calc3.py). */
(function () {
  var main = document.querySelector('[data-sb]');
  if (!main) return;
  var d = JSON.parse(main.getAttribute('data-sb')), MAXQ = 999;
  var eur = new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' });
  var qty = main.querySelector('[data-c="qty"]'), said = main.querySelector('[data-o="said"]'), status = main.querySelector('[data-o="status"]');
  var q = 1, first = true, timer;

  function put(key, text) { Array.prototype.forEach.call(main.querySelectorAll('[data-o="' + key + '"]'), function (el) { el.textContent = text; }); }
  function bags(n) { return n + ' ' + (n === 1 ? 'zak' : 'zakken') + ' substraat'; }
  function clamp(n) { return Math.min(MAXQ, Math.max(1, n)); }
  // a typed number: the digits before the first other character ("2,5" is 2)
  function parseQ(text) { var m = /^\s*(\d+)/.exec(text); return m ? clamp(parseInt(m[1], 10)) : 1; }

  function update(typing) {
    var total = q * d.bag;
    if (!typing) qty.value = String(q);
    qty.style.width = Math.max(1, qty.value.length) + 'ch';
    qty.setAttribute('aria-valuenow', q);
    main.querySelector('[data-step="-1"]').disabled = q <= 1;
    main.querySelector('[data-step="1"]').disabled = q >= MAXQ;
    put('total', eur.format(total));
    put('barline', q + ' × 40 liter');
    clearTimeout(timer);
    if (first) { first = false; return; }
    timer = setTimeout(function () { said.textContent = bags(q) + ', samen ' + eur.format(total) + '.'; }, 600);
  }

  qty.addEventListener('input', function () { q = parseQ(qty.value); update(true); });
  qty.addEventListener('blur', function () { update(false); });
  qty.addEventListener('keydown', function (e) {
    var step = e.key === 'ArrowUp' ? 1 : e.key === 'ArrowDown' ? -1 : 0;
    if (step) { e.preventDefault(); q = clamp(q + step); update(false); }
  });
  main.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.hasAttribute('data-step')) { q = clamp(q + parseInt(b.getAttribute('data-step'), 10)); update(false); }
    else if (b.hasAttribute('data-add')) add(b);
  });

  function add(b) {
    if (typeof window.tbCartAdd === 'function') window.tbCartAdd({ qty: 0, bags: q, bagPrice: d.bag });
    status.textContent = '';
    setTimeout(function () { status.textContent = bags(q) + ' toegevoegd aan uw winkelwagen.'; }, 60);
    if (!b._text) b._text = b.textContent;
    b.textContent = 'Toegevoegd ✓';
    clearTimeout(b._timer);
    b._timer = setTimeout(function () { b.textContent = b._text; }, 2000);
  }

  // phone: the small bar is on show once the real cart button has gone up out of view, until the footer comes up to it
  // (as on a variety page); its button adds the same bags
  var bar = main.querySelector('[data-bar]'), real = main.querySelector('.so-buy [data-add]'), foot = document.querySelector('footer'), tick = false;
  function bars() {
    tick = false;
    bar.classList.toggle('is-on', real.getBoundingClientRect().bottom < 0 && (!foot || foot.getBoundingClientRect().top > window.innerHeight - 80));
  }
  function ask() { if (!tick) { tick = true; requestAnimationFrame(bars); } }
  if (bar && real) { window.addEventListener('scroll', ask, { passive: true }); window.addEventListener('resize', ask); }

  // a page that comes back from the browser's memory starts fresh at one bag
  window.addEventListener('pageshow', function (e) { if (e.persisted) { q = 1; update(false); } });
  q = parseQ(qty.value);
  update(false);
})();
