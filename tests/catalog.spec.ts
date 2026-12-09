import { test, expect } from './fixtures';
import { byId } from './helpers';

test.describe('Catalog', () => {
  test('TC01 catalog lists products', async ({ freshApp: screen }) => {
    await expect(byId(screen, 'productRV')).toBeVisible();
    await expect(screen.getByText('Sauce Labs Backpack').first()).toBeVisible();
  });

  test('TC02 product detail opens from catalog', async ({ freshApp: screen }) => {
    await byId(screen, 'productIV').first().tap();
    await expect(byId(screen, 'productTV')).toHaveText('Sauce Labs Backpack');
    await expect(byId(screen, 'cartBt')).toBeVisible();
  });
});
