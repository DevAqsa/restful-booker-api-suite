import { test as base, expect, APIRequestContext } from '@playwright/test';
import { Booking, CreateBookingResponse } from './types';
import { buildBooking } from './bookingFactory';

export async function getToken(request: APIRequestContext): Promise<string> {
  const res = await request.post('/auth', {
    data: {
      username: process.env.RB_USERNAME ?? 'admin',
      password: process.env.RB_PASSWORD ?? 'password123',
    },
  });
  expect(res.ok()).toBeTruthy();
  const body = await res.json();
  expect(body.token, 'auth should return a token').toBeTruthy();
  return body.token as string;
}

export async function createBooking(
  request: APIRequestContext,
  booking: Booking = buildBooking(),
): Promise<CreateBookingResponse> {
  const res = await request.post('/booking', { data: booking });
  expect(res.status()).toBe(200);
  return (await res.json()) as CreateBookingResponse;
}

type Fixtures = {
  token: string;
  booking: CreateBookingResponse;
};

export const test = base.extend<Fixtures>({
  token: async ({ request }, use) => {
    await use(await getToken(request));
  },
  booking: async ({ request, token }, use) => {
    const created = await createBooking(request);
    await use(created);
    // Clean up; ignore result since some tests delete the booking themselves.
    await request.delete(`/booking/${created.bookingid}`, {
      headers: { Cookie: `token=${token}` },
    });
  },
});

export { expect };
