import { randomDelay } from '@/mocks/utils';
import { apiBaseUrl } from '@/utils/env';
import { http, HttpResponse } from 'msw';

const last30 = Array.from({ length: 30 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() - (29 - i));
  return d.toISOString().slice(0, 10);
});

export const reportsHandlers = [
  http.get(`${apiBaseUrl}/reports/analytics`, async ({ request }) => {
    await randomDelay();
    const url = new URL(request.url);
    const type = url.searchParams.get('report_type') ?? 'listings';
    const seed = type.length;
    const series = [
      {
        label: type,
        data: last30.map((x, i) => ({ x, y: 10 + (((i + seed) * 9) % 40) })),
      },
    ];
    const rows = last30.map((date, i) => ({
      date,
      value: 10 + (((i + seed) * 9) % 40),
    }));
    return HttpResponse.json({
      report_type: type,
      total: rows.reduce((s, r) => s + r.value, 0),
      series,
      rows,
    });
  }),
];
