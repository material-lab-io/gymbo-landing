import { test, expect } from '@playwright/test';

/**
 * gy-1vd9qy.10.4 / .11.1 (pm scope add 22 Nov): every Start free link on the home page fires Umami "signup_cta_click" with { position },
 * goes to the app sign-up with ?src=landing and the launch utm tuple, and carries data-cta-position. waitlist_cta_click is untouched. The 8 home CTAs are banner (gm-dy8),
 * nav, hero, pricing-free, pricing-pro, pricing-pro-yearly, final and footer-bar (the phone bar, gm-1jc.3). Below 48em the nav, hero,
 * gallery and final ones are hidden: the phone bar carries them.
 */
const SIGNUP = 'https://app.getgymbo.com/signup?src=landing&utm_source=getgymbo&utm_medium=website&utm_campaign=launch_dec26';
const SITE = { src: 'landing', utm_source: 'getgymbo', utm_medium: 'website', utm_campaign: 'launch_dec26' };
const PHONE_HIDDEN = ['nav', 'hero', 'gallery', 'final'];
const POSITIONS = ['banner', 'nav', 'hero', 'pricing-free', 'pricing-pro', 'pricing-pro-yearly', 'final', 'footer-bar'];
const onThisScreen = (position: string, width: number) => (width < 768 ? !PHONE_HIDDEN.includes(position) : position !== 'footer-bar');

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    (window as any).__tracked = [];
    (window as any).umami = { track: (name: string, data: unknown) => (window as any).__tracked.push({ name, data }) };
  });
  // the click must not leave the page under test
  await page.route('https://app.getgymbo.com/**', (route) => route.fulfill({ status: 200, contentType: 'text/html', body: '<title>app</title>' }));
});

test('the home page has exactly the 8 Start free CTAs, each with its position and the sign-up URL', async ({ page }) => {
  await page.goto('/');
  const found = await page.$$eval('a[data-cta="start-free"]', (as) => as.map((a) => [a.getAttribute('data-cta-position'), a.getAttribute('href')]));
  expect(found.map((f) => f[0]).sort()).toEqual([...POSITIONS].sort());
  for (const [, href] of found) expect(href).toBe(SIGNUP);
});

for (const position of POSITIONS) {
  test(`clicking the ${position} Start free fires signup_cta_click { position: "${position}" } and no waitlist event`, async ({ page, viewport }) => {
    test.skip(!onThisScreen(position, viewport!.width), 'not shown at this width');
    await page.goto('/');
    const cta = page.locator(`a[data-cta="start-free"][data-cta-position="${position}"]`);
    await cta.scrollIntoViewIfNeeded();
    // keep the page (and its tracked list): the click handler has already run by the time this document-level listener cancels the navigation
    await page.evaluate(() => document.addEventListener('click', (e) => e.preventDefault()));
    await cta.click();
    const tracked = await page.evaluate(() => (window as any).__tracked);
    expect(tracked).toContainEqual({ name: 'signup_cta_click', data: { position } });
    expect(tracked.filter((e: { name: string }) => e.name === 'waitlist_cta_click')).toEqual([]);
  });
}

test('NEGATIVE CONTROL: without umami the click is a plain navigation and nothing throws', async ({ page }) => {
  await page.addInitScript(() => { delete (window as any).umami; });
  await page.goto('/');
  await page.locator('a[data-cta="start-free"][data-cta-position="pricing-free"]').click();
  await expect(page).toHaveURL(/app\.getgymbo\.com\/signup/);
});

/**
 * gm-1jc.3: using a Start free link forwards the visit's channel (src/lib/signupHref.mjs); the site tuple when it has none. The rendered
 * href stays SIGNUP (asserted above); it is rewritten when the link is used. Each test is a fresh context, so first touch is this visit.
 */
async function paramsAfterClick(page: import('@playwright/test').Page, path: string) {
  await page.goto(path);
  const cta = page.locator('a[data-cta="start-free"][data-cta-position="pricing-free"]');
  await page.evaluate(() => document.addEventListener('click', (e) => e.preventDefault()));
  await cta.click();
  return Object.fromEntries(new URL((await cta.getAttribute('href'))!).searchParams);
}

test('R2: an Instagram arrival (/ig target) forwards its own tuple to sign-up', async ({ page }) => {
  expect(await paramsAfterClick(page, '/?utm_source=instagram&utm_medium=social&utm_campaign=bio')).toEqual({ src: 'landing', utm_source: 'instagram', utm_medium: 'social', utm_campaign: 'bio' });
});

test('R2: a visit with no tag forwards the site tuple', async ({ page }) => {
  expect(await paramsAfterClick(page, '/')).toEqual(SITE);
});

test('R2: a referral arrival (/r/ target) forwards referral but never the code', async ({ page }) => {
  expect(await paramsAfterClick(page, '/?utm_source=referral&utm_medium=referral&utm_campaign=priya-jan')).toEqual({ src: 'landing', utm_source: 'referral', utm_medium: 'referral' });
});
