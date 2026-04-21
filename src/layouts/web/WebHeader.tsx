import { useNotifications } from '@/hooks/queries/useNotifications';
import { useAuth } from '@/hooks/useAuth';
import { PATHS } from '@/routes/paths';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import SearchIcon from '@mui/icons-material/Search';
import {
  AppBar,
  Badge,
  Box,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Menu,
  MenuItem,
  Popover,
  Stack,
  Toolbar,
  Typography,
} from '@mui/material';
import { type MouseEvent, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

export const WebHeader = () => {
  const { t, i18n } = useTranslation(['navigation', 'common']);
  const { user } = useAuth();
  const navigate = useNavigate();
  const [profileEl, setProfileEl] = useState<null | HTMLElement>(null);
  const [notifEl, setNotifEl] = useState<null | HTMLElement>(null);
  const { data: notif } = useNotifications();

  const openProfile = (e: MouseEvent<HTMLElement>) => setProfileEl(e.currentTarget);
  const openNotif = (e: MouseEvent<HTMLElement>) => setNotifEl(e.currentTarget);

  const localizedDate = new Date().toLocaleDateString(i18n.language, {
    day: '2-digit',
    month: 'short',
  });

  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{ borderBottom: 1, borderColor: 'divider', bgcolor: 'background.paper' }}
    >
      <Toolbar sx={{ gap: 2 }}>
        <Box>
          <MenuItem onClick={openProfile} sx={{ borderRadius: 1 }}>
            <Stack>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {user?.full_name ?? ''}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {user?.role}
              </Typography>
            </Stack>
          </MenuItem>
          <Menu anchorEl={profileEl} open={!!profileEl} onClose={() => setProfileEl(null)}>
            <MenuItem
              onClick={() => {
                setProfileEl(null);
                navigate(PATHS.ADMIN.PROFILE);
              }}
            >
              {t('common:labels.profile')}
            </MenuItem>
            <MenuItem
              onClick={() => {
                setProfileEl(null);
                navigate(PATHS.ADMIN.SETTINGS);
              }}
            >
              {t('common:labels.settings')}
            </MenuItem>
          </Menu>
        </Box>
        <Box sx={{ flex: 1, textAlign: 'center' }}>
          <Box
            component="button"
            onClick={() => navigate(PATHS.ADMIN.DASHBOARD)}
            sx={{
              cursor: 'pointer',
              border: 0,
              background: 'transparent',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1,
              color: 'inherit',
            }}
            aria-label={t('common:app.name')}
          >
            <Box
              sx={{
                width: 28,
                height: 28,
                borderRadius: 1,
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
                display: 'grid',
                placeItems: 'center',
                fontWeight: 700,
              }}
            >
              A
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              {t('common:app.name')}
            </Typography>
          </Box>
        </Box>
        <Stack direction="row" spacing={1} alignItems="center">
          <Typography variant="caption" color="text.secondary">
            {localizedDate}
          </Typography>
          <IconButton disabled aria-label={t('navigation:header.search')}>
            <SearchIcon />
          </IconButton>
          <IconButton onClick={openNotif} aria-label={t('navigation:header.notifications')}>
            <Badge badgeContent={notif?.unread_count ?? 0} color="primary">
              <NotificationsNoneIcon />
            </Badge>
          </IconButton>
          <Popover
            anchorEl={notifEl}
            open={!!notifEl}
            onClose={() => setNotifEl(null)}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
          >
            <Box sx={{ width: 320, maxHeight: 400 }}>
              <List dense>
                {notif?.items.length ? (
                  notif.items.map((n) => (
                    <ListItem key={n.id} sx={{ opacity: n.is_read ? 0.6 : 1 }}>
                      <ListItemText primary={n.title} secondary={n.body} />
                    </ListItem>
                  ))
                ) : (
                  <ListItem>
                    <ListItemText primary={t('common:labels.empty')} />
                  </ListItem>
                )}
              </List>
            </Box>
          </Popover>
        </Stack>
      </Toolbar>
    </AppBar>
  );
};
