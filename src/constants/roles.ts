export const ROLES = {
  SUPER_ADMIN: 'super_admin',
  MODERATOR: 'moderator',
  CONTENT_MANAGER: 'content_manager',
  END_USER: 'end_user',
} as const;

export type UserRole = (typeof ROLES)[keyof typeof ROLES];

export const ADMIN_ROLES: readonly UserRole[] = [
  ROLES.SUPER_ADMIN,
  ROLES.MODERATOR,
  ROLES.CONTENT_MANAGER,
];

export type Permission =
  | 'listings.approve'
  | 'listings.reject'
  | 'listings.feature'
  | 'listings.delete'
  | 'listings.create'
  | 'listings.edit'
  | 'users.ban'
  | 'users.changeRole'
  | 'users.delete'
  | 'categories.manage'
  | 'locations.manage'
  | 'packages.manage'
  | 'transactions.refund'
  | 'content.manage'
  | 'settings.manage'
  | 'moderation.act'
  | 'reports.view'
  | 'logs.view';

const SUPER_ADMIN_PERMS: readonly Permission[] = [
  'listings.approve',
  'listings.reject',
  'listings.feature',
  'listings.delete',
  'listings.create',
  'listings.edit',
  'users.ban',
  'users.changeRole',
  'users.delete',
  'categories.manage',
  'locations.manage',
  'packages.manage',
  'transactions.refund',
  'content.manage',
  'settings.manage',
  'moderation.act',
  'reports.view',
  'logs.view',
];

const MODERATOR_PERMS: readonly Permission[] = [
  'listings.approve',
  'listings.reject',
  'listings.feature',
  'listings.edit',
  'users.ban',
  'moderation.act',
  'reports.view',
];

const CONTENT_MANAGER_PERMS: readonly Permission[] = [
  'listings.edit',
  'categories.manage',
  'locations.manage',
  'content.manage',
  'reports.view',
];

export const ROLE_PERMISSIONS: Record<UserRole, readonly Permission[]> = {
  [ROLES.SUPER_ADMIN]: SUPER_ADMIN_PERMS,
  [ROLES.MODERATOR]: MODERATOR_PERMS,
  [ROLES.CONTENT_MANAGER]: CONTENT_MANAGER_PERMS,
  [ROLES.END_USER]: [],
};

export const hasPermission = (role: UserRole | null | undefined, perm: Permission): boolean => {
  if (!role) return false;
  return ROLE_PERMISSIONS[role]?.includes(perm) ?? false;
};
