import { CATEGORIES_FIXTURE } from '@/mocks/fixtures/categories';
import { LISTINGS_FIXTURE } from '@/mocks/fixtures/listings';
import { AUDIT_LOGS_FIXTURE } from '@/mocks/fixtures/logs';
import { TRANSACTIONS_FIXTURE } from '@/mocks/fixtures/transactions';
import { USERS_FIXTURE } from '@/mocks/fixtures/users';
import { randomDelay } from '@/mocks/utils';
import { apiBaseUrl } from '@/utils/env';
import { http, HttpResponse } from 'msw';

const last30 = Array.from({ length: 30 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() - (29 - i));
  return d.toISOString().slice(0, 10);
});
const last12Months = Array.from({ length: 12 }, (_, i) => {
  const d = new Date();
  d.setMonth(d.getMonth() - (11 - i));
  return d.toISOString().slice(0, 7);
});

export const dashboardHandlers = [
  http.get(`${apiBaseUrl}/dashboard/stats`, async () => {
    await randomDelay();
    const active = LISTINGS_FIXTURE.filter((l) => l.status === 'approved').length;
    const pending = LISTINGS_FIXTURE.filter((l) => l.status === 'pending').length;
    const completed = TRANSACTIONS_FIXTURE.filter((t) => t.status === 'completed');
    return HttpResponse.json({
      active_listings: active,
      active_listings_change_pct: 8.4,
      pending_approvals: pending,
      registered_users: USERS_FIXTURE.length,
      registered_users_growth_pct: 4.2,
      monthly_revenue: completed.reduce((sum, t) => sum + t.amount, 0),
      monthly_revenue_currency: 'TRY',
    });
  }),

  http.get(`${apiBaseUrl}/dashboard/charts`, async () => {
    await randomDelay();
    return HttpResponse.json({
      listings_trend: last30.map((date, i) => ({ date, value: 8 + ((i * 13) % 20) })),
      users_per_day: last30.map((date, i) => ({ date, value: 3 + ((i * 7) % 15) })),
      category_distribution: CATEGORIES_FIXTURE.map((c) => ({
        category_name: c.name_tr,
        count: c.listing_count,
      })),
      revenue_trend: last12Months.map((date, i) => ({
        date,
        value: 40_000 + ((i * 7_500) % 120_000),
      })),
    });
  }),

  http.get(`${apiBaseUrl}/dashboard/activity`, async () => {
    await randomDelay();
    return HttpResponse.json(AUDIT_LOGS_FIXTURE.slice(0, 10));
  }),
];
