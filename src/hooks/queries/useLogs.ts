import { queryKeys } from '@/constants/queryKeys';
import { logsService } from '@/services/LogsService';
import type { ListParams } from '@/types/common';
import { useQuery } from '@tanstack/react-query';

export const useAuditLogs = (params?: ListParams) =>
  useQuery({
    queryKey: queryKeys.logs.audit(params),
    queryFn: () => logsService.auditList(params),
    placeholderData: (prev) => prev,
  });

export const useActivityLogs = (params?: ListParams) =>
  useQuery({
    queryKey: queryKeys.logs.activity(params),
    queryFn: () => logsService.activityList(params),
    placeholderData: (prev) => prev,
  });
