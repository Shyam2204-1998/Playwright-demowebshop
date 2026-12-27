import {test} from '../fixtures/fixtures.js';
import{} from '../hooks/hooks.js'
// Guest Checkout
test('guest@regression', async ({page,searchPage,cartPage,checkoutPage,orderConfirmationPage}) => {

  const productName = '14.1-inch Laptop';

  await searchPage.openProduct(productName);

  await page.locator('input[id^="add-to-cart-button-"]').first().click();

  await cartPage.openCart();

  await cartPage.proceedToCheckout();

  await page.getByText('Checkout as Guest').click();

  await checkoutPage.opc_checkout_billing('shyam','kumar','shyam.kumar@example.com','ABC Corp','United States','California','Los Angeles','123 Main St','Apt 4B','90210','555-1234','555-5678');

  await orderConfirmationPage.verifyOrderSuccessMessage();

});


// Registered User Checkout
test('register@regression', async ({page,homePage,loginPage,searchPage,cartPage,checkoutPage,orderConfirmationPage}) => {

  const productName = '14.1-inch Laptop';

  await homePage.login_navigation();

  await loginPage.login('abcqa@xyz.com','Test@123' );

  await homePage.search(productName);

  await searchPage.openProduct(productName);

  await page.locator('input[id^="add-to-cart-button-"]').first().click();

  await cartPage.openCart();

  await cartPage.proceedToCheckout();

  await checkoutPage.opc_checkout_billing_saved();

  await orderConfirmationPage.verifyOrderSuccessMessage();

});
