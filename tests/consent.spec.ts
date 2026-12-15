import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

/**
 * gy-2vvvgl.1 + gm-cz1.25: Google Tag Manager GTM-M9DFKW9H and GTM-5FXQ2X5P load only after Accept.
 * Every Google request is answered here with an empty script: nothing reaches Google.
 */
test.use({ storageState: { cookies: [], origins: [] } });

const GOOGLE = /^https?:\/\/([^/]+\.)?(googletagmanager\.com|google-analytics\.com|analytics\.google\.com|doubleclick\.net)\//;
const GTM_JS = 'https://www.googletagmanager.com/gtm.js?id=GTM-M9DFKW9H';
const GTM_JS_2 = 'https://www.googletagmanager.com/gtm.js?id=GTM-5FXQ2X5P';
const banner = (page: Page) => page.getByRole('region', { name: 'Cookie choice' });

// gm-s3c.14.3.9.1: an automated browser (navigator.webdriver) loads no Google tag. Playwright is one, so every test
// here that is about a real visitor runs with webdriver false; the AUTOMATED tests below keep the default.
test.beforeEach(async ({ page }, info) => {
  if (info.title.startsWith('AUTOMATED')) return;
  await page.addInitScript(() => Object.defineProperty(navigator, 'webdriver', { get: () => false, configurable: true }));
});

async function watchGoogle(page: Page) {
  const seen: string[] = [];
  await page.route(GOOGLE, (route) => route.fulfill({ contentType: 'application/javascript', body: '' }));
  page.on('request', (r) => { if (GOOGLE.test(r.url())) seen.push(r.url()); });
  return seen;
}

async function assertNothingFromGoogle(page: Page, seen: string[], where: string) {
  await page.waitForLoadState('networkidle');
  const cookies = (await page.context().cookies()).filter((c) => /^_g(a|id|cl)/.test(c.name));
  expect(seen, `GTM-BEFORE-CONSENT: ${where} called Google without consent`).toEqual([]);
  expect(cookies, `GTM-BEFORE-CONSENT: ${where} set a Google cookie without consent`).toEqual([]);
}

/** Every built marketing page: the sitemap plus the one unlisted page. */
function marketingPaths(): string[] {
  const listed = [...readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>https:\/\/getgymbo\.com([^<]*)<\/loc>/g)].map((m) => m[1]);
  return [...listed, '/founding-partner-terms/'];
}

test('a fresh visit to every marketing page calls nothing at Google and offers the choice', async ({ page }) => {
  test.setTimeout(180_000);
  const seen = await watchGoogle(page);
  const paths = marketingPaths();
  expect(paths.length, 'sitemap gave too few routes to mean anything').toBeGreaterThan(10);
  for (const path of paths) {
    await page.goto(path);
    await expect(banner(page), `${path}: no consent banner`).toBeVisible();
    await expect(page.getByTestId('cookie-settings'), `${path}: no footer Cookie settings`).toHaveCount(1);
    await assertNothingFromGoogle(page, seen, path);
  }
});

test('PLANTED CONTROL: GTM loaded before consent goes red by name', async ({ page }) => {
  const seen = await watchGoogle(page);
  await page.route((url) => url.pathname === '/', async (route) => {
    const response = await route.fetch();
    const html = (await response.text()).replace('</head>', `<script async src="${GTM_JS}"></script></head>`);
    await route.fulfill({ response, body: html });
  });
  await page.goto('/');
  await expect(assertNothingFromGoogle(page, seen, 'planted /')).rejects.toThrow('GTM-BEFORE-CONSENT');
});

