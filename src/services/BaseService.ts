import { type ApiClient, apiClient } from '@/api/client';
import type { PaginatedResponse } from '@/api/types';
import type { ListParams } from '@/types/common';

export abstract class BaseService<
  TResponse,
  TCreate = Partial<TResponse>,
  TUpdate = Partial<TResponse>,
> {
  protected abstract readonly endpoint: string;
  protected readonly client: ApiClient = apiClient;

  public async list(params?: ListParams): Promise<PaginatedResponse<TResponse>> {
    return this.client.get<PaginatedResponse<TResponse>>(this.endpoint, { params });
  }

  public async getById(id: string): Promise<TResponse> {
    return this.client.get<TResponse>(`${this.endpoint}/${id}`);
  }

  public async create(dto: TCreate): Promise<TResponse> {
    return this.client.post<TResponse>(this.endpoint, dto);
  }

  public async update(id: string, dto: TUpdate): Promise<TResponse> {
    return this.client.patch<TResponse>(`${this.endpoint}/${id}`, dto);
  }

  public async remove(id: string): Promise<void> {
    await this.client.delete<void>(`${this.endpoint}/${id}`);
  }
}
