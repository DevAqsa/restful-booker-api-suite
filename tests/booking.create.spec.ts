import { test, expect } from '../utils/fixtures';
import { buildBooking } from '../utils/bookingFactory';

test.describe('Create booking', () => {
  test('POST /booking creates a booking and echoes it back @smoke', async ({ request, token }) => {
    const payload = buildBooking();
    const res = await request.post('/booking', { data: payload });
    expect(res.status()).toBe(200);

    const body = await res.json();
    expect(body.bookingid).toEqual(expect.any(Number));
    expect(body.booking).toEqual(payload);

    await request.delete(`/booking/${body.bookingid}`, { headers: { Cookie: `token=${token}` } });
  });

  test('POST /booking with a missing required field returns 500', async ({ request }) => {
    const { firstname, ...incomplete } = buildBooking();
    const res = await request.post('/booking', { data: incomplete });
    expect(res.status()).toBe(500);
  });
});
