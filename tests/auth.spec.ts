import { test, expect } from '@playwright/test';
import { getToken } from '../utils/fixtures';

test.describe('Auth', () => {
  test('valid credentials return a token @smoke', async ({ request }) => {
    const token = await getToken(request);
    expect(typeof token).toBe('string');
    expect(token.length).toBeGreaterThan(5);
  });

  test('invalid credentials return "Bad credentials"', async ({ request }) => {
    const res = await request.post('/auth', {
      data: { username: 'admin', password: 'wrong-password' },
    });
    expect(res.status()).toBe(200);
    expect(await res.json()).toEqual({ reason: 'Bad credentials' });
  });
});
