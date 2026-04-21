export type {
  ListingStatus,
  UserStatus,
  TransactionStatus,
  ReportStatus,
  ZoningStatus,
} from '@/constants/statuses';

export type { UserRole } from '@/constants/roles';

export type Currency = 'TRY' | 'USD' | 'EUR';

export type LocationLevel = 'province' | 'district' | 'neighborhood';

export type PackageType = 'featured' | 'boost' | 'premium';

export type PaymentMethod = 'credit_card' | 'bank_transfer' | 'wallet';

export type ReportTargetType = 'listing' | 'user' | 'message';

export type BlogPostStatus = 'draft' | 'published' | 'archived';
