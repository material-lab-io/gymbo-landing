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

/** gm-cz1.22 (gymbo designer gy-d0yoac + Kaushik 10 Dec 09:50Z): the cleaner phone first screen, and the H1 that names Gymbo. */
test('the H1 names the product: the visible GYMBO word is part of it (gm-cz1.20)', async ({ page }) => {
  await page.goto('/');
  const h1 = page.locator('h1');
  await expect(h1).toHaveCount(1);
  const text = ((await h1.textContent()) ?? '').replace(/\s+/g, ' ').trim();
  expect(text.toLowerCase()).toBe('gymbo business app for personal coaches');
  // No hidden copy: every part of the H1 is drawn on screen.
  expect(await h1.locator('[aria-hidden="true"], .sr-only').count()).toBe(0);
  await expect(h1.locator('.gh-big')).toBeVisible();
});
for (const [w, h] of [[320, 568], [360, 560], [375, 667], [390, 664]] as const) {
  test(`phone ${w}x${h}: the first screen asks for Start free + App Store only, one still GYMBO`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: h });
    await page.goto('/');
    await settle(page);
    const hero = page.locator('[data-testid="hero-section"]');
    await expect(hero.locator('[data-cta="whatsapp"]'), 'Talk to the founder is off the phone first screen').toBeHidden();
    await expect(page.locator('nav a[data-cta="start-free"][data-cta-position="nav"]'), 'one Start free at a time: the nav one waits').toBeHidden();
    const row = await page.evaluate(() => {
      const box = (s: string) => document.querySelector(`[data-testid="hero-section"] ${s}`)!.getBoundingClientRect();
      const a = box('[data-cta="start-free"]'), b = box('[data-cta="app-store"]'), img = box('[data-cta="app-store"] img');
      return { sameRow: Math.abs((a.top + a.bottom) / 2 - (b.top + b.bottom) / 2) <= 2, gap: Math.round(b.left - a.right), badgeH: Math.round(img.height), centred: Math.abs((a.left + b.right) / 2 - innerWidth / 2) <= 2 };
    });
    expect(row).toEqual({ sameRow: true, gap: 10, badgeH: 48, centred: true });
    const words = await page.locator('[data-testid="hero-section"] .gh-word').evaluateAll((els) => els.filter((e) => e.getClientRects().length > 0).map((e) => [(e.textContent ?? '').trim(), getComputedStyle(e).animationName]));
    expect(words, 'one whole, still word').toEqual([['GYMBO', 'none']]);
    // gm-cz1.22.1 (qa FAIL): the phone is IN FRONT of GYMBO, GYMBO in front of the photo. That holds only if the stage is not its own
    // stacking context (no mask/filter/opacity/transform/z-index on it) and word z (2) sits between photo (auto) and cutout (3).
    const layers = await page.evaluate(() => {
      const cs = (s: string) => getComputedStyle(document.querySelector(`[data-testid="hero-section"] ${s}`)!);
      const st = cs('.gh-stage');
      const stageIsContext = (st.maskImage && st.maskImage !== 'none') || (st.webkitMaskImage && st.webkitMaskImage !== 'none') || st.filter !== 'none' || st.opacity !== '1' || st.transform !== 'none' || st.zIndex !== 'auto';
      // designer FAIL @9f334ec8: a mask on .gh-fg itself clips the phone's shadow to a hard edge across GYMBO; the fade lives on .gh-fgm.
      const fg = cs('.gh-fg'); const fgMasked = (!!fg.maskImage && fg.maskImage !== 'none') || (!!fg.webkitMaskImage && fg.webkitMaskImage !== 'none');
      return { stageIsContext, fgMasked, photo: cs('.gh-photo').zIndex, word: cs('.gh-big').zIndex, cutout: cs('.gh-fg').zIndex };
    });
    expect(layers, 'photo < GYMBO < phone cutout').toEqual({ stageIsContext: false, fgMasked: false, photo: 'auto', word: '2', cutout: '3' });
    // gm-1jc.3: once the hero's has scrolled away the bottom bar carries Start free; the nav one stays hidden so there is one.
    await page.evaluate(() => window.scrollTo(0, document.querySelector('[data-testid="hero-section"]')!.getBoundingClientRect().bottom + 200));
    await expect(page.locator('[data-fixed-chrome="sticky-cta"] a[data-cta="start-free"]')).toBeVisible();
    await expect(page.locator('nav a[data-cta="start-free"][data-cta-position="nav"]')).toBeHidden();
  });
}
test('desktop 1440x900: nav Start free, and no Talk to the founder in the hero (gm-1jc.3)', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await settle(page);
  await expect(page.locator('[data-testid="hero-section"] [data-cta="whatsapp"]')).toHaveCount(0);
  await expect(page.locator('nav a[data-cta="start-free"][data-cta-position="nav"]')).toBeVisible();
});
