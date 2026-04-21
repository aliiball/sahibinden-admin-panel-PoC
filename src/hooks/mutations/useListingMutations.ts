import { queryKeys } from '@/constants/queryKeys';
import type { ListingCreate, ListingUpdate } from '@/models/Listing';
import { listingsService } from '@/services/ListingsService';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useCreateListing = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (dto: ListingCreate) => listingsService.create(dto),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.listings.all }),
  });
};

export const useUpdateListing = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, dto }: { id: string; dto: ListingUpdate }) =>
      listingsService.update(id, dto),
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: queryKeys.listings.all });
      qc.invalidateQueries({ queryKey: queryKeys.listings.detail(vars.id) });
    },
  });
};

export const useDeleteListing = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => listingsService.remove(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.listings.all }),
  });
};

export const useApproveListing = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => listingsService.approve(id),
    onSuccess: (_data, id) => {
      qc.invalidateQueries({ queryKey: queryKeys.listings.all });
      qc.invalidateQueries({ queryKey: queryKeys.listings.detail(id) });
    },
  });
};

export const useRejectListing = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, reason }: { id: string; reason: string }) =>
      listingsService.reject(id, reason),
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: queryKeys.listings.all });
      qc.invalidateQueries({ queryKey: queryKeys.listings.detail(vars.id) });
    },
  });
};

export const useFeatureListing = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, durationDays }: { id: string; durationDays: number }) =>
      listingsService.feature(id, durationDays),
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: queryKeys.listings.all });
      qc.invalidateQueries({ queryKey: queryKeys.listings.detail(vars.id) });
    },
  });
};
