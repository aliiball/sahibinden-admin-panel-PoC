import { type Permission, hasPermission } from '@/constants/roles';
import { useAuth } from '@/hooks/useAuth';
import { PATHS } from '@/routes/paths';
import type { ReactElement } from 'react';
import { Navigate, useLocation } from 'react-router-dom';

interface Props {
  children: ReactElement;
  requiredPermission?: Permission;
}

export const ProtectedRoute = ({ children, requiredPermission }: Props) => {
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to={PATHS.LOGIN} replace state={{ from: location.pathname }} />;
  }

  if (requiredPermission && !hasPermission(user?.role, requiredPermission)) {
    return <Navigate to={PATHS.FORBIDDEN} replace />;
  }

  return children;
};
