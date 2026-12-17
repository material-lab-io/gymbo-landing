import { test, expect } from '@playwright/test';

/**
 * Smoke + Wave 3 acceptance [F] for getgymbo.com.
 * Runs on both the `desktop` and `mobile` (Pixel 5) projects (see playwright.config.ts).
 * Covers: page renders / no JS errors, nav + hero, pricing, waitlist CTA, footer,
 * plus the current static product imagery and no layout break.
 * There is no theme toggle and no second palette (gy-uesmd, founder ruling 2026-08-12).
 * The HOME page is one black since Damini's 26 Nov round 2 (gy-sk86p2.3); the other pages stay light.
 */

const IGNORE = [
  'analytics.getgymbo.com',
  'fonts.googleapis.com',
  'fonts.gstatic.com',
  'favicon',
  'og-image',
  'Failed to load resource',
  'net::ERR',
];

test('page renders with no JS errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('console', (msg) => {
    if (msg.type() !== 'error') return;
    const text = msg.text();
    if (IGNORE.some((s) => text.includes(s))) return;
    errors.push(`console: ${text}`);
  });

  await page.goto('/');
  await expect(page).toHaveTitle(/gymbo/i);
  await page.waitForTimeout(800);
  expect(errors, errors.join('\n')).toEqual([]);
});

test('nav and hero render with the headline', async ({ page }) => {
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Main navigation' });
  await expect(nav).toBeVisible();
  await expect(nav.getByRole('link', { name: 'Log in', exact: true })).toBeVisible();
  // gm-cz1.22: on phones the nav Start free waits until the hero's has scrolled away; on wider screens it is there from the start.
  if ((page.viewportSize()?.width ?? 1440) >= 600) await expect(nav.getByRole('link', { name: 'Start free', exact: true })).toBeVisible();
  else await expect(page.locator('[data-testid="hero-section"] a[data-cta="start-free"]')).toBeVisible();

  // gy-w7x93: this used to pin the words "fitness business" / "from your phone".
  // Hero copy is content-owned and was rewritten by the claim-truth pass
  // (gm-muo, ac308f4), so the assertion went red the first time CI ever ran this
  // file — and a test pinned to superseded copy defends the old wording (rule 15).
  // Wording facts are gated by copy-facts.spec.ts. What THIS test can honestly
  // pin is structure: exactly one h1, on screen, carrying a real sentence.
  const h1 = page.locator('h1');
  await expect(h1).toHaveCount(1);
  // gy-sk86p2.2: the hero sets the h1 in two halves either side of the phone, so the h1 box itself has no height: its halves are what a reader sees.
  // gm-cz1.22 (gm-cz1.20): the visible GYMBO word joined the h1 ahead of the two halves; all three are on screen.
  for (const half of await h1.locator('.gh-tl > span').all()) await expect(half).toBeVisible();
  await expect(h1.locator('.gh-tl > span')).toHaveCount(2);
  await expect(h1.locator('.gh-big')).toBeVisible();
  const headline = ((await h1.textContent()) ?? '').trim();
  expect(headline.length, 'the hero h1 must carry a real headline, not an empty or stub node').toBeGreaterThan(20);
});

// gy-dyu6r.9: the source/dist gate checks exact asset identity; these browser
// assertions prove that all three user-visible slots render the contract.
test('hero and all six gallery screens render approved photoreal device assets', async ({ page }) => {
  await page.goto('/');
  // gy-sk86p2.2: the hero is the approved GYMBO photo with the app playing in the phone (the three-panel art is retired).
  const hero = page.getByTestId('hero-section').locator('.gh-photo img');
  await expect(hero).toBeVisible();
  await expect(hero).toHaveAttribute('src', /\/hero\/photo\.webp/);
  expect(await hero.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);

  const gallery = page.getByTestId('gallery-section').getByTestId('gallery-device-art');
  await expect(gallery).toHaveCount(6);
  for (let index = 0; index < 6; index += 1) {
    const frame = gallery.nth(index);
    await frame.scrollIntoViewIfNeeded();
    await expect(frame.locator('img').last()).toHaveAttribute('src', /iphone-frame-single\.png/);
    await expect.poll(() => frame.locator('img').first().evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);

    const geometry = await frame.evaluate((element) => {
      const aperture = element.querySelector<HTMLElement>('[data-testid="gallery-screen-aperture"]');
      const screen = aperture?.querySelector<HTMLImageElement>('img');
      if (!aperture || !screen) throw new Error('gallery aperture contract missing');
      const style = getComputedStyle(aperture);
      const apertureBox = aperture.getBoundingClientRect();
      const screenBox = screen.getBoundingClientRect();
      return {
        radiusX: Number.parseFloat(style.borderTopLeftRadius.split(' ')[0]),
        radiusY: Number.parseFloat(style.borderTopLeftRadius.split(' ')[1] || style.borderTopLeftRadius),
        expectedRadius: apertureBox.width * 0.1656,
        aperture: { left: apertureBox.left, top: apertureBox.top, right: apertureBox.right, bottom: apertureBox.bottom },
        screen: { left: screenBox.left, top: screenBox.top, right: screenBox.right, bottom: screenBox.bottom },
      };
    });
    expect(Math.abs(geometry.radiusX - geometry.expectedRadius)).toBeLessThan(1);
    expect(Math.abs(geometry.radiusY - geometry.expectedRadius)).toBeLessThan(1);
    expect(geometry.screen.left).toBeGreaterThanOrEqual(geometry.aperture.left - 0.5);
    expect(geometry.screen.top).toBeGreaterThanOrEqual(geometry.aperture.top - 0.5);
    expect(geometry.screen.right).toBeLessThanOrEqual(geometry.aperture.right + 0.5);
    expect(geometry.screen.bottom).toBeLessThanOrEqual(geometry.aperture.bottom + 0.5);
  }
});

