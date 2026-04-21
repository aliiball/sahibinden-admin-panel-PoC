import type { PackageType } from '@/models/enums';

export interface PackageBase {
  name_tr: string;
  name_en: string;
  type: PackageType;
  price: number;
  currency: 'TRY';
  duration_days: number;
  benefits_tr: string[];
  benefits_en: string[];
  is_active: boolean;
  sort_order: number;
}

export interface PackageCreate extends PackageBase {}

export interface PackageUpdate extends Partial<PackageBase> {}

export interface PackageResponse extends PackageBase {
  id: string;
  purchase_count: number;
  created_at: string;
  updated_at: string;
}
