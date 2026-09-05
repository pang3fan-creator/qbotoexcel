import { test, expect, type BrowserContext, type Page } from '@playwright/test';
import { PAGES, TIMEOUTS, ADMIN_USER, API } from '../helpers/constants';
import { signInViaAPI } from '../helpers/auth';

/**
 * Admin Pricing Management E2E Tests
 *
 * Verifies the dynamic pricing admin CRUD flow using the
 * pre-existing admin account (admin@example.com / admin123).
 */

async function fillInput(locator: import('@playwright/test').Locator, value: string) {
  await locator.fill(value);
}

function firstCard(page: import('@playwright/test').Page) {
  return page.locator('[data-slot="card"], .rounded-lg.border.bg-card').first();
}

test.describe('Admin Pricing Management', () => {
  test.describe.configure({ mode: 'serial' });

  let adminContext: BrowserContext;
  let createdPlanName: string;

  test.beforeAll(async ({ browser }) => {
    adminContext = await browser.newContext({
      viewport: { width: 1280, height: 720 },
    });
    const page = await adminContext.newPage();

    const res = await signInViaAPI(page, {
      email: ADMIN_USER.email,
      password: ADMIN_USER.password,
    });
    expect(res.ok(), `Admin sign-in failed: ${res.status()}`).toBeTruthy();
    await page.close();
  });

  test.afterAll(async () => {
    if (adminContext) {
      const page = await adminContext.newPage();
      try {
        const res = await page.request.get(API.adminPricingPlans, {
          headers: { Origin: 'http://localhost:7001' },
        });
        if (res.ok()) {
          const data = await res.json();
          for (const plan of data.plans || []) {
            const isSeed = (plan.id as string).startsWith('seed_');
            if (!isSeed) {
              await page.request.delete(
                `${API.adminPricingPlans}?id=${plan.id}&hard=true`,
                { headers: { Origin: 'http://localhost:7001' } },
              );
            }
          }
        }
      } catch {
        // Cleanup is best-effort
      }
      await page.close();
      await adminContext.close();
    }
  });

  async function adminPage(): Promise<Page> {
    return adminContext.newPage();
  }

  test('pricing list page loads with title and action buttons', async () => {
    const page = await adminPage();
    await page.goto(PAGES.adminPricing, { timeout: TIMEOUTS.navigation });

    await expect(
      page.locator('h1').filter({ hasText: /Pricing Plans|定价方案/ })
    ).toBeVisible({ timeout: TIMEOUTS.navigation });

    const createBtn = page.locator(`a[href*="/admin/pricing/new"]`);
    await expect(createBtn).toBeVisible();

    await expect(
      page.getByRole('button', { name: /Import|导入/ })
    ).toBeVisible();

    await expect(
      page.getByRole('button', { name: /Subscription|订阅/ })
    ).toBeVisible();

    await page.close();
  });

  test('tab switching between subscription and credits works', async () => {
    const page = await adminPage();
    await page.goto(PAGES.adminPricing, { timeout: TIMEOUTS.navigation });

    await expect(
      page.locator('h1').filter({ hasText: /Pricing Plans|定价方案/ })
    ).toBeVisible({ timeout: TIMEOUTS.navigation });

    const creditsTab = page.getByRole('button', { name: /Credit|积分/ });
    await expect(creditsTab).toBeVisible();
    await creditsTab.click();

    await expect(page).toHaveURL(/\/admin\/pricing/);

    const subscriptionTab = page.getByRole('button', { name: /Subscription|订阅/ });
    await subscriptionTab.click();
    await expect(page).toHaveURL(/\/admin\/pricing/);

    await page.close();
  });

  test('create plan page loads with section cards', async () => {
    const page = await adminPage();
    await page.goto(PAGES.adminPricingNew, { timeout: TIMEOUTS.navigation });

    await expect(
      page.locator('h1').filter({ hasText: /Create Plan|创建方案/ })
    ).toBeVisible({ timeout: TIMEOUTS.navigation });

    await expect(page.locator('text=/Plan Information|方案信息/').first()).toBeVisible();
    await expect(page.locator('text=/Pricing|定价/').first()).toBeVisible();
    await expect(page.locator('text=/Provider Configuration|提供商配置/').first()).toBeVisible();
    await expect(page.locator('text=/Display Settings|展示设置/').first()).toBeVisible();

    await expect(
      page.locator('a[href*="/admin/pricing"]').filter({ hasText: /Back|返回/ })
    ).toBeVisible();

    await page.close();
  });

  test('create a new pricing plan via form', async () => {
    createdPlanName = `E2E Test Plan ${Date.now()}`;
    const page = await adminPage();
    await page.goto(PAGES.adminPricingNew, { timeout: TIMEOUTS.navigation });
    await page.waitForLoadState('networkidle');

    await expect(
      page.locator('h1').filter({ hasText: /Create Plan|创建方案/ })
    ).toBeVisible({ timeout: TIMEOUTS.navigation });

    await page.getByPlaceholder('e.g. Monthly Plan').fill(createdPlanName);
    await page.getByPlaceholder('e.g. Monthly recurring subscription').fill('E2E test subscription plan');
    await page.getByPlaceholder(/month \/ lifetime/).fill('month');
    await page.locator('textarea').first().fill('- Feature A\n- Feature B\n- Feature C');

    const planInfoCard = firstCard(page);
    const zhTab = planInfoCard.locator('button').filter({ hasText: '中文' });
    await zhTab.click();
    await page.waitForTimeout(500);

    await page.getByPlaceholder('中文 name').fill(`${createdPlanName} 中文`);
    await page.getByPlaceholder('中文 description').fill('E2E 测试订阅方案');
    await page.getByPlaceholder('中文 duration label').fill('月');
    await planInfoCard.locator('textarea').fill('- 功能 A\n- 功能 B');

    const amountInput = page.locator('input[type="number"]').first();
    await amountInput.scrollIntoViewIfNeeded();
    await amountInput.fill('9.99');

    const saveBtn = page.getByRole('button', { name: /Save|保存/ });
    await saveBtn.scrollIntoViewIfNeeded();
    await saveBtn.click();

    await expect(page).toHaveURL(/\/admin\/pricing(?!\/new)/, {
      timeout: TIMEOUTS.navigation,
    });

    await page.close();
  });

  test('newly created plan appears in the list', async () => {
    const page = await adminPage();

    const res = await page.request.get(API.adminPricingPlans, {
      headers: { Origin: 'http://localhost:7001' },
    });
    const data = await res.json();

    const timestamp = createdPlanName.replace('E2E Test Plan ', '');
    const plan = (data.plans || []).find(
      (p: any) => JSON.stringify(p.i18n || {}).includes(timestamp)
    );
    expect(plan, `Plan with timestamp ${timestamp} should exist in API`).toBeTruthy();

    const enName = plan.i18n?.en?.name;
    expect(enName).toBe(createdPlanName);

    await page.goto(PAGES.adminPricing, { timeout: TIMEOUTS.navigation });
    await expect(
      page.locator('h1').filter({ hasText: /Pricing Plans|定价方案/ })
    ).toBeVisible({ timeout: TIMEOUTS.navigation });

    await expect(
      page.locator(`text=${createdPlanName}`).first()
    ).toBeVisible({ timeout: TIMEOUTS.navigation });

    await page.close();
  });

  test('edit plan page loads with existing data', async () => {
    const page = await adminPage();

    const apiRes = await page.request.get(API.adminPricingPlans, {
      headers: { Origin: 'http://localhost:7001' },
    });
    const apiData = await apiRes.json();
    const apiPlan = (apiData.plans || []).find(
      (p: any) => p.i18n?.en?.name === createdPlanName
    );
    expect(apiPlan, 'Plan should exist in API').toBeTruthy();

    await page.goto(
      `http://localhost:7001/en/admin/pricing/${apiPlan.id}`,
      { timeout: TIMEOUTS.navigation }
    );
    await page.waitForLoadState('networkidle');

    await expect(
      page.locator('h1').filter({ hasText: /Edit Plan|编辑方案/ })
    ).toBeVisible({ timeout: TIMEOUTS.navigation });

    const nameInput = page.getByPlaceholder('e.g. Monthly Plan');
    await expect(nameInput).toHaveValue(createdPlanName);

    await page.close();
  });

  test('update plan name via edit form', async () => {
    const page = await adminPage();

    const apiRes = await page.request.get(API.adminPricingPlans, {
      headers: { Origin: 'http://localhost:7001' },
    });
    const apiData = await apiRes.json();
    const plan = (apiData.plans || []).find(
      (p: any) => p.i18n?.en?.name === createdPlanName
    );
    expect(plan, 'Plan should exist').toBeTruthy();

    await page.goto(
      `http://localhost:7001/en/admin/pricing/${plan.id}`,
      { timeout: TIMEOUTS.navigation }
    );
    await page.waitForLoadState('networkidle');
    await expect(
      page.locator('h1').filter({ hasText: /Edit Plan|编辑方案/ })
    ).toBeVisible({ timeout: TIMEOUTS.navigation });

    const updatedName = `${createdPlanName} Updated`;
    await fillInput(page.getByPlaceholder('e.g. Monthly Plan'), updatedName);

    const saveBtn = page.getByRole('button', { name: /Save|保存/ });
    await saveBtn.scrollIntoViewIfNeeded();
    await saveBtn.click();

    await page.waitForTimeout(2000);

    const verifyRes = await page.request.get(API.adminPricingPlans, {
      headers: { Origin: 'http://localhost:7001' },
    });
    const verifyData = await verifyRes.json();
    const updatedPlan = (verifyData.plans || []).find(
      (p: any) => p.i18n?.en?.name === updatedName
    );
    expect(updatedPlan, `Plan name should be updated to "${updatedName}"`).toBeTruthy();

    createdPlanName = updatedName;
    await page.close();
  });

  test('toggle plan active status via switch', async () => {
    const page = await adminPage();
    await page.goto(PAGES.adminPricing, { timeout: TIMEOUTS.navigation });

    await expect(
      page.locator(`text=${createdPlanName}`).first()
    ).toBeVisible({ timeout: TIMEOUTS.navigation });

    const planRow = page.locator('tr').filter({ hasText: createdPlanName });
    const switchBtn = planRow.locator('button[role="switch"]');

    const initialState = await switchBtn.getAttribute('data-state');
    await switchBtn.click();
    await page.waitForTimeout(1000);
    const newState = await switchBtn.getAttribute('data-state');
    expect(newState).not.toBe(initialState);

    // Toggle back
    await switchBtn.click();
    await page.waitForTimeout(1000);

    await page.close();
  });

  test('soft-delete deactivates plan, then hard-delete removes it via API', async () => {
    const page = await adminPage();
    await page.goto(PAGES.adminPricing, { timeout: TIMEOUTS.navigation });

    await expect(
      page.locator(`text=${createdPlanName}`).first()
    ).toBeVisible({ timeout: TIMEOUTS.navigation });

    page.on('dialog', (dialog) => dialog.accept());

    const planRow = page.locator('tr').filter({ hasText: createdPlanName });
    const actionsCell = planRow.locator('td').last();
    const deleteBtn = actionsCell.locator('button').last();
    await deleteBtn.click();

    await page.waitForTimeout(2000);

    const switchBtn = planRow.locator('button[role="switch"]');
    await expect(switchBtn).toHaveAttribute('data-state', 'unchecked');

    // Hard-delete via API
    const plansRes = await page.request.get(API.adminPricingPlans, {
      headers: { Origin: 'http://localhost:7001' },
    });
    const plansData = await plansRes.json();
    const testPlan = plansData.plans.find(
      (p: any) => p.i18n?.en?.name === createdPlanName
    );

    if (testPlan) {
      const delRes = await page.request.delete(
        `${API.adminPricingPlans}?id=${testPlan.id}&hard=true`,
        { headers: { Origin: 'http://localhost:7001' } }
      );
      expect(delRes.ok()).toBeTruthy();
    }

    await page.reload();
    await page.waitForTimeout(1000);
    await expect(
      page.locator(`text=${createdPlanName}`)
    ).toHaveCount(0, { timeout: TIMEOUTS.navigation });

    await page.close();
  });

  test('import from static config via API', async () => {
    const page = await adminPage();

    const res = await page.request.post(API.adminPricingImport, {
      headers: { Origin: 'http://localhost:7001' },
    });

    expect(res.ok(), `Import failed: ${res.status()}`).toBeTruthy();
    const data = await res.json();
    expect(data.imported).toBeGreaterThanOrEqual(0);

    await page.close();
  });

  test('provider configuration section shows correct fields', async () => {
    const page = await adminPage();
    await page.goto(PAGES.adminPricingNew, { timeout: TIMEOUTS.navigation });
    await page.waitForLoadState('networkidle');

    await expect(
      page.locator('h1').filter({ hasText: /Create Plan|创建方案/ })
    ).toBeVisible({ timeout: TIMEOUTS.navigation });

    await expect(
      page.locator('text=/Stripe Price ID/').first()
    ).toBeVisible();

    // Switch provider to WeChat via shadcn Select
    const selectTrigger = page.locator('[data-slot="select-trigger"]').first();
    await selectTrigger.scrollIntoViewIfNeeded();
    await selectTrigger.click();
    const wechatOption = page.locator('[role="option"]').filter({ hasText: 'Wechat' });
    if (await wechatOption.isVisible()) {
      await wechatOption.click();
    }

    await page.waitForTimeout(500);

    await expect(
      page.locator('text=/No additional|无需额外/').first()
    ).toBeVisible();

    await page.close();
  });

  test('i18n tabs switch between languages', async () => {
    const page = await adminPage();
    await page.goto(PAGES.adminPricingNew, { timeout: TIMEOUTS.navigation });
    await page.waitForLoadState('networkidle');

    await expect(
      page.locator('h1').filter({ hasText: /Create Plan|创建方案/ })
    ).toBeVisible({ timeout: TIMEOUTS.navigation });

    await expect(
      page.locator('button').filter({ hasText: /English/ })
    ).toBeVisible();

    const zhTab = page.locator('button').filter({ hasText: '中文' });
    await expect(zhTab).toBeVisible();

    const planInfoCard = firstCard(page);
    await fillInput(planInfoCard.locator('input').nth(0), 'English Name');

    await zhTab.click();
    await page.waitForTimeout(500);

    await expect(planInfoCard.locator('input').nth(0)).toHaveValue('');

    await fillInput(planInfoCard.locator('input').nth(0), '中文名称');

    const enTab = page.locator('button').filter({ hasText: /English/ });
    await enTab.click();
    await page.waitForTimeout(500);

    await expect(planInfoCard.locator('input').nth(0)).toHaveValue('English Name');

    await page.close();
  });

  test('non-admin user cannot access pricing admin page', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    const response = await page.goto(PAGES.adminPricing, {
      timeout: TIMEOUTS.navigation,
    });

    const url = page.url();
    const status = response?.status();
    expect(
      url.includes('/signin') || status === 403
    ).toBeTruthy();

    await context.close();
  });

  test('non-admin cannot access pricing plans API', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    const res = await page.request.get(API.adminPricingPlans, {
      headers: { Origin: 'http://localhost:7001' },
    });

    expect([401, 403]).toContain(res.status());

    await context.close();
  });
});
