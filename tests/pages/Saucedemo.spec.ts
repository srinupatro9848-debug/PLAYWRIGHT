import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CheckoutPage } from '../pages/CheckoutPage';
 
test('saucedemo - login with standard_user', async ({ page }) => {
  const loginPage = new LoginPage(page);  // object creation and contructor will be called and page will be passed to constructor and assigned to private page variable
  const productsPage = new ProductsPage(page);
  const checkoutPage = new CheckoutPage(page);
 
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
 
  await productsPage.verifyPage();
  await productsPage.sortLowToHigh();
  await productsPage.addSecondProductToCart();
  await productsPage.goToCart();
 
  await checkoutPage.startCheckout();
  await checkoutPage.fillDetails('Sandesh', 'G', '07304');
  await checkoutPage.finishOrder();
});