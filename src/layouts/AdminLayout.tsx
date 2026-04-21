import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { useResponsive } from '@/hooks/useResponsive';
import { MobileLayout } from '@/layouts/mobile/MobileLayout';
import { WebLayout } from '@/layouts/web/WebLayout';

export const AdminLayout = () => {
  const { isMobile } = useResponsive();
  return <ErrorBoundary>{isMobile ? <MobileLayout /> : <WebLayout />}</ErrorBoundary>;
};
