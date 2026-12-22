// The hedge calculator's arithmetic, no browser: `node --test lib/calculator.test.mjs` (types are stripped on load).
import { registerHooks } from 'node:module';
import { test } from 'node:test';
import assert from 'node:assert/strict';

// the sources import each other without extensions, and from the root as "@/" (the bundler's way)
const root = new URL('../', import.meta.url);
registerHooks({
  resolve(specifier, context, next) {
    if (specifier.startsWith('@/')) specifier = new URL(`${specifier.slice(2)}.ts`, root).href;
    if (specifier.startsWith('.') && !/\.\w+$/.test(specifier)) specifier += '.ts';
    return next(specifier, context);
  },
});

const { emptyChoice, known, measure, missing, plan, stepped, withVariety } = await import('./calculator.ts');
const { calculator: copy } = await import('../content/pages/home.ts');
const { sizeSlots, varieties } = await import('../content/varieties.ts');

const variety = slug => varieties.findIndex(v => v.slug === slug);
const slot = id => sizeSlots.findIndex(x => x.id === id);
const NOVA = variety('nova-zembla');
const BOURSAULT = variety('catawbiense-boursault');
const with_ = part => ({ ...emptyChoice, ...part, texts: { ...emptyChoice.texts, ...part.texts } });

test('it starts empty: a hedge, no length, no variety, no size, no substrate, no result', () => {
  assert.equal(emptyChoice.mode, 'haag');
  assert.deepEqual(Object.values(emptyChoice.texts), ['', '', '', '']);
  assert.equal(emptyChoice.variety, null);
  assert.equal(emptyChoice.slot, null);
  assert.equal(emptyChoice.withSubstrate, false);
  assert.equal(plan(emptyChoice), null);
  assert.deepEqual(missing(emptyChoice), ['length', 'variety', 'size']);
});

test('no result until the length, the variety and the size are all chosen, in any order', () => {
  const parts = [{ texts: { length: '12' } }, { variety: NOVA }, { slot: slot('60-80') }];
  for (const order of [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]) {
    let c = emptyChoice;
    order.forEach((n, i) => {
      assert.equal(plan(c), null, `after ${i} of ${order}`);
      c = with_({ ...c, ...parts[n], texts: { ...c.texts, ...parts[n].texts } });
    });
    assert.deepEqual(missing(c), []);
    assert.equal(plan(c).total, 567);
  }
});

test('the place of the button names only what is still open', () => {
  const words = c => missing(c).map(m => copy.open[m]).join(', ');
  assert.equal(words(emptyChoice), 'lengte, soort, hoogte');
  assert.equal(words(with_({ texts: { length: '12' } })), 'soort, hoogte');
  assert.equal(words(with_({ texts: { length: '12' }, variety: NOVA })), 'hoogte');
  assert.equal(words(with_({ mode: 'border' })), 'doorsnede, soort, hoogte');
  assert.equal(words(with_({ mode: 'border', shape: 'recht' })), 'lengte, breedte, soort, hoogte');
  assert.equal(words(with_({ mode: 'border', shape: 'recht', texts: { bedLength: '4' }, variety: NOVA, slot: 2 })), 'breedte');
});

test('what is known fills in step by step, and never says more than is certain', () => {
  const start = known(emptyChoice);
  assert.deepEqual(start, { extent: null, density: { min: 1, max: 2 }, apart: null, plants: null, price: null });
  const length = known(with_({ texts: { length: '12' } }));
  assert.deepEqual([length.extent, length.plants, length.price], [12, null, null]);
  // the number depends on the size: before it is chosen, from the tallest to the smallest size of this variety
  const variety = known(with_({ texts: { length: '12' }, variety: NOVA }));
  assert.deepEqual([variety.plants, variety.price], [{ min: 12, max: 24 }, null]);
  const size = known(with_({ texts: { length: '12' }, slot: slot('60-80') }));
  assert.deepEqual([size.plants, size.density.min, size.apart, size.price], [{ min: 18, max: 18 }, 1.5, 65, null]);
  const price = known(with_({ variety: NOVA, slot: slot('60-80') }));
  assert.deepEqual([price.plants, price.price], [null, 31.5]);
  for (const c of [{}, { texts: { length: '12' } }, { texts: { length: '12' }, variety: NOVA }, { texts: { length: '12' }, slot: 2 }, { variety: NOVA, slot: 2 }])
    assert.equal(plan(with_(c)), null, 'no sum before everything is chosen');
});

