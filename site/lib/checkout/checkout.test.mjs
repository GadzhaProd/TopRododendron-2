// Pure checkout logic, no browser: `node --test lib/checkout/checkout.test.mjs` (Node 22.18+; types are stripped on load).
import { registerHooks } from 'node:module';
import { test } from 'node:test';
import assert from 'node:assert/strict';

// the sources import each other without extensions, and from the root as "@/" (the bundler's way)
const root = new URL('../../', import.meta.url);
registerHooks({
  resolve(specifier, context, next) {
    if (specifier.startsWith('@/')) specifier = new URL(`${specifier.slice(2)}.ts`, root).href;
    if (specifier.startsWith('.') && !/\.\w+$/.test(specifier)) specifier += '.ts';
    return next(specifier, context);
  },
});

const { easter, isHoliday, isOpenDay, isSaturday, calendarWindow, calendarMonths, isoDay, parseDay } = await import('./dates.ts');
const { isPostcode, formatPostcode, isIslandPostcode, splitHouseNumber, splitStreet } = await import('./postcode.ts');
const form = await import('./form.ts');
const order = await import('./order.ts');
const { cityText, streetText } = await import('../format.ts');

const day = (y, m, d) => new Date(y, m - 1, d, 12);
const iso = (y, m, d) => isoDay(day(y, m, d));

test('Easter and the days around it', () => {
  assert.equal(isoDay(easter(2027)), '2027-03-28');
  assert.equal(isoDay(easter(2026)), '2026-04-05');
  assert.equal(isoDay(easter(2025)), '2025-04-20');
  assert.ok(isHoliday(day(2027, 3, 26)), 'Good Friday 2027');
  assert.ok(isHoliday(day(2027, 3, 29)), 'Easter Monday 2027');
  assert.ok(isHoliday(day(2027, 5, 6)), 'Ascension 2027');
  assert.ok(isHoliday(day(2027, 5, 17)), 'Whit Monday 2027');
  assert.ok(!isHoliday(day(2027, 3, 30)));
});

test('fixed holidays; King\'s Day moves to 26 April when the 27th is a Sunday', () => {
  assert.ok(isHoliday(day(2027, 4, 27)), "King's Day 2027 (a Tuesday)");
  assert.ok(isHoliday(day(2027, 5, 5)), 'Liberation Day');
  assert.ok(isHoliday(day(2028, 1, 1)) && isHoliday(day(2027, 12, 25)) && isHoliday(day(2027, 12, 26)));
  assert.equal(day(2025, 4, 27).getDay(), 0);
  assert.ok(isHoliday(day(2025, 4, 26)) && !isHoliday(day(2025, 4, 27)));
  assert.ok(!isHoliday(day(2027, 4, 26)));
});

test('the calendar window: from next Monday, eight weeks', () => {
  const sunday = day(2026, 12, 20);
  assert.equal(isoDay(calendarWindow(sunday).start), '2026-12-21');
  assert.equal(isoDay(calendarWindow(sunday).end), '2027-02-14');
  const monday = day(2026, 12, 21);
  assert.equal(isoDay(calendarWindow(monday).start), '2026-12-28', 'on a Monday: a week later');
  assert.equal(isoDay(calendarWindow(day(2026, 12, 23)).start), '2026-12-28');
  assert.equal(isoDay(calendarWindow(day(2026, 12, 26)).start), '2026-12-28');
});

test('what can be asked for', () => {
  const today = day(2027, 3, 20); // window 22 March – 16 May
  assert.ok(!isOpenDay('2027-04-27', today), "King's Day");
  assert.ok(!isOpenDay('2027-05-05', today), 'Liberation Day');
  assert.ok(!isOpenDay('2027-03-26', today), 'Good Friday');
  assert.ok(!isOpenDay('2027-03-29', today), 'Easter Monday');
  assert.ok(!isOpenDay('2027-03-28', today), 'a Sunday');
  assert.ok(!isOpenDay('2027-03-21', today), 'before the window');
  assert.ok(!isOpenDay('2027-05-17', today), 'after the window');
  assert.ok(!isOpenDay('2027-13-40', today) && !isOpenDay('', today) && !isOpenDay('soon', today));
  assert.ok(isOpenDay('2027-03-30', today));
  assert.ok(isOpenDay('2027-04-03', today) && isSaturday('2027-04-03'), 'a Saturday is open (pick-up only, see fitDay)');
  assert.ok(!isSaturday('2027-04-02'));
});

