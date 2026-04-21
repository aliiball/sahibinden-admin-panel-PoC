import { useAuth } from '@/hooks/useAuth';
import { useLocale } from '@/hooks/useLocale';
import { useThemeMode } from '@/hooks/useTheme';
import { MODULES } from '@/layouts/modulesConfig';
import { PATHS } from '@/routes/paths';
import LogoutIcon from '@mui/icons-material/Logout';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import {
  Avatar,
  Box,
  Divider,
  IconButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Tooltip,
} from '@mui/material';
import { type MouseEvent, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';

const RAIL_WIDTH = 64;

export const SidebarRail = ({ onSelect }: { onSelect: (id: string, to: string) => void }) => {
  const { t } = useTranslation(['navigation', 'common']);
  const { user, logout } = useAuth();
  const { mode, toggle } = useThemeMode();
  const { language, change } = useLocale();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuEl, setMenuEl] = useState<null | HTMLElement>(null);

  const handleAvatar = (e: MouseEvent<HTMLElement>) => setMenuEl(e.currentTarget);
  const handleClose = () => setMenuEl(null);

  const handleLogout = () => {
    handleClose();
    logout();
    navigate(PATHS.LOGIN, { replace: true });
  };

  return (
    <Box
      component="nav"
      sx={{
        width: RAIL_WIDTH,
        flexShrink: 0,
        borderRight: 1,
        borderColor: 'divider',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        py: 1,
        bgcolor: 'background.paper',
        position: 'sticky',
        top: 0,
        height: '100vh',
      }}
    >
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 0.5, mt: 1 }}>
        {MODULES.map((m) => {
          const active = location.pathname.startsWith(m.to.replace(/\/$/, ''));
          return (
            <Tooltip key={m.id} title={t(m.labelKey)} placement="right">
              <IconButton
                color={active ? 'primary' : 'default'}
                onClick={() => onSelect(m.id, m.to)}
                sx={{
                  bgcolor: active ? 'action.selected' : 'transparent',
                  borderRadius: 2,
                }}
                aria-label={t(m.labelKey)}
              >
                {m.icon}
              </IconButton>
            </Tooltip>
          );
        })}
      </Box>
      <Divider flexItem sx={{ my: 1 }} />
      <Tooltip title={user?.full_name ?? ''} placement="right">
        <IconButton onClick={handleAvatar} aria-label={t('common:labels.profile')}>
          <Avatar sx={{ width: 32, height: 32 }}>{user?.full_name?.charAt(0) ?? 'A'}</Avatar>
        </IconButton>
      </Tooltip>
      <Menu anchorEl={menuEl} open={!!menuEl} onClose={handleClose}>
        <MenuItem
          onClick={() => {
            handleClose();
            navigate(PATHS.ADMIN.PROFILE);
          }}
        >
          <ListItemIcon>
            <PersonOutlineIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>{t('common:labels.profile')}</ListItemText>
        </MenuItem>
        <MenuItem
          onClick={() => {
            toggle();
          }}
        >
          <ListItemText>
            {t('common:labels.theme')}: {t(`common:theme.${mode === 'dark' ? 'light' : 'dark'}`)}
          </ListItemText>
        </MenuItem>
        <MenuItem onClick={() => change(language === 'tr' ? 'en' : 'tr')}>
          <ListItemText>
            {t('common:labels.language')}: {language === 'tr' ? 'EN' : 'TR'}
          </ListItemText>
        </MenuItem>
        <MenuItem onClick={handleLogout}>
          <ListItemIcon>
            <LogoutIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>{t('common:labels.logout')}</ListItemText>
        </MenuItem>
      </Menu>
    </Box>
  );
};

export const SIDEBAR_RAIL_WIDTH = RAIL_WIDTH;
