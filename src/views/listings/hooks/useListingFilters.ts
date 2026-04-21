import type { ListingStatus } from '@/constants/statuses';
import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

export interface ListingFilters {
  status?: ListingStatus;
  category_id?: string;
  location_id?: string;
  price_min?: number;
  price_max?: number;
  date_from?: string;
  date_to?: string;
  search?: string;
  page: number;
  size: number;
  [key: string]: unknown;
}

const toNum = (v: string | null): number | undefined =>
  v && !Number.isNaN(Number(v)) ? Number(v) : undefined;

export const useListingFilters = () => {
  const [params, setParams] = useSearchParams();

  const filters: ListingFilters = useMemo(
    () => ({
      status: (params.get('status') as ListingStatus) || undefined,
      category_id: params.get('category_id') || undefined,
      location_id: params.get('location_id') || undefined,
      price_min: toNum(params.get('price_min')),
      price_max: toNum(params.get('price_max')),
      date_from: params.get('date_from') || undefined,
      date_to: params.get('date_to') || undefined,
      search: params.get('search') || undefined,
      page: toNum(params.get('page')) ?? 1,
      size: toNum(params.get('size')) ?? 25,
    }),
    [params],
  );

  const update = useCallback(
    (patch: Partial<ListingFilters>) => {
      const next = new URLSearchParams(params);
      for (const [k, v] of Object.entries(patch)) {
        if (v === undefined || v === '' || v === null) {
          next.delete(k);
        } else {
          next.set(k, String(v));
        }
      }
      if (!('page' in patch)) next.delete('page');
      setParams(next, { replace: true });
    },
    [params, setParams],
  );

  const reset = useCallback(() => setParams(new URLSearchParams(), { replace: true }), [setParams]);

  return { filters, update, reset };
};
