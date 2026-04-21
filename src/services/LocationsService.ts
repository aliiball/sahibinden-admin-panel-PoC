import { apiClient } from '@/api/client';
import { ENDPOINTS } from '@/api/endpoints';
import type {
  LocationCreate,
  LocationResponse,
  LocationUpdate,
  ZoningStatusCreate,
  ZoningStatusResponse,
  ZoningStatusUpdate,
} from '@/models/Location';
import { BaseService } from '@/services/BaseService';

export class LocationsService extends BaseService<
  LocationResponse,
  LocationCreate,
  LocationUpdate
> {
  protected readonly endpoint = ENDPOINTS.LOCATIONS;

  public async children(parentId: string | null): Promise<LocationResponse[]> {
    return apiClient.get<LocationResponse[]>(`${this.endpoint}/tree`, {
      params: { parent_id: parentId },
    });
  }
}

export class ZoningsService extends BaseService<
  ZoningStatusResponse,
  ZoningStatusCreate,
  ZoningStatusUpdate
> {
  protected readonly endpoint = ENDPOINTS.ZONINGS;
}

export const locationsService = new LocationsService();
export const zoningsService = new ZoningsService();
