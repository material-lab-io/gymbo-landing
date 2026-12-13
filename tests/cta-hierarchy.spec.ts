import { test, expect, type Page } from '@playwright/test';

/**
 * gy-e9h9y N1 + N2 + N3 (designer ruling + pm scope OK, 29 Oct): the CTA hierarchy holds per SCREEN.
 *
 * The rule: at most ONE filled amber CTA in any viewport, and on a page whose primary conversion is
 * WhatsApp the filled one is never the waitlist when a WhatsApp CTA can hold the spot.
 *   N1  the nav "Request access" is the secondary (outline) visual, same 44px target
 *   N2  the phone sticky bar is the WhatsApp primary: a real <a target=_blank>, whatsapp_cta_click,
 *       hidden while the cta-section is in view
 *   N3  the gallery "Request access" is the secondary visual
 *   N4  pricing tier buttons STAY filled (a plan choice, not page chrome)   -- excluded below
 *   N5  the cta-section form submit STAYS filled (the submit of the form you are filling)
 *       -- it is a plain <button type=submit>, carries no data-cta, so it is not counted below
 *
 * 🔴 WHAT THIS GUARDS THAT NOTHING ELSE DOES: the per-screen rule. Each CTA looks right on its own;
 * the failure designer found was only visible by counting what shares a screen (nav + sticky bar +
 * form submit were all filled on one phone screen). So the count is taken per viewport at several
 * scroll positions, not per component.
 */

const WA_HREF = /^https:\/\/wa\.me\/918050131733\b/;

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
  // gm-cz1.22 + gm-1jc.3: on phones the nav pill waits while the hero or the bottom bar carries Start free. It shows where the
  // bar drops its own (pricing), so measure it there.
  if ((page.viewportSize()?.width ?? 1440) < 768) {
    await page.evaluate(() => document.getElementById('pricing')!.scrollIntoView({ block: 'start', behavior: 'instant' }));
    await expect(start).toBeVisible();
  }
  const l = await login.evaluate((el) => { const cs = getComputedStyle(el); return { bg: cs.backgroundColor, border: cs.borderTopWidth, h: el.getBoundingClientRect().height }; });
  expect(l.bg, 'Log in has no fill').toMatch(/rgba\(0, 0, 0, 0\)|transparent/);
  expect(l.border, 'Log in has no border').toBe('0px');
  expect(l.h, 'Log in keeps a 44px target').toBeGreaterThanOrEqual(43.5);
  const st = await start.evaluate((el) => ({ bg: getComputedStyle(el).backgroundColor, h: el.getBoundingClientRect().height }));
  expect(st.bg, 'Start free is filled').not.toMatch(/rgba\(0, 0, 0, 0\)|transparent/);
  expect(st.h).toBeGreaterThanOrEqual(43.5);
});

// gm-1jc.3 (growth pm 13 Dec): the phone bar is the section cards plus the one Start free. This replaces the WhatsApp bar (gy-e9h9y N2).
test.describe('phone bottom bar: section cards and Start free (gm-1jc.3)', () => {
  test.skip(({ viewport }) => (viewport?.width ?? 0) >= 768, 'the bar is md:hidden');
  const down = async (page: Page, sel: string) => { await page.evaluate((s) => document.querySelector(s)!.scrollIntoView({ block: 'start', behavior: 'instant' }), sel); await settle(page); };

  test('past the hero the bar has Start free, four section cards, and no WhatsApp or waitlist', async ({ page }) => {
    await page.goto('/');
    await settle(page);
    const bar = page.locator('[data-fixed-chrome="sticky-cta"]');
    await expect(bar, 'no bar while the hero pair is in view').toHaveCount(0);
    await down(page, '[data-testid="pillar-band-organized"]');
    await expect(bar.locator('a[data-cta="start-free"][data-cta-position="footer-bar"]')).toBeVisible();
    await expect(page.locator('nav a[data-cta="start-free"]'), 'one filled Start free: the nav one waits').toBeHidden();
    await bar.getByTestId('sections-toggle').click();
    await expect(bar.locator('#section-cards button')).toHaveCount(4);
    await expect(bar.locator('[data-cta="whatsapp"], [data-cta="waitlist"], form')).toHaveCount(0);
    await page.keyboard.press('Escape');
    await expect(bar.locator('#section-cards')).toHaveCount(0);
  });

  // gm-1jc.4.1 (qa 13 Dec): an unanswered cookie banner hides the bar, so the top-bar Start free must stay.
  test.describe('with the cookie banner unanswered', () => {
    test.use({ storageState: { cookies: [], origins: [] } });
    test('phones still have one Start free on every feature card, and hand it to the bar after an answer', async ({ page }) => {
      await page.goto('/');
      await expect(page.locator('html')).toHaveAttribute('data-consent-ask', '');
      const nav = page.locator('nav a[data-cta="start-free"][data-cta-position="nav"]');
      const barStart = page.locator('[data-fixed-chrome="sticky-cta"] a[data-cta="start-free"]');
      for (const id of ['revenue', 'organized', 'brand', 'workouts']) {
        await down(page, `[data-testid="pillar-band-${id}"]`);
        await expect(nav, id).toBeVisible();
        await expect(barStart, id).toBeHidden();
      }
      await page.getByRole('button', { name: /decline/i }).click();
      await expect(barStart).toBeVisible();
      await expect(nav).toBeHidden();
    });
  });

  test('where another Start free is on screen the bar keeps only the section cards', async ({ page }) => {
    await page.goto('/');
    await settle(page);
    const bar = page.locator('[data-fixed-chrome="sticky-cta"]');
    for (const sel of ['#pricing', '#cta']) {
      await down(page, sel);
      await expect(bar.getByTestId('sections-toggle'), sel).toBeVisible();
      await expect(bar.locator('[data-cta="start-free"]'), sel).toHaveCount(0);
    }
  });

  test('a section card takes you to its section', async ({ page }) => {
    await page.goto('/');
    await settle(page);
    await down(page, '[data-testid="pillar-band-organized"]');
    await page.getByTestId('sections-toggle').click();
    await page.locator('#section-cards button', { hasText: 'Pricing' }).click();
    await expect.poll(() => page.evaluate(() => Math.abs(document.getElementById('pricing')!.getBoundingClientRect().top))).toBeLessThan(120);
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
      expect(filled, 'the hero Start free is the one filled CTA at the top (the nav pill is not counted)').toEqual(['start-free:hero']);
    }
  });
}

test('planted control: a second filled CTA on the first screen (the hero App Store badge filled amber) would be caught by the same probe', async ({ page }) => {
  // gm-cz1.22: phones no longer show the hero WhatsApp (Kaushik 10 Dec), so the plant runs where it is drawn. The probe is the same at every width.
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await settle(page);
  await page.evaluate(() => {
    const wa = document.querySelector('[data-testid="hero-section"] [data-cta="app-store"]') as HTMLElement;
    wa.style.background = '#f59e0b';
  });
  const filled = await filledAmberInViewport(page);
  expect(filled, 'a second filled control next to the hero Start free must read as TWO').toEqual(expect.arrayContaining(['start-free:hero', 'app-store:hero']));
  expect(filled.length).toBeGreaterThan(1);
});
