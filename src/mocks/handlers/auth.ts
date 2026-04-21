import { ADMIN_USER, MODERATOR_USER, USERS_FIXTURE } from '@/mocks/fixtures/users';
import { badRequest, randomDelay, unauthorized } from '@/mocks/utils';
import { apiBaseUrl } from '@/utils/env';
import { http, HttpResponse } from 'msw';

const VALID_USERS: Record<string, { password: string; id: string }> = {
  'admin@aperant.test': { password: 'admin123', id: ADMIN_USER.id },
  'moderator@aperant.test': { password: 'moderator123', id: MODERATOR_USER.id },
};

const TOKEN_PREFIX = 'mock_jwt_';

const makeToken = (userId: string, kind: 'access' | 'refresh') =>
  `${TOKEN_PREFIX}${kind}_${userId}_${Date.now().toString(36)}`;

export const authHandlers = [
  http.post(`${apiBaseUrl}/auth/login`, async ({ request }) => {
    await randomDelay();
    const body = (await request.json()) as { email?: string; password?: string };
    const email = body.email?.trim().toLowerCase() ?? '';
    const entry = VALID_USERS[email];
    if (!entry || entry.password !== body.password) {
      return unauthorized('E-posta veya şifre hatalı');
    }
    const user = USERS_FIXTURE.find((u) => u.id === entry.id);
    if (!user) return unauthorized();
    return HttpResponse.json({
      access_token: makeToken(user.id, 'access'),
      refresh_token: makeToken(user.id, 'refresh'),
      token_type: 'bearer',
      user,
    });
  }),

  http.post(`${apiBaseUrl}/auth/refresh`, async ({ request }) => {
    await randomDelay();
    const body = (await request.json()) as { refresh_token?: string };
    if (!body.refresh_token?.startsWith(`${TOKEN_PREFIX}refresh_`)) {
      return unauthorized('Invalid refresh token');
    }
    const userId = body.refresh_token.split('_')[3] ?? 'usr_admin';
    return HttpResponse.json({
      access_token: makeToken(userId, 'access'),
      refresh_token: makeToken(userId, 'refresh'),
      token_type: 'bearer',
    });
  }),

  http.post(`${apiBaseUrl}/auth/logout`, async () => {
    await randomDelay();
    return new HttpResponse(null, { status: 204 });
  }),

  http.get(`${apiBaseUrl}/auth/me`, async ({ request }) => {
    await randomDelay();
    const header = request.headers.get('Authorization') ?? '';
    if (!header.startsWith('Bearer ')) return unauthorized();
    const token = header.slice(7);
    if (!token.startsWith(`${TOKEN_PREFIX}access_`)) return unauthorized();
    const userId = token.split('_')[3];
    const user = USERS_FIXTURE.find((u) => u.id === userId);
    if (!user) return badRequest('User not found');
    return HttpResponse.json(user);
  }),
];