test('the range before a size is chosen holds every size of the variety', () => {
  varieties.forEach((v, i) => {
    for (const part of [{ texts: { length: '7,5' } }, { mode: 'border', texts: { diameter: '4' } }]) {
      const c = with_({ ...part, variety: i });
      const { min, max } = known(c).plants;
      const all = v.prices.flatMap((x, n) => (x == null ? [] : [plan({ ...c, slot: n }).plants]));
      assert.deepEqual([min, max], [Math.min(...all), Math.max(...all)], v.slug);
    }
  });
});

test('hedge: 12 m Nova Zembla 60–80 is 18 plants, € 567,00; with substrate € 864,00', () => {
  const c = with_({ texts: { length: '12' }, variety: NOVA, slot: slot('60-80') });
  const p = plan(c);
  assert.deepEqual([p.plants, p.plantsSum, p.total, p.bags], [18, 567, 567, 0]);
  assert.deepEqual([known(c).price, known(c).apart], [31.5, 65]);
  assert.deepEqual([plan({ ...c, withSubstrate: true }).bags, plan({ ...c, withSubstrate: true }).total], [18, 864]);
});

test('group and border have their own measures, empty at the start too', () => {
  const c = with_({ texts: { length: '12' }, variety: NOVA, slot: slot('60-80'), withSubstrate: true });
  assert.equal(plan({ ...c, mode: 'border' }), null, 'the length of the hedge is not a diameter');
  assert.equal(plan(with_({ ...c, mode: 'border', texts: { diameter: '3' } })).total, 720);
  assert.equal(plan(with_({ ...c, mode: 'border', shape: 'recht', texts: { bedLength: '4' } })), null);
  assert.equal(plan(with_({ ...c, mode: 'border', shape: 'recht', texts: { bedLength: '4', bedWidth: '3' } })).total, 1152);
});

test('minus and plus: an empty field starts at 1 m, the limits hold', () => {
  assert.equal(stepped('', 'length', 1), '1');
  assert.equal(stepped('', 'length', -1), '');
  assert.equal(stepped('1', 'length', 1), '2');
  assert.equal(stepped('1', 'length', -1), '1');
  assert.equal(stepped('12,5', 'length', 1), '13,5');
  assert.equal(stepped('200', 'length', 1), '200');
  assert.equal(stepped('50', 'diameter', 1), '50');
});

test('typed measures: half metres, comma or point, the limits; nothing usable is not a measure', () => {
  for (const [text, n] of [['12', 12], ['12,5', 12.5], ['12.5', 12.5], ['12,3', 12.5], ['0,5', 1], ['999', 200], ['1.000', 200], ['12 m', 12]])
    assert.equal(measure(text, 'length'), n, text);
  for (const text of ['', ' ', 'abc', '0', '0,', '-']) assert.equal(measure(text, 'length'), null, text);
});

test('another variety: the size stays, or is open again where the variety is not sold in it', () => {
  const small = with_({ texts: { length: '12' }, variety: BOURSAULT, slot: slot('40-50') });
  assert.ok(plan(small));
  const moved = withVariety(small, NOVA);
  assert.equal(moved.slot, null);
  assert.equal(plan(moved), null);
  assert.deepEqual(missing(moved), ['size']);
  assert.equal(withVariety({ ...small, slot: slot('80-100') }, NOVA).slot, slot('80-100'));
  assert.equal(withVariety(with_({ slot: slot('60-80') }), NOVA).slot, slot('60-80'), 'a size chosen before the variety');
});
