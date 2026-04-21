import type { LocationLevel, ZoningStatus } from '@/models/enums';

export interface LocationBase {
  code: string;
  name: string;
  level: LocationLevel;
  parent_id: string | null;
}

export interface LocationCreate extends LocationBase {}

export interface LocationUpdate extends Partial<LocationBase> {}

export interface LocationResponse extends LocationBase {
  id: string;
  child_count: number;
  created_at: string;
  updated_at: string;
}

export interface ZoningStatusBase {
  code: ZoningStatus;
  name_tr: string;
  name_en: string;
  description_tr?: string | null;
  description_en?: string | null;
  is_active: boolean;
}

export interface ZoningStatusCreate extends ZoningStatusBase {}

export interface ZoningStatusUpdate extends Partial<ZoningStatusBase> {}

export interface ZoningStatusResponse extends ZoningStatusBase {
  id: string;
  created_at: string;
  updated_at: string;
}
