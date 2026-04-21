export const PATHS = {
  ROOT: '/',
  LOGIN: '/login',
  ADMIN: {
    ROOT: '/admin',
    DASHBOARD: '/admin/dashboard',
    LISTINGS: {
      ROOT: '/admin/listings',
      NEW: '/admin/listings/new',
      DETAIL: '/admin/listings/:id',
      EDIT: '/admin/listings/:id/edit',
    },
    USERS: {
      ROOT: '/admin/users',
      DETAIL: '/admin/users/:id',
    },
    CATEGORIES: '/admin/categories',
    LOCATIONS: '/admin/locations',
    ZONINGS: '/admin/zonings',
    REPORTS: '/admin/reports',
    MODERATION: '/admin/moderation',
    PACKAGES: '/admin/packages',
    TRANSACTIONS: '/admin/transactions',
    CONTENT: {
      ROOT: '/admin/content',
      BANNERS: '/admin/content/banners',
      FAQS: '/admin/content/faqs',
      BLOG: '/admin/content/blog',
    },
    SETTINGS: '/admin/settings',
    LOGS: {
      AUDIT: '/admin/logs/audit',
      ACTIVITY: '/admin/logs/activity',
    },
    PROFILE: '/admin/profile',
    NOTIFICATIONS: '/admin/notifications',
  },
  FORBIDDEN: '/403',
  NOT_FOUND: '*',
} as const;

export const buildListingDetail = (id: string) => `/admin/listings/${id}`;
export const buildListingEdit = (id: string) => `/admin/listings/${id}/edit`;
export const buildUserDetail = (id: string) => `/admin/users/${id}`;
