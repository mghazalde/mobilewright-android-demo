import { test, expect, login, openLogin, USERS } from './fixtures';
import { byId } from './helpers';

test.describe('Login', () => {
  test('TC03 valid credentials log the user in', async ({ freshApp: screen }) => {
    await login(screen, USERS.valid);
    await expect(byId(screen, 'productRV')).toBeVisible();
    await byId(screen, 'menuIV').tap();
    await expect(screen.getByText('Log Out')).toBeVisible();
  });

  test('TC04 empty username shows an error', async ({ freshApp: screen }) => {
    await openLogin(screen);
    await byId(screen, 'loginBtn').tap();
    await expect(screen.getByText('Username is required')).toBeVisible();
  });

  test('TC05 empty password shows an error', async ({ freshApp: screen }) => {
    await openLogin(screen);
    await byId(screen, 'nameET').fill(USERS.valid.username);
    await byId(screen, 'loginBtn').tap();
    await expect(screen.getByText('Enter Password')).toBeVisible();
  });

  test('TC06 locked out user cannot log in', async ({ freshApp: screen }) => {
    await login(screen, USERS.lockedOut);
    await expect(screen.getByText('Sorry this user has been locked out.')).toBeVisible();
  });
});
