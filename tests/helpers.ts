import type { Screen } from 'mobilewright';

export const APP_ID = 'com.saucelabs.mydemoapp.android';

/** Resource id locator, e.g. byId(screen, 'menuIV'). */
export const byId = (screen: Screen, name: string) => screen.getByTestId(`${APP_ID}:id/${name}`);

/** Test data published by the demo app on its own login screen. */
export const USERS = {
  valid: { username: 'bod@example.com', password: '10203040' },
  lockedOut: { username: 'alice@example.com', password: '10203040' },
};

export const SHIPPING = {
  fullName: 'Rebecca Winter',
  address1: 'Mandorley 112',
  city: 'Truro',
  zip: '89750',
  country: 'United Kingdom',
};

export const PAYMENT = {
  name: 'Rebecca Winter',
  card: '3258125675687891',
  expiry: '0325',
  cvv: '123',
};

/**
 * Fill a text field, then press BACK once to close the soft keyboard.
 * Without this the keyboard covers the next field and later fills land in the wrong input.
 */
export async function fillAndClose(screen: Screen, name: string, text: string) {
  await byId(screen, name).fill(text);
  await screen.pressButton('BACK');
}
