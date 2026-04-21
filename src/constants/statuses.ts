export const LISTING_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  EXPIRED: 'expired',
} as const;

export type ListingStatus = (typeof LISTING_STATUS)[keyof typeof LISTING_STATUS];

export const USER_STATUS = {
  ACTIVE: 'active',
  BANNED: 'banned',
  PENDING_VERIFICATION: 'pending_verification',
} as const;

export type UserStatus = (typeof USER_STATUS)[keyof typeof USER_STATUS];

export const TRANSACTION_STATUS = {
  PENDING: 'pending',
  COMPLETED: 'completed',
  REFUNDED: 'refunded',
  FAILED: 'failed',
} as const;

export type TransactionStatus = (typeof TRANSACTION_STATUS)[keyof typeof TRANSACTION_STATUS];

export const REPORT_STATUS = {
  OPEN: 'open',
  IN_REVIEW: 'in_review',
  RESOLVED: 'resolved',
  DISMISSED: 'dismissed',
} as const;

export type ReportStatus = (typeof REPORT_STATUS)[keyof typeof REPORT_STATUS];

export const ZONING_STATUS = {
  IMARLI: 'imarli',
  IMARSIZ: 'imarsiz',
  KOY_YERLESIK: 'koy_yerlesik',
  IHTILAFLI: 'ihtilafli',
  TARIM: 'tarim',
} as const;

export type ZoningStatus = (typeof ZONING_STATUS)[keyof typeof ZONING_STATUS];
