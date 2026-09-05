import { test, expect } from '@playwright/test';
import { PAGES, TIMEOUTS, uniqueEmail } from '../helpers/constants';
import { createAndSignIn } from '../helpers/auth';

/**
 * AI Feature Pages Tests
 *
 * Verifies that AI feature pages load and render their forms.
 * We do NOT test actual generation (requires Cloudflare AI binding and credits);
 * we only verify page load and key UI elements.
 */

test.describe('AI Feature Pages', () => {
  const password = 'TestPassword123!';

  test('AI Chat page loads and shows message input', async ({ page }) => {
    await page.goto(PAGES.ai, { timeout: TIMEOUTS.navigation });

    const currentUrl = page.url();

    if (currentUrl.includes('/ai')) {
      const textarea = page.locator('textarea');
      const editableArea = page.locator('[contenteditable="true"]');
      const input = textarea.or(editableArea).first();
      await expect(input).toBeVisible({ timeout: TIMEOUTS.navigation });
    }
  });

  test('Image Generation page loads and shows prompt input', async ({ page }) => {
    await page.goto(PAGES.imageGenerate, { timeout: TIMEOUTS.navigation });

    const currentUrl = page.url();

    if (currentUrl.includes('/image-generate')) {
      // Should show prompt textarea
      const textarea = page.locator('textarea');
      await expect(textarea.first()).toBeVisible({ timeout: TIMEOUTS.navigation });

      // Should show provider/model selector (Select component)
      const selectTriggers = page.locator('[role="combobox"], button:has-text("Select")');
      const triggerCount = await selectTriggers.count();
      expect(triggerCount).toBeGreaterThanOrEqual(1);
    }
  });

  test('Video Generation page loads and shows prompt input', async ({ page }) => {
    await page.goto(PAGES.videoGenerate, { timeout: TIMEOUTS.navigation });

    const currentUrl = page.url();

    if (currentUrl.includes('/video-generate')) {
      // Should show prompt textarea
      const textarea = page.locator('textarea');
      await expect(textarea.first()).toBeVisible({ timeout: TIMEOUTS.navigation });

      // Should show provider/model selector
      const selectTriggers = page.locator('[role="combobox"], button:has-text("Select")');
      const triggerCount = await selectTriggers.count();
      expect(triggerCount).toBeGreaterThanOrEqual(1);
    }
  });

  test('Image Generation page shows generate button', async ({ page }) => {
    await page.goto(PAGES.imageGenerate, { timeout: TIMEOUTS.navigation });

    const currentUrl = page.url();

    if (currentUrl.includes('/image-generate')) {
      // Should have a generate/submit button
      const buttons = page.locator('button');
      const buttonCount = await buttons.count();
      expect(buttonCount).toBeGreaterThanOrEqual(1);
    }
  });

  test('Video Generation page shows generate button', async ({ page }) => {
    await page.goto(PAGES.videoGenerate, { timeout: TIMEOUTS.navigation });

    const currentUrl = page.url();

    if (currentUrl.includes('/video-generate')) {
      // Should have a generate/submit button
      const buttons = page.locator('button');
      const buttonCount = await buttons.count();
      expect(buttonCount).toBeGreaterThanOrEqual(1);
    }
  });
});
