export const STORAGE_KEYS = {
  THEME: 'aperant.theme',
  LOCALE: 'aperant.locale',
  ACCESS_TOKEN: 'aperant.access_token',
  REFRESH_TOKEN: 'aperant.refresh_token',
  USER: 'aperant.user',
} as const;

type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];

export const storage = {
  get: (key: StorageKey): string | null => {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set: (key: StorageKey, value: string): void => {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      /* ignore quota errors */
    }
  },
  remove: (key: StorageKey): void => {
    try {
      window.localStorage.removeItem(key);
    } catch {
      /* ignore */
    }
  },
  getJSON: <T>(key: StorageKey): T | null => {
    const raw = storage.get(key);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  },
  setJSON: <T>(key: StorageKey, value: T): void => {
    storage.set(key, JSON.stringify(value));
  },
};
