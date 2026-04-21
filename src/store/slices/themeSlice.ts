import { STORAGE_KEYS, storage } from '@/utils/storage';
import { type PayloadAction, createSlice } from '@reduxjs/toolkit';

export type ThemeMode = 'light' | 'dark' | 'system';

export interface ThemeState {
  mode: ThemeMode;
}

const loadInitial = (): ThemeState => {
  const stored = storage.get(STORAGE_KEYS.THEME);
  if (stored === 'light' || stored === 'dark' || stored === 'system') {
    return { mode: stored };
  }
  return { mode: 'system' };
};

export const themeSlice = createSlice({
  name: 'theme',
  initialState: loadInitial(),
  reducers: {
    setMode(state, action: PayloadAction<ThemeMode>) {
      state.mode = action.payload;
      storage.set(STORAGE_KEYS.THEME, action.payload);
    },
    toggleMode(state) {
      const next = state.mode === 'dark' ? 'light' : 'dark';
      state.mode = next;
      storage.set(STORAGE_KEYS.THEME, next);
    },
  },
});

export const { setMode, toggleMode } = themeSlice.actions;

export default themeSlice.reducer;
