import { USERS_FIXTURE } from '@/mocks/fixtures/users';
import { cycle, daysAgo } from '@/mocks/utils';
import type { ActivityLogResponse } from '@/models/ActivityLog';
import type { AuditLogResponse } from '@/models/AuditLog';

const ADMIN_ACTIONS = [
  'listing.approve',
  'listing.reject',
  'listing.delete',
  'user.ban',
  'user.role_change',
  'category.update',
  'package.create',
  'banner.update',
];

const USER_ACTIONS = [
  'login',
  'logout',
  'listing.create',
  'listing.update',
  'favorite.add',
  'message.send',
  'profile.update',
];

export const AUDIT_LOGS_FIXTURE: AuditLogResponse[] = Array.from({ length: 60 }, (_, i) => {
  const action = cycle(ADMIN_ACTIONS, i);
  const [targetType = 'unknown'] = action.split('.');
  return {
    id: `aud_${5000 + i}`,
    admin_id: 'usr_admin',
    admin_name: 'Aperant Yönetici',
    action,
    target_type: targetType,
    target_id: `tgt_${i}`,
    target_label: `Hedef #${i}`,
    details: { note: 'Sistem tarafından otomatik kaydedildi' },
    ip_address: `88.${(i * 17) % 255}.${(i * 29) % 255}.${(i * 41) % 255}`,
    user_agent: 'Mozilla/5.0 Aperant Admin',
    created_at: daysAgo(((i * 2) % 90) + 1),
  };
});

export const ACTIVITY_LOGS_FIXTURE: ActivityLogResponse[] = Array.from({ length: 120 }, (_, i) => {
  const u = cycle(USERS_FIXTURE, i * 3 + 2);
  return {
    id: `act_${6000 + i}`,
    user_id: u.id,
    user_name: u.full_name,
    action: cycle(USER_ACTIONS, i),
    details: {},
    ip_address: `88.${(i * 11) % 255}.${(i * 23) % 255}.${(i * 37) % 255}`,
    created_at: daysAgo(((i * 3) % 60) + 1),
  };
});
