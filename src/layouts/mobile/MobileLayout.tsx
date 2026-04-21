import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { BottomTabBar } from '@/layouts/mobile/BottomTabBar';
import { MobileDrawer } from '@/layouts/mobile/MobileDrawer';
import { MobileHeader } from '@/layouts/mobile/MobileHeader';
import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';

export const MobileLayout = () => (
  <Box
    sx={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      bgcolor: 'background.default',
    }}
  >
    <MobileHeader />
    <MobileDrawer />
    <Box component="main" sx={{ flex: 1, p: 2, pb: 12, overflow: 'auto' }}>
      <Breadcrumbs />
      <Outlet />
    </Box>
    <BottomTabBar />
  </Box>
);
