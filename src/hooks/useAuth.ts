import { type Permission, type UserRole, hasPermission } from '@/constants/roles';
import type { LoginRequest } from '@/models/User';
import { authService } from '@/services/AuthService';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  authError,
  authStart,
  loginSuccess,
  logout as logoutAction,
} from '@/store/slices/authSlice';
import { useQueryClient } from '@tanstack/react-query';
import { useCallback } from 'react';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();
  const auth = useAppSelector((s) => s.auth);

  const login = useCallback(
    async (credentials: LoginRequest) => {
      dispatch(authStart());
      try {
        const data = await authService.login(credentials);
        dispatch(
          loginSuccess({
            accessToken: data.access_token,
            refreshToken: data.refresh_token,
            user: data.user,
          }),
        );
        return { ok: true as const };
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Login failed';
        dispatch(authError(message));
        return { ok: false as const, message };
      }
    },
    [dispatch],
  );

  const logout = useCallback(() => {
    dispatch(logoutAction());
    queryClient.clear();
  }, [dispatch, queryClient]);

  const can = useCallback(
    (perm: Permission) => hasPermission(auth.user?.role as UserRole | undefined, perm),
    [auth.user?.role],
  );

  return {
    user: auth.user,
    status: auth.status,
    error: auth.error,
    isAuthenticated: auth.status === 'authenticated' && !!auth.accessToken,
    login,
    logout,
    can,
  };
};
