import { test, expect } from '@playwright/test';
import { env } from '../../utils/env';

test.describe('Login API @api', () => {
  test('valid credentials return 200 and a token', async ({ request }) => {
    const response = await request.post(`${env.apiBaseUrl}/auth/login`, {
      data: { username: env.apiUsername, password: env.apiPassword },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.accessToken).toBeTruthy();
    expect(body.username).toBe(env.apiUsername);
  });

  test('invalid password returns 400', async ({ request }) => {
    const response = await request.post(`${env.apiBaseUrl}/auth/login`, {
      data: { username: env.apiUsername, password: 'wrong_password' },
    });

    expect(response.status()).toBe(400);
    const body = await response.json();
    expect(body.message).toContain('Invalid credentials');
  });

  test('missing password returns 400', async ({ request }) => {
    const response = await request.post(`${env.apiBaseUrl}/auth/login`, {
      data: { username: env.apiUsername },
    });

    expect(response.status()).toBe(400);
  });

  test('token can access a protected endpoint', async ({ request }) => {
    const login = await request.post(`${env.apiBaseUrl}/auth/login`, {
      data: { username: env.apiUsername, password: env.apiPassword },
    });
    const { accessToken } = await login.json();

    const me = await request.get(`${env.apiBaseUrl}/auth/me`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    expect(me.status()).toBe(200);
    expect((await me.json()).username).toBe(env.apiUsername);
  });

  test('protected endpoint without token is rejected', async ({ request }) => {
    const me = await request.get(`${env.apiBaseUrl}/auth/me`);
    expect(me.status()).toBe(401);
  });
});