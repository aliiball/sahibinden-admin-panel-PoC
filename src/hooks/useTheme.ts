import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { type ThemeMode, setMode, toggleMode } from '@/store/slices/themeSlice';
import { useCallback } from 'react';

export const useThemeMode = () => {
  const mode = useAppSelector((s) => s.theme.mode);
  const dispatch = useAppDispatch();
  const change = useCallback((next: ThemeMode) => dispatch(setMode(next)), [dispatch]);
  const toggle = useCallback(() => dispatch(toggleMode()), [dispatch]);
  return { mode, change, toggle };
};
