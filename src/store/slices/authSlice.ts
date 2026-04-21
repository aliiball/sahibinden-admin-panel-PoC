import type { UserResponse } from '@/models/User';
import { STORAGE_KEYS, storage } from '@/utils/storage';
import { type PayloadAction, createSlice } from '@reduxjs/toolkit';

export type AuthStatus = 'idle' | 'authenticating' | 'authenticated' | 'error';

export interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  user: UserResponse | null;
  status: AuthStatus;
  error: string | null;
}

const loadInitial = (): AuthState => {
  const accessToken = storage.get(STORAGE_KEYS.ACCESS_TOKEN);
  const refreshToken = storage.get(STORAGE_KEYS.REFRESH_TOKEN);
  const user = storage.getJSON<UserResponse>(STORAGE_KEYS.USER);
  return {
    accessToken,
    refreshToken,
    user,
    status: accessToken && user ? 'authenticated' : 'idle',
    error: null,
  };
};

const initialState: AuthState = loadInitial();

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    authStart(state) {
      state.status = 'authenticating';
      state.error = null;
    },
    loginSuccess(
      state,
      action: PayloadAction<{ accessToken: string; refreshToken: string; user: UserResponse }>,
    ) {
      const { accessToken, refreshToken, user } = action.payload;
      state.accessToken = accessToken;
      state.refreshToken = refreshToken;
      state.user = user;
      state.status = 'authenticated';
      state.error = null;
      storage.set(STORAGE_KEYS.ACCESS_TOKEN, accessToken);
      storage.set(STORAGE_KEYS.REFRESH_TOKEN, refreshToken);
      storage.setJSON(STORAGE_KEYS.USER, user);
    },
    setTokens(state, action: PayloadAction<{ accessToken: string; refreshToken: string }>) {
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      storage.set(STORAGE_KEYS.ACCESS_TOKEN, action.payload.accessToken);
      storage.set(STORAGE_KEYS.REFRESH_TOKEN, action.payload.refreshToken);
    },
    setUser(state, action: PayloadAction<UserResponse>) {
      state.user = action.payload;
      storage.setJSON(STORAGE_KEYS.USER, action.payload);
    },
    authError(state, action: PayloadAction<string>) {
      state.status = 'error';
      state.error = action.payload;
    },
    logout(state) {
      state.accessToken = null;
      state.refreshToken = null;
      state.user = null;
      state.status = 'idle';
      state.error = null;
      storage.remove(STORAGE_KEYS.ACCESS_TOKEN);
      storage.remove(STORAGE_KEYS.REFRESH_TOKEN);
      storage.remove(STORAGE_KEYS.USER);
    },
  },
});

export const { authStart, loginSuccess, setTokens, setUser, authError, logout } = authSlice.actions;

export default authSlice.reducer;
