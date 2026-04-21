import { queryKeys } from '@/constants/queryKeys';
import { dashboardService } from '@/services/DashboardService';
import { useQuery } from '@tanstack/react-query';

export const useDashboardStats = () =>
  useQuery({
    queryKey: queryKeys.dashboard.stats,
    queryFn: () => dashboardService.stats(),
  });

export const useDashboardCharts = () =>
  useQuery({
    queryKey: queryKeys.dashboard.charts,
    queryFn: () => dashboardService.charts(),
  });

export const useDashboardActivity = () =>
  useQuery({
    queryKey: queryKeys.dashboard.activity,
    queryFn: () => dashboardService.activity(),
  });
