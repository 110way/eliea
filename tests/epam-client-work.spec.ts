import { test, expect } from '@playwright/test';

test.describe('EPAM Client Work navigation', () => {
  test('navigates from Services to Client Work page', async ({ page }) => {
    await page.goto('https://www.epam.com/');

    await page.getByRole('link', { name: 'Services' }).click();
    await page.waitForURL(/\/services$/);

    await page.getByRole('link', { name: 'Explore Our Client Work' }).click();
    await page.waitForURL(/\/services\/client-work/);

    await expect(page.getByRole('heading', { name: 'Client Work' })).toBeVisible();
    await expect(page.getByText('Client Work', { exact: false })).toBeVisible();
  });
});