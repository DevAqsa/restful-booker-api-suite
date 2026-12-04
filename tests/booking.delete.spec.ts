import { test, expect } from '../utils/fixtures';

test.describe('Delete booking', () => {
  test('DELETE /booking/:id removes the booking', async ({ request, token, booking }) => {
    const res = await request.delete(`/booking/${booking.bookingid}`, {
      headers: { Cookie: `token=${token}` },
    });
    expect(res.status()).toBe(201);

    const after = await request.get(`/booking/${booking.bookingid}`);
    expect(after.status()).toBe(404);
  });

  test('DELETE without a token returns 403', async ({ request, booking }) => {
    const res = await request.delete(`/booking/${booking.bookingid}`);
    expect(res.status()).toBe(403);
  });
});
