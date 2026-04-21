import { STORAGE_KEYS, storage } from '@/utils/storage';
import { type PayloadAction, createSlice } from '@reduxjs/toolkit';

export type Language = 'tr' | 'en';

export interface LocaleState {
  language: Language;
}

const loadInitial = (): LocaleState => {
  const stored = storage.get(STORAGE_KEYS.LOCALE);
  if (stored === 'tr' || stored === 'en') return { language: stored };
  return { language: 'tr' };
};

export const localeSlice = createSlice({
  name: 'locale',
  initialState: loadInitial(),
  reducers: {
    setLanguage(state, action: PayloadAction<Language>) {
      state.language = action.payload;
      storage.set(STORAGE_KEYS.LOCALE, action.payload);
    },
  },
});

export const { setLanguage } = localeSlice.actions;

export default localeSlice.reducer;
