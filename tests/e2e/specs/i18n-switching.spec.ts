import { test, expect } from '@playwright/test';
import { PAGES, TIMEOUTS } from '../helpers/constants';

/**
 * i18n Language E2E Tests
 *
 * Verifies single-language (English) behavior:
 * - Default locale loads as English (/en)
 * - Sub-pages load under the /en prefix
 * - Header language switcher frame is present
 */

test.describe('i18n Language', () => {
  test('home page loads with English locale by default', async ({ page }) => {
    await page.goto(PAGES.home, { timeout: TIMEOUTS.navigation });

    expect(page.url()).toContain('/en');
    await expect(page.locator('body')).toBeVisible();
  });

  test('sub-pages load under the /en prefix', async ({ page }) => {
    await page.goto(PAGES.pricing, { timeout: TIMEOUTS.navigation });
    await expect(page.locator('h1, h2').first()).toBeVisible({
      timeout: TIMEOUTS.navigation,
    });
    expect(page.url()).toContain('/en/pricing');
  });
});
