import { test, expect } from '@playwright/test';

test('login and purchase iPhone X', async ({ page }) => {
    // Navigate to the login page
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

    // Verify we're on the login page
    await expect(page).toHaveTitle('LoginPage Practise | Rahul Shetty Academy');

    // Fill in login credentials
    await page.locator('#username').fill('rahulshettyacademy');
    await page.locator('#password').fill('learning');

    // Select user radio button (if needed)
    await page.locator('.radiotextsty').first().click();

    // Click on Sign In button
    await page.locator('#signInBtn').click();

    // Verify successful login by checking URL
    await expect(page).toHaveURL('https://rahulshettyacademy.com/angularpractice/shop');

    // Wait for products to load and find iPhone X
    const products = page.locator('.card-title');
    await products.first().waitFor();

    // Find and click Add button for iPhone X
    const titles = await products.allTextContents();
    const iPhoneIndex = titles.findIndex(title => title.includes('iphone'));
    await page.locator('.card-footer button').nth(iPhoneIndex).click();

    // Click on Checkout button
    await page.locator('a.nav-link.btn.btn-primary').click();

    // Verify iPhone X is in the cart
    const cartProduct = page.locator('h4.media-heading');
    await expect(cartProduct).toContainText('iphone');

    // Verify cart total
    const totalAmount = page.locator('td.text-right h3');
    await expect(totalAmount).toBeVisible();

    // Click Checkout button
    await page.locator('.btn-success').click();

    // Fill delivery location
    await page.locator('.form-control').fill('India');

    // Accept terms
    await page.locator('.checkbox label').click();

    // Click Purchase button
    await page.locator('input[value="Purchase"]').click();

    // Verify success message
    const alert = page.locator('.alert-success');
    await expect(alert).toContainText('Success');
});