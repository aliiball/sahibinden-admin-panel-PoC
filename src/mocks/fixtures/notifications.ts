import { daysAgo } from '@/mocks/utils';
import type { NotificationItem } from '@/services/NotificationsService';

export const NOTIFICATIONS_FIXTURE: NotificationItem[] = [
  {
    id: 'ntf_1',
    title: 'Yeni ilan onay bekliyor',
    body: 'Kadıköy Caddebostan — 450 m² arsa',
    is_read: false,
    link: '/admin/listings',
    created_at: daysAgo(0),
  },
  {
    id: 'ntf_2',
    title: 'Yeni şikayet bildirimi',
    body: 'İlan şüpheli olarak işaretlendi',
    is_read: false,
    link: '/admin/moderation',
    created_at: daysAgo(0),
  },
  {
    id: 'ntf_3',
    title: 'Yeni kullanıcı kaydı',
    body: 'Mehmet Yılmaz platforma katıldı',
    is_read: true,
    link: '/admin/users',
    created_at: daysAgo(1),
  },
  {
    id: 'ntf_4',
    title: 'Aylık rapor hazır',
    body: 'Mart ayı gelir raporu oluşturuldu',
    is_read: true,
    link: '/admin/reports',
    created_at: daysAgo(3),
  },
];
