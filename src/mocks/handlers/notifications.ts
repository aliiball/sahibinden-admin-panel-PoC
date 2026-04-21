import { NOTIFICATIONS_FIXTURE } from '@/mocks/fixtures/notifications';
import { notFound, randomDelay } from '@/mocks/utils';
import { apiBaseUrl } from '@/utils/env';
import { http, HttpResponse } from 'msw';

let store = [...NOTIFICATIONS_FIXTURE];

export const notificationsHandlers = [
  http.get(`${apiBaseUrl}/notifications`, async () => {
    await randomDelay();
    return HttpResponse.json({
      items: store,
      unread_count: store.filter((n) => !n.is_read).length,
    });
  }),

  http.post(`${apiBaseUrl}/notifications/:id/read`, async ({ params }) => {
    await randomDelay();
    const idx = store.findIndex((n) => n.id === params.id);
    if (idx < 0) return notFound();
    store = store.map((n, i) => (i === idx ? { ...n, is_read: true } : n));
    return new HttpResponse(null, { status: 204 });
  }),
];
