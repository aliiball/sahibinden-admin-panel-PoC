import reducer, { setMode, toggleMode } from '@/store/slices/themeSlice';
import { describe, expect, it } from 'vitest';

describe('themeSlice', () => {
  it('sets mode explicitly', () => {
    const next = reducer(undefined, setMode('dark'));
    expect(next.mode).toBe('dark');
  });

  it('toggles light → dark → light', () => {
    const a = reducer({ mode: 'light' }, toggleMode());
    expect(a.mode).toBe('dark');
    const b = reducer(a, toggleMode());
    expect(b.mode).toBe('light');
  });
});
