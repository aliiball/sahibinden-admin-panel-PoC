import { ACTIVITY_LOGS_FIXTURE, AUDIT_LOGS_FIXTURE } from '@/mocks/fixtures/logs';
import { paginate, randomDelay, readParams } from '@/mocks/utils';
import { apiBaseUrl } from '@/utils/env';
import { http, HttpResponse } from 'msw';

export const logsHandlers = [
  http.get(`${apiBaseUrl}/logs/audit`, async ({ request }) => {
    await randomDelay();
    const url = new URL(request.url);
    const { page, size, search } = readParams(url);
    let items = AUDIT_LOGS_FIXTURE;
    if (search) {
      items = items.filter(
        (l) =>
          l.action.toLowerCase().includes(search) ||
          l.admin_name.toLocaleLowerCase('tr').includes(search),
      );
    }
    return HttpResponse.json(paginate(items, page, size));
  }),

  http.get(`${apiBaseUrl}/logs/activity`, async ({ request }) => {
    await randomDelay();
    const url = new URL(request.url);
    const { page, size, search } = readParams(url);
    let items = ACTIVITY_LOGS_FIXTURE;
    if (search) {
      items = items.filter(
        (l) =>
          l.action.toLowerCase().includes(search) ||
          l.user_name.toLocaleLowerCase('tr').includes(search),
      );
    }
    return HttpResponse.json(paginate(items, page, size));
  }),
];
