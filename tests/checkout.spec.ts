import { test, expect } from './fixtures';
import { byId, fillAndClose, SHIPPING, PAYMENT, USERS } from './helpers';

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
    await fillAndClose(screen, 'nameET', USERS.valid.username);
    await fillAndClose(screen, 'passwordET', USERS.valid.password);
    await byId(screen, 'loginBtn').tap();

    // Shipping address
    await fillAndClose(screen, 'fullNameET', SHIPPING.fullName);
    await fillAndClose(screen, 'address1ET', SHIPPING.address1);
    await fillAndClose(screen, 'cityET', SHIPPING.city);
    await fillAndClose(screen, 'zipET', SHIPPING.zip);
    await fillAndClose(screen, 'countryET', SHIPPING.country);
    await screen.swipe('up');
    await byId(screen, 'paymentBtn').tap();

    // Payment
    await fillAndClose(screen, 'nameET', PAYMENT.name);
    await fillAndClose(screen, 'cardNumberET', PAYMENT.card);
    await fillAndClose(screen, 'expirationDateET', PAYMENT.expiry);
    await fillAndClose(screen, 'securityCodeET', PAYMENT.cvv);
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