// Card art since pm ruling 2 + 13:4xZ on gy-sk86p2.3 (web_designer): the phone only, no headline or caption in the image. Cards 2 and 4
// are dark iOS captures in the photoreal frame; cards 1 (punch-a-class clip) and 3 (branded statement) are demos cropped to the phone.
// gy-v9pwo.4: log-payment's demo (retired claim burned in) stays pulled.
const CROPPED = [['brand', 'branded-statement']] as const;
// gm-1jc.4 (Damini 3 Dec): cards 1 and 2 are her own footage.
const CLIPS = [['revenue', 'clip-punch'], ['organized', 'clip-clients']] as const;
test('every card has phone-only art: two real clips that play, one cropped demo, one framed capture', async ({ page }) => {
  await page.goto('/');
  for (const [id, slug] of [['workouts', 'card-builder']]) {
    const art = page.getByTestId(`pillar-band-${id}`).getByTestId('gallery-device-art');
    await art.scrollIntoViewIfNeeded();
    await expect(art).toHaveCount(1);
    await expect(art.locator('img').first()).toHaveAttribute('src', `/screens/gallery/${slug}.png`);
    await expect.poll(() => art.locator('img').first().evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
  }
  await expect(page.getByTestId('pillar-demo')).toHaveCount(3);
  for (const [id, clip] of CLIPS) {
    const frame = page.getByTestId(`pillar-clip-${id}`);
    await frame.scrollIntoViewIfNeeded(); // the <video> mounts once its card is on screen
    const video = frame.locator('video');
    await expect(video.locator('source')).toHaveAttribute('src', `/clips/${clip}-dark.mp4`);
    await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime), { timeout: 10000 }).toBeGreaterThan(0.05);
  }
  await expect(page.locator('[src*="/demos/log-payment"]')).toHaveCount(0);
  for (const [id, demo] of CROPPED) {
    const crop = page.getByTestId(`pillar-art-crop-${id}`);
    await crop.scrollIntoViewIfNeeded();
    const video = crop.locator('video');
    await expect(video.locator('source')).toHaveAttribute('src', `/demos/${demo}-dark.mp4`);
    const playback = await video.evaluate((v: HTMLVideoElement) => ({ muted: v.muted, loop: v.loop, playsInline: v.playsInline, autoplay: v.autoplay, preload: v.preload }));
    expect(playback).toEqual({ muted: true, loop: true, playsInline: true, autoplay: true, preload: 'metadata' });
    await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime), { timeout: 10000 }).toBeGreaterThan(0.05);
    // in the 1080 x 1920 scene the burned-in title ends at y 258 and the caption starts at y 1712: neither may be inside the box
    const seen = await crop.evaluate((box) => {
      const b = box.getBoundingClientRect(), s = box.querySelector('video')!.getBoundingClientRect(), k = s.width / 1080;
      return { top: (b.top - s.top) / k, bottom: (b.bottom - s.top) / k };
    });
    expect(seen.top, demo).toBeGreaterThanOrEqual(258);
    expect(seen.bottom, demo).toBeLessThanOrEqual(1712);
  }
});

