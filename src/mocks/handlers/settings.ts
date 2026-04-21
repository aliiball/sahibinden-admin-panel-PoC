import { SETTINGS_FIXTURE } from '@/mocks/fixtures/settings';
import { notFound, paginate, randomDelay, readParams } from '@/mocks/utils';
import type { SettingResponse } from '@/models/Setting';
import { apiBaseUrl } from '@/utils/env';
import { http, HttpResponse } from 'msw';

let store: SettingResponse[] = [...SETTINGS_FIXTURE];

export const settingsHandlers = [
  http.get(`${apiBaseUrl}/settings`, async ({ request }) => {
    await randomDelay();
    const url = new URL(request.url);
    const { page, size, search, params } = readParams(url);
    const category = params.get('category');
    let items = store;
    if (category) items = items.filter((s) => s.category === category);
    if (search) items = items.filter((s) => s.key.toLowerCase().includes(search));
    return HttpResponse.json(paginate(items, page, Math.max(size, items.length)));
  }),

  http.patch(`${apiBaseUrl}/settings/:id`, async ({ params, request }) => {
    await randomDelay();
    const idx = store.findIndex((s) => s.id === params.id);
    if (idx < 0) return notFound();
    const dto = (await request.json()) as Partial<SettingResponse>;
    const current = store[idx] as SettingResponse;
    const updated = { ...current, ...dto, updated_at: new Date().toISOString() };
    store[idx] = updated;
    return HttpResponse.json(updated);
  }),

  http.post(`${apiBaseUrl}/settings`, async ({ request }) => {
    await randomDelay();
    const dto = (await request.json()) as Partial<SettingResponse>;
    const now = new Date().toISOString();
    const created: SettingResponse = {
      id: `set_${Date.now()}`,
      key: dto.key ?? '',
      value: dto.value ?? '',
      category: dto.category ?? 'general',
      description_tr: dto.description_tr ?? null,
      description_en: dto.description_en ?? null,
      is_secret: dto.is_secret ?? false,
      created_at: now,
      updated_at: now,
    };
    store = [...store, created];
    return HttpResponse.json(created, { status: 201 });
  }),
];
