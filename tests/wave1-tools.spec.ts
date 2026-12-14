import { test, expect, type Page } from '@playwright/test';

/**
 * gm-inh.5 wave 1: the measurement sheet and the session price calculator. What must hold: the maths reaches the
 * page, the client price card never shows the trainer's income or costs, saving entries is opt-in, the save event
 * carries {site, tool} only, and nothing typed leaves the page (no request carries it).
 */
const stubUmami = (page: Page) =>
  page.addInitScript(() => {
    const w = window as any;
    w.__events = [];
    w.umami = { track: (e: string, d: unknown) => w.__events.push([e, d]) };
    window.print = () => {};
  });
const events = (page: Page) => page.evaluate(() => (window as any).__events);
const noOverflow = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);

test('price calculator: rate, pack card, GST, and no income or costs on the card', async ({ page }) => {
  await stubUmami(page);
  const bodies: string[] = [];
  page.on('request', (r) => bodies.push(`${r.url()} ${r.postData() ?? ''}`));
  await page.goto('/tools/session-price-calculator/');
  await expect(page.getByTestId('price-message')).toHaveText('Enter your income and sessions a week to see your rate.');
  await page.locator('#sp-income').fill('61,237');
  await page.locator('#sp-sessions').fill('25');
  await page.locator('#sp-costs').fill('4,321');
  await expect(page.getByTestId('price-result')).toContainText('₹660 per session');
  await page.locator('#sp-gst').fill('10');
  await expect(page.getByTestId('price-result')).toContainText('₹730 per session');
  await expect(page.getByTestId('price-result')).toContainText('GST added');
  const card = page.locator('#price-card');
  await expect(card).toContainText('8 sessions, ₹5,840 (₹730 per session)');
  await expect(card).toContainText('Price includes 10% GST');
  await expect(card).not.toContainText('61,237');
  await expect(card).not.toContainText('4,321');
  await page.getByRole('button', { name: 'Save as PDF' }).click();
  expect(await events(page)).toContainEqual(['price_card_save', { site: 'getgymbo', tool: 'session-price-calculator' }]);
  expect(bodies.filter((b) => /61237|61,237|4321|4,321/.test(b))).toEqual([]);
  expect(await noOverflow(page)).toBe(true);
});

test('measurement sheet: change and chart, saving is opt-in, clear removes it', async ({ page }) => {
  await stubUmami(page);
  const bodies: string[] = [];
  page.on('request', (r) => bodies.push(`${r.url()} ${r.postData() ?? ''}`));
  await page.goto('/tools/client-measurement-sheet/');
  const stored = () => page.evaluate(() => window.localStorage.getItem('gymbo.measure-sheet.v1'));
  await page.locator('#ms-name').fill('Zarqa Testname');
  const rows = page.getByTestId('measure-row');
  await rows.nth(0).locator('input[type=date]').fill('2026-11-01');
  await rows.nth(0).getByLabel('Waist (cm)').fill('94,5');
  await expect(page.locator('#measure-sheet')).toContainText('Progress sheet: Zarqa Testname');
  await page.getByRole('button', { name: 'Add a date' }).click();
  await rows.nth(1).locator('input[type=date]').fill('2026-12-01');
  await rows.nth(1).getByLabel('Waist (cm)').fill('88');
  await expect(page.getByTestId('measure-change')).toContainText('-6.5');
  await expect(page.getByTestId('measure-chart')).toContainText('Waist over time (cm)');
  expect(await stored()).toBeNull();

  // A preview wider than the screen says so; one that fits shows no cue.
  const region = page.getByRole('region', { name: 'Progress sheet' });
  const overflows = await region.evaluate((el) => el.scrollWidth > el.clientWidth + 1);
  await expect(page.getByText('Swipe the sheet to see all columns.')).toHaveCount(overflows ? 1 : 0);
  await expect(page.getByTestId('sheet-cue-right')).toHaveCount(overflows ? 1 : 0);
  if (overflows) {
    await region.evaluate((el) => { el.scrollLeft = el.scrollWidth; });
    await expect(page.getByTestId('sheet-cue-right')).toHaveCount(0);
    await expect(page.getByTestId('sheet-cue-left')).toHaveCount(1);
  }

  await page.getByRole('button', { name: 'Save as PDF' }).click();
  expect(await events(page)).toContainEqual(['measure_sheet_save', { site: 'getgymbo', tool: 'client-measurement-sheet' }]);

  const box = page.getByRole('checkbox', { name: 'Save on this phone' });
  await expect(box).not.toBeChecked();
  await box.check();
  await expect.poll(stored).toContain('Zarqa Testname');
  await page.reload();
  await expect(page.locator('#ms-name')).toHaveValue('Zarqa Testname');
  await expect(box).toBeChecked();
  await page.getByRole('button', { name: 'Clear saved entries' }).click();
  await expect(box).not.toBeChecked();
  expect(await stored()).toBeNull();
  expect(bodies.filter((b) => /Zarqa/i.test(b))).toEqual([]);
  expect(await noOverflow(page)).toBe(true);
});