// gm-cz1.12: load() on a mounting autoplay video aborts its own clip request, which console-check fails on.
test('card demos start once: no video.load() restarts their download', async ({ page }) => {
  await page.addInitScript(() => {
    const w = window as unknown as { demoLoads: string[] };
    w.demoLoads = [];
    const load = HTMLMediaElement.prototype.load;
    HTMLMediaElement.prototype.load = function () {
      if (this.closest('[data-testid="pillar-demo"]')) w.demoLoads.push(this.querySelector('source')?.getAttribute('src') ?? '');
      return load.call(this);
    };
  });
  await page.goto('/');
  const demos = page.getByTestId('pillar-demo');
  await expect(demos).toHaveCount(3);
  for (let i = 0; i < 3; i += 1) {
    await demos.nth(i).scrollIntoViewIfNeeded();
    await expect.poll(() => demos.nth(i).locator('video').evaluate((v: HTMLVideoElement) => v.currentTime), { timeout: 10000 }).toBeGreaterThan(0.05);
  }
  expect(await page.evaluate(() => (window as unknown as { demoLoads: string[] }).demoLoads)).toEqual([]);
});

test('reduced motion renders the cropped card demos as posters without autoplay', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByTestId('pillar-demo').locator('video')).toHaveCount(0);
  // gy-sk86p2.2: the hero keeps its <video> element but never plays it: it holds the poster.
  const heroClip = page.getByTestId('hero-section').locator('video');
  await expect(heroClip).toHaveAttribute('poster', '/hero/screen-poster.jpg');
  await expect.poll(() => heroClip.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  const posters = page.getByTestId('pillar-demo-poster');
  await expect(posters).toHaveCount(3);
  const want = [...CLIPS.map(([, c]) => `/clips/${c}-dark.png`), ...CROPPED.map(([, d]) => `/demos/${d}-dark.png`)];
  for (let i = 0; i < want.length; i += 1) await expect(posters.nth(i)).toHaveAttribute('src', want[i]);
  await expect(page.locator('#why [data-testid="gallery-device-art"]')).toHaveCount(1);
});

test('a pre-seeded theme localStorage value is ignored — there is no theme switch (gy-uesmd)', async ({ page }) => {
  // Regression for the founder-visible bug: gy-31moh removed the theme
  // toggle but left the no-flash script + dark palette in place, so anyone
  // with a stale gymbo-theme='dark' from before the toggle was removed got
  // stuck on a dark site with no way to escape it. Both are now deleted
  // outright — getgymbo.com never reads gymbo-theme and never sets
  // data-theme, so a pre-seeded 'dark' value must have zero effect.
  await page.addInitScript(() => localStorage.setItem('gymbo-theme', 'light'));
  await page.goto('/');
  const html = page.locator('html');
  await expect(html).not.toHaveAttribute('data-theme', /.+/);
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(15, 15, 15)'); // the home page's one black (gy-sk86p2.3)
});

// ── Damini round 2 (gy-sk86p2.3, 26 Nov) ─────────────────────────────────────

// Every painted background on the page is dark. A surface counts as light when it is opaque enough to be seen and its luminance is high,
// and it is bigger than a button (the yellow CTAs, the dots and the numerals are accents, not sections).
const lightSections = (page: import('@playwright/test').Page) =>
  page.evaluate(() => {
    const bad: string[] = [];
    for (const el of Array.from(document.querySelectorAll<HTMLElement>('body, body *'))) {
      const m = getComputedStyle(el).backgroundColor.match(/rgba?\(([\d.]+), ([\d.]+), ([\d.]+)(?:, ([\d.]+))?\)/);
      if (!m || Number(m[4] ?? 1) < 0.5) continue;
      const lum = (0.2126 * Number(m[1]) + 0.7152 * Number(m[2]) + 0.0722 * Number(m[3])) / 255;
      const r = el.getBoundingClientRect();
      if (lum > 0.35 && r.width * r.height > 40_000) bad.push(`${el.tagName}.${el.getAttribute('data-testid') ?? ''} ${m[0]}`);
    }
    return bad;
  });

test('round 2: the whole home page is black, with no light section and no features heading', async ({ page }) => {
  await page.goto('/');
  expect(await lightSections(page)).toEqual([]);
  await expect(page.getByText('What your training business runs on.')).toHaveCount(0);
  // control: the detector sees a light section when there is one
  await page.evaluate(() => { (document.querySelector('#faq') as HTMLElement).style.background = '#fafaf7'; });
  expect((await lightSections(page)).join()).toContain('SECTION');
});

test('round 2: four numbered cards in her order, drawn on the dark art, and no ticker', async ({ page }) => {
  await page.goto('/');
  const why = page.locator('#why');
  await expect(why.getByRole('heading', { level: 2 })).toHaveText([
    'Track your revenue', 'All your clients in one place', 'Statements and a profile card', 'Build and track workouts',
  ]);
  await expect(why.locator('[data-testid^="pillar-numeral-"]')).toHaveText(['1', '2', '3', '4']);
  for (const id of ['revenue', 'organized', 'brand', 'workouts']) {
    // gy-0ho2lx: a card is drawn on the colour its art was composed on (src/figure-surface.ts), or the figure shows as a box.
    await expect(why.getByTestId(`pillar-${id}`)).toHaveCSS('background-color', 'rgb(10, 10, 10)');
  }
  await expect(page.locator('.marquee-track, [aria-label="Brand touchpoints"]')).toHaveCount(0);
});

