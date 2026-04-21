import type { UserRole, UserStatus } from '@/models/enums';

export interface UserBase {
  email: string;
  full_name: string;
  phone?: string | null;
  role: UserRole;
}

export interface UserCreate extends UserBase {
  password: string;
}

export interface UserUpdate extends Partial<UserBase> {
  status?: UserStatus;
}

export interface UserResponse extends UserBase {
  id: string;
  status: UserStatus;
  avatar_url: string | null;
  email_verified: boolean;
  phone_verified: boolean;
  listing_count: number;
  created_at: string;
  updated_at: string;
  last_login_at: string | null;
  banned_until: string | null;
  ban_reason: string | null;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  refresh_token: string;
  token_type: 'bearer';
  user: UserResponse;
}

export interface RefreshRequest {
  refresh_token: string;
}

export interface RefreshResponse {
  access_token: string;
  refresh_token: string;
  token_type: 'bearer';
}

export interface BanUserRequest {
  reason: string;
  duration_days: number | null;
}

export interface ChangeRoleRequest {
  role: UserRole;
}
