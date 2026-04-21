import { LOCATIONS_FIXTURE, ZONINGS_FIXTURE } from '@/mocks/fixtures/locations';
import { notFound, paginate, randomDelay, readParams } from '@/mocks/utils';
import type { LocationResponse, ZoningStatusResponse } from '@/models/Location';
import { apiBaseUrl } from '@/utils/env';
import { http, HttpResponse } from 'msw';

let locStore: LocationResponse[] = [...LOCATIONS_FIXTURE];
let zonStore: ZoningStatusResponse[] = [...ZONINGS_FIXTURE];

export const locationsHandlers = [
  http.get(`${apiBaseUrl}/locations/tree`, async ({ request }) => {
    await randomDelay();
    const url = new URL(request.url);
    const parentId = url.searchParams.get('parent_id');
    const items = locStore.filter((l) => (l.parent_id ?? null) === (parentId || null));
    return HttpResponse.json(items);
  }),

  http.get(`${apiBaseUrl}/locations`, async ({ request }) => {
    await randomDelay();
    const url = new URL(request.url);
    const { page, size, search, params } = readParams(url);
    const level = params.get('level');
    let items = locStore;
    if (level) items = items.filter((l) => l.level === level);
    if (search) {
      items = items.filter((l) => l.name.toLocaleLowerCase('tr').includes(search));
    }
    return HttpResponse.json(paginate(items, page, size));
  }),

  http.get(`${apiBaseUrl}/locations/:id`, async ({ params }) => {
    await randomDelay();
    const found = locStore.find((l) => l.id === params.id);
    return found ? HttpResponse.json(found) : notFound();
  }),

  http.post(`${apiBaseUrl}/locations`, async ({ request }) => {
    await randomDelay();
    const dto = (await request.json()) as Partial<LocationResponse>;
    const now = new Date().toISOString();
    const created: LocationResponse = {
      id: `loc_${Date.now()}`,
      code: dto.code ?? '',
      name: dto.name ?? '',
      level: dto.level ?? 'province',
      parent_id: dto.parent_id ?? null,
      child_count: 0,
      created_at: now,
      updated_at: now,
    };
    locStore = [...locStore, created];
    return HttpResponse.json(created, { status: 201 });
  }),

  http.patch(`${apiBaseUrl}/locations/:id`, async ({ params, request }) => {
    await randomDelay();
    const idx = locStore.findIndex((l) => l.id === params.id);
    if (idx < 0) return notFound();
    const dto = (await request.json()) as Partial<LocationResponse>;
    const current = locStore[idx] as LocationResponse;
    const updated = { ...current, ...dto, updated_at: new Date().toISOString() };
    locStore[idx] = updated;
    return HttpResponse.json(updated);
  }),

  http.delete(`${apiBaseUrl}/locations/:id`, async ({ params }) => {
    await randomDelay();
    const before = locStore.length;
    locStore = locStore.filter((l) => l.id !== params.id);
    if (locStore.length === before) return notFound();
    return new HttpResponse(null, { status: 204 });
  }),

  http.get(`${apiBaseUrl}/zonings`, async ({ request }) => {
    await randomDelay();
    const url = new URL(request.url);
    const { page, size } = readParams(url);
    return HttpResponse.json(paginate(zonStore, page, Math.max(size, zonStore.length)));
  }),

  http.post(`${apiBaseUrl}/zonings`, async ({ request }) => {
    await randomDelay();
    const dto = (await request.json()) as Partial<ZoningStatusResponse>;
    const now = new Date().toISOString();
    const created: ZoningStatusResponse = {
      id: `zon_${Date.now()}`,
      code: dto.code ?? 'imarsiz',
      name_tr: dto.name_tr ?? '',
      name_en: dto.name_en ?? '',
      description_tr: dto.description_tr ?? null,
      description_en: dto.description_en ?? null,
      is_active: dto.is_active ?? true,
      created_at: now,
      updated_at: now,
    };
    zonStore = [...zonStore, created];
    return HttpResponse.json(created, { status: 201 });
  }),

  http.patch(`${apiBaseUrl}/zonings/:id`, async ({ params, request }) => {
    await randomDelay();
    const idx = zonStore.findIndex((z) => z.id === params.id);
    if (idx < 0) return notFound();
    const dto = (await request.json()) as Partial<ZoningStatusResponse>;
    const current = zonStore[idx] as ZoningStatusResponse;
    const updated = { ...current, ...dto, updated_at: new Date().toISOString() };
    zonStore[idx] = updated;
    return HttpResponse.json(updated);
  }),

  http.delete(`${apiBaseUrl}/zonings/:id`, async ({ params }) => {
    await randomDelay();
    const before = zonStore.length;
    zonStore = zonStore.filter((z) => z.id !== params.id);
    if (zonStore.length === before) return notFound();
    return new HttpResponse(null, { status: 204 });
  }),
];
