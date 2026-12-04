import { test, expect } from '../utils/fixtures';
import { buildBooking } from '../utils/bookingFactory';

test.describe('Update booking', () => {
  test('PUT /booking/:id replaces the booking', async ({ request, token, booking }) => {
    const updated = buildBooking({ firstname: 'Updated', totalprice: 777 });
    const res = await request.put(`/booking/${booking.bookingid}`, {
      data: updated,
      headers: { Cookie: `token=${token}` },
    });
    expect(res.status()).toBe(200);
    expect(await res.json()).toEqual(updated);
  });

  test('PATCH /booking/:id updates only the given fields', async ({ request, token, booking }) => {
    const res = await request.patch(`/booking/${booking.bookingid}`, {
      data: { firstname: 'Patched', additionalneeds: 'Dinner' },
      headers: { Cookie: `token=${token}` },
    });
    expect(res.status()).toBe(200);
    expect(await res.json()).toEqual({
      ...booking.booking,
      firstname: 'Patched',
      additionalneeds: 'Dinner',
    });
  });

  test('PUT without a token returns 403', async ({ request, booking }) => {
    const res = await request.put(`/booking/${booking.bookingid}`, { data: buildBooking() });
    expect(res.status()).toBe(403);
  });
});
