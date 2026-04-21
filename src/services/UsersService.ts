import { ENDPOINTS } from '@/api/endpoints';
import type { BanUserRequest, UserCreate, UserResponse, UserUpdate } from '@/models/User';
import type { UserRole } from '@/models/enums';
import { BaseService } from '@/services/BaseService';

export class UsersService extends BaseService<UserResponse, UserCreate, UserUpdate> {
  protected readonly endpoint = ENDPOINTS.USERS;

  public async ban(id: string, payload: BanUserRequest): Promise<UserResponse> {
    return this.client.post<UserResponse>(`${this.endpoint}/${id}/ban`, payload);
  }

  public async unban(id: string): Promise<UserResponse> {
    return this.client.post<UserResponse>(`${this.endpoint}/${id}/unban`);
  }

  public async changeRole(id: string, role: UserRole): Promise<UserResponse> {
    return this.client.post<UserResponse>(`${this.endpoint}/${id}/role`, { role });
  }

  public async verify(id: string): Promise<UserResponse> {
    return this.client.post<UserResponse>(`${this.endpoint}/${id}/verify`);
  }
}

export const usersService = new UsersService();
