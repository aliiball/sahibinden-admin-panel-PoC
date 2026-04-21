import { apiClient } from '@/api/client';
import { ENDPOINTS } from '@/api/endpoints';
import type { AuditLogResponse } from '@/models/AuditLog';

export interface DashboardStats {
  active_listings: number;
  active_listings_change_pct: number;
  pending_approvals: number;
  registered_users: number;
  registered_users_growth_pct: number;
  monthly_revenue: number;
  monthly_revenue_currency: 'TRY';
}

export interface DashboardChartPoint {
  date: string;
  value: number;
}

export interface DashboardCategorySlice {
  category_name: string;
  count: number;
}

export interface DashboardCharts {
  listings_trend: DashboardChartPoint[];
  users_per_day: DashboardChartPoint[];
  category_distribution: DashboardCategorySlice[];
  revenue_trend: DashboardChartPoint[];
}

export class DashboardService {
  public async stats(): Promise<DashboardStats> {
    return apiClient.get<DashboardStats>(ENDPOINTS.DASHBOARD.STATS);
  }

  public async charts(): Promise<DashboardCharts> {
    return apiClient.get<DashboardCharts>(ENDPOINTS.DASHBOARD.CHARTS);
  }

  public async activity(): Promise<AuditLogResponse[]> {
    return apiClient.get<AuditLogResponse[]>(ENDPOINTS.DASHBOARD.ACTIVITY);
  }
}

export const dashboardService = new DashboardService();
