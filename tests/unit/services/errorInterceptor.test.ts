import { normalizeError } from '@/api/interceptors/errorInterceptor';
import type { FastAPIErrorPayload } from '@/api/types';
import { AxiosError, type AxiosHeaders } from 'axios';
import { describe, expect, it } from 'vitest';

const makeError = (status: number, data: unknown): AxiosError<FastAPIErrorPayload> => {
  const err = new AxiosError<FastAPIErrorPayload>('Request failed');
  err.response = {
    status,
    data: data as FastAPIErrorPayload,
    statusText: '',
    headers: {},
    config: { headers: {} as AxiosHeaders },
  };
  return err;
};

describe('errorInterceptor.normalizeError', () => {
  it('normalizes FastAPI string detail', () => {
    const err = makeError(404, { detail: 'Not found' });
    const out = normalizeError(err);
    expect(out).toMatchObject({ code: 'http_404', message: 'Not found', status: 404 });
  });

  it('normalizes FastAPI validation array', () => {
    const err = makeError(422, {
      detail: [
        { loc: ['body', 'email'], msg: 'invalid email', type: 'value_error' },
        { loc: ['body', 'password'], msg: 'too short', type: 'value_error' },
      ],
    });
    const out = normalizeError(err);
    expect(out.code).toBe('validation_error');
    expect(out.fields).toEqual({
      email: ['invalid email'],
      password: ['too short'],
    });
  });

  it('falls back on unknown shapes', () => {
    const err = makeError(500, null);
    const out = normalizeError(err);
    expect(out.status).toBe(500);
  });
});
