import type { MediaResponse } from '@/models/Media';
import type { Currency, ListingStatus, ZoningStatus } from '@/models/enums';

export interface ListingBase {
  title: string;
  description: string;
  price: number;
  currency: Currency;
  category_id: string;
  location_id: string;
  area_m2: number;
  zoning_status: ZoningStatus;
}

export interface ListingCreate extends ListingBase {
  media_ids?: string[];
}

export interface ListingUpdate extends Partial<ListingBase> {
  status?: ListingStatus;
}

export interface ListingResponse extends ListingBase {
  id: string;
  status: ListingStatus;
  owner_id: string;
  owner_name: string;
  view_count: number;
  favorite_count: number;
  is_featured: boolean;
  featured_until: string | null;
  media: MediaResponse[];
  created_at: string;
  updated_at: string;
  approved_at: string | null;
  approved_by: string | null;
  rejection_reason: string | null;
}

export interface RejectListingRequest {
  reason: string;
}

export interface FeatureListingRequest {
  duration_days: number;
}
