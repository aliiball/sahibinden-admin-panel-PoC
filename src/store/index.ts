import authReducer from '@/store/slices/authSlice';
import localeReducer from '@/store/slices/localeSlice';
import themeReducer from '@/store/slices/themeSlice';
import uiReducer from '@/store/slices/uiSlice';
import { configureStore } from '@reduxjs/toolkit';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    theme: themeReducer,
    locale: localeReducer,
    ui: uiReducer,
  },
  devTools: import.meta.env.DEV,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
