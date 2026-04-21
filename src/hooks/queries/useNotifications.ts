import { queryKeys } from '@/constants/queryKeys';
import { notificationsService } from '@/services/NotificationsService';
import { useQuery } from '@tanstack/react-query';

export const useNotifications = () =>
  useQuery({
    queryKey: queryKeys.notifications.list,
    queryFn: () => notificationsService.list(),
    staleTime: 30_000,
  });
