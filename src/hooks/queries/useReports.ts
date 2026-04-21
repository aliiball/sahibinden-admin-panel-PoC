import { queryKeys } from '@/constants/queryKeys';
import { type ReportAnalyticsQuery, reportsService } from '@/services/ReportsService';
import { useQuery } from '@tanstack/react-query';

export const useReportAnalytics = (params: ReportAnalyticsQuery, enabled = true) =>
  useQuery({
    queryKey: queryKeys.reports.analytics(params),
    queryFn: () => reportsService.analytics(params),
    enabled,
  });