test('Accept loads the container with denied defaults, and the choice holds on the next page', async ({ page }) => {
  const seen = await watchGoogle(page);
  await page.goto('/');
  await banner(page).getByRole('button', { name: 'Accept' }).click();
  await expect.poll(() => seen).toContain(GTM_JS);
  await expect.poll(() => seen).toContain(GTM_JS_2);
  await expect(banner(page)).toHaveCount(0);
  // Order matters only for reading the page: the Ads container goes first.
  expect(await page.evaluate(() => [...document.querySelectorAll('script[src*="gtm.js"]')].map((s) => (s as HTMLScriptElement).src))).toEqual([GTM_JS, GTM_JS_2]);
  const layer = await page.evaluate(() => (window as any).dataLayer.map((e: any) => (e.event ? { event: e.event } : Array.from(e))));
  expect(layer.slice(0, 3)).toEqual([
    ['consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' }],
    ['consent', 'update', { analytics_storage: 'granted', ad_storage: 'granted', ad_user_data: 'granted' }],
    { event: 'gtm.js' },
  ]);
  seen.length = 0;
  await page.goto('/privacy/');
  await expect.poll(() => seen).toContain(GTM_JS);
  await expect.poll(() => seen).toContain(GTM_JS_2);
  await expect(banner(page)).toHaveCount(0);
});

test('tool pages never run Google: Accept on a tool page, a stored Accept, and a link from the home page (gm-cz1.21)', async ({ page }) => {
  const seen = await watchGoogle(page);
  // (a) Accept on a tool page: the choice is saved, nothing loads.
  await page.goto('/tools/invoice-generator/');
  await banner(page).getByRole('button', { name: 'Accept' }).click();
  await assertNothingFromGoogle(page, seen, 'Accept on a tool page');
  // (b) the stored Accept, then a fresh load of a tool page.
  await page.goto('/tools/payment-reminder/');
  await assertNothingFromGoogle(page, seen, 'stored Accept on a tool page');
  expect(await page.evaluate(() => !!document.getElementById('gymbo-gtm'))).toBe(false);
  // (c) Accept on the home page (Google runs there), then a full load of a tool page: Google must not run.
  await page.evaluate(() => window.localStorage.clear());
  await page.goto('/');
  await banner(page).getByRole('button', { name: 'Accept' }).click();
  await expect.poll(() => seen).toContain(GTM_JS);
  seen.length = 0;
  await page.goto('/tools/invoice-generator/');
  await assertNothingFromGoogle(page, seen, 'tool page after Accept on the home page');
  expect(await page.evaluate(() => !!document.getElementById('gymbo-gtm'))).toBe(false);
});

test('Decline keeps Google out after a reload', async ({ page }) => {
  const seen = await watchGoogle(page);
  await page.goto('/');
  await banner(page).getByRole('button', { name: 'Decline' }).click();
  await page.reload();
  await expect(banner(page)).toHaveCount(0);
  await assertNothingFromGoogle(page, seen, 'reload after Decline');
});

test('an Accept stored under the old wording ("2026-12-10") is asked again and loads nothing (gm-cz1.21)', async ({ page }) => {
  // Visitors who accepted on 10 Dec were told no email or phone goes to Google. The new wording says it can,
  // so their old Accept must not carry over: the banner shows again and Google stays out until they choose.
  const seen = await watchGoogle(page);
  await page.addInitScript(() => {
    window.localStorage.setItem('gymbo-cookie-consent', JSON.stringify({ choice: 'granted', version: '2026-12-10', at: '2026-12-10T08:00:00.000Z' }));
  });
  await page.goto('/');
  await expect(banner(page)).toBeVisible();
  await assertNothingFromGoogle(page, seen, 'old-version Accept');
});

test('Cookie settings then Decline withdraws: cookies deleted, nothing loads again', async ({ page }) => {
  const seen = await watchGoogle(page);
  await page.goto('/');
  await banner(page).getByRole('button', { name: 'Accept' }).click();
  await expect.poll(() => seen).toContain(GTM_JS);
  // Stand in for the cookies Google Analytics would set.
  await page.evaluate(() => { document.cookie = '_ga=GA1.1.1; path=/'; document.cookie = '_ga_TEST=GS1.1; path=/'; });
  await page.getByTestId('cookie-settings').click();
  await Promise.all([page.waitForEvent('load'), banner(page).getByRole('button', { name: 'Decline' }).click()]);
  seen.length = 0;
  await page.reload();
  await assertNothingFromGoogle(page, seen, 'after withdrawal');
});

