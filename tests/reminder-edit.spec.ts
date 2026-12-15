import { test, expect } from '@playwright/test';

/**
 * gm-rskm.2: the payment reminder message can be edited by the trainer. After an edit, changing a field or the
 * situation must not overwrite it; "Reset to template" (shown only after an edit) rebuilds it from the current
 * fields; Copy uses exactly what is in the box. On origin/main the box is readOnly, so the first fill() fails.
 */
test('reminder: own edit survives field changes, Reset rebuilds, Copy sends the edit', async ({ page, context, browserName }) => {
  if (browserName === 'chromium') await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/tools/payment-reminder/');
  const box = page.locator('#reminder-text');
  const reset = page.getByRole('button', { name: 'Reset to template' });

  // untouched: the template follows the fields and there is no Reset
  await page.locator('#rem-client').fill('Aman');
  await expect(box).toHaveValue(/^Hi Aman,/);
  await expect(reset).toHaveCount(0);

  // the trainer types their own message
  await box.fill('Hello from me, please pay this week.');
  await expect(box).toHaveValue('Hello from me, please pay this week.');
  await expect(reset).toBeVisible();

  // changing the client name and the situation leaves it alone
  await page.locator('#rem-client').fill('Riya');
  await page.getByText('Overdue', { exact: true }).click();
  await expect(box).toHaveValue('Hello from me, please pay this week.');

  // Copy uses what is in the box
  await page.getByRole('button', { name: 'Copy message' }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('Hello from me, please pay this week.');

  // Reset rebuilds from the current fields and hides itself
  const rb = await reset.boundingBox();
  expect(rb!.height).toBeGreaterThanOrEqual(44);
  await reset.click();
  await expect(box).toHaveValue(/^Hi Riya,/);
  await expect(reset).toHaveCount(0);
});
