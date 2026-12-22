// Smoke test of the shared shell on any page: phone menu (open, Escape, focus back), the cart drawer with two lines
// (counts, total, quantity, remove), the header count (phone: on the menu button; from 600 px: on the cart).
// Usage: node scripts/smoke-shell.mjs <url>
import { launch } from './browser.mjs';
const url = process.argv[2] || 'http://localhost:3000/';
const browser = await launch();
const fails = [];
const norm = t => t.replace(/[\u00a0\u2060\u202f]/g, ' ').replace(/ +/g, ' ');
const ok = (cond, msg) => { console.log((cond ? 'ok   ' : 'FAIL ') + msg); if (!cond) fails.push(msg); };

// phone
let page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const errs = []; page.on('pageerror', e => errs.push(e.message));
await page.goto(url, { waitUntil: 'load' });
await page.evaluate(() => localStorage.setItem('tr-cart-v1', JSON.stringify({ lines: [{ slug: 'nova-zembla', sizeId: '60-80', qty: 3 }], bags: 2 })));
await page.reload({ waitUntil: 'load' });
await page.waitForTimeout(300);
const menuBtn = page.locator('button[aria-controls="mobile-menu"]');
const named = (p, name) => p.locator('header').getByRole('button', { name, exact: true }).count();
ok((await named(page, 'Menu openen, 5 in winkelwagen')) === 1, 'the menu button is named with the count');
ok(!(await page.locator('header button[aria-controls="winkelwagen"]').first().isVisible()), 'no cart button in the bar on the phone');
await menuBtn.click(); await page.waitForTimeout(450);
ok(await page.locator('#mobile-menu').isVisible(), 'phone menu opens');
ok((await menuBtn.getAttribute('aria-expanded')) === 'true', 'aria-expanded true');
ok((await page.locator('#mobile-menu').innerText()).includes('3 planten, 2 zakken substraat'), 'menu shows the cart words');
await page.keyboard.press('Escape'); await page.waitForTimeout(450);
ok(!(await page.locator('#mobile-menu').isVisible()), 'Escape closes the menu');
ok(await page.evaluate(() => document.activeElement?.getAttribute('aria-controls') === 'mobile-menu'), 'focus back on the menu button');
await menuBtn.click(); await page.waitForTimeout(450);
await page.locator('#mobile-menu button', { hasText: 'Winkelwagen' }).click(); await page.waitForTimeout(600);
ok(await page.locator('#winkelwagen').isVisible(), 'cart opens from the phone menu');
const txt = norm(await page.locator('#winkelwagen').innerText());
ok(/Nova Zembla 60 ?– ?80 cm/.test(txt) && txt.includes('€ 94,50'), 'line: Nova Zembla 60–80 cm, € 94,50');
ok(txt.includes('Tuinturf-substraat') && txt.includes('€ 33,00'), 'line: substrate 2 bags, € 33,00');
ok(txt.includes('€ 127,50'), 'total € 127,50');
await page.locator('#winkelwagen button[aria-label="Eén plant meer"]').click(); await page.waitForTimeout(100);
ok(norm(await page.locator('#winkelwagen').innerText()).includes('€ 159,00'), 'plus: total € 159,00');
await page.locator('#winkelwagen button[aria-label^="Tuinturf"]').click(); await page.waitForTimeout(200);
const list = await page.locator('#winkelwagen ul').innerText();
ok(!list.includes('Tuinturf') && list.includes('Zet terug'), 'bin removes the substrate line, "Zet terug" in its place');
ok(await page.evaluate(() => JSON.parse(localStorage.getItem('tr-cart-v1')).bags === 0), 'the stored cart has no substrate');
await page.keyboard.press('Escape'); await page.waitForTimeout(600);
ok(!(await page.locator('#winkelwagen').isVisible()), 'Escape closes the cart');
ok(errs.length === 0, 'no page errors ' + errs.join(' | '));
await page.close();

// tablet: the cart stands in the bar and carries the count, the menu button does not
page = await browser.newPage({ viewport: { width: 768, height: 1024 } });
await page.goto(url, { waitUntil: 'load' });
await page.evaluate(() => localStorage.setItem('tr-cart-v1', JSON.stringify({ lines: [{ slug: 'nova-zembla', sizeId: '60-80', qty: 3 }], bags: 2 })));
await page.reload({ waitUntil: 'load' }); await page.waitForTimeout(300);
ok((await named(page, 'Winkelwagen, 5: 3 planten, 2 zakken substraat')) === 1 && (await named(page, 'Menu openen')) === 1, 'tablet: the cart button counts, the menu button does not');
await page.locator('button[aria-controls="mobile-menu"]').click(); await page.waitForTimeout(450);
await page.locator('header button[aria-controls="winkelwagen"]').first().click(); await page.waitForTimeout(600);
ok(await page.locator('#winkelwagen').isVisible() && !(await page.locator('#mobile-menu').isVisible()), 'tablet: the cart opens from the bar and closes the menu');
await page.keyboard.press('Escape'); await page.waitForTimeout(600);
ok(await page.evaluate(() => document.activeElement?.getAttribute('aria-controls') === 'winkelwagen'), 'tablet: focus back on the cart button');
await page.close();

// desktop
page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(url, { waitUntil: 'load' });
await page.evaluate(() => localStorage.setItem('tr-cart-v1', JSON.stringify({ lines: [{ slug: 'ponticum', sizeId: '50-60', qty: 1 }], bags: 0 })));
await page.reload({ waitUntil: 'load' }); await page.waitForTimeout(300);
const cartBtn = page.locator('header button[aria-controls="winkelwagen"]').first();
ok((await cartBtn.getAttribute('aria-label')) === 'Winkelwagen, 1 plant', 'header cart label: ' + (await cartBtn.getAttribute('aria-label')));
await cartBtn.click(); await page.waitForTimeout(600);
ok(norm(await page.locator('#winkelwagen').innerText()).includes('€ 23,00'), 'desktop cart: Ponticum 50–60 € 23,00');
await page.locator('#winkelwagen button[aria-label="Sluiten"]').click(); await page.waitForTimeout(600);
ok(await page.evaluate(() => document.activeElement?.getAttribute('aria-controls') === 'winkelwagen'), 'focus back on the cart button');
await page.evaluate(() => localStorage.removeItem('tr-cart-v1'));
await browser.close();
process.exit(fails.length ? 1 : 0);