// gm-inh.5.5: the two tools shipped with no inbound links (qa). Keep them linked from the older tools and one guide each.
test.describe('inbound links to the measurement sheet and price calculator', () => {
  for (const from of ['invoice-generator', 'payment-reminder', 'client-session-tracker', 'session-punch-card']) {
    test(`/tools/${from}/ Related lists both`, async ({ page }) => {
      await page.goto(`/tools/${from}/`);
      const related = page.getByRole('navigation', { name: 'Related' });
      await expect(related.locator('a[href="/tools/client-measurement-sheet/"]')).toHaveCount(1);
      await expect(related.locator('a[href="/tools/session-price-calculator/"]')).toHaveCount(1);
    });
  }
  for (const [guide, tool] of [['how-much-to-charge-personal-trainer-india', 'session-price-calculator'], ['train-smarter-fitness-trainer', 'client-measurement-sheet']]) {
    test(`/guide/${guide}/ links ${tool}`, async ({ page }) => {
      await page.goto(`/guide/${guide}/`);
      await expect(page.locator(`a[href="/tools/${tool}/"]`)).toHaveCount(1);
    });
  }
});

// gm-inh.5.5 (Ahrefs, 13 Dec): no sitemap page may be reachable from the sitemap alone. Reads the prerendered HTML of every URL.
test('no orphan pages: every sitemap URL is linked from at least one other page', async ({ request }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'same HTML on both projects');
  const xml = await (await request.get('/sitemap.xml')).text();
  const paths = [...xml.matchAll(/<loc>https:\/\/getgymbo\.com([^<]*)<\/loc>/g)].map((m) => m[1] || '/');
  expect(paths.length, 'positive control: the sitemap was read').toBeGreaterThan(30);
  const linked = new Set<string>();
  for (const from of paths) {
    const res = await request.get(from);
    expect(res.status(), from).toBe(200);
    for (const m of (await res.text()).matchAll(/<a\s[^>]*?href="(?:https:\/\/getgymbo\.com)?(\/[^"#?]*)[^"]*"/g)) if (m[1] !== from) linked.add(m[1]);
  }
  // /session-tracker/ becomes a 301 to /session-pack-tracker/ in gm-inh.28.1 (growth pm 13 Dec), so it gets no new link.
  expect(paths.filter((p) => p !== '/' && p !== '/session-tracker/' && !linked.has(p))).toEqual([]);
});

test('gm-inh.26.1: the trainer report links 7 product pages and holds the email form between sections 4 and 5', async ({ page }) => {
  await page.goto('/research/state-of-indias-independent-trainers-2026/');
  for (const href of ['/tools/session-price-calculator/', '/guide/client-no-show-policy-personal-trainer/', '/guide/personal-training-session-expiry/',
    '/tools/session-punch-card/', '/session-pack-tracker/', '/tools/invoice-generator/', '/pricing/'])
    await expect(page.locator(`.article-prose a[href="${href}"]`)).toHaveCount(1);
  const order = await page.locator('article').evaluate((a) =>
    [...a.querySelectorAll('h2, input[type="email"]')].map((e) => (e.tagName === 'INPUT' ? 'form' : e.textContent!.slice(0, 2))));
  expect(order.slice(order.indexOf('4.'), order.indexOf('4.') + 3)).toEqual(['4.', 'form', '5.']);
});
