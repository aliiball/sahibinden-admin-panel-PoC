import type { ReportStatus, ReportTargetType } from '@/models/enums';

export interface ReportBase {
  target_type: ReportTargetType;
  target_id: string;
  reason: string;
  description?: string | null;
}

export interface ReportCreate extends ReportBase {}

export interface ReportUpdate {
  status?: ReportStatus;
  resolution_note?: string | null;
}

export interface ReportResponse extends ReportBase {
  id: string;
  reporter_id: string;
  reporter_name: string;
  status: ReportStatus;
  resolution_note: string | null;
  resolved_by: string | null;
  resolved_at: string | null;
  created_at: string;
  updated_at: string;
}
