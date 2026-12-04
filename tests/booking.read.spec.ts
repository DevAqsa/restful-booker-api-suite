import { test, expect } from '../utils/fixtures';

test.describe('Read bookings', () => {
  test('GET /booking returns a list of booking ids @smoke', async ({ request }) => {
    const res = await request.get('/booking');
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
    expect(body[0]).toHaveProperty('bookingid');
  });

  test('GET /booking/:id returns the created booking', async ({ request, booking }) => {
    const res = await request.get(`/booking/${booking.bookingid}`);
    expect(res.status()).toBe(200);
    expect(await res.json()).toEqual(booking.booking);
  });

  test('GET /booking filtered by name includes the created booking', async ({ request, booking }) => {
    const res = await request.get('/booking', {
      params: { firstname: booking.booking.firstname, lastname: booking.booking.lastname },
    });
    expect(res.status()).toBe(200);
    const ids = (await res.json()).map((b: { bookingid: number }) => b.bookingid);
    expect(ids).toContain(booking.bookingid);
  });

  test('GET /booking/:id for an unknown id returns 404', async ({ request }) => {
    const res = await request.get('/booking/999999999');
    expect(res.status()).toBe(404);
  });
});
