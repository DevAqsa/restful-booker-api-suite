import { test, expect } from '@playwright/test';

test.describe('Health check', () => {
  test('GET /ping returns 201 @smoke', async ({ request }) => {
    const res = await request.get('/ping');
    expect(res.status()).toBe(201);
  });
});
