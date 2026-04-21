import { apiClient } from '@/api/client';
import { ENDPOINTS } from '@/api/endpoints';
import type { PaginatedResponse } from '@/api/types';
import type { ActivityLogResponse } from '@/models/ActivityLog';
import type { AuditLogResponse } from '@/models/AuditLog';
import type { ListParams } from '@/types/common';

export class LogsService {
  public async auditList(params?: ListParams): Promise<PaginatedResponse<AuditLogResponse>> {
    return apiClient.get<PaginatedResponse<AuditLogResponse>>(ENDPOINTS.LOGS.AUDIT, { params });
  }

  public async activityList(params?: ListParams): Promise<PaginatedResponse<ActivityLogResponse>> {
    return apiClient.get<PaginatedResponse<ActivityLogResponse>>(ENDPOINTS.LOGS.ACTIVITY, {
      params,
    });
  }
}

export const logsService = new LogsService();
