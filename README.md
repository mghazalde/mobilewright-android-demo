# Mobilewright Android demo

[![Mobilewright Android tests](https://github.com/mghazalde/mobilewright-android-demo/actions/workflows/mobilewright.yml/badge.svg)](https://github.com/mghazalde/mobilewright-android-demo/actions/workflows/mobilewright.yml)

Mobile UI test automation with [Mobilewright](https://mobilewright.dev) (a Playwright-style TypeScript API for mobile apps) against the **Sauce Labs My Demo App** on Android. The tests run on an Android emulator in GitHub Actions on every push.

Author: Mohamed Ghazal, Senior QA / Test Automation Lead.

## What is tested

The app under test is the Sauce Labs *My Demo App* (a small shopping app made for test practice). It is a black-box test: the APK is downloaded at setup time and no app source is needed.

| ID | Test | What it checks | File |
| --- | --- | --- | --- |
| TC01 | catalog lists products | App launches and the catalog shows products | `tests/catalog.spec.ts` |
| TC02 | product detail opens from catalog | Opening a product shows its detail page | `tests/catalog.spec.ts` |
| TC03 | valid credentials log the user in | Valid user can log in | `tests/login.spec.ts` |
| TC04 | empty username shows an error | "Username is required" is shown | `tests/login.spec.ts` |
| TC05 | empty password shows an error | "Enter Password" is shown | `tests/login.spec.ts` |
| TC06 | locked out user cannot log in | "Sorry this user has been locked out." is shown | `tests/login.spec.ts` |
| TC07 | add a product to the cart | Added product appears in the cart | `tests/checkout.spec.ts` |
| TC08 | checkout end to end | Cart, login, shipping, payment, review, place order, "Checkout Complete" | `tests/checkout.spec.ts` |

All credentials, addresses and card numbers are the public test data of the demo app. Nothing real is used.

## Project layout

```
tests/fixtures.ts   freshApp fixture: clears app data and launches the app before each test
tests/helpers.ts    resource id locator, test data, keyboard-safe fill helper
tests/*.spec.ts     the test cases
scripts/            fetch-apk.sh downloads the pinned demo app APK
mobilewright.config.ts
.github/workflows/  GitHub Actions workflow
```

## Run it locally

Prerequisites: Node.js 22.12+, Android SDK with an emulator (or a USB device with debugging on), `adb` on the PATH.

```bash
# 1. Install dependencies
npm ci

# 2. Start an Android emulator (or connect a device) and check it is visible
adb devices

# 3. Download the demo app (pinned version 2.3.0) and install it
npm run fetch-apk
adb install apps/my-demo-app.apk

# 4. Check the setup, then run all tests
npm run doctor
npm test

# HTML report
npm run test:html && npm run report
```

## CI

`.github/workflows/mobilewright.yml` starts an API 33 x86_64 emulator on `ubuntu-latest` (KVM enabled), fetches and installs the APK, runs `npm test`, and uploads the report as an artifact. Linux is enough for Android. Running on iOS would need a Mac.

## Notes

- The soft keyboard covers form fields on small screens. `fillAndClose` presses BACK after each fill so the next fill goes into the right field.
- `getByTestId` matches the full resource id (`com.saucelabs.mydemoapp.android:id/...`).

## Attribution

The Sauce Labs My Demo App belongs to Sauce Labs. Its APK is downloaded from the [official releases](https://github.com/saucelabs/my-demo-app-android/releases) and is not stored in this repo. I make no claim about its license. The test code in this repo is MIT licensed.
