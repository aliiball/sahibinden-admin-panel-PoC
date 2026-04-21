import { USER_STATUS } from '@/constants/statuses';
import { USERS_FIXTURE } from '@/mocks/fixtures/users';
import { notFound, paginate, randomDelay, readParams } from '@/mocks/utils';
import type { UserResponse } from '@/models/User';
import { apiBaseUrl } from '@/utils/env';
import { http, HttpResponse } from 'msw';

let store: UserResponse[] = [...USERS_FIXTURE];

export const usersHandlers = [
  http.get(`${apiBaseUrl}/users`, async ({ request }) => {
    await randomDelay();
    const url = new URL(request.url);
    const { page, size, search, params } = readParams(url);
    const role = params.get('role');
    const status = params.get('status');

    let items = store;
    if (role) items = items.filter((u) => u.role === role);
    if (status) items = items.filter((u) => u.status === status);
    if (search) {
      items = items.filter(
        (u) =>
          u.full_name.toLocaleLowerCase('tr').includes(search) ||
          u.email.toLowerCase().includes(search) ||
          (u.phone ?? '').includes(search),
      );
    }
    return HttpResponse.json(paginate(items, page, size));
  }),

  http.get(`${apiBaseUrl}/users/:id`, async ({ params }) => {
    await randomDelay();
    const found = store.find((u) => u.id === params.id);
    return found ? HttpResponse.json(found) : notFound();
  }),

  http.post(`${apiBaseUrl}/users`, async ({ request }) => {
    await randomDelay();
    const dto = (await request.json()) as Partial<UserResponse>;
    const now = new Date().toISOString();
    const created: UserResponse = {
      id: `usr_${Date.now()}`,
      email: dto.email ?? '',
      full_name: dto.full_name ?? '',
      phone: dto.phone ?? null,
      role: dto.role ?? 'end_user',
      status: USER_STATUS.ACTIVE,
      avatar_url: null,
      email_verified: false,
      phone_verified: false,
      listing_count: 0,
      created_at: now,
      updated_at: now,
      last_login_at: null,
      banned_until: null,
      ban_reason: null,
    };
    store = [created, ...store];
    return HttpResponse.json(created, { status: 201 });
  }),

  http.patch(`${apiBaseUrl}/users/:id`, async ({ params, request }) => {
    await randomDelay();
    const idx = store.findIndex((u) => u.id === params.id);
    if (idx < 0) return notFound();
    const dto = (await request.json()) as Partial<UserResponse>;
    const current = store[idx] as UserResponse;
    const updated = { ...current, ...dto, updated_at: new Date().toISOString() };
    store[idx] = updated;
    return HttpResponse.json(updated);
  }),

  http.delete(`${apiBaseUrl}/users/:id`, async ({ params }) => {
    await randomDelay();
    const before = store.length;
    store = store.filter((u) => u.id !== params.id);
    if (store.length === before) return notFound();
    return new HttpResponse(null, { status: 204 });
  }),

  http.post(`${apiBaseUrl}/users/:id/ban`, async ({ params, request }) => {
    await randomDelay();
    const idx = store.findIndex((u) => u.id === params.id);
    if (idx < 0) return notFound();
    const body = (await request.json()) as { reason?: string; duration_days?: number | null };
    const days = body.duration_days ?? null;
    const current = store[idx] as UserResponse;
    const updated: UserResponse = {
      ...current,
      status: USER_STATUS.BANNED,
      banned_until: days ? new Date(Date.now() + days * 86_400_000).toISOString() : null,
      ban_reason: body.reason ?? 'Belirtilmedi',
      updated_at: new Date().toISOString(),
    };
    store[idx] = updated;
    return HttpResponse.json(updated);
  }),

  http.post(`${apiBaseUrl}/users/:id/unban`, async ({ params }) => {
    await randomDelay();
    const idx = store.findIndex((u) => u.id === params.id);
    if (idx < 0) return notFound();
    const current = store[idx] as UserResponse;
    const updated: UserResponse = {
      ...current,
      status: USER_STATUS.ACTIVE,
      banned_until: null,
      ban_reason: null,
      updated_at: new Date().toISOString(),
    };
    store[idx] = updated;
    return HttpResponse.json(updated);
  }),

  http.post(`${apiBaseUrl}/users/:id/role`, async ({ params, request }) => {
    await randomDelay();
    const idx = store.findIndex((u) => u.id === params.id);
    if (idx < 0) return notFound();
    const body = (await request.json()) as { role: UserResponse['role'] };
    const current = store[idx] as UserResponse;
    const updated: UserResponse = {
      ...current,
      role: body.role,
      updated_at: new Date().toISOString(),
    };
    store[idx] = updated;
    return HttpResponse.json(updated);
  }),

  http.post(`${apiBaseUrl}/users/:id/verify`, async ({ params }) => {
    await randomDelay();
    const idx = store.findIndex((u) => u.id === params.id);
    if (idx < 0) return notFound();
    const current = store[idx] as UserResponse;
    const updated: UserResponse = {
      ...current,
      email_verified: true,
      phone_verified: true,
      status: USER_STATUS.ACTIVE,
      updated_at: new Date().toISOString(),
    };
    store[idx] = updated;
    return HttpResponse.json(updated);
  }),
];
