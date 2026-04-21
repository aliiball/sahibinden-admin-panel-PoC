import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { MODULES } from '@/layouts/modulesConfig';
import { SidebarPanel } from '@/layouts/web/SidebarPanel';
import { SidebarRail } from '@/layouts/web/SidebarRail';
import { WebFooter } from '@/layouts/web/WebFooter';
import { WebHeader } from '@/layouts/web/WebHeader';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setActiveModule, setSidebarPanelOpen } from '@/store/slices/uiSlice';
import { Box } from '@mui/material';
import { useCallback, useMemo } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';

export const WebLayout = () => {
  const dispatch = useAppDispatch();
  const activeId = useAppSelector((s) => s.ui.activeModule);
  const location = useLocation();
  const navigate = useNavigate();

  const currentModule = useMemo(() => {
    if (activeId) {
      const found = MODULES.find((m) => m.id === activeId);
      if (found) return found;
    }
    return MODULES.find((m) => location.pathname.startsWith(m.to.replace(/\/$/, '')));
  }, [activeId, location.pathname]);

  const handleSelect = useCallback(
    (id: string, to: string) => {
      dispatch(setActiveModule(id));
      dispatch(setSidebarPanelOpen(true));
      navigate(to);
    },
    [dispatch, navigate],
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <SidebarRail onSelect={handleSelect} />
      <SidebarPanel active={currentModule} />
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <WebHeader />
        <Box component="main" sx={{ flex: 1, p: 3, overflow: 'auto' }}>
          <Breadcrumbs />
          <Outlet />
        </Box>
        <WebFooter />
      </Box>
    </Box>
  );
};
