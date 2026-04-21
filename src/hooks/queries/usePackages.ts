import { queryKeys } from '@/constants/queryKeys';
import { packagesService } from '@/services/PackagesService';
import type { ListParams } from '@/types/common';
import { useQuery } from '@tanstack/react-query';

export const usePackages = (params?: ListParams) =>
  useQuery({
    queryKey: queryKeys.packages.list(params),
    queryFn: () => packagesService.list(params),
    staleTime: 5 * 60_000,
  });

export const usePackage = (id: string | undefined) =>
  useQuery({
    queryKey: queryKeys.packages.detail(id ?? ''),
    queryFn: () => packagesService.getById(id as string),
    enabled: !!id,
  });