test('calendarMonths marks the same days', () => {
  const today = day(2027, 3, 20);
  const days = calendarMonths(today).flatMap(m => m.days);
  const open = days.filter(d => d.open).map(d => d.iso);
  assert.ok(open.includes('2027-03-30') && !open.includes('2027-04-27') && !open.includes('2027-05-05'));
  assert.ok(days.every(d => d.open === isOpenDay(d.iso, today)));
});

test('postcodes', () => {
  assert.ok(isPostcode('6731 DB') && isPostcode('6731DB') && isPostcode('6731db'));
  assert.ok(isPostcode('6731  DB'), 'two spaces');
  assert.ok(!isPostcode('0731 DB') && !isPostcode('673 DB') && !isPostcode('6731 D') && !isPostcode(''));
  assert.equal(formatPostcode('6731  db'), '6731 DB');
  assert.equal(formatPostcode('nonsense'), 'nonsense');
});

test('company numbers pasted with spaces, dots and dashes', () => {
  assert.equal(form.formatKvk('82 48 02 73'), '82480273');
  assert.equal(form.formatKvk(' 8248.0273 '), '82480273');
  assert.equal(form.formatKvk('8248027'), '8248027', 'too short: left as typed');
  assert.equal(form.formatBtw('nl 0012.34.567.b01'), 'NL001234567B01');
  assert.equal(form.formatBtw('NL-001234567-B01'), 'NL001234567B01');
  assert.equal(form.formatBtw('NL 001234567 B'), 'NL 001234567 B', 'not complete: left as typed');
  for (const [key, ok, wrong] of [['kvk', '82.48.02.73', '82 48 02'], ['btw', 'NL 001234567 B01', 'NL 001234567 B']]) {
    assert.equal(form.checkField(key, ok), null);
    assert.equal(form.checkField(key, wrong), 'invalid');
    assert.equal(form.checkField(key, ''), null, 'optional');
  }
  const tidy = form.tidyForm({ ...form.EMPTY_FORM, kvk: '82 48 02 73', btw: 'nl001234567b01' });
  assert.deepEqual([tidy.kvk, tidy.btw], ['82480273', 'NL001234567B01']);
});

test('the Wadden islands', () => {
  for (const p of ['8881 AB', '1791 AA', '1797 ZZ', '8897 XX', '8899 AA', '9161 AA', '9164 AA', '9166 AA', '8881AB']) assert.ok(isIslandPostcode(p), p);
  for (const p of ['6731 DB', '8880 AA', '8898 AA', '9165 AA', '9167 AA', '1790 AA', '1798 AA', '8881', '']) assert.ok(!isIslandPostcode(p), p);
});

test('house number with its addition', () => {
  assert.deepEqual(splitHouseNumber('12a', ''), { huisnr: '12', toev: 'A' });
  assert.deepEqual(splitHouseNumber('12-b', ''), { huisnr: '12', toev: 'B' });
  assert.deepEqual(splitHouseNumber('12 2', ''), { huisnr: '12', toev: '2' });
  assert.deepEqual(splitHouseNumber('12a', 'X'), { huisnr: '12a', toev: 'X' }, 'a typed addition wins');
  assert.deepEqual(splitHouseNumber('12', ''), { huisnr: '12', toev: '' });
});

