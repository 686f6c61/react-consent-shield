import { expect, test } from '@playwright/test';

test('rejects optional cookies and remembers that choice without calling external services', async ({ page }) => {
  const pageErrors: Error[] = [];
  const outbound: string[] = [];
  page.on('pageerror', error => pageErrors.push(error));
  page.on('request', request => {
    const url = new URL(request.url());
    if (url.protocol.startsWith('http') && !request.isNavigationRequest() && url.origin !== new URL(page.url()).origin) {
      outbound.push(url.hostname);
    }
  });

  await page.goto('/');
  await expect(page).toHaveTitle('React Consent Shield Demo');
  await page.getByRole('button', { name: /^Reject All \(/i }).click();
  const status = page.locator('#consent-status');
  const analytics = status.getByRole('row', { name: /Analytics/ });
  await expect(analytics).toContainText('Rejected');
  await page.reload();
  await expect(status.locator('.demo-consent-header')).toContainText('Yes');
  await expect(analytics).toContainText('Rejected');
  expect(outbound).toEqual([]);
  expect(pageErrors).toEqual([]);
});

test('keeps content and code examples inside a narrow viewport', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'react-consent-shield' })).toBeVisible();
  await expect(page.locator('#geo-detection')).toContainText('Manual');
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 844 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});
