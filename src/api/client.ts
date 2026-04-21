import { authInterceptor } from '@/api/interceptors/authInterceptor';
import { errorInterceptor } from '@/api/interceptors/errorInterceptor';
import { createRefreshInterceptor } from '@/api/interceptors/refreshInterceptor';
import { apiBaseUrl } from '@/utils/env';
import axios, { type AxiosInstance, type AxiosRequestConfig } from 'axios';

export class ApiClient {
  private static _instance: ApiClient | null = null;
  public readonly axios: AxiosInstance;

  private constructor() {
    this.axios = axios.create({
      baseURL: apiBaseUrl,
      timeout: 15000,
      headers: { 'Content-Type': 'application/json' },
    });
    this.applyInterceptors();
  }

  public static getInstance(): ApiClient {
    if (!ApiClient._instance) {
      ApiClient._instance = new ApiClient();
    }
    return ApiClient._instance;
  }

  private applyInterceptors(): void {
    this.axios.interceptors.request.use(authInterceptor);
    this.axios.interceptors.response.use(
      (response) => response,
      createRefreshInterceptor(this.axios),
    );
    this.axios.interceptors.response.use((response) => response, errorInterceptor);
  }

  public async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const res = await this.axios.get<T>(url, config);
    return res.data;
  }

  public async post<T>(url: string, body?: unknown, config?: AxiosRequestConfig): Promise<T> {
    const res = await this.axios.post<T>(url, body, config);
    return res.data;
  }

  public async put<T>(url: string, body?: unknown, config?: AxiosRequestConfig): Promise<T> {
    const res = await this.axios.put<T>(url, body, config);
    return res.data;
  }

  public async patch<T>(url: string, body?: unknown, config?: AxiosRequestConfig): Promise<T> {
    const res = await this.axios.patch<T>(url, body, config);
    return res.data;
  }

  public async delete<T = void>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const res = await this.axios.delete<T>(url, config);
    return res.data;
  }
}

export const apiClient = ApiClient.getInstance();
