import { test, expect } from '@playwright/test';

test('basic test', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const title = await page.title();
    expect(title).toContain('LoginPage');
});