for (const size of [{ width: 390, height: 844 }, { width: 1440, height: 900 }]) {
  test(`banner at ${size.width}: equal buttons, clear of the hero buttons, passes axe`, async ({ page }, info) => {
    await watchGoogle(page);
    await page.setViewportSize(size);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(banner(page)).toBeVisible();
    const look = (name: string) => banner(page).getByRole('button', { name }).evaluate((el) => {
      const s = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      return [r.width, r.height, s.backgroundColor, s.color, s.borderColor, s.fontWeight, s.fontSize];
    });
    expect(await look('Accept')).toEqual(await look('Decline'));

    const top = (await banner(page).boundingBox())!.y;
    const hero = page.locator('[data-cta-location="hero"]').filter({ visible: true });
    expect(await hero.count(), 'no hero button found to measure').toBeGreaterThan(0);
    for (const cta of await hero.all()) {
      const box = (await cta.boundingBox())!;
      expect(box.y + box.height, 'the banner covers a hero button').toBeLessThanOrEqual(top);
    }
    const axe = await new AxeBuilder({ page }).include('[data-fixed-chrome="cookie-consent"]').analyze();
    expect(axe.violations).toEqual([]);
    await info.attach(`banner-${size.width}`, { body: await page.screenshot(), contentType: 'image/png' });
    if (process.env.CONSENT_SHOTS) await page.screenshot({ path: `${process.env.CONSENT_SHOTS}/banner-${size.width}-${info.project.name}.png` });
    // The room the hero gave up comes back once the visitor chooses.
    await banner(page).getByRole('button', { name: 'Decline' }).click();
    expect(await page.evaluate(() => [document.documentElement.style.getPropertyValue('--consent-h'), document.documentElement.hasAttribute('data-consent-ask')])).toEqual(['', false]);
  });
}

// pm 10 Dec: on a first visit the banner leaves the hero buttons on the first screen of short phones too.
// gy-hh1ily: that includes the App Store badge (Kaushik 10 Dec).
for (const size of [{ width: 360, height: 560 }, { width: 390, height: 664 }, { width: 412, height: 780 }]) {
  test(`short phone ${size.width}x${size.height}: hero buttons sit above the open banner, no scroll`, async ({ page }, info) => {
    await watchGoogle(page);
    await page.setViewportSize(size);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(banner(page)).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    const top = (await banner(page).boundingBox())!.y;
    const targets = page.locator('[data-testid="hero-section"]').locator('[data-cta="start-free"], [data-cta="app-store"]');
    await expect(page.locator('[data-testid="hero-section"] [data-cta="start-free"]:visible'), 'no Start free button in the hero').not.toHaveCount(0);
    await expect(page.locator('[data-testid="hero-section"] [data-cta="app-store"]:visible'), 'no App Store badge in the hero').not.toHaveCount(0);
    for (const cta of await targets.all()) {
      const box = (await cta.boundingBox())!;
      expect(box.y, 'a hero button is above the screen').toBeGreaterThanOrEqual(0);
      expect(box.y + box.height, 'the banner covers a hero button').toBeLessThanOrEqual(top);
    }
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth), 'the page scrolls sideways').toBeLessThanOrEqual(size.width);
    await info.attach(`banner-${size.width}x${size.height}`, { body: await page.screenshot(), contentType: 'image/png' });
    if (process.env.CONSENT_SHOTS) await page.screenshot({ path: `${process.env.CONSENT_SHOTS}/banner-${size.width}x${size.height}-${info.project.name}.png` });
  });
}

// WCAG 2.4.11: with the banner open, Tab never lands on a control that is wholly behind it.
for (const size of [{ width: 390, height: 844 }, { width: 1440, height: 900 }]) {
  test(`keyboard at ${size.width}: no focused control hides behind the open banner`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.setViewportSize(size);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const hidden: string[] = [];
    for (const path of ['/', '/privacy/', '/compare/gymbo-vs-wellnessz/']) {
      await page.goto(path);
      await expect(banner(page)).toBeVisible();
      for (let i = 0; i < 70; i++) {
        await page.keyboard.press('Tab');
        await page.waitForTimeout(60);
        const bad = await page.evaluate(() => {
          const el = document.activeElement as HTMLElement | null;
          const ban = document.querySelector('[data-fixed-chrome="cookie-consent"]')!;
          if (!el || el === document.body || ban.contains(el)) return null;
          return el.getBoundingClientRect().top >= ban.getBoundingClientRect().top - 1 ? (el.textContent ?? '').trim().slice(0, 40) : null;
        });
        if (bad !== null) hidden.push(`${path} ${bad}`);
      }
    }
    expect(hidden, 'FOCUS-BEHIND-BANNER').toEqual([]);
  });
}

test('GTM stays out of everything that is not a marketing page', () => {
  // Pages Functions (client workout, invoice, media) and the static auth bounce carry tokens in their
  // URLs. The signed-in app is a different repo and is not built here.
  const walk = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
  const files = [...walk('functions'), ...walk('public')].filter((f) => /\.(html|js|mjs|ts)$/.test(f));
  expect(files).toContain(join('public', 'auth', 'callback', 'index.html'));
  const hits = files.filter((f) => /googletagmanager|GTM-M9DFKW9H|GTM-5FXQ2X5P|CookieConsent/.test(readFileSync(f, 'utf8')));
  expect(hits).toEqual([]);
});

// gm-381: the 44 px box must also TAKE the tap. The sentence above overlaps its top padding, and plain inline
// text wins over a block, so the box measured 44 px while only about 26 px of it opened the link.
for (const width of [320, 375, 390, 1440]) {
  test(`privacy link takes taps over its whole 44 px at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    const link = banner(page).getByRole('link', { name: 'Read the privacy policy' });
    await expect(link).toBeVisible();
    const result = await link.evaluate((a) => {
      const r = a.getBoundingClientRect();
      const words = a.querySelector('span')!.getBoundingClientRect();
      const x = words.left + words.width / 2;
      const misses: number[] = [];
      for (let y = Math.ceil(r.top) + 1; y < r.bottom - 1; y += 2) {
        const hit = document.elementFromPoint(x, y);
        if (!hit || !a.contains(hit)) misses.push(Math.round(y - r.top));
      }
      const buttons = [...a.closest('section')!.querySelectorAll('button')].map((b) => {
        const q = b.getBoundingClientRect();
        return b.contains(document.elementFromPoint(q.left + q.width / 2, q.top + 1));
      });
      return { height: r.height, misses, buttons };
    });
    expect(result.height).toBeGreaterThanOrEqual(44);
    expect(result.misses, 'rows of the link box (px from its top) that do not open the link').toEqual([]);
    expect(result.buttons, 'the link box must not cover Accept or Decline').toEqual([true, true]);
  });
}

// gm-s3c.14.3.9.1 (Kaushik 15 Dec: test traffic out of every number). Positive control: the same Accept click
// loads both containers for a real visitor (the tests above); here three kinds of test visit press Accept and
// Google is still never called.
for (const [name, url, init] of [
  ['an automated browser (navigator.webdriver)', '/', () => {}],
  ['a ?ml_test=1 link', '/?ml_test=1', () => Object.defineProperty(navigator, 'webdriver', { get: () => false, configurable: true })],
  ['a browser with umami.disabled set', '/', () => {
    Object.defineProperty(navigator, 'webdriver', { get: () => false, configurable: true });
    window.localStorage.setItem('umami.disabled', '1');
  }],
] as const) {
  test(`AUTOMATED: ${name} presses Accept and loads nothing from Google`, async ({ page }) => {
    const seen = await watchGoogle(page);
    await page.addInitScript(init);
    await page.goto(url);
    await banner(page).getByRole('button', { name: 'Accept' }).click();
    await assertNothingFromGoogle(page, seen, `Accept from ${name}`);
  });
}
