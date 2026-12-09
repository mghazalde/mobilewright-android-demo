import { defineConfig } from 'mobilewright';

export default defineConfig({
  platform: 'android',
  bundleId: 'com.saucelabs.mydemoapp.android',
  deviceType: 'emulator',
  // The APK is downloaded by `npm run fetch-apk`; it is not stored in this repo.
  installApps: './apps/my-demo-app.apk',
  timeout: 90_000,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }], ['junit', { outputFile: 'reports/junit.xml' }]],
  use: {
    animations: 'off',
    screenshot: 'only-on-failure',
    installTimeout: 180_000,
    appLaunchTimeout: 60_000,
    actionTimeout: 15_000,
  },
  expect: { timeout: 15_000 },
});
