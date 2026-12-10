import { test, expect, type Page } from '@playwright/test';

/** gy-hh1ily (Kaushik 9 Dec): Start free and the App Store badge are on the first screen, no scroll, also on short phones and in-app browsers. */
const settle = async (page: Page) => { await page.waitForLoadState('networkidle'); await page.waitForTimeout(500); };
async function firstScreen(page: Page) {
  return page.evaluate(() => {
    const vh = window.innerHeight, vw = window.innerWidth;
    const inside = (sel: string) => {
      const el = document.querySelector(`[data-testid="hero-section"] ${sel}`) as HTMLElement | null;
      if (!el) return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.top >= 0 && r.bottom <= vh && r.left >= 0 && r.right <= vw;
    };
    return { badge: inside('[data-cta="app-store"]'), start: inside('[data-cta="start-free"]'), scrollY: window.scrollY, noSideScroll: document.documentElement.scrollWidth <= vw };
  });
}
for (const [w, h, label] of [[360, 560, 'in-app browser 360x560'], [390, 664, 'iPhone Safari 390x664'], [412, 780, 'Android Chrome 412x780'], [390, 844, 'iPhone 390x844'], [1440, 900, 'laptop 1440x900']] as const) {
  test(`Start free and the App Store badge are on the first screen, no scroll: ${label}`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: h });
    await page.goto('/');
    await settle(page);
    expect(await firstScreen(page), `first screen at ${w}x${h}`).toMatchObject({ badge: true, start: true, scrollY: 0, noSideScroll: true });
    await expect(page.locator('[data-testid="hero-section"] a[data-cta="app-store"]')).toHaveAttribute('href', 'https://apps.apple.com/app/id6760103629');
  });
}
test('planted control: a badge pushed below the fold is caught by the same probe', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 560 });
  await page.goto('/');
  await settle(page);
  await page.evaluate(() => { const d = document.createElement('div'); d.style.height = '400px'; document.querySelector('.gh-plat')!.before(d); });
  expect((await firstScreen(page)).badge, 'the probe sees the badge pushed off screen').toBe(false);
});
