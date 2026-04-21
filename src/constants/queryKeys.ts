import type { ListParams } from '@/types/common';

export const queryKeys = {
  auth: {
    me: ['auth', 'me'] as const,
  },
  listings: {
    all: ['listings'] as const,
    list: (params?: ListParams) => ['listings', 'list', params ?? {}] as const,
    detail: (id: string) => ['listings', 'detail', id] as const,
  },
  users: {
    all: ['users'] as const,
    list: (params?: ListParams) => ['users', 'list', params ?? {}] as const,
    detail: (id: string) => ['users', 'detail', id] as const,
  },
  categories: {
    all: ['categories'] as const,
    list: (params?: ListParams) => ['categories', 'list', params ?? {}] as const,
    detail: (id: string) => ['categories', 'detail', id] as const,
  },
  locations: {
    all: ['locations'] as const,
    list: (params?: ListParams) => ['locations', 'list', params ?? {}] as const,
    tree: (parentId?: string) => ['locations', 'tree', parentId ?? 'root'] as const,
    zonings: ['locations', 'zonings'] as const,
  },
  reports: {
    all: ['reports'] as const,
    list: (params?: ListParams) => ['reports', 'list', params ?? {}] as const,
    detail: (id: string) => ['reports', 'detail', id] as const,
    analytics: (params?: ListParams) => ['reports', 'analytics', params ?? {}] as const,
  },
  moderation: {
    all: ['moderation'] as const,
    list: (params?: ListParams) => ['moderation', 'list', params ?? {}] as const,
    detail: (id: string) => ['moderation', 'detail', id] as const,
  },
  packages: {
    all: ['packages'] as const,
    list: (params?: ListParams) => ['packages', 'list', params ?? {}] as const,
    detail: (id: string) => ['packages', 'detail', id] as const,
  },
  transactions: {
    all: ['transactions'] as const,
    list: (params?: ListParams) => ['transactions', 'list', params ?? {}] as const,
    detail: (id: string) => ['transactions', 'detail', id] as const,
  },
  content: {
    banners: {
      all: ['content', 'banners'] as const,
      list: (params?: ListParams) => ['content', 'banners', 'list', params ?? {}] as const,
      detail: (id: string) => ['content', 'banners', 'detail', id] as const,
    },
    faqs: {
      all: ['content', 'faqs'] as const,
      list: (params?: ListParams) => ['content', 'faqs', 'list', params ?? {}] as const,
      detail: (id: string) => ['content', 'faqs', 'detail', id] as const,
    },
    blog: {
      all: ['content', 'blog'] as const,
      list: (params?: ListParams) => ['content', 'blog', 'list', params ?? {}] as const,
      detail: (id: string) => ['content', 'blog', 'detail', id] as const,
    },
  },
  settings: {
    all: ['settings'] as const,
    list: (params?: ListParams) => ['settings', 'list', params ?? {}] as const,
  },
  logs: {
    audit: (params?: ListParams) => ['logs', 'audit', params ?? {}] as const,
    activity: (params?: ListParams) => ['logs', 'activity', params ?? {}] as const,
  },
  dashboard: {
    stats: ['dashboard', 'stats'] as const,
    charts: ['dashboard', 'charts'] as const,
    activity: ['dashboard', 'activity'] as const,
  },
  notifications: {
    list: ['notifications', 'list'] as const,
  },
} as const;
