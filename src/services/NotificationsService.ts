import { apiClient } from '@/api/client';
import { ENDPOINTS } from '@/api/endpoints';

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  is_read: boolean;
  link: string | null;
  created_at: string;
}

export interface NotificationListResponse {
  items: NotificationItem[];
  unread_count: number;
}

export class NotificationsService {
  public async list(): Promise<NotificationListResponse> {
    return apiClient.get<NotificationListResponse>(ENDPOINTS.NOTIFICATIONS);
  }

  public async markAsRead(id: string): Promise<void> {
    await apiClient.post<void>(`${ENDPOINTS.NOTIFICATIONS}/${id}/read`);
  }
}

export const notificationsService = new NotificationsService();