test('a house number typed or filled in behind the street moves to its own field', () => {
  const moved = (street, nr = '', add = '') => {
    const x = splitStreet(street, nr, add);
    return x && [x.straat, x.huisnr, x.toev];
  };
  assert.deepEqual(moved('Esserbroekweg 12'), ['Esserbroekweg', '12', '']);
  assert.deepEqual(moved(' Esserbroekweg  12a '), ['Esserbroekweg', '12', 'A']);
  assert.deepEqual(moved('Esserbroekweg 12 a'), ['Esserbroekweg', '12', 'A']);
  assert.deepEqual(moved('Esserbroekweg 12-2'), ['Esserbroekweg', '12', '2']);
  assert.deepEqual(moved('Esserbroekweg 12 2'), ['Esserbroekweg', '12', '2'], 'as in the number field: "12 2"');
  assert.deepEqual(moved('Prinsengracht 263 hs'), ['Prinsengracht', '263', 'HS']);
  assert.deepEqual(moved('Esserbroekweg, 12'), ['Esserbroekweg', '12', '']);
  assert.deepEqual(moved('Postbus 45'), ['Postbus', '45', '']);
  assert.deepEqual(moved('2e Dwarsstraat 14'), ['2e Dwarsstraat', '14', '']);
  assert.deepEqual(moved('Straat 1e 12'), ['Straat 1e', '12', '']);
  assert.deepEqual(moved('Kralingseweg 1200'), ['Kralingseweg', '1200', '']);
});

test('a street name that ends in a year keeps it', () => {
  const moved = (street, nr = '', add = '') => splitStreet(street, nr, add);
  assert.equal(moved('Plein 1944'), null);
  assert.equal(moved('Plein 1940-1945'), null);
  assert.equal(moved('Laan 1813', '7'), null);
  assert.deepEqual(moved('Plein 1944 12'), { straat: 'Plein 1944', huisnr: '12', toev: '' });
  assert.deepEqual(moved('Plein 1944 12a'), { straat: 'Plein 1944', huisnr: '12', toev: 'A' });
  assert.deepEqual(moved('Laan 1940-1945 12'), { straat: 'Laan 1940-1945', huisnr: '12', toev: '' });
});

test('streets that stay as they are', () => {
  for (const street of ['', ' ', '12', 'Esserbroekweg', '2e Dwarsstraat', 'Weg12', 'A12', 'Laan 0', 'Laan 123456', 'Laan 12, Otterlo', '12 Esserbroekweg', 'Laan 12/14'])
    assert.equal(splitStreet(street, '', ''), null, street);
  assert.equal(splitStreet('Dok 4', '12', ''), null, 'the number is filled in: the 4 belongs to the name');
  assert.equal(splitStreet('Esserbroekweg 12a', '', 'B'), null, 'two different additions: nothing is thrown away');
  assert.deepEqual(splitStreet('Esserbroekweg 12', '12', ''), { straat: 'Esserbroekweg', huisnr: '12', toev: '' }, 'twice the same number');
  assert.deepEqual(splitStreet('Esserbroekweg 12', '', 'B'), { straat: 'Esserbroekweg', huisnr: '12', toev: 'B' });
});

const filled = (extra = {}) => ({
  ...form.EMPTY_FORM,
  way: 'bezorgen',
  postcode: '6731 DB', huisnr: '2', straat: 'Esserbroekweg', plaats: 'Otterlo',
  naam: 'Jan de Vries', email: 'jan@voorbeeld.nl', tel: '06 12345678',
  ...extra,
});

test('field rules', () => {
  assert.equal(form.checkField('naam', ' '), 'empty');
  assert.equal(form.checkField('email', 'jan@voorbeeld'), 'invalid');
  assert.equal(form.checkField('email', 'jan@voorbeeld.nl'), null);
  assert.equal(form.checkField('tel', '06 12345678'), null);
  assert.equal(form.checkField('tel', '+31 6 1234 5678'), null);
  assert.equal(form.checkField('tel', '123'), 'invalid');
  assert.equal(form.checkField('tel', 'abc defg hij'), 'invalid');
  assert.equal(form.checkField('postcode', '6731  DB'), null);
  assert.equal(form.checkField('huisnr', '2a'), 'invalid');
  assert.equal(form.checkField('kvk', ''), null);
  assert.equal(form.checkField('kvk', '1234567'), 'invalid');
  assert.equal(form.checkField('kvk', '12345678'), null);
  assert.equal(form.checkField('btw', 'NL123456789B01'), null);
  assert.equal(form.checkField('btw', 'NL 1234.56.789 B01'), null);
  assert.equal(form.checkField('btw', 'BE123'), 'invalid');
});

