import type { RefreshResponse } from '@/models/User';
import { store } from '@/store';
import { logout, setTokens } from '@/store/slices/authSlice';
import { apiBaseUrl } from '@/utils/env';
import axios, { type AxiosError, type AxiosInstance, type InternalAxiosRequestConfig } from 'axios';

type RetriableConfig = InternalAxiosRequestConfig & { _retried?: boolean };

const refreshClient: AxiosInstance = axios.create({
  baseURL: apiBaseUrl,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

let pendingRefresh: Promise<string | null> | null = null;

const refreshTokens = async (): Promise<string | null> => {
  const { refreshToken } = store.getState().auth;
  if (!refreshToken) return null;
  try {
    const { data } = await refreshClient.post<RefreshResponse>('/auth/refresh', {
      refresh_token: refreshToken,
    });
    store.dispatch(setTokens({ accessToken: data.access_token, refreshToken: data.refresh_token }));
    return data.access_token;
  } catch {
    store.dispatch(logout());
    return null;
  }
};

export const createRefreshInterceptor = (client: AxiosInstance) => {
  return async (error: AxiosError): Promise<unknown> => {
    const original = error.config as RetriableConfig | undefined;
    const status = error.response?.status;

    if (status !== 401 || !original || original._retried) {
      return Promise.reject(error);
    }

    const isRefreshCall = original.url?.includes('/auth/refresh');
    const isLoginCall = original.url?.includes('/auth/login');
    if (isRefreshCall || isLoginCall) {
      return Promise.reject(error);
    }

    original._retried = true;

    pendingRefresh ??= refreshTokens().finally(() => {
      pendingRefresh = null;
    });
    const newToken = await pendingRefresh;

    if (!newToken) {
      return Promise.reject(error);
    }

    original.headers ??= {} as never;
    (original.headers as Record<string, string>).Authorization = `Bearer ${newToken}`;
    return client(original);
  };
};
