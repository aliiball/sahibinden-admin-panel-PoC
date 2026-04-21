import { TRANSACTION_STATUS } from '@/constants/statuses';
import { TRANSACTIONS_FIXTURE } from '@/mocks/fixtures/transactions';
import { notFound, paginate, randomDelay, readParams } from '@/mocks/utils';
import type { TransactionResponse } from '@/models/Transaction';
import { apiBaseUrl } from '@/utils/env';
import { http, HttpResponse } from 'msw';

const store: TransactionResponse[] = [...TRANSACTIONS_FIXTURE];

export const transactionsHandlers = [
  http.get(`${apiBaseUrl}/transactions`, async ({ request }) => {
    await randomDelay();
    const url = new URL(request.url);
    const { page, size, search, params } = readParams(url);
    const status = params.get('status');
    let items = store;
    if (status) items = items.filter((t) => t.status === status);
    if (search) {
      items = items.filter(
        (t) =>
          t.user_name.toLocaleLowerCase('tr').includes(search) ||
          t.reference_code.toLowerCase().includes(search),
      );
    }
    return HttpResponse.json(paginate(items, page, size));
  }),

  http.get(`${apiBaseUrl}/transactions/:id`, async ({ params }) => {
    await randomDelay();
    const t = store.find((x) => x.id === params.id);
    return t ? HttpResponse.json(t) : notFound();
  }),

  http.post(`${apiBaseUrl}/transactions/:id/refund`, async ({ params }) => {
    await randomDelay();
    const idx = store.findIndex((t) => t.id === params.id);
    if (idx < 0) return notFound();
    const current = store[idx] as TransactionResponse;
    const updated: TransactionResponse = {
      ...current,
      status: TRANSACTION_STATUS.REFUNDED,
      refunded_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    store[idx] = updated;
    return HttpResponse.json(updated);
  }),
];
