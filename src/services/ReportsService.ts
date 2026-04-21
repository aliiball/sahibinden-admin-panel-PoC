import { apiClient } from '@/api/client';
import { ENDPOINTS } from '@/api/endpoints';
import type { ListParams } from '@/types/common';

export interface ReportAnalyticsQuery extends ListParams {
  report_type: 'listings' | 'users' | 'revenue' | 'activity';
  date_from?: string;
  date_to?: string;
}

export interface ReportAnalyticsSeries {
  label: string;
  data: { x: string; y: number }[];
}

export interface ReportAnalyticsResponse {
  report_type: string;
  total: number;
  series: ReportAnalyticsSeries[];
  rows: Record<string, unknown>[];
}

export class ReportsService {
  public async analytics(params: ReportAnalyticsQuery): Promise<ReportAnalyticsResponse> {
    return apiClient.get<ReportAnalyticsResponse>(`${ENDPOINTS.REPORTS}/analytics`, { params });
  }
}

export const reportsService = new ReportsService();