test('telephone: a Dutch number has exactly 10 digits, an international one 9 to 15', () => {
  const tel = v => form.checkField('tel', v);
  for (const v of ['0612345678', '06-12345678', '06 12 34 56 78', '06.1234.5678', '(0318) 591 234', '0318-591234', '(0)6 12345678', '06\u00a01234\u00a05678'])
    assert.equal(tel(v), null, v);
  for (const v of ['+31612345678', '+31 (0)6 12345678', '+31-6-12345678', '(+31) 6 12345678', '0031 6 12345678', '0031 (0)6 12345678', '+32 470 12 34 56', '+49 151 12345678', '612345678'])
    assert.equal(tel(v), null, v);
  for (const v of ['06-1234567', '061234567', '06 123456789', '0318 59123', '+31 612', '0031 612', '12345678', '+1234567890123456', '06 12345678 thuis', '++31612345678'])
    assert.equal(tel(v), 'invalid', v);
  assert.equal(tel(''), 'empty');
  assert.equal(tel('  '), 'empty');
});

test('an empty form: the way first, then the details', () => {
  const keys = form.orderProblems(form.EMPTY_FORM).map(p => p.key);
  assert.deepEqual(keys, ['way', 'naam', 'email', 'tel']);
  assert.equal(form.orderProblems(filled()).length, 0);
});

test('delivery asks for the address, pick-up does not', () => {
  assert.deepEqual(form.stepProblems(filled({ way: 'bezorgen', postcode: '', plaats: '' }), 1).map(p => p.key), ['postcode', 'plaats']);
  assert.equal(form.stepProblems(filled({ way: 'afhalen', postcode: '', plaats: '' }), 1).length, 0);
});

test('an island: said once, only when the address is complete, and only for delivery', () => {
  assert.deepEqual(form.stepProblems(filled({ postcode: '8881 AB' }), 1), [{ key: 'postcode', code: 'island' }]);
  assert.deepEqual(form.stepProblems(filled({ postcode: '8881 AB', plaats: '' }), 1), [{ key: 'plaats', code: 'empty' }]);
  assert.equal(form.stepProblems(filled({ postcode: '8881 AB', way: 'afhalen' }), 1).length, 0);
});

test('a business order', () => {
  const f = filled({ zakelijk: true });
  assert.deepEqual(form.stepProblems(f, 3).map(p => p.key), ['bedrijf']);
  assert.equal(form.stepProblems({ ...f, bedrijf: 'Tuin BV' }, 3).length, 0);
  assert.ok(!form.asksInvoiceAddress(filled()));
  assert.ok(!form.asksInvoiceAddress(f), 'delivery without own invoice address');
  assert.ok(form.asksInvoiceAddress({ ...f, factuuradres: true }));
  assert.ok(form.asksInvoiceAddress({ ...f, way: 'afhalen' }), 'pick-up: the invoice address is asked');
  const pickup = { ...f, bedrijf: 'Tuin BV', way: 'afhalen' };
  assert.deepEqual(form.stepProblems(pickup, 3).map(p => p.key), ['f-postcode', 'f-huisnr', 'f-straat', 'f-plaats']);
  // hidden fields are never wrong
  assert.equal(form.applies('kvk', filled()), false);
  assert.equal(form.stepProblems(filled({ kvk: 'garbage', btw: 'garbage' }), 3).length, 0);
});

test('the steps: never past a step that is wrong', () => {
  assert.equal(form.reachableStep(5, form.EMPTY_FORM), 1);
  assert.equal(form.reachableStep(1, form.EMPTY_FORM), 1);
  assert.equal(form.reachableStep(5, filled({ naam: '' })), 3);
  assert.equal(form.reachableStep(2, filled()), 2);
  assert.equal(form.reachableStep(5, filled()), 5);
  assert.equal(form.reachableStep(99, filled()), 5);
  assert.equal(form.reachableStep(0, filled()), 1);
  assert.equal(form.reachableStep(NaN, filled()), 1);
  assert.equal(form.stepOfKey('way'), 1);
  assert.equal(form.stepOfKey('plaats'), 1);
  assert.equal(form.stepOfKey('naam'), 3);
  assert.equal(form.stepOfKey('f-plaats'), 3);
});

