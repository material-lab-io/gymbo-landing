import { test, expect, type Page } from '@playwright/test';

/**
 * At most ONE filled amber CTA in any viewport (gy-e9h9y per-screen rule). Since gm-1jc.3 (launch mode) every CTA is Start free:
 * below 48em the bottom bar carries it (nav, hero, gallery and closing ones are hidden) and steps aside while a plan button is on screen.
 */

const isPhone = (page: Page) => (page.viewportSize()?.width ?? 0) < 768;

/**
 * Count the visible, in-viewport [data-cta] controls with a filled amber/marigold background.
 * Pricing cards are excluded (N4, a plan card's own action) EXCEPT when the pricing section is the
 * screen being read: there the Monthly card's filled button is one of the filled CTAs sharing the
 * screen, and the sticky bar must not be a second (designer P1 on #316, 393 pricing).
 */
async function filledAmberInViewport(page: Page, { includePricing = false } = {}): Promise<string[]> {
  return page.evaluate((includePricing) => {
    const out: string[] = [];
    for (const el of document.querySelectorAll('[data-cta]')) {
      if (!includePricing && el.getAttribute('data-cta-location') === 'pricing') continue;
      if (el.closest('nav')) continue; // option A: the nav Start free pill is deliberate chrome, not counted against the per-screen rule
      const r = el.getBoundingClientRect();
      const inView = r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < window.innerHeight && r.right > 0 && r.left < window.innerWidth;
      if (!inView) continue;
      const m = getComputedStyle(el).backgroundColor.match(/\d+(\.\d+)?/g);
      if (!m) continue;
      const [rr, g, b, a = '1'] = m.map(Number);
      // amber #f59e0b (245,158,11) and marigold #fbbf24 (251,191,36): high red, mid-high green, low blue.
      if (Number(a) > 0.5 && rr >= 230 && g >= 140 && b <= 60) out.push(`${el.getAttribute('data-cta')}:${el.getAttribute('data-cta-location')}`);
    }
    return out;
  }, includePricing);
}

async function settle(page: Page) {
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(500); // the bar's 300ms slide
}

// gy-1vd9qy.10.4 (option A, designer-picked): the nav is a quiet Log in text link next to the amber Start free pill. The old "one filled amber CTA per
// viewport" rule (gy-e9h9y N1/N3) is now "one filled amber CTA per screen, NOT counting the nav Start free pill", because option A draws the nav pill
// and the hero Start free on the same first screen on purpose. The nav and gallery "Request access" outline tests and the nav reveal test went
// with those buttons (the waitlist's only entry is now the iPhone FAQ link, covered by tests/waitlist-faq.spec.ts).
test('nav: Log in is a plain text link (no fill, no border) and Start free is the amber pill, both 44px targets (option A)', async ({ page }) => {
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Main navigation' });
  const login = nav.locator('a[data-cta="log-in"]');
  const start = nav.locator('a[data-cta="start-free"]');
  await expect(login).toHaveCount(1);
  await expect(start).toHaveCount(1);
  test.skip(isPhone(page), 'below 48em the nav pill is hidden: the bottom bar carries Start free');
  const l = await login.evaluate((el) => { const cs = getComputedStyle(el); return { bg: cs.backgroundColor, border: cs.borderTopWidth, h: el.getBoundingClientRect().height }; });
  expect(l.bg, 'Log in has no fill').toMatch(/rgba\(0, 0, 0, 0\)|transparent/);
  expect(l.border, 'Log in has no border').toBe('0px');
  expect(l.h, 'Log in keeps a 44px target').toBeGreaterThanOrEqual(43.5);
  const st = await start.evaluate((el) => ({ bg: getComputedStyle(el).backgroundColor, h: el.getBoundingClientRect().height }));
  expect(st.bg, 'Start free is filled').not.toMatch(/rgba\(0, 0, 0, 0\)|transparent/);
  expect(st.h).toBeGreaterThanOrEqual(43.5);
});

test.describe('phone bottom bar (gm-1jc.3)', () => {
  test.skip(({ viewport }) => (viewport?.width ?? 0) >= 768, 'the bar is md:hidden');

  test('it holds Sections and Start free, and steps aside only while a plan button is on screen', async ({ page }) => {
    await page.goto('/');
    await settle(page);
    const bar = page.locator('[data-fixed-chrome="sticky-cta"]');
    await expect(bar.locator('a[data-cta="start-free"]')).toBeVisible();
    await expect(bar.getByRole('button', { name: 'Sections' })).toBeVisible();
    await page.locator('#pricing a[data-cta="start-free"]').first().evaluate((el) => el.scrollIntoView({ block: 'center' }));
    await expect(bar).toHaveCount(0);
    await page.evaluate(() => document.getElementById('cta')!.scrollIntoView({ block: 'start' }));
    await expect(bar).toBeVisible();
  });

  test('Sections opens four cards; a card closes the sheet and scrolls to its section', async ({ page }) => {
    await page.goto('/');
    await settle(page);
    await page.getByRole('button', { name: 'Sections' }).click();
    const cards = page.locator('#section-cards button');
    await expect(cards).toHaveCount(4);
    await cards.filter({ hasText: 'FAQ' }).click();
    await expect(page.locator('#section-cards')).toHaveCount(0);
    await expect.poll(() => page.evaluate(() => Math.round(document.getElementById('faq')!.getBoundingClientRect().top))).toBeLessThanOrEqual(90);
  });
});

for (const where of ['top', 'middle', 'pricing', 'closing section'] as const) {
  test(`at most one filled amber CTA in the viewport: ${where} (gy-e9h9y per-screen rule)`, async ({ page }) => {
    await page.goto('/');
    await settle(page);
    if (where === 'middle') await page.evaluate(() => window.scrollTo(0, Math.floor(document.documentElement.scrollHeight / 2)));
    if (where === 'pricing') await page.evaluate(() => document.getElementById('pricing')!.scrollIntoView({ block: 'start' }));
    if (where === 'closing section') await page.evaluate(() => document.getElementById('cta')!.scrollIntoView({ block: 'start' }));
    await settle(page);
    const filled = await filledAmberInViewport(page, { includePricing: where === 'pricing' });
    // gy-sk86p2.3 L3 (Damini 26 Nov: every Start free button is yellow) outranks the one-per-screen rule inside pricing only:
    // the two plan buttons may share a screen, and nothing else filled (the sticky bar) may join them.
    if (where === 'pricing') expect(filled.filter((f) => f !== 'start-free:pricing'), `only the two plan buttons are filled here: ${JSON.stringify(filled)}`).toEqual([]);
    else expect(filled.length, `filled amber CTAs sharing this screen: ${JSON.stringify(filled)}`).toBeLessThanOrEqual(1);
    if (where === 'top') {
      // Positive control: the count is not vacuous. The hero Start free is the one filled CTA on the first screen
      // at every width, so zero would mean the probe broke, not that the rule held.
      expect(filled, 'one filled CTA at the top (the nav pill is not counted)').toEqual([isPhone(page) ? 'start-free:footer-bar' : 'start-free:hero']);
    }
  });
}

test('planted control: a second filled CTA on the first screen would be caught by the same probe', async ({ page }) => {
  await page.goto('/');
  await settle(page);
  await page.evaluate(() => {
    const a = document.createElement('a');
    a.setAttribute('data-cta', 'planted');
    a.textContent = 'planted';
    a.style.cssText = 'position:fixed;top:120px;left:8px;background:#f59e0b';
    document.body.appendChild(a);
  });
  const filled = await filledAmberInViewport(page);
  expect(filled).toContain('planted:null');
  expect(filled.length).toBeGreaterThan(1);
});
