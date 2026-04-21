import { useNotifications } from '@/hooks/queries/useNotifications';
import { PATHS } from '@/routes/paths';
import { useAppDispatch } from '@/store/hooks';
import { setMobileDrawerOpen } from '@/store/slices/uiSlice';
import MenuIcon from '@mui/icons-material/Menu';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import { AppBar, Badge, Box, IconButton, Toolbar, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

export const MobileHeader = () => {
  const { t } = useTranslation(['navigation', 'common']);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { data: notif } = useNotifications();
  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{ borderBottom: 1, borderColor: 'divider', bgcolor: 'background.paper' }}
    >
      <Toolbar variant="dense">
        <IconButton
          edge="start"
          onClick={() => dispatch(setMobileDrawerOpen(true))}
          aria-label={t('navigation:header.openMenu')}
        >
          <MenuIcon />
        </IconButton>
        <Box
          component="button"
          onClick={() => navigate(PATHS.ADMIN.DASHBOARD)}
          sx={{
            flex: 1,
            textAlign: 'center',
            bgcolor: 'transparent',
            border: 0,
            color: 'inherit',
            cursor: 'pointer',
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            {t('common:app.name')}
          </Typography>
        </Box>
        <IconButton
          edge="end"
          onClick={() => navigate(PATHS.ADMIN.NOTIFICATIONS)}
          aria-label={t('navigation:header.notifications')}
        >
          <Badge badgeContent={notif?.unread_count ?? 0} color="primary">
            <NotificationsNoneIcon />
          </Badge>
        </IconButton>
      </Toolbar>
    </AppBar>
  );
};
