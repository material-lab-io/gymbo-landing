import { test, expect, type Page } from '@playwright/test';

/**
 * gm-c9g.10.1 / gm-c9g.10.2: every line on the punch card stays inside the card while a trainer TYPES,
 * key by key. A fill() sets the whole value at once and hid the bug qa found (FitText lost its fit on the
 * next keystroke, so a typed long name ran off the card and the saved PNG). The card is cut to fit with
 * an ellipsis, never squeezed (no textLength).
 *
 * NEG: the same measure on the raw text (no cut) must overflow for the long name, so the test cannot pass
 * on a name that was never too long.
 */
const PAGE = '/tools/session-punch-card/';
const LONG = 'Venkatanarasimharaju Subramanian Iyer';
const STUDIO = 'Riya Fitness and Wellness Studio Koramangala Bengaluru';

async function lines(page: Page) {
  return page.evaluate(() => {
    const svg = document.querySelector('#punch-card') as SVGSVGElement;
    const W = svg.viewBox.baseVal.width;
    return [...svg.querySelectorAll('text[data-fit-src]')].map((t) => {
      const el = t as SVGTextElement;
      const b = el.getBBox();
      return { text: el.textContent || '', src: el.getAttribute('data-fit-src') || '', right: b.x + b.width, W, squeezed: el.hasAttribute('textLength') };
    });
  });
}

async function rawWidth(page: Page, text: string) {
  return page.evaluate((t) => {
    const name = [...document.querySelectorAll('#punch-card text[data-fit-src]')][1] as SVGTextElement;
    const probe = name.cloneNode(false) as SVGTextElement;
    probe.textContent = t;
    name.parentNode!.appendChild(probe);
    const b = probe.getBBox();
    probe.remove();
    return b.x + b.width;
  }, text);
}

test('a long client and studio name typed key by key stay inside the card, cut not squeezed', async ({ page }) => {
  await page.goto(PAGE);
  await page.locator('#pc-trainer').pressSequentially(STUDIO, { delay: 5 });
  const client = page.locator('#pc-client');
  for (let i = 0; i < LONG.length; i += 4) {
    await client.pressSequentially(LONG.slice(i, i + 4), { delay: 5 });
    await expect.poll(async () => (await lines(page)).every((l) => l.right <= l.W && !l.squeezed), { timeout: 2000 }).toBe(true);
  }
  const name = (await lines(page))[1];
  expect(name.src).toBe(LONG);
  expect(name.text.endsWith('…')).toBe(true);
  expect(LONG.startsWith(name.text.slice(0, -1).trimEnd())).toBe(true);
  // NEG: uncut, the same name would run off the card.
  expect(await rawWidth(page, LONG)).toBeGreaterThan(name.W);

  // Deleting back to a short name shows it whole again.
  await client.press('End');
  for (let i = 0; i < LONG.length - 'Venkat'.length; i++) await client.press('Backspace');
  await expect.poll(async () => (await lines(page))[1].text).toBe('Venkat');
});
