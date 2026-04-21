import { queryKeys } from '@/constants/queryKeys';
import { settingsService } from '@/services/SettingsService';
import type { ListParams } from '@/types/common';
import { useQuery } from '@tanstack/react-query';

export const useSettings = (params?: ListParams) =>
  useQuery({
    queryKey: queryKeys.settings.list(params),
    queryFn: () => settingsService.list(params),
    staleTime: 60_000,
  });
