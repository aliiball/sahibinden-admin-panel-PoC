import { ROLES, hasPermission } from '@/constants/roles';
import { describe, expect, it } from 'vitest';

describe('hasPermission', () => {
  it('super_admin has every permission', () => {
    expect(hasPermission(ROLES.SUPER_ADMIN, 'listings.approve')).toBe(true);
    expect(hasPermission(ROLES.SUPER_ADMIN, 'settings.manage')).toBe(true);
  });

  it('moderator cannot manage settings', () => {
    expect(hasPermission(ROLES.MODERATOR, 'settings.manage')).toBe(false);
    expect(hasPermission(ROLES.MODERATOR, 'listings.approve')).toBe(true);
  });

  it('end user has no admin permissions', () => {
    expect(hasPermission(ROLES.END_USER, 'listings.approve')).toBe(false);
  });

  it('returns false when role is undefined', () => {
    expect(hasPermission(undefined, 'listings.approve')).toBe(false);
  });
});
