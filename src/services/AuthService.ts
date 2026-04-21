import { apiClient } from '@/api/client';
import { ENDPOINTS } from '@/api/endpoints';
import type { LoginRequest, LoginResponse, RefreshResponse, UserResponse } from '@/models/User';

export class AuthService {
  public async login(credentials: LoginRequest): Promise<LoginResponse> {
    return apiClient.post<LoginResponse>(ENDPOINTS.AUTH.LOGIN, credentials);
  }

  public async logout(): Promise<void> {
    await apiClient.post<void>(ENDPOINTS.AUTH.LOGOUT);
  }

  public async refresh(refreshToken: string): Promise<RefreshResponse> {
    return apiClient.post<RefreshResponse>(ENDPOINTS.AUTH.REFRESH, {
      refresh_token: refreshToken,
    });
  }

  public async me(): Promise<UserResponse> {
    return apiClient.get<UserResponse>(ENDPOINTS.AUTH.ME);
  }
}

export const authService = new AuthService();
