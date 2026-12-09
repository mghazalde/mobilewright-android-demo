import { test, expect } from './fixtures';
import { byId, SHIPPING, PAYMENT, USERS } from './helpers';

test.describe('Cart and checkout', () => {
  test('TC07 add a product to the cart', async ({ freshApp: screen }) => {
    await byId(screen, 'productIV').first().tap();
    await byId(screen, 'cartBt').tap();
    await byId(screen, 'cartRL').tap();
    await expect(screen.getByText('My Cart')).toBeVisible();
    await expect(screen.getByText('Sauce Labs Backpack')).toBeVisible();
  });

  test('TC08 checkout end to end (test data only)', async ({ freshApp: screen }) => {
    // Cart
    await byId(screen, 'productIV').first().tap();
    await byId(screen, 'cartBt').tap();
    await byId(screen, 'cartRL').tap();
    await byId(screen, 'cartBt').tap(); // Proceed to checkout

    // Login (checkout requires a user)
    await byId(screen, 'nameET').fill(USERS.valid.username);
    await byId(screen, 'passwordET').fill(USERS.valid.password);
    await byId(screen, 'loginBtn').tap();

    // Shipping address
    await byId(screen, 'fullNameET').fill(SHIPPING.fullName);
    await byId(screen, 'address1ET').fill(SHIPPING.address1);
    await byId(screen, 'cityET').scrollIntoViewIfNeeded();
    await byId(screen, 'cityET').fill(SHIPPING.city);
    await byId(screen, 'zipET').scrollIntoViewIfNeeded();
    await byId(screen, 'zipET').fill(SHIPPING.zip);
    await byId(screen, 'countryET').fill(SHIPPING.country);
    await screen.swipe('up');
    await byId(screen, 'paymentBtn').tap();

    // Payment
    await byId(screen, 'nameET').fill(PAYMENT.name);
    await byId(screen, 'cardNumberET').fill(PAYMENT.card);
    await byId(screen, 'expirationDateET').fill(PAYMENT.expiry);
    await byId(screen, 'securityCodeET').fill(PAYMENT.cvv);
    await screen.swipe('up');
    await byId(screen, 'paymentBtn').tap();

    // Review and place order
    await screen.swipe('up');
    await screen.getByText('Place Order').tap();
    await expect(screen.getByText('Checkout Complete')).toBeVisible();
    await screen.getByText('Continue Shopping').tap();
    await expect(byId(screen, 'productRV')).toBeVisible();
  });
});