test('the preferred day follows the way', () => {
  const today = day(2027, 3, 20);
  const sat = '2027-04-03';
  assert.equal(form.fitDay(filled({ way: 'afhalen', day: sat }), today).form.day, sat);
  const dropped = form.fitDay(filled({ way: 'bezorgen', day: sat }), today);
  assert.equal(dropped.form.day, '');
  assert.ok(dropped.saturdayDropped);
  assert.equal(form.fitDay(filled({ day: '2027-04-27' }), today).form.day, '');
  assert.equal(form.fitDay(filled({ day: '2027-04-27' }), today).saturdayDropped, false);
  assert.equal(form.fitDay(filled({ day: '2027-03-30' }), today).form.day, '2027-03-30');
  assert.equal(form.fitDay(filled({ day: '2025-01-01' }), today).form.day, '');
  assert.equal(form.fitDay(filled({ day: '' }), today).form.day, '');
});

test('tidying: postcode with spaces, house number with a letter', () => {
  const t = form.tidyForm(filled({ postcode: '6731  db', huisnr: '12a', 'f-postcode': '1234ab', 'f-huisnr': '5' }));
  assert.equal(t.postcode, '6731 DB');
  assert.equal(t.huisnr, '12');
  assert.equal(t.toev, 'A');
  assert.equal(t['f-postcode'], '1234 AB');
  const u = form.tidyForm(filled({ huisnr: '', straat: 'Esserbroekweg 12a', 'f-huisnr': '', 'f-straat': 'Plein 1944 5' }));
  assert.deepEqual([u.straat, u.huisnr, u.toev], ['Esserbroekweg', '12', 'A']);
  assert.deepEqual([u['f-straat'], u['f-huisnr'], u['f-toev']], ['Plein 1944', '5', '']);
  assert.equal(form.stepProblems(u, 1).length, 0);
});

test('the cart: a line taken out can be put back in its place', async () => {
  const { cart: shop, lineKey, priced, readCart } = await import('../cart.ts');
  let now;
  const read = () => (now = readCart());
  shop.addPlants('nova-zembla', '60-80', 3);
  shop.addPlants('cunninghams-white', '80-100', 1);
  shop.addPlants('ponticum', '60-80', 2);
  shop.addBags(4);
  const key = lineKey({ slug: 'cunninghams-white', sizeId: '80-100' });
  const before = priced(read());
  shop.remove(key);
  assert.deepEqual(priced(read()).lines.map(l => l.slug), ['nova-zembla', 'ponticum']);
  assert.equal(priced(now).count, before.count - 1);
  assert.ok(priced(now).undoable && priced(now).rows.length === 3);
  // another line changes meanwhile: putting back leaves that alone
  shop.setQty(lineKey({ slug: 'ponticum', sizeId: '60-80' }), 5);
  shop.restore(key);
  assert.deepEqual(read(), { lines: [{ slug: 'nova-zembla', sizeId: '60-80', qty: 3 }, { slug: 'cunninghams-white', sizeId: '80-100', qty: 1 }, { slug: 'ponticum', sizeId: '60-80', qty: 5 }], bags: 4 });
  shop.remove('bags');
  assert.equal(priced(read()).bags, 0);
  shop.restore('bags');
  assert.equal(read().bags, 4);
  assert.ok(!priced(now).undoable);
  // the offer passes: gone for good
  shop.remove(key);
  shop.remove('bags');
  shop.forget('bags');
  shop.restore('bags');
  assert.equal(read().bags, 0);
  shop.forget();
  shop.restore(key);
  assert.equal(read().lines.length, 2);
  assert.ok(!priced(now).undoable);
  // added again while the offer still stood: only what was added
  shop.remove(lineKey({ slug: 'ponticum', sizeId: '60-80' }));
  shop.addPlants('ponticum', '60-80', 2);
  assert.deepEqual(read().lines.at(-1), { slug: 'ponticum', sizeId: '60-80', qty: 2 });
  assert.ok(!priced(now).undoable);
});

