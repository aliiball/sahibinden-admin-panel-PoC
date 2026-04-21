type EnvKey = keyof ImportMetaEnv;

export const getEnv = (key: EnvKey, fallback = ''): string => {
  const value = import.meta.env[key];
  return typeof value === 'string' && value.length > 0 ? value : fallback;
};

export const getBoolEnv = (key: EnvKey, fallback = false): boolean => {
  const raw = import.meta.env[key];
  if (raw === 'true') return true;
  if (raw === 'false') return false;
  return fallback;
};

export const isDev = import.meta.env.DEV;
export const isProd = import.meta.env.PROD;
export const useMocks = getBoolEnv('VITE_USE_MOCKS', false);

const baseUrl = import.meta.env.BASE_URL ?? '/';
const defaultApiBase = `${baseUrl.replace(/\/$/, '')}/api/v1`;
export const apiBaseUrl = getEnv('VITE_API_BASE_URL', defaultApiBase);
export const appVersion = getEnv('VITE_APP_VERSION', '0.0.0');
