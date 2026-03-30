import { test, expect } from '@playwright/test';

test.describe('Rich Protocol: Core Funnel & Logic', () => {

  test('Disclaimer Gate: Redirection & Persistence', async ({ page }) => {
    // 1. Visit home page (should show disclaimer)
    await page.goto('/home');
    await expect(page).toHaveURL(/\//); // Should redirect to disclaimer if not accepted
    
    // 2. Accept disclaimer
    const acceptBtn = page.getByRole('button', { name: /AUTHORIZE & ENTER/i });
    await expect(acceptBtn).toBeVisible();
    await acceptBtn.click();

    // 3. Verify redirection to home
    await page.waitForTimeout(600); // Wait for transition
    await expect(page).toHaveURL(/\/home/);

    // 4. Verify system status bar
    await expect(page.locator('text=SYS_ACTIVE')).toBeVisible();
    await expect(page.locator('text=SESSION_UPTIME')).toBeVisible();
  });

  test('Trading System: Risk Management Accuracy', async ({ page }) => {
    // 1. Bypass disclaimer via localStorage
    await page.addInitScript(() => {
      window.localStorage.setItem('rp_disclaimer_accepted', 'true');
    });

    await page.goto('/trading');
    
    // 2. Input test data
    // Assuming labels match the UI
    await page.getByPlaceholder(/10,000/i).fill('10000');
    await page.getByPlaceholder(/1%/i).fill('1');
    await page.getByPlaceholder(/50,000/i).fill('50000');
    await page.getByPlaceholder(/48,000/i).fill('48000');

    // 3. Verify Math: (10000 * 0.01) / (50000 - 48000) = 100 / 2000 = 0.05
    const result = page.locator('text=0.0500');
    await expect(result).toBeVisible();
  });

  test('System Navigation Integrity', async ({ page }) => {
    await page.addInitScript(() => {
      window.localStorage.setItem('rp_disclaimer_accepted', 'true');
    });

    const systems = ['TRADING', 'CRYPTO', 'AFFILIATE'];
    
    for (const sys of systems) {
      await page.goto('/home');
      await page.getByRole('link', { name: sys }).first().click();
      await expect(page).toHaveURL(new RegExp(sys.toLowerCase()));
    }
  });

});
