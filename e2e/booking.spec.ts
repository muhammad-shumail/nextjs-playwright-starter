import { expect, test } from '@playwright/test';
import { BookingPage } from './booking-page';

test('books a visit', async ({ page }) => {
  const booking = new BookingPage(page);
  await booking.open();
  await booking.book('Ayesha', '+92 300 1234567', '2030-01-15');
  await expect(page.getByRole('status')).toHaveText('Thanks Ayesha, your visit is booked.');
});

test('shows an error for each empty field', async ({ page }) => {
  const booking = new BookingPage(page);
  await booking.open();
  await page.getByRole('button', { name: 'Book visit' }).click();
  await expect(page.getByText('Enter your name')).toBeVisible();
  await expect(page.getByText('Enter a valid phone number')).toBeVisible();
  await expect(page.getByText('Pick a date')).toBeVisible();
});

test('tells the user when the server is unreachable', async ({ page }) => {
  await page.route('**/api/bookings', (route) => route.abort());
  const booking = new BookingPage(page);
  await booking.open();
  await booking.book('Ayesha', '+92 300 1234567', '2030-01-15');
  await expect(page.getByRole('status')).toHaveText('Something went wrong. Please try again.');
});

test('API rejects invalid input', async ({ request }) => {
  const res = await request.post('/api/bookings', { data: { name: 'A' } });
  expect(res.status()).toBe(422);
});