test('parseForm survives rubbish', () => {
  for (const raw of [null, undefined, 5, 'x', [], { way: 7, naam: {}, pay: 'bitcoin', day: 3 }]) {
    const f = form.parseForm(raw);
    assert.equal(typeof f.naam, 'string');
    assert.ok(['', 'bezorgen', 'afhalen'].includes(f.way));
    assert.ok(['ideal', 'transfer', 'onReceipt'].includes(f.pay));
    assert.equal(typeof f.day, 'string');
  }
  assert.equal(form.parseForm({ naam: 'Jan', way: 'afhalen' }).naam, 'Jan');
  assert.equal(form.parseForm({ naam: 'Jan', way: 'afhalen' }).way, 'afhalen');
});

const cart = { lines: [
  { name: 'Nova Zembla', sizeLabel: '60–80 cm', qty: 18, amount: 567 },
  { name: 'Catawbiense Boursault', sizeLabel: '40–50 cm', qty: 1, amount: 19.5 },
], bags: 2, bagsAmount: 21.9 };
const bag = { name: 'Rododendron-aarde', size: '50 l' };

test('order lines and totals (cents, no drift)', () => {
  const lines = order.orderLines(cart, bag);
  assert.equal(lines.length, 3);
  assert.ok(lines[2].bag);
  assert.equal(order.orderLines({ ...cart, bags: 0 }, bag).length, 2);
  assert.deepEqual(order.totals(lines, 'bezorgen', 75), { goods: 608.4, delivery: 75, total: 683.4 });
  assert.deepEqual(order.totals(lines, 'afhalen', 75), { goods: 608.4, delivery: 0, total: 608.4 });
  assert.deepEqual(order.totals(lines, '', 75).delivery, 0);
  assert.equal(order.totals([{ qty: 3, name: 'x', size: '', amount: 0.1 }, { qty: 3, name: 'y', size: '', amount: 0.2 }], 'afhalen', 0).total, 0.3);
});

test('the phone receipt folds more than four lines', () => {
  const mk = n => Array.from({ length: n }, (_, i) => ({ qty: 1, name: `Soort ${i}`, size: '', amount: 10 }));
  assert.equal(order.foldLines(mk(4)).rest, null);
  assert.equal(order.foldLines(mk(4)).shown.length, 4);
  const f = order.foldLines([...mk(5), { qty: 2, name: 'aarde', size: '', amount: 21.9, bag: true }]);
  assert.equal(f.shown.length, 3);
  assert.deepEqual(f.rest, { sorts: 2, substrate: true, amount: 41.9 });
  assert.equal(order.foldLines(mk(5)).rest.substrate, false);
});

test('order number and snapshot', () => {
  assert.match(order.orderNumber(), /^TR-\d{5}$/);
  assert.equal(order.orderNumber(() => 0), 'TR-10000');
  assert.equal(order.orderNumber(() => 0.999999), 'TR-99999');
  const lines = order.orderLines(cart, bag);
  const o = order.buildOrder(filled({ zakelijk: true, bedrijf: ' Tuin BV ', btw: 'nl123456789b01', pay: 'transfer', opmerking: ' hek ', factuuradres: true, 'f-postcode': '1234 AB', 'f-huisnr': '1', 'f-straat': 'Laan', 'f-plaats': 'Ede' }), lines, 75, 'TR-12345');
  assert.equal(o.way, 'bezorgen');
  assert.equal(o.plants, 19);
  assert.equal(o.bags, 2);
  assert.equal(o.total, 683.4);
  assert.equal(o.note, 'hek');
  assert.deepEqual(o.to, { street: 'Esserbroekweg 2', city: '6731 DB Otterlo' });
  assert.equal(o.business.company, 'Tuin BV');
  assert.equal(o.business.btw, 'NL123456789B01');
  assert.deepEqual(o.business.invoice, { street: 'Laan 1', city: '1234 AB Ede' });
  const pick = order.buildOrder(filled({ way: 'afhalen' }), lines, 75, 'TR-1');
  assert.equal(pick.to, null);
  assert.equal(pick.delivery, 0);
  assert.equal(pick.business, null);
  assert.deepEqual(order.parseOrder(JSON.stringify(o)), o);
});

