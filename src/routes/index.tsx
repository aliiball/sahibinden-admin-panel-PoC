import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { ProtectedRoute } from '@/components/navigation/ProtectedRoute';
import { AdminLayout } from '@/layouts/AdminLayout';
import { PATHS } from '@/routes/paths';
import { Suspense, lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

const LoginPage = lazy(() => import('@/views/auth/LoginPage'));
const ProfilePage = lazy(() => import('@/views/auth/ProfilePage'));
const NotFoundPage = lazy(() => import('@/views/errors/NotFoundPage'));
const ForbiddenPage = lazy(() => import('@/views/errors/ForbiddenPage'));
const DashboardPage = lazy(() => import('@/views/dashboard/DashboardPage'));
const ListingsListPage = lazy(() => import('@/views/listings/ListingsListPage'));
const ListingDetailPage = lazy(() => import('@/views/listings/ListingDetailPage'));
const ListingNewPage = lazy(() => import('@/views/listings/ListingNewPage'));
const ListingEditPage = lazy(() => import('@/views/listings/ListingEditPage'));
const UsersListPage = lazy(() => import('@/views/users/UsersListPage'));
const UserDetailPage = lazy(() => import('@/views/users/UserDetailPage'));
const CategoriesPage = lazy(() => import('@/views/categories/CategoriesPage'));
const LocationsPage = lazy(() => import('@/views/locations/LocationsPage'));
const ZoningsPage = lazy(() => import('@/views/locations/ZoningsPage'));
const ModerationPage = lazy(() => import('@/views/moderation/ModerationPage'));
const PackagesPage = lazy(() => import('@/views/packages/PackagesPage'));
const TransactionsPage = lazy(() => import('@/views/transactions/TransactionsPage'));
const BannersPage = lazy(() => import('@/views/content/BannersPage'));
const FAQsPage = lazy(() => import('@/views/content/FAQsPage'));
const BlogPage = lazy(() => import('@/views/content/BlogPage'));
const ReportsPage = lazy(() => import('@/views/reports/ReportsPage'));
const SettingsPage = lazy(() => import('@/views/settings/SettingsPage'));
const AuditLogPage = lazy(() => import('@/views/logs/AuditLogPage'));
const ActivityLogPage = lazy(() => import('@/views/logs/ActivityLogPage'));
const NotificationsPage = lazy(() => import('@/views/notifications/NotificationsPage'));

export const AppRoutes = () => (
  <Suspense fallback={<LoadingSpinner fullHeight />}>
    <Routes>
      <Route path={PATHS.LOGIN} element={<LoginPage />} />
      <Route path={PATHS.FORBIDDEN} element={<ForbiddenPage />} />
      <Route path={PATHS.ROOT} element={<Navigate to={PATHS.ADMIN.DASHBOARD} replace />} />
      <Route
        path={PATHS.ADMIN.ROOT}
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to={PATHS.ADMIN.DASHBOARD} replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="listings">
          <Route index element={<ListingsListPage />} />
          <Route path="new" element={<ListingNewPage />} />
          <Route path=":id" element={<ListingDetailPage />} />
          <Route path=":id/edit" element={<ListingEditPage />} />
        </Route>
        <Route path="users">
          <Route index element={<UsersListPage />} />
          <Route path=":id" element={<UserDetailPage />} />
        </Route>
        <Route path="categories" element={<CategoriesPage />} />
        <Route path="locations" element={<LocationsPage />} />
        <Route path="zonings" element={<ZoningsPage />} />
        <Route path="moderation" element={<ModerationPage />} />
        <Route path="packages" element={<PackagesPage />} />
        <Route path="transactions" element={<TransactionsPage />} />
        <Route path="content">
          <Route index element={<Navigate to={PATHS.ADMIN.CONTENT.BANNERS} replace />} />
          <Route path="banners" element={<BannersPage />} />
          <Route path="faqs" element={<FAQsPage />} />
          <Route path="blog" element={<BlogPage />} />
        </Route>
        <Route path="reports" element={<ReportsPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="logs">
          <Route index element={<Navigate to={PATHS.ADMIN.LOGS.AUDIT} replace />} />
          <Route path="audit" element={<AuditLogPage />} />
          <Route path="activity" element={<ActivityLogPage />} />
        </Route>
        <Route path="profile" element={<ProfilePage />} />
        <Route path="notifications" element={<NotificationsPage />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  </Suspense>
);
