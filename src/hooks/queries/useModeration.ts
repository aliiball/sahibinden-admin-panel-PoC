import { queryKeys } from '@/constants/queryKeys';
import { moderationService } from '@/services/ModerationService';
import type { ListParams } from '@/types/common';
import { useQuery } from '@tanstack/react-query';

export const useReports = (params?: ListParams) =>
  useQuery({
    queryKey: queryKeys.moderation.list(params),
    queryFn: () => moderationService.list(params),
    staleTime: 30_000,
    placeholderData: (prev) => prev,
  });

export const useReport = (id: string | undefined) =>
  useQuery({
    queryKey: queryKeys.moderation.detail(id ?? ''),
    queryFn: () => moderationService.getById(id as string),
    enabled: !!id,
  });
