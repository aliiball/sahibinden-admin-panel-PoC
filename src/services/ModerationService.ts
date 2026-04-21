import { ENDPOINTS } from '@/api/endpoints';
import type { ReportCreate, ReportResponse, ReportUpdate } from '@/models/Report';
import { BaseService } from '@/services/BaseService';

export class ModerationService extends BaseService<ReportResponse, ReportCreate, ReportUpdate> {
  protected readonly endpoint = ENDPOINTS.MODERATION;

  public async dismiss(id: string, note?: string): Promise<ReportResponse> {
    return this.client.post<ReportResponse>(`${this.endpoint}/${id}/dismiss`, { note });
  }

  public async resolve(id: string, note?: string): Promise<ReportResponse> {
    return this.client.post<ReportResponse>(`${this.endpoint}/${id}/resolve`, { note });
  }
}

export const moderationService = new ModerationService();
