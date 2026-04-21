import { PATHS } from '@/routes/paths';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setBottomTabHidden } from '@/store/slices/uiSlice';
import AddIcon from '@mui/icons-material/Add';
import DashboardIcon from '@mui/icons-material/Dashboard';
import LandscapeIcon from '@mui/icons-material/Landscape';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import { BottomNavigation, BottomNavigationAction, Box, Fab, Paper } from '@mui/material';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';

export const BottomTabBar = () => {
  const { t } = useTranslation('navigation');
  const navigate = useNavigate();
  const location = useLocation();
  const hidden = useAppSelector((s) => s.ui.bottomTabHidden);
  const dispatch = useAppDispatch();

  useEffect(() => {
    const onFocusIn = (e: FocusEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const tag = target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || target.isContentEditable) {
        dispatch(setBottomTabHidden(true));
      }
    };
    const onFocusOut = () => dispatch(setBottomTabHidden(false));
    window.addEventListener('focusin', onFocusIn);
    window.addEventListener('focusout', onFocusOut);
    return () => {
      window.removeEventListener('focusin', onFocusIn);
      window.removeEventListener('focusout', onFocusOut);
    };
  }, [dispatch]);

  if (hidden) return null;

  const determineValue = (): string => {
    const p = location.pathname;
    if (p.startsWith(PATHS.ADMIN.LISTINGS.NEW)) return 'new';
    if (p.startsWith(PATHS.ADMIN.LISTINGS.ROOT)) return 'listings';
    if (p.startsWith(PATHS.ADMIN.NOTIFICATIONS)) return 'notif';
    if (p.startsWith(PATHS.ADMIN.PROFILE)) return 'profile';
    return 'dashboard';
  };

  return (
    <Paper
      elevation={3}
      sx={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1200,
        pb: 'env(safe-area-inset-bottom)',
      }}
    >
      <Box sx={{ position: 'relative' }}>
        <BottomNavigation value={determineValue()} showLabels sx={{ height: 64 }}>
          <BottomNavigationAction
            value="dashboard"
            label={t('tabs.dashboard')}
            icon={<DashboardIcon />}
            onClick={() => navigate(PATHS.ADMIN.DASHBOARD)}
          />
          <BottomNavigationAction
            value="listings"
            label={t('tabs.listings')}
            icon={<LandscapeIcon />}
            onClick={() => navigate(PATHS.ADMIN.LISTINGS.ROOT)}
          />
          <Box sx={{ width: 72 }} />
          <BottomNavigationAction
            value="notif"
            label={t('tabs.notifications')}
            icon={<NotificationsNoneIcon />}
            onClick={() => navigate(PATHS.ADMIN.NOTIFICATIONS)}
          />
          <BottomNavigationAction
            value="profile"
            label={t('tabs.profile')}
            icon={<PersonOutlineIcon />}
            onClick={() => navigate(PATHS.ADMIN.PROFILE)}
          />
        </BottomNavigation>
        <Fab
          color="primary"
          aria-label={t('tabs.newListing')}
          onClick={() => navigate(PATHS.ADMIN.LISTINGS.NEW)}
          sx={{
            position: 'absolute',
            top: -24,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 56,
            height: 56,
          }}
        >
          <AddIcon />
        </Fab>
      </Box>
    </Paper>
  );
};
