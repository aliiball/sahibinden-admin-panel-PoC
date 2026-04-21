import { ENDPOINTS } from '@/api/endpoints';
import type { ListingCreate, ListingResponse, ListingUpdate } from '@/models/Listing';
import { BaseService } from '@/services/BaseService';

export class ListingsService extends BaseService<ListingResponse, ListingCreate, ListingUpdate> {
  protected readonly endpoint = ENDPOINTS.LISTINGS;

  public async approve(id: string): Promise<ListingResponse> {
    return this.client.post<ListingResponse>(`${this.endpoint}/${id}/approve`);
  }

  public async reject(id: string, reason: string): Promise<ListingResponse> {
    return this.client.post<ListingResponse>(`${this.endpoint}/${id}/reject`, { reason });
  }

  public async feature(id: string, durationDays: number): Promise<ListingResponse> {
    return this.client.post<ListingResponse>(`${this.endpoint}/${id}/feature`, {
      duration_days: durationDays,
    });
  }
}

export const listingsService = new ListingsService();
