// The bar at the foot of an example: the other two, once more, and the "less motion" setting to try here.
// Proef.calm() says whether to keep still: the setting of the phone or the computer, or this button.
(() => {
  const pages = ['1-bloeikalender.html', '2-maat.html', '3-dank-u.html'];
  const here = pages.indexOf(location.pathname.split('/').pop());
  const query = matchMedia('(prefers-reduced-motion: reduce)');
  let forced = new URLSearchParams(location.search).has('rustig');
  const listeners = [];
  const calm = () => query.matches || forced;
  const arrow = d => `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const link = (i, label, d) => `<a href="${pages[(i + 3) % 3]}" aria-label="${label}">${arrow(d)}</a>`;
  window.Proef = {
    calm,
    /** what "once more" does; also called when the setting changes */
    again(fn) { listeners.push(fn); },
    extra: null,
  };
  addEventListener('DOMContentLoaded', () => {
    const bar = document.createElement('div');
    bar.className = 'proef';
    bar.lang = 'ru';
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', 'Пример, не часть сайта');
    bar.innerHTML = link(here - 1, 'Предыдущий пример', 'M10 3 5 8l5 5') + `<span>${here + 1} из 3</span>` +
      `<button type="button" data-again>Ещё раз</button><button type="button" data-calm aria-pressed="false">Без движения</button>` +
      link(here + 1, 'Следующий пример', 'm6 3 5 5-5 5') + (Proef.extra ? `<div>${Proef.extra}</div>` : '');
    document.body.append(bar);
    const button = bar.querySelector('[data-calm]');
    const show = () => { button.setAttribute('aria-pressed', calm()); document.documentElement.classList.toggle('rustig', calm()); };
    const run = () => listeners.forEach(fn => fn());
    show();
    button.addEventListener('click', () => { forced = !calm(); show(); run(); });
    query.addEventListener('change', () => { show(); run(); });
    bar.querySelector('[data-again]').addEventListener('click', run);
  });
})();
