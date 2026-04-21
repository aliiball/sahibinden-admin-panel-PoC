import { queryKeys } from '@/constants/queryKeys';
import { listingsService } from '@/services/ListingsService';
import type { ListParams } from '@/types/common';
import { useQuery } from '@tanstack/react-query';

export const useListings = (params?: ListParams) => {
  return useQuery({
    queryKey: queryKeys.listings.list(params),
    queryFn: () => listingsService.list(params),
    staleTime: 60_000,
    placeholderData: (prev) => prev,
  });
};

export const useListing = (id: string | undefined) => {
  return useQuery({
    queryKey: queryKeys.listings.detail(id ?? ''),
    queryFn: () => listingsService.getById(id as string),
    enabled: !!id,
  });
};