test('the invoice of a business order, the same in the overview and in the snapshot', () => {
  assert.equal(order.businessOf(filled()), null);
  assert.equal(order.businessOf(filled({ bedrijf: 'Tuin BV', kvk: '12345678' })), null, 'the tick decides, not what is left in the fields');
  const same = filled({ zakelijk: true, bedrijf: ' Tuin BV ', kvk: ' 12345678 ', btw: 'nl123456789b01' });
  assert.deepEqual(order.businessOf(same), { company: 'Tuin BV', kvk: '12345678', btw: 'NL123456789B01', invoice: null });
  const invoice = { 'f-postcode': '1234 AB', 'f-huisnr': '1', 'f-toev': 'b', 'f-straat': 'Laan', 'f-plaats': 'Ede' };
  assert.equal(order.businessOf({ ...same, ...invoice }).invoice, null, 'delivery without the tick: the delivery address');
  assert.deepEqual(order.businessOf({ ...same, ...invoice, factuuradres: true }).invoice, { street: 'Laan 1 b', city: '1234 AB Ede' });
  assert.deepEqual(order.businessOf({ ...same, ...invoice, way: 'afhalen' }).invoice, { street: 'Laan 1 b', city: '1234 AB Ede' }, 'pick-up has no other address');
});

test('a postcode does not break', () => {
  assert.equal(cityText('6731 DB Otterlo'), '6731\u00a0DB Otterlo');
  assert.equal(cityText('3511 LX Den Haag'), '3511\u00a0LX Den Haag');
  assert.equal(cityText('Otterlo'), 'Otterlo');
  assert.equal(cityText(''), '');
});

test('a house number stays with its street', () => {
  assert.equal(streetText('Prins Bernhardlaan 124'), 'Prins Bernhardlaan\u00a0124');
  assert.equal(streetText('Karweg 8 a'), 'Karweg\u00a08 a');
  assert.equal(streetText('Dorpsstraat'), 'Dorpsstraat');
});

test('parseOrder refuses what is not an order', () => {
  const lines = order.orderLines(cart, bag);
  const o = order.buildOrder(filled(), lines, 75, 'TR-1');
  for (const raw of [null, '', 'null', '{', '[]', '{}', JSON.stringify({ ...o, lines: [] }), JSON.stringify({ ...o, total: '5' }), JSON.stringify({ ...o, to: null }), JSON.stringify({ ...o, nr: 5 })])
    assert.equal(order.parseOrder(raw), null, String(raw));
  // a stale or hand-edited snapshot: unknown way or payment, numbers that are not amounts, broken lines and addresses
  const bad = [
    { ...o, way: 'post' },
    { ...o, pay: 'unknown' },
    { ...o, total: -1 },
    { ...o, plants: 1.5 },
    { ...o, lines: [{ ...o.lines[0], qty: 0 }] },
    { ...o, lines: [{ ...o.lines[0], name: 5 }] },
    { ...o, lines: [null] },
    { ...o, to: { street: 'Laan 1' } },
    { ...o, way: 'afhalen', to: { street: 'Laan 1', city: 'Ede' } },
    { ...o, business: { company: 'Tuin BV' } },
    { ...o, business: { company: 'Tuin BV', kvk: '1', btw: '', invoice: { street: 'Laan' } } },
  ];
  for (const b of bad) assert.equal(order.parseOrder(JSON.stringify(b)), null, JSON.stringify(b).slice(0, 120));
  // JSON turns NaN into null: refused as well
  assert.equal(order.parseOrder(JSON.stringify({ ...o, total: NaN })), null);
});

test('parseDay', () => {
  assert.equal(parseDay('2027-02-30'), null);
  assert.equal(parseDay('x'), null);
  assert.equal(isoDay(parseDay('2027-04-27')), '2027-04-27');
  assert.equal(iso(2027, 4, 27), '2027-04-27');
});