test('round 2: the closing line is one line on iPad and desktop', async ({ page }) => {
  for (const width of [768, 820, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const lines = await page.getByTestId('closing-heading').evaluate((el) => {
      const r = el.getBoundingClientRect();
      return { lines: Math.round(r.height / parseFloat(getComputedStyle(el).lineHeight)), fits: el.scrollWidth <= el.clientWidth + 1 && r.right <= innerWidth };
    });
    expect(lines, `closing line at ${width}`).toEqual({ lines: 1, fits: true });
  }
});

test('round 2: no horizontal scroll, and every control is at least 44 px', async ({ page }) => {
  for (const width of [375, 390, 820, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `overflow at ${width}`).toBeLessThanOrEqual(0);
    const small = await page.evaluate(() =>
      Array.from(document.querySelectorAll<HTMLElement>('a[href], button, summary'))
        .filter((el) => !el.classList.contains('sr-only') && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden')
        .map((el) => ({ name: (el.getAttribute('aria-label') ?? el.textContent ?? '').trim().slice(0, 40), r: el.getBoundingClientRect() }))
        .filter(({ r }) => r.width > 1 && (r.width < 43.5 || r.height < 43.5))
        .map(({ name, r }) => `${name} ${Math.round(r.width)}x${Math.round(r.height)}`),
    );
    expect(small, `targets under 44 px at ${width}`).toEqual([]);
  }
});

// R2-E (gy-sk86p2.4): the whole phone, the line and both buttons are on the first screen, under the nav, on iPhone, iPad and laptop.
test.describe('gm-cz1.21/.23/.24: first visit, banner OPEN', () => {
  // Every other smoke case starts with a stored choice, so the banner is shut. A first-time visitor sees it open.
  test.use({ storageState: { cookies: [], origins: [] } });

  test('every banner control is at least 44 px tall and wide at 320 and 375', async ({ page }) => {
    for (const width of [320, 375]) {
      await page.setViewportSize({ width, height: 700 });
      await page.goto('/');
      const banner = page.getByRole('region', { name: 'Cookie choice' });
      await expect(banner).toBeVisible();
      const sizes = await banner.locator('a[href], button').evaluateAll((els) =>
        els.map((el) => { const r = el.getBoundingClientRect(); return { name: (el.textContent ?? '').trim(), w: Math.round(r.width), h: Math.round(r.height) }; }),
      );
      expect(sizes.map((s) => s.name), `banner controls at ${width}`).toEqual(['Read the privacy policy', 'Accept', 'Decline']);
      expect(sizes.filter((s) => s.w < 44 || s.h < 44).map((s) => `${s.name} ${s.w}x${s.h}`), `banner targets under 44 px at ${width}`).toEqual([]);
    }
  });

  // gm-cz1.24: in portrait >= 600 the App Store badge ran under the open banner (live 11 Dec: 600x900 badge 770-814, banner top 792).
  test('the hero App Store badge ends above the open banner on portrait tablets', async ({ page }) => {
    for (const [width, height] of [[600, 900], [600, 960], [700, 900], [768, 1024]]) {
      await page.setViewportSize({ width, height });
      await page.goto('/');
      const banner = page.getByRole('region', { name: 'Cookie choice' });
      await expect(banner).toBeVisible();
      const r = await page.evaluate(() => {
        const b = document.querySelector('[data-fixed-chrome="cookie-consent"]') as HTMLElement;
        const badge = document.querySelector('.gh-plat a') as HTMLElement;
        return { bannerTop: b.getBoundingClientRect().top, badgeBottom: badge.getBoundingClientRect().bottom };
      });
      expect(r.badgeBottom, `${width}x${height}: badge bottom vs banner top ${r.bannerTop}`).toBeLessThanOrEqual(r.bannerTop);
    }
  });

  // gm-cz1.23: the keyboard ring wraps the link's words, not its 44 px tap box, so it never crosses the sentence above.
  for (const width of [375, 1440]) test(`the privacy link focus ring is on its words, clear of the line above, at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    const link = page.getByRole('region', { name: 'Cookie choice' }).getByRole('link', { name: 'Read the privacy policy' });
    await link.focus();
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Tab');
    await expect(link).toBeFocused();
    const r = await link.evaluate((a) => {
      const span = a.querySelector('span') as HTMLElement;
      const cs = getComputedStyle(span);
      const ringTop = span.getBoundingClientRect().top - (parseFloat(cs.outlineOffset) || 0) - (parseFloat(cs.outlineWidth) || 0);
      const p = a.closest('p') as HTMLElement;
      const text = [...p.childNodes].find((n) => n.nodeType === 3 && (n.textContent ?? '').trim().length > 20) as Text;
      const range = document.createRange();
      range.selectNodeContents(text);
      const lineAboveBottom = Math.max(...[...range.getClientRects()].map((r) => r.bottom));
      return { boxOutline: getComputedStyle(a).outlineStyle, wordsOutline: cs.outlineStyle, wordsH: span.getBoundingClientRect().height, boxH: a.getBoundingClientRect().height, ringTop, lineAboveBottom };
    });
    // The ring's top edge clears the sentence above (live before: 3.6 px inside it).
    expect(r.ringTop, `ring top ${r.ringTop} vs line above ${r.lineAboveBottom}`).toBeGreaterThanOrEqual(r.lineAboveBottom);
    expect(r.boxOutline, 'no ring on the tap box').toBe('none');
    expect(r.wordsOutline, 'ring on the words').toBe('solid');
    expect(r.wordsH, 'words are one line, well under the 44 px box').toBeLessThan(24);
    expect(r.boxH).toBeGreaterThanOrEqual(44);
  });
});

// gm-cz1.27: on buyer pages the first Start free sits under the H1 on SHORT phones (< 600 wide, <= 600 tall), so the open consent banner
// never covers it (on #416's preview 4 of 8 pages had it partly or wholly under the banner at 320x568, trainer-crm 56 px).
// Taller phones (375x667, 390x844) and 600+ keep it under the dek, as live (pm + designer 16:04Z).
test.describe('gm-cz1.27: buyer pages, banner OPEN', () => {
  test.use({ storageState: { cookies: [], origins: [] } });
  const BUYER = ['pricing', 'session-pack-tracker', 'fee-reminders', 'gym-fees-app', 'attendance-app-for-trainers', 'client-management-app-for-trainers'];
  const read = (page: import('@playwright/test').Page) => page.evaluate(() => {
    const banner = document.querySelector('[data-fixed-chrome="cookie-consent"]') as HTMLElement;
    const shown = [...document.querySelectorAll('a[data-cta-position="article-top"]')].filter((a) => (a as HTMLElement).offsetParent !== null) as HTMLElement[];
    const dek = document.querySelector('article h1 ~ p') as HTMLElement | null;
    const r = shown[0]?.getBoundingClientRect();
    return { count: shown.length, bannerTop: banner.getBoundingClientRect().top, ctaTop: r?.top ?? -1, ctaBottom: r?.bottom ?? -1, dekTop: dek ? dek.getBoundingClientRect().top : -1 };
  });
  for (const [width, height] of [[320, 568], [375, 553]]) {
    test(`at ${width}x${height} the first Start free is above the dek and the open banner, on every buyer page`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      const misses: string[] = [];
      for (const slug of BUYER) {
        await page.goto(`/${slug}/`);
        await expect(page.getByRole('region', { name: 'Cookie choice' })).toBeVisible();
        const r = await read(page);
        if (r.count !== 1 || r.ctaBottom > r.bannerTop || r.ctaTop > r.dekTop) misses.push(`${slug}: ${JSON.stringify(r)}`);
      }
      expect(misses).toEqual([]);
    });
  }
  for (const [width, height] of [[375, 667], [390, 844], [1440, 900]]) {
    test(`at ${width}x${height} the first Start free stays under the dek, as live, on every buyer page`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      const misses: string[] = [];
      for (const slug of BUYER) {
        await page.goto(`/${slug}/`);
        const r = await read(page);
        if (r.count !== 1 || !(r.ctaTop > r.dekTop)) misses.push(`${slug}: ${JSON.stringify(r)}`);
      }
      expect(misses).toEqual([]);
    });
  }
  test('at 1440 the hidden copy is not focusable', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/client-management-app-for-trainers/');
    // Tab from the H1 area: the first article-top link reached must be the visible one.
    const hiddenFocusable = await page.evaluate(() => [...document.querySelectorAll('a[data-cta-position="article-top"]')].some((a) => {
      (a as HTMLElement).focus();
      return document.activeElement === a && (a as HTMLElement).offsetParent === null;
    }));
    expect(hiddenFocusable).toBe(false);
  });
});

test('round 2: the hero phone is never cut and both buttons are on the first screen', async ({ page }) => {
  for (const [width, height] of [[390, 844], [768, 1024], [820, 1180], [1024, 1366], [1024, 768], [1180, 820], [1366, 1024], [1280, 720], [1440, 900]]) {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    const r = await page.evaluate((width) => {
      const box = (s: string) => document.querySelector(s)!.getBoundingClientRect();
      const nav = box('nav[aria-label="Main navigation"]'), phone = box('video.gh-scr'), line = box('.gh-body');
      const buttons = Array.from(document.querySelectorAll('.gh-dock > a, .gh-plat a'), (a) => a.getBoundingClientRect());
      return {
        phone: phone.height > 100 && phone.top >= nav.bottom - 0.5 && phone.bottom <= innerHeight + 0.5 && phone.left >= -0.5 && phone.right <= innerWidth + 0.5,
        line: line.top >= nav.bottom - 0.5 && line.bottom <= innerHeight + 0.5,
        buttons: buttons.length === 2 && buttons.every((b) => b.bottom <= innerHeight + 0.5 && b.right <= innerWidth + 0.5),
      };
    }, width);
    expect(r, `first screen at ${width}x${height}`).toEqual({ phone: true, line: true, buttons: true });
  }
});

test('round 2: the footer links back to Material Lab', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('footer').getByRole('link', { name: 'Made by Material Lab' })).toHaveAttribute('href', 'https://www.materiallab.io/');
});

test('retired demo-frame badges are absent', async ({ page }) => {
  await page.goto('/');
  // gy-jaooz: "travel-aware" / "AI navigate" badges were removed from the pillar
  // demo artwork; the not-yet-shipped items now live as normal bullets with a
  // "coming soon" tag after the sentence.
  // scoped to the pillars: the hero small print and the iPhone FAQ say "coming soon" about the iPhone app, on purpose (gy-1vd9qy.10.4)
  const why = page.locator('#why');
  await why.scrollIntoViewIfNeeded();
  await expect(page.locator('[data-coming-soon]')).toHaveCount(0);
  await expect(why.getByText(/travel-aware/i)).toHaveCount(0);
  await expect(why.getByText('coming soon')).toHaveCount(0);
});

test('pricing shows the Free and Pro plans and their numbers (option A, no trial)', async ({ page }) => {
  await page.goto('/');
  const pricing = page.locator('#pricing');
  await pricing.scrollIntoViewIfNeeded();
  await expect(pricing.getByRole('heading', { name: 'Free', exact: true })).toBeVisible();
  await expect(pricing.getByRole('heading', { name: 'Pro', exact: true })).toBeVisible();
  // the old Monthly / Annual / Quarterly cards are gone
  for (const gone of ['Monthly', 'Annual', 'Quarterly']) await expect(pricing.getByRole('heading', { name: gone, exact: true })).toHaveCount(0);
  for (const amount of ['₹0', '₹399']) await expect(pricing.getByText(amount, { exact: true })).toBeVisible();
  await expect(pricing.getByText(/₹2,999 a year/)).toBeVisible();
  await expect(pricing.getByText('Pro is paid on the web with Razorpay, or on iPhone through the App Store.')).toBeVisible();
  await expect(pricing.getByText(/trial/i)).toHaveCount(0);
  await expect(pricing.locator('a[data-cta="start-free"]')).toHaveCount(2);
});

test('gallery dots make every product screen reachable, with no "1 of 6" counter', async ({ page }) => {
  await page.goto('/');
  const gallery = page.getByRole('region', { name: 'See Gymbo in action gallery' });
  await gallery.scrollIntoViewIfNeeded();
  const dots = page.getByTestId('gallery-dot');
  await expect(dots).toHaveCount(6);
  await expect(page.getByText(/\b\d of 6\b/).filter({ visible: true })).toHaveCount(0);
  await expect(dots.nth(0)).toHaveAttribute('aria-current', 'true');
  const pageY = await page.evaluate(() => scrollY);
  for (const index of [3, 5, 0]) {
    await dots.nth(index).click();
    await expect(gallery.locator(`[data-gallery-index="${index}"]`)).toBeInViewport({ ratio: 0.9 });
    // the strip's own scroll event must not move the current dot off the one just pressed
    await page.waitForTimeout(300);
    await expect(dots.nth(index)).toHaveAttribute('aria-current', 'true');
    await expect(page.locator('[data-testid="gallery-dot"][aria-current="true"]')).toHaveCount(1);
  }
  await expect(gallery.getByText('Build and assign workouts', { exact: true })).toHaveCount(1);
  expect(Math.abs((await page.evaluate(() => scrollY)) - pageY), 'a dot moves the strip, not the page').toBeLessThan(80);
});

test('the closing CTA section offers Start free and the founder, and carries no form', async ({ page }) => {
  await page.goto('/');
  const cta = page.locator('#cta');
  await cta.scrollIntoViewIfNeeded();
  await expect(cta).toBeVisible();
  await expect(cta.getByRole('link', { name: 'Start free', exact: true })).toBeVisible();
  await expect(cta.getByText(/talk to the founder/i)).toBeVisible();
  await expect(cta.locator('form')).toHaveCount(0);
});

test('footer present, and no web-app references remain', async ({ page }) => {
  await page.goto('/');
  const footer = page.locator('footer');
  await footer.scrollIntoViewIfNeeded();
  await expect(footer.getByText(/2026 Material Lab/i)).toBeVisible();
  await expect(page.locator('a[href="https://app.getgymbo.com"]')).toHaveCount(0);
});

// gm-cwq: one App Store badge at the page end. The closing section keeps it; the footer has none.
test('page end shows one App Store badge: closing section yes, footer no', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#cta [data-cta="app-store"]')).toHaveCount(1);
  await expect(page.locator('footer [data-cta="app-store"]')).toHaveCount(0);
});

// gy-sk86p2.3 (Damini round 2): "we use Merryweather only for the numbers". Replaces the older rule that the h1 and headings were serif.
test('Merriweather is used for the card numerals only; the hero and every heading are sans', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[data-testid^="pillar-numeral-"]')).toHaveCount(4);
  await expect(page.getByTestId('hero-section').locator('.gh-body')).toHaveCount(1);
  const serif = await page.evaluate(() =>
    Array.from(document.querySelectorAll<HTMLElement>('body *'))
      .filter((el) => el.getClientRects().length > 0 && Array.from(el.childNodes).some((n) => n.nodeType === 3 && n.textContent!.trim()))
      .filter((el) => /^"?Merriweather/i.test(getComputedStyle(el).fontFamily))
      .map((el) => (el.textContent ?? '').trim()),
  );
  expect(serif).toEqual(['1', '2', '3', '4']);
});

/**
 * gy-e9h9y — THE WHATSAPP PRIMARY MUST BE A REAL LINK, NOT A FAKE ONE.
 *
 * 🔴 WHY THIS ASSERTS THE TAG NAME. Every other CTA assertion in this file
 * checks a LABEL. A <button onClick={window.open}> wearing the same amber
 * styling and the same words passes all of them, while breaking cmd/middle-click
 * "open in new tab", right-click "copy link address", and screen-reader
 * announcement — silently, because nothing visible changes.
 *
 * 🔴 AND WHY IT ADDRESSES data-cta, NOT a[href*="wa.me"]. The first version of
 * this test used the href selector and PASSED against a deliberately seeded fake
 * link, because `.first()` matched a DIFFERENT, still-real anchor further down
 * the page (the footer contact link). It was asserting "some wa.me anchor
 * exists" — true both before and after the defect. A control must fire on the
 * specific element under test, or it is measuring something else and reporting
 * it as the thing you asked about.
 *
 * It deliberately does not assert CTA wording: copy PRs #104/#121 are open and
 * this shape composes with whichever lands.
 */
test('the hero Start free is a real anchor with a full hit target, and no WhatsApp sits beside it (gm-1jc.3)', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[data-cta="whatsapp"][data-cta-location="hero"]')).toHaveCount(0);

  // Start free is the primary: a real link into the app sign-up, never a text link, with a full hit target.
  const start = page.locator('a[data-cta="start-free"][data-cta-position="hero"]');
  await expect(start).toHaveCount(1);
  expect(await start.evaluate((el) => el.tagName)).toBe('A');
  await expect(start).toHaveAttribute('href', 'https://app.getgymbo.com/signup?src=landing');
  const box = await start.boundingBox();
  expect(box, 'Start free must render a real box, not inline text').not.toBeNull();
  expect(box!.height, 'Start free must keep a full-size hit target').toBeGreaterThanOrEqual(44);
});

// gm-krg: the page's own utm tags cross to sign-up only when source + medium + campaign are one complete row of the Gymbo
// acquisition-source registry (v7 AC2; /ig's instagram/social/bio crosses as organic_social, pm option B). Anything else, a raw name or a paid tag the registry has no row for yet, leaves the link as
// it was: the resolved source only. Each case is a fresh page in this context's session, so first touch is that visit.
test('gm-krg: Start free forwards a complete registry row from the page URL, and nothing raw', async ({ browser }) => {
  const cases: Array<[string, Record<string, string>]> = [
    ['/?utm_source=directory&utm_medium=listing&utm_campaign=capterra', { src: 'landing', utm_source: 'directory', utm_medium: 'listing', utm_campaign: 'capterra' }],
    ['/?utm_source=instagram&utm_medium=organic_social&utm_campaign=bio', { src: 'landing', utm_source: 'instagram', utm_medium: 'organic_social', utm_campaign: 'bio' }],
    ['/?utm_source=damini-rathi&utm_medium=organic_social&utm_campaign=bio', { src: 'landing', utm_source: 'unknown' }],
    ['/?utm_source=google&utm_medium=cpc&utm_campaign=x', { src: 'landing', utm_source: 'google' }],
    ['/?utm_source=instagram&utm_medium=social&utm_campaign=bio', { src: 'landing', utm_source: 'instagram', utm_medium: 'organic_social', utm_campaign: 'bio' }],
    ['/?utm_source=linkedin&utm_medium=organic_social&utm_campaign=founder_post', { src: 'landing', utm_source: 'linkedin', utm_medium: 'organic_social', utm_campaign: 'founder_post' }],
    ['/?utm_source=google&utm_medium=cpc&utm_campaign=brand', { src: 'landing', utm_source: 'google', utm_medium: 'cpc', utm_campaign: 'brand' }],
    ['/?utm_source=google&utm_medium=cpc&utm_campaign=nonbrand', { src: 'landing', utm_source: 'google', utm_medium: 'cpc', utm_campaign: 'nonbrand' }],
    ['/?utm_source=chatgpt.com', { src: 'landing', utm_source: 'chatgpt', utm_medium: 'ai_answer' }],
    ['/', { src: 'landing', utm_source: 'unknown' }],
  ];
  for (const [path, want] of cases) {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto(path);
    const start = page.locator('a[data-cta="start-free"][data-cta-position="hero"]');
    await expect(start).toHaveAttribute('href', 'https://app.getgymbo.com/signup?src=landing');
    await page.evaluate(() => document.addEventListener('click', (e) => e.preventDefault()));
    await start.click();
    const href = (await start.getAttribute('href'))!;
    expect(Object.fromEntries(new URL(href).searchParams), path).toEqual(want);
    expect(href, path).not.toContain('damini');
    await context.close();
  }
});

// gm-cz1.28: every page entry classifies the arrival, not only home. Before, an inner-page landing sent a bare
// /signup?src=landing (no source at all), so ChatGPT and search visits that land on the answering page read as nothing.
// The chatgpt/google-referrer and no-signal cases fail on a build where only src/main.tsx captures; the cpc row passes
// either way (it is read from the URL) and is here because the bead asks for it.
test('gm-cz1.28: an inner-page landing carries its source to sign-up', async ({ browser }) => {
  const cases: Array<[string, string | undefined, Record<string, string>]> = [
    ['/client-management-app-for-trainers/?utm_source=google&utm_medium=cpc&utm_campaign=brand', undefined, { src: 'landing', utm_source: 'google', utm_medium: 'cpc', utm_campaign: 'brand' }],
    ['/tools/session-punch-card/', 'https://chatgpt.com/', { src: 'landing', utm_source: 'chatgpt', utm_medium: 'ai_answer' }],
    ['/client-management-app-for-trainers/?utm_source=chatgpt.com', undefined, { src: 'landing', utm_source: 'chatgpt', utm_medium: 'ai_answer' }],
    ['/pricing/', 'https://www.google.co.in/', { src: 'landing', utm_source: 'google' }],
    ['/session-pack-tracker/', undefined, { src: 'landing', utm_source: 'unknown' }],
  ];
  for (const [path, referer, want] of cases) {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto(path, referer ? { referer } : undefined);
    const start = page.locator('a[data-cta="start-free"][data-cta-position="article"]');
    await expect(start).toHaveCount(1);
    await expect(start).toHaveAttribute('href', 'https://app.getgymbo.com/signup?src=landing');
    await page.evaluate(() => document.addEventListener('click', (e) => e.preventDefault()));
    await start.dispatchEvent('click');
    expect(Object.fromEntries(new URL((await start.getAttribute('href'))!).searchParams), `${path} ref=${referer}`).toEqual(want);
    await context.close();
  }
});

// gm-1jc.3: "Talk to the founder" is one plain text link in the closing block, still a tracked wa.me link.
test('the closing WhatsApp is a tracked text link, not a button', async ({ page, context }) => {
  await context.route(/wa\.me|whatsapp\.com/i, (r) => r.abort());
  await page.addInitScript(() => { (window as any).__t = []; (window as any).umami = { track: (n: string, d: unknown) => (window as any).__t.push([n, d]) }; });
  await page.goto('/');
  const link = page.locator('[data-cta="whatsapp"][data-cta-location="cta-section"]');
  await expect(link).toHaveCount(1);
  await expect(link).toHaveText('Talk to the founder');
  await expect(link).toHaveAttribute('href', /wa\.me/);
  await expect(link).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await link.scrollIntoViewIfNeeded();
  await link.click();
  expect(await page.evaluate(() => (window as any).__t)).toContainEqual(['whatsapp_cta_click', { location: 'cta-section' }]);
});
