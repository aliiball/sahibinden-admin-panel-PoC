import { useAuth } from '@/hooks/useAuth';
import { useLocale } from '@/hooks/useLocale';
import { useThemeMode } from '@/hooks/useTheme';
import { MODULES } from '@/layouts/modulesConfig';
import { PATHS } from '@/routes/paths';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setMobileDrawerOpen } from '@/store/slices/uiSlice';
import LogoutIcon from '@mui/icons-material/Logout';
import {
  Avatar,
  Box,
  Divider,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography,
} from '@mui/material';
import { Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

export const MobileDrawer = () => {
  const { t } = useTranslation(['navigation', 'common']);
  const open = useAppSelector((s) => s.ui.mobileDrawerOpen);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { mode, toggle } = useThemeMode();
  const { language, change } = useLocale();

  const close = () => dispatch(setMobileDrawerOpen(false));

  const go = (to: string) => {
    close();
    navigate(to);
  };

  const handleLogout = () => {
    close();
    logout();
    navigate(PATHS.LOGIN, { replace: true });
  };

  return (
    <Drawer anchor="left" open={open} onClose={close} PaperProps={{ sx: { width: 280 } }}>
      <Stack direction="row" spacing={1.5} alignItems="center" sx={{ p: 2 }}>
        <Avatar>{user?.full_name?.charAt(0) ?? 'A'}</Avatar>
        <Box>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {user?.full_name}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {user?.role}
          </Typography>
        </Box>
      </Stack>
      <Divider />
      <List sx={{ flex: 1, overflow: 'auto' }}>
        {MODULES.map((m) => (
          <Fragment key={m.id}>
            <ListItemButton onClick={() => go(m.to)}>
              <ListItemIcon>{m.icon}</ListItemIcon>
              <ListItemText primary={t(m.labelKey)} />
            </ListItemButton>
            {m.children?.map((sub) => (
              <ListItemButton key={sub.id} onClick={() => go(sub.to)} sx={{ pl: 6 }}>
                <ListItemText primary={t(sub.labelKey)} primaryTypographyProps={{ fontSize: 14 }} />
              </ListItemButton>
            ))}
          </Fragment>
        ))}
      </List>
      <Divider />
      <List>
        <ListItemButton onClick={toggle}>
          <ListItemText
            primary={`${t('common:labels.theme')}: ${t(`common:theme.${mode === 'dark' ? 'light' : 'dark'}`)}`}
          />
        </ListItemButton>
        <ListItemButton onClick={() => change(language === 'tr' ? 'en' : 'tr')}>
          <ListItemText
            primary={`${t('common:labels.language')}: ${language === 'tr' ? 'EN' : 'TR'}`}
          />
        </ListItemButton>
        <ListItemButton onClick={handleLogout}>
          <ListItemIcon>
            <LogoutIcon />
          </ListItemIcon>
          <ListItemText primary={t('common:labels.logout')} />
        </ListItemButton>
      </List>
    </Drawer>
  );
};
