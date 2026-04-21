import type { PaginatedResponse } from '@/api/types';
import { HttpResponse, delay } from 'msw';

export const MOCK_LATENCY_MIN = 200;
export const MOCK_LATENCY_MAX = 600;

export const randomDelay = async (): Promise<void> => {
  const ms = Math.floor(
    Math.random() * (MOCK_LATENCY_MAX - MOCK_LATENCY_MIN + 1) + MOCK_LATENCY_MIN,
  );
  await delay(ms);
};

export const paginate = <T>(
  items: readonly T[],
  page: number,
  size: number,
): PaginatedResponse<T> => {
  const start = (page - 1) * size;
  const slice = items.slice(start, start + size);
  return {
    items: slice as T[],
    total: items.length,
    page,
    size,
    pages: Math.max(1, Math.ceil(items.length / size)),
  };
};

export const readParams = (url: URL) => {
  const page = Number(url.searchParams.get('page') ?? '1') || 1;
  const size = Number(url.searchParams.get('size') ?? '25') || 25;
  const search = (url.searchParams.get('search') ?? '').trim().toLowerCase();
  return { page, size, search, params: url.searchParams };
};

export const notFound = (message = 'Not found') =>
  HttpResponse.json({ detail: message }, { status: 404 });

export const unauthorized = (message = 'Unauthorized') =>
  HttpResponse.json({ detail: message }, { status: 401 });

export const badRequest = (message = 'Bad request') =>
  HttpResponse.json({ detail: message }, { status: 400 });

export const validationError = (fields: Record<string, string>) =>
  HttpResponse.json(
    {
      detail: Object.entries(fields).map(([key, msg]) => ({
        loc: ['body', key],
        msg,
        type: 'value_error',
      })),
    },
    { status: 422 },
  );

export const isoNow = (): string => new Date().toISOString();

export const daysAgo = (n: number): string => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
};

export const daysFromNow = (n: number): string => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString();
};

export const randomId = (prefix = ''): string =>
  `${prefix}${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36)}`;

export const cycle = <T>(items: readonly T[], i: number): T => {
  if (items.length === 0) throw new Error('cycle() called on empty array');
  const item = items[Math.abs(i) % items.length];
  if (item === undefined) throw new Error('cycle() got undefined — non-dense array?');
  return item;
};
