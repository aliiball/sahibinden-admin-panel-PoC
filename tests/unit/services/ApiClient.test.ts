import { ApiClient } from '@/api/client';
import { describe, expect, it } from 'vitest';

describe('ApiClient', () => {
  it('returns the same instance when getInstance is called twice', () => {
    const a = ApiClient.getInstance();
    const b = ApiClient.getInstance();
    expect(a).toBe(b);
  });

  it('exposes axios instance', () => {
    const client = ApiClient.getInstance();
    expect(client.axios).toBeDefined();
    expect(typeof client.get).toBe('function');
    expect(typeof client.post).toBe('function');
    expect(typeof client.patch).toBe('function');
    expect(typeof client.delete).toBe('function');
  });
});
