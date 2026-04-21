import { queryKeys } from '@/constants/queryKeys';
import { locationsService, zoningsService } from '@/services/LocationsService';
import type { ListParams } from '@/types/common';
import { useQuery } from '@tanstack/react-query';

export const useLocations = (params?: ListParams) =>
  useQuery({
    queryKey: queryKeys.locations.list(params),
    queryFn: () => locationsService.list(params),
    staleTime: 5 * 60_000,
  });

export const useLocationTree = (parentId: string | null | undefined) =>
  useQuery({
    queryKey: queryKeys.locations.tree(parentId ?? undefined),
    queryFn: () => locationsService.children(parentId ?? null),
    staleTime: 5 * 60_000,
  });

export const useZonings = () =>
  useQuery({
    queryKey: queryKeys.locations.zonings,
    queryFn: () => zoningsService.list({ size: 100 }),
    staleTime: 10 * 60_000,
  });
