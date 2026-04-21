import type { ApiError, FastAPIErrorPayload, FastAPIValidationError } from '@/api/types';
import type { AxiosError } from 'axios';

const isValidationArray = (detail: unknown): detail is FastAPIValidationError[] => {
  return Array.isArray(detail) && detail.every((d) => d && typeof d === 'object' && 'msg' in d);
};

export const normalizeError = (error: AxiosError<FastAPIErrorPayload>): ApiError => {
  const status = error.response?.status ?? 0;
  const data = error.response?.data;

  if (data && typeof data === 'object' && 'detail' in data) {
    const detail = data.detail;
    if (typeof detail === 'string') {
      return { code: `http_${status}`, message: detail, status };
    }
    if (isValidationArray(detail)) {
      const fields: Record<string, string[]> = {};
      for (const err of detail) {
        const key = err.loc.filter((v) => v !== 'body').join('.') || '_';
        if (!fields[key]) fields[key] = [];
        fields[key].push(err.msg);
      }
      return {
        code: 'validation_error',
        message: detail[0]?.msg ?? 'Validation error',
        status,
        fields,
      };
    }
  }

  return {
    code: `http_${status}`,
    message: error.message || 'Unknown error',
    status,
  };
};

export const errorInterceptor = (error: AxiosError<FastAPIErrorPayload>): Promise<never> => {
  return Promise.reject(normalizeError(error));
};
