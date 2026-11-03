import { test, expect } from '@playwright/test';
test.describe('E-Commerce E2E Tests', () => {
   // 1️⃣ Runs ONLY ONCE before all tests
   test.beforeAll(async () => {
       console.log('Create test data');
   });
   // 2️⃣ Runs BEFORE EVERY test
   test.beforeEach(async ({ page }) => {
       console.log('Open application and login');
       await page.goto('https://www.saucedemo.com');
       await page.locator('#user-name').fill('standard_user');
       await page.locator('#password').fill('secret_sauce');
       await page.locator('#login-button').click();
   });
   // Test 1
   test('Search product', async ({ page }) => {
       console.log('Search product');
       await expect(
           page.locator('.inventory_list')
       ).toBeVisible();
   });
   // Test 2
   test('Add product to cart', async ({ page }) => {
       console.log('Add product to cart');
       await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]')
           .click();
       await expect(
           page.locator('.shopping_cart_badge')
       ).toHaveText('1');
   });
   // 3️⃣ Runs AFTER EVERY test
   test.afterEach(async ({page}) => {
       console.log('Test completed - cleanup');
   });


   test.afterAll( async()=>{



console.log('all tests are completed');



   })
})
//    BEFORE ALL

//     ↓

// Create test data

//     ↓

// ─────────────────────────────

// BEFORE EACH

//     ↓

// Login

//     ↓

// Search product

//     ↓

// AFTER EACH

//     ↓

// Cleanup

// ─────────────────────────────

// BEFORE EACH

//     ↓

// Login

//     ↓

// Add product to cart

//     ↓

// AFTER EACH

//     ↓

// Cleanup

// ─────────────────────────────

// AFTER ALL

//     ↓

// Final cleanup
 