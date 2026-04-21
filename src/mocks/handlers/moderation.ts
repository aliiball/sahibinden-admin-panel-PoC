import { REPORT_STATUS } from '@/constants/statuses';
import { REPORTS_FIXTURE } from '@/mocks/fixtures/reports';
import { notFound, paginate, randomDelay, readParams } from '@/mocks/utils';
import type { ReportResponse } from '@/models/Report';
import { apiBaseUrl } from '@/utils/env';
import { http, HttpResponse } from 'msw';

const store: ReportResponse[] = [...REPORTS_FIXTURE];

export const moderationHandlers = [
  http.get(`${apiBaseUrl}/moderation`, async ({ request }) => {
    await randomDelay();
    const url = new URL(request.url);
    const { page, size, search, params } = readParams(url);
    const status = params.get('status');
    let items = store;
    if (status) items = items.filter((r) => r.status === status);
    if (search) {
      items = items.filter((r) => r.reason.toLocaleLowerCase('tr').includes(search));
    }
    return HttpResponse.json(paginate(items, page, size));
  }),

  http.get(`${apiBaseUrl}/moderation/:id`, async ({ params }) => {
    await randomDelay();
    const r = store.find((x) => x.id === params.id);
    return r ? HttpResponse.json(r) : notFound();
  }),

  http.patch(`${apiBaseUrl}/moderation/:id`, async ({ params, request }) => {
    await randomDelay();
    const idx = store.findIndex((r) => r.id === params.id);
    if (idx < 0) return notFound();
    const dto = (await request.json()) as Partial<ReportResponse>;
    const current = store[idx] as ReportResponse;
    const updated = { ...current, ...dto, updated_at: new Date().toISOString() };
    store[idx] = updated;
    return HttpResponse.json(updated);
  }),

  http.post(`${apiBaseUrl}/moderation/:id/dismiss`, async ({ params, request }) => {
    await randomDelay();
    const idx = store.findIndex((r) => r.id === params.id);
    if (idx < 0) return notFound();
    const body = (await request.json()) as { note?: string };
    const current = store[idx] as ReportResponse;
    const updated: ReportResponse = {
      ...current,
      status: REPORT_STATUS.DISMISSED,
      resolution_note: body.note ?? null,
      resolved_by: 'usr_admin',
      resolved_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    store[idx] = updated;
    return HttpResponse.json(updated);
  }),

  http.post(`${apiBaseUrl}/moderation/:id/resolve`, async ({ params, request }) => {
    await randomDelay();
    const idx = store.findIndex((r) => r.id === params.id);
    if (idx < 0) return notFound();
    const body = (await request.json()) as { note?: string };
    const current = store[idx] as ReportResponse;
    const updated: ReportResponse = {
      ...current,
      status: REPORT_STATUS.RESOLVED,
      resolution_note: body.note ?? null,
      resolved_by: 'usr_admin',
      resolved_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    store[idx] = updated;
    return HttpResponse.json(updated);
  }),
];
