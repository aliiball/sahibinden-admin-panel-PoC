import { LISTING_STATUS } from '@/constants/statuses';
import { LISTINGS_FIXTURE } from '@/mocks/fixtures/listings';
import { notFound, paginate, randomDelay, readParams } from '@/mocks/utils';
import type { ListingResponse } from '@/models/Listing';
import { apiBaseUrl } from '@/utils/env';
import { http, HttpResponse } from 'msw';

let store: ListingResponse[] = [...LISTINGS_FIXTURE];

export const listingsHandlers = [
  http.get(`${apiBaseUrl}/listings`, async ({ request }) => {
    await randomDelay();
    const url = new URL(request.url);
    const { page, size, search, params } = readParams(url);
    const status = params.get('status');
    const categoryId = params.get('category_id');
    const locationId = params.get('location_id');
    const priceMin = params.get('price_min');
    const priceMax = params.get('price_max');
    const dateFrom = params.get('date_from');
    const dateTo = params.get('date_to');

    let items = store;
    if (status) items = items.filter((l) => l.status === status);
    if (categoryId) items = items.filter((l) => l.category_id === categoryId);
    if (locationId) items = items.filter((l) => l.location_id === locationId);
    if (priceMin) items = items.filter((l) => l.price >= Number(priceMin));
    if (priceMax) items = items.filter((l) => l.price <= Number(priceMax));
    if (dateFrom) items = items.filter((l) => l.created_at >= dateFrom);
    if (dateTo) items = items.filter((l) => l.created_at <= dateTo);
    if (search) {
      items = items.filter(
        (l) =>
          l.title.toLocaleLowerCase('tr').includes(search) ||
          l.description.toLocaleLowerCase('tr').includes(search),
      );
    }
    return HttpResponse.json(paginate(items, page, size));
  }),

  http.get(`${apiBaseUrl}/listings/:id`, async ({ params }) => {
    await randomDelay();
    const found = store.find((l) => l.id === params.id);
    return found ? HttpResponse.json(found) : notFound();
  }),

  http.post(`${apiBaseUrl}/listings`, async ({ request }) => {
    await randomDelay();
    const dto = (await request.json()) as Partial<ListingResponse>;
    const now = new Date().toISOString();
    const created: ListingResponse = {
      id: `lst_${Date.now()}`,
      title: dto.title ?? 'Yeni İlan',
      description: dto.description ?? '',
      price: dto.price ?? 0,
      currency: dto.currency ?? 'TRY',
      category_id: dto.category_id ?? '',
      location_id: dto.location_id ?? '',
      area_m2: dto.area_m2 ?? 0,
      zoning_status: dto.zoning_status ?? 'imarsiz',
      status: LISTING_STATUS.PENDING,
      owner_id: 'usr_admin',
      owner_name: 'Aperant Yönetici',
      view_count: 0,
      favorite_count: 0,
      is_featured: false,
      featured_until: null,
      media: [],
      created_at: now,
      updated_at: now,
      approved_at: null,
      approved_by: null,
      rejection_reason: null,
    };
    store = [created, ...store];
    return HttpResponse.json(created, { status: 201 });
  }),

  http.patch(`${apiBaseUrl}/listings/:id`, async ({ params, request }) => {
    await randomDelay();
    const idx = store.findIndex((l) => l.id === params.id);
    if (idx < 0) return notFound();
    const dto = (await request.json()) as Partial<ListingResponse>;
    const current = store[idx] as ListingResponse;
    const updated = { ...current, ...dto, updated_at: new Date().toISOString() };
    store[idx] = updated;
    return HttpResponse.json(updated);
  }),

  http.delete(`${apiBaseUrl}/listings/:id`, async ({ params }) => {
    await randomDelay();
    const before = store.length;
    store = store.filter((l) => l.id !== params.id);
    if (store.length === before) return notFound();
    return new HttpResponse(null, { status: 204 });
  }),

  http.post(`${apiBaseUrl}/listings/:id/approve`, async ({ params }) => {
    await randomDelay();
    const idx = store.findIndex((l) => l.id === params.id);
    if (idx < 0) return notFound();
    const current = store[idx] as ListingResponse;
    const updated: ListingResponse = {
      ...current,
      status: LISTING_STATUS.APPROVED,
      approved_at: new Date().toISOString(),
      approved_by: 'usr_admin',
      rejection_reason: null,
      updated_at: new Date().toISOString(),
    };
    store[idx] = updated;
    return HttpResponse.json(updated);
  }),

  http.post(`${apiBaseUrl}/listings/:id/reject`, async ({ params, request }) => {
    await randomDelay();
    const idx = store.findIndex((l) => l.id === params.id);
    if (idx < 0) return notFound();
    const body = (await request.json()) as { reason?: string };
    const current = store[idx] as ListingResponse;
    const updated: ListingResponse = {
      ...current,
      status: LISTING_STATUS.REJECTED,
      rejection_reason: body.reason ?? 'Belirtilmedi',
      updated_at: new Date().toISOString(),
    };
    store[idx] = updated;
    return HttpResponse.json(updated);
  }),

  http.post(`${apiBaseUrl}/listings/:id/feature`, async ({ params, request }) => {
    await randomDelay();
    const idx = store.findIndex((l) => l.id === params.id);
    if (idx < 0) return notFound();
    const body = (await request.json()) as { duration_days?: number };
    const days = body.duration_days ?? 7;
    const current = store[idx] as ListingResponse;
    const updated: ListingResponse = {
      ...current,
      is_featured: true,
      featured_until: new Date(Date.now() + days * 86_400_000).toISOString(),
      updated_at: new Date().toISOString(),
    };
    store[idx] = updated;
    return HttpResponse.json(updated);
  }),
];
