import { CATEGORIES_FIXTURE } from '@/mocks/fixtures/categories';
import { notFound, paginate, randomDelay, readParams } from '@/mocks/utils';
import type { CategoryResponse } from '@/models/Category';
import { apiBaseUrl } from '@/utils/env';
import { http, HttpResponse } from 'msw';

let store: CategoryResponse[] = [...CATEGORIES_FIXTURE];

export const categoriesHandlers = [
  http.get(`${apiBaseUrl}/categories`, async ({ request }) => {
    await randomDelay();
    const url = new URL(request.url);
    const { page, size, search } = readParams(url);
    let items = store;
    if (search) {
      items = items.filter(
        (c) =>
          c.name_tr.toLocaleLowerCase('tr').includes(search) ||
          c.name_en.toLowerCase().includes(search),
      );
    }
    return HttpResponse.json(paginate(items, page, Math.max(size, items.length)));
  }),

  http.get(`${apiBaseUrl}/categories/:id`, async ({ params }) => {
    await randomDelay();
    const c = store.find((x) => x.id === params.id);
    return c ? HttpResponse.json(c) : notFound();
  }),

  http.post(`${apiBaseUrl}/categories`, async ({ request }) => {
    await randomDelay();
    const dto = (await request.json()) as Partial<CategoryResponse>;
    const now = new Date().toISOString();
    const created: CategoryResponse = {
      id: `cat_${Date.now()}`,
      name_tr: dto.name_tr ?? '',
      name_en: dto.name_en ?? '',
      slug: dto.slug ?? '',
      icon: dto.icon ?? null,
      sort_order: dto.sort_order ?? store.length + 1,
      is_active: dto.is_active ?? true,
      listing_count: 0,
      created_at: now,
      updated_at: now,
    };
    store = [...store, created];
    return HttpResponse.json(created, { status: 201 });
  }),

  http.patch(`${apiBaseUrl}/categories/:id`, async ({ params, request }) => {
    await randomDelay();
    const idx = store.findIndex((c) => c.id === params.id);
    if (idx < 0) return notFound();
    const dto = (await request.json()) as Partial<CategoryResponse>;
    const current = store[idx] as CategoryResponse;
    const updated = { ...current, ...dto, updated_at: new Date().toISOString() };
    store[idx] = updated;
    return HttpResponse.json(updated);
  }),

  http.delete(`${apiBaseUrl}/categories/:id`, async ({ params }) => {
    await randomDelay();
    const before = store.length;
    store = store.filter((c) => c.id !== params.id);
    if (store.length === before) return notFound();
    return new HttpResponse(null, { status: 204 });
  }),
];
