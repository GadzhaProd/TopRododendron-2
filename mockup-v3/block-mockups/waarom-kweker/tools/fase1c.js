/* Phase 1, step C (approved 17-18 Nov): in-page scrolling, the "Bestellen" reveal, the cart drawer, the phone menu,
   the cart count, and a short note for links to pages that are not in this mockup. */
(function () {
  var root = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');
  var header = document.querySelector('header.fixed');
  var headerH = function () { return header ? header.getBoundingClientRect().bottom : 0; };
  var go = function (y) { window.scrollTo({ top: Math.max(0, y), behavior: reduce.matches ? 'auto' : 'smooth' }); };

  /* links to pages that come later: a note instead of a dead click */
  var toast, tt;
  function note(name, path) {
    if (!toast) {
      toast = document.createElement('div'); toast.className = 'pg-toast'; toast.setAttribute('role', 'status');
      document.body.appendChild(toast);
    }
    toast.innerHTML = '<b></b><span></span>';
    toast.firstChild.textContent = name + ': deze pagina volgt';
    toast.lastChild.textContent = path;
    toast.classList.add('on'); clearTimeout(tt);
    tt = setTimeout(function () { toast.classList.remove('on'); }, 2600);
  }

  /* in-page links land with the heading just under the fixed header, and move focus there */
  function scrollToId(id) {
    var t = document.getElementById(id); if (!t) return false;
    var h = t.querySelector('h2') || t;
    go(h.getBoundingClientRect().top + scrollY - headerH() - (innerWidth < 768 ? 24 : 40));
    if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1');
    t.focus({ preventScroll: true });
    return true;
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest('a'); if (!a) return;
    if (a.hasAttribute('data-home')) { e.preventDefault(); closeMenu(); closeCart(); go(0); return; }
    if (a.hasAttribute('data-page')) { e.preventDefault(); closeMenu(); note(a.getAttribute('data-page'), a.getAttribute('href')); return; }
    var href = a.getAttribute('href') || '';
    if (href.length > 1 && href[0] === '#' && href !== '#main') {
      var id = href.slice(1);
      if (document.getElementById(id)) { e.preventDefault(); closeMenu(); closeCart(); scrollToId(id); }
    }
  });

  /* "Bestellen" appears once the hero's own button has gone under the header (html.hb-on) */
  var cta = document.querySelector('#hero a[href="#assortiment"]');
  if (cta && 'IntersectionObserver' in window) {
    var io;
    var watch = function () {
      if (io) io.disconnect();
      io = new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          root.classList.toggle('hb-on', !en.isIntersecting && en.boundingClientRect.top < headerH());
        });
      }, { rootMargin: '-' + Math.round(headerH()) + 'px 0px 0px 0px' });
      io.observe(cta);
    };
    watch(); addEventListener('resize', watch);
  } else { root.classList.add('hb-on'); }

  /* focus stays inside an open dialog or menu */
  function trap(box, e) {
    var f = [].filter.call(box.querySelectorAll('a[href],button:not([disabled])'), function (x) { return x.offsetParent !== null; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* the cart drawer */
  var cd = document.getElementById('winkelwagen'), opener = null;
  function openCart(from) {
    if (!cd) return; closeMenu(); opener = from || document.activeElement;
    cd.hidden = false; void cd.offsetWidth; cd.classList.add('open'); root.classList.add('cd-open');
    cd.querySelector('.cd-x').focus();
    requestAnimationFrame(edge);
  }
  /* the lines' lower edge fades while there are more lines below it, the fade shrinking over the last 56 px (tools/fase1c.css,
     .cd-ls.more, --f); the scroll line is our own (owner, 5 Dec: the browser's grey bar on its white track looked foreign;
     Fable: plain sage, no track, never longer than 60 % of the list): shown only while the lines scroll */
  var lsEl = cd && cd.querySelector('.cd-ls'), sb = null, FADE = 56;
  function edge() {
    if (!lsEl) return;
    var max = lsEl.scrollHeight - lsEl.clientHeight, left = max - lsEl.scrollTop;
    lsEl.classList.toggle('more', max > 2 && left > 0.5);
    lsEl.style.setProperty('--f', Math.max(0, Math.min(FADE, left)) + 'px');
    if (!sb) { sb = document.createElement('div'); sb.className = 'cd-sb'; sb.setAttribute('aria-hidden', 'true'); sb.appendChild(document.createElement('i')); lsEl.parentNode.appendChild(sb); }
    sb.hidden = max <= 2; if (sb.hidden) return;
    var h = lsEl.clientHeight - 24, th = Math.min(Math.round(h * 0.6), Math.max(32, Math.round(h * lsEl.clientHeight / lsEl.scrollHeight)));
    sb.style.top = (lsEl.offsetTop + 12) + 'px'; sb.style.height = h + 'px';
    sb.firstChild.style.height = th + 'px';
    /* an iPhone's pull past either end gives a scroll position below 0 or above the end: the pill stays inside */
    sb.firstChild.style.transform = 'translateY(' + Math.round((h - th) * Math.max(0, Math.min(1, lsEl.scrollTop / max))) + 'px)';
  }
  if (lsEl) {
    lsEl.addEventListener('scroll', edge, { passive: true }); window.addEventListener('resize', edge);
    /* a button reached with Tab (or focused again after plus / minus) that sits in the fade or above the top comes to the
       middle of the list, so it is never half hidden */
    lsEl.addEventListener('focusin', function (e) {
      var r = e.target.getBoundingClientRect(), l = lsEl.getBoundingClientRect();
      if (r.bottom > l.bottom - FADE || r.top < l.top) lsEl.scrollTop += (r.top + r.height / 2) - (l.top + l.height / 2);
    });
  }
  function closeCart() {
    if (!cd || cd.hidden) return;
    cd.classList.remove('open'); root.classList.remove('cd-open');
    setTimeout(function () { cd.hidden = true; }, reduce.matches ? 0 : 450);
    if (opener && opener.focus) opener.focus({ preventScroll: true });
  }
  document.querySelectorAll('[data-cart]').forEach(function (b) { b.addEventListener('click', function () { openCart(b); }); });
  if (cd) {
    /* the backdrop and the close button; the empty cart's "Bekijk de planten" is an in-page link, handled above */
    cd.addEventListener('click', function (e) { var c = e.target.closest('[data-close]'); if (c && c.tagName !== 'A') closeCart(); });
    cd.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeCart(); if (e.key === 'Tab') trap(cd.querySelector('.cd-p'), e); });
  }

  /* the cart count: the header cart (desktop), the menu button and the menu row (phone). It counts plants; the bags of
     substrate are a line of their own in the drawer. A cart of substrate only counts its bags, so it never reads as empty
     (review, 3 Dec). */
  /* the count counts everything in the cart, plants and bags of substrate together (owner, 5 Dec: a bag added after a
     plant left the badge at 1, "субстрат не учитывает как товар"); the menu row says what it is */
  function setCount(np, nb) {
    np = np || 0; nb = nb || 0;
    var n = np + nb, w = [np ? np + (np === 1 ? ' plant' : ' planten') : '', nb ? nb + (nb === 1 ? ' zak substraat' : ' zakken substraat') : '']
      .filter(Boolean).join(', ');
    document.querySelectorAll('.hc-n').forEach(function (b) { b.textContent = n > 99 ? '99+' : String(n); b.hidden = !n; });
    var c = document.querySelector('header .hc-cart'); if (c) c.setAttribute('aria-label', n ? 'Winkelwagen, ' + w : 'Winkelwagen, leeg');
    var r = document.querySelector('.mm-cn'); if (r) r.textContent = n ? w : 'leeg';
    var h = document.querySelector('[data-cd-n]'); if (h) { h.textContent = w; h.hidden = !n; }
    root.setAttribute('data-cart', n);
    var m = document.querySelector('header button[aria-controls="mobile-menu"]');
    if (m && m.getAttribute('aria-expanded') !== 'true') m.setAttribute('aria-label', 'Menu openen' + (n ? ', ' + n + ' in winkelwagen' : ''));
  }
  window.tbCart = setCount;

  /* the mockup's cart: a list of lines kept for this browser tab (so it survives the way from a variety page to the
     homepage), shown in the drawer with its sum. window.tbCartAdd({ name, size, qty, price, bags, bagPrice }) adds plants
     of one variety and size, and their bags of substrate. Lines of the same variety and size are joined. */
  var eur = new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' });
  var cart = { lines: [], bags: 0, bagPrice: 0 };
  try { var kept = JSON.parse(sessionStorage.getItem('tb-cart')); if (kept && kept.lines) cart = kept; } catch (e) {}
  function drawCart() {
    var box = cd && cd.querySelector('.cd-l'); if (!box) return;
    var list = box.querySelector('.cd-ls'), plants = 0, sum = 0;
    list.textContent = '';
    /* a line: what and its price per piece, the amount, then the number with minus and plus (owner, 2 Dec: "плюс-минус
       тоже в корзине") and a way to remove it; minus stops at 1, removing is "Verwijder" */
    /* the remove control is a bin icon (owner, 15 Dec: "вместо Verwijder значок корзина… так понятнее"); its name stays in
       aria-label and title */
    var TRASH = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4.8c0-.4.4-.8.8-.8h4.4c.4 0 .8.4.8.8V7M6.5 7l.8 12.2c.1 1 .9 1.8 1.9 1.8h5.6c1 0 1.8-.8 1.9-1.8L17.5 7M10 11v6M14 11v6"/></svg>';
    var MINUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg>', PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5v14"/></svg>';
    function row(title, sub, qty, amount, key, unit) {
      var li = document.createElement('li'), t = document.createElement('p'), b = document.createElement('b'), s = document.createElement('span'),
        a = document.createElement('p'), c = document.createElement('div'), q = document.createElement('div'), x = document.createElement('button');
      b.textContent = title; s.textContent = sub; t.appendChild(b); t.appendChild(s);
      a.className = 'cd-am'; a.textContent = eur.format(amount);
      c.className = 'cd-ctl'; q.className = 'cd-q'; q.setAttribute('role', 'group'); q.setAttribute('aria-label', 'Aantal ' + title);
      q.innerHTML = '<button type="button" data-dec="' + key + '" aria-label="Eén ' + unit + ' minder"' + (qty <= 1 ? ' disabled' : '') + '>' + MINUS + '</button>'
        + '<span aria-live="polite">' + qty + '</span><button type="button" data-inc="' + key + '" aria-label="Eén ' + unit + ' meer"' + (qty >= 999 ? ' disabled' : '') + '>' + PLUS + '</button>';
      x.type = 'button'; x.className = 'cd-rm'; x.innerHTML = TRASH; x.title = 'Verwijder'; x.setAttribute('aria-label', title + ' verwijderen'); x.setAttribute('data-rm', key);
      c.appendChild(q); c.appendChild(x);
      li.appendChild(t); li.appendChild(a); li.appendChild(c); list.appendChild(li);
    }
    cart.lines.forEach(function (l, i) {
      plants += l.qty; sum += l.qty * l.price;
      /* the size stays in one piece ("50–60 cm" not "50–" and "60 cm" on two lines) */
      row(l.name + ' ' + l.size.replace(/ /g, '\u00a0').replace(/–/g, '\u2060–\u2060'), eur.format(l.price) + ' per plant', l.qty, l.qty * l.price, i, 'plant');
    });
    if (cart.bags) { sum += cart.bags * cart.bagPrice; row('Tuinturf-substraat', 'zak van 40 L, ' + eur.format(cart.bagPrice) + ' per zak', cart.bags, cart.bags * cart.bagPrice, 'bags', 'zak'); }
    var any = cart.lines.length > 0 || cart.bags > 0;
    box.hidden = !any; cd.querySelector('.cd-e').hidden = any;
    box.querySelector('[data-cd-total]').textContent = eur.format(sum);
    setCount(plants, cart.bags);
    /* substrate is not delivered (owner, 4 Dec): a cart of substrate only says so instead of the delivery cost */
    var only = !cart.lines.length && cart.bags, dL = box.querySelector('.cd-dl'), dS = box.querySelector('.cd-ds');
    if (dL) { if (!dL._t) dL._t = dL.textContent; dL.textContent = only ? 'Alleen substraat bezorgen wij niet; u haalt het gratis af in Wekerom.' : dL._t; }
    if (dS) { if (!dS._t) dS._t = dS.textContent; dS.textContent = only ? 'Alleen afhalen, gratis in Wekerom.' : dS._t; }
    try { sessionStorage.setItem('tb-cart', JSON.stringify(cart)); } catch (e) {}
    edge();
  }
  window.tbCartAdd = function (it) {
    var same = cart.lines.filter(function (l) { return l.name === it.name && l.size === it.size; })[0];
    if (it.qty) { if (same) same.qty += it.qty; else cart.lines.push({ name: it.name, size: it.size, qty: it.qty, price: it.price }); }   /* bags alone: tools/substraat.js */
    if (it.bags) { cart.bags += it.bags; cart.bagPrice = it.bagPrice; }
    drawCart();
  };
  if (cd) cd.addEventListener('click', function (e) {
    var pm = e.target.closest('[data-inc],[data-dec]');
    if (pm) {
      var up = pm.hasAttribute('data-inc'), key = pm.getAttribute(up ? 'data-inc' : 'data-dec'), d = up ? 1 : -1;
      if (key === 'bags') cart.bags = Math.min(999, Math.max(1, cart.bags + d));
      else { var l = cart.lines[parseInt(key, 10)]; if (l) l.qty = Math.min(999, Math.max(1, l.qty + d)); }
      drawCart();
      /* the same button keeps the focus; at 1 (minus disabled) it moves to plus */
      var same = cd.querySelector('[data-' + (up ? 'inc' : 'dec') + '="' + key + '"]');
      if (same && same.disabled) same = cd.querySelector('[data-' + (up ? 'dec' : 'inc') + '="' + key + '"]');
      if (same) same.focus();
      return;
    }
    var b = e.target.closest('[data-rm]'); if (!b) return;
    var k = b.getAttribute('data-rm');
    if (k === 'bags') cart.bags = 0; else cart.lines.splice(parseInt(k, 10), 1);
    drawCart();
    (cd.querySelector('[data-rm]') || cd.querySelector('.cd-x')).focus();
  });
  drawCart();

  /* the phone menu */
  var mb = document.querySelector('header button[aria-controls="mobile-menu"]');
  var mm = document.getElementById('mobile-menu'), mbg = document.querySelector('.mm-bg');
  function openMenu() {
    if (!mm) return; mm.hidden = false; if (mbg) mbg.hidden = false; void mm.offsetWidth;
    root.classList.add('mm-open'); mb.setAttribute('aria-expanded', 'true'); mb.setAttribute('aria-label', 'Menu sluiten');
  }
  function closeMenu() {
    if (!mm || mm.hidden) return;
    root.classList.remove('mm-open'); mb.setAttribute('aria-expanded', 'false'); var n = +root.getAttribute('data-cart') || 0; mb.setAttribute('aria-label', 'Menu openen' + (n ? ', ' + n + ' in winkelwagen' : ''));
    setTimeout(function () { if (!root.classList.contains('mm-open')) { mm.hidden = true; if (mbg) mbg.hidden = true; } }, reduce.matches ? 0 : 350);
  }
  if (mb && mm) {
    mb.addEventListener('click', function () { mm.hidden ? openMenu() : closeMenu(); });
    if (mbg) mbg.addEventListener('click', closeMenu);
    document.addEventListener('keydown', function (e) {
      if (mm.hidden) return;
      if (e.key === 'Escape') { closeMenu(); mb.focus(); }
      if (e.key === 'Tab') trap(header, e);
    });
    addEventListener('resize', function () { if (innerWidth >= 1024) closeMenu(); });
  }
})();
