import { test as base, expect } from '@mobilewright/test';
import type { Screen } from 'mobilewright';
import { byId, USERS } from './helpers';

type Fixtures = {
  /** The app, freshly launched with cleared data. */
  freshApp: Screen;
};

export const test = base.extend<Fixtures>({
  freshApp: async ({ app, device, screen }, use) => {
    await app.clearData();
    await device.launchApp(app.bundleId);
    await expect(byId(screen, 'productRV')).toBeVisible({ timeout: 30_000 });
    await use(screen);
  },
});

export { expect };

export async function openLogin(screen: Screen) {
  await byId(screen, 'menuIV').tap();
  await screen.getByText('Log In').tap();
  await expect(byId(screen, 'loginBtn')).toBeVisible();
}

export async function login(screen: Screen, user: { username: string; password: string }) {
  await openLogin(screen);
  await byId(screen, 'nameET').fill(user.username);
  await byId(screen, 'passwordET').fill(user.password);
  await byId(screen, 'loginBtn').tap();
}

export { USERS };
