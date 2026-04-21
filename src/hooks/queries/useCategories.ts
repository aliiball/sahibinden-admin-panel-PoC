import { queryKeys } from '@/constants/queryKeys';
import { categoriesService } from '@/services/CategoriesService';
import type { ListParams } from '@/types/common';
import { useQuery } from '@tanstack/react-query';

export const useCategories = (params?: ListParams) =>
  useQuery({
    queryKey: queryKeys.categories.list(params),
    queryFn: () => categoriesService.list(params),
    staleTime: 5 * 60_000,
  });

export const useCategory = (id: string | undefined) =>
  useQuery({
    queryKey: queryKeys.categories.detail(id ?? ''),
    queryFn: () => categoriesService.getById(id as string),
    enabled: !!id,
  });
