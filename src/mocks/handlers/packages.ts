import { PACKAGES_FIXTURE } from '@/mocks/fixtures/packages';
import { notFound, paginate, randomDelay, readParams } from '@/mocks/utils';
import type { PackageResponse } from '@/models/Package';
import { apiBaseUrl } from '@/utils/env';
import { http, HttpResponse } from 'msw';

let store: PackageResponse[] = [...PACKAGES_FIXTURE];

export const packagesHandlers = [
  http.get(`${apiBaseUrl}/packages`, async ({ request }) => {
    await randomDelay();
    const url = new URL(request.url);
    const { page, size, search } = readParams(url);
    let items = store;
    if (search) {
      items = items.filter((p) => p.name_tr.toLocaleLowerCase('tr').includes(search));
    }
    return HttpResponse.json(paginate(items, page, Math.max(size, items.length)));
  }),

  http.get(`${apiBaseUrl}/packages/:id`, async ({ params }) => {
    await randomDelay();
    const p = store.find((x) => x.id === params.id);
    return p ? HttpResponse.json(p) : notFound();
  }),

  http.post(`${apiBaseUrl}/packages`, async ({ request }) => {
    await randomDelay();
    const dto = (await request.json()) as Partial<PackageResponse>;
    const now = new Date().toISOString();
    const created: PackageResponse = {
      id: `pkg_${Date.now()}`,
      name_tr: dto.name_tr ?? '',
      name_en: dto.name_en ?? '',
      type: dto.type ?? 'featured',
      price: dto.price ?? 0,
      currency: 'TRY',
      duration_days: dto.duration_days ?? 7,
      benefits_tr: dto.benefits_tr ?? [],
      benefits_en: dto.benefits_en ?? [],
      is_active: dto.is_active ?? true,
      sort_order: dto.sort_order ?? store.length + 1,
      purchase_count: 0,
      created_at: now,
      updated_at: now,
    };
    store = [...store, created];
    return HttpResponse.json(created, { status: 201 });
  }),

  http.patch(`${apiBaseUrl}/packages/:id`, async ({ params, request }) => {
    await randomDelay();
    const idx = store.findIndex((p) => p.id === params.id);
    if (idx < 0) return notFound();
    const dto = (await request.json()) as Partial<PackageResponse>;
    const current = store[idx] as PackageResponse;
    const updated = { ...current, ...dto, updated_at: new Date().toISOString() };
    store[idx] = updated;
    return HttpResponse.json(updated);
  }),

  http.delete(`${apiBaseUrl}/packages/:id`, async ({ params }) => {
    await randomDelay();
    const before = store.length;
    store = store.filter((p) => p.id !== params.id);
    if (store.length === before) return notFound();
    return new HttpResponse(null, { status: 204 });
  }),
];
