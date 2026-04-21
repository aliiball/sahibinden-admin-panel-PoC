import type { ModuleNavItem } from '@/layouts/modulesConfig';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { toggleSidebarPanel } from '@/store/slices/uiSlice';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { Box, IconButton, List, ListItemButton, ListItemText, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Link as RouterLink, useLocation } from 'react-router-dom';

const PANEL_WIDTH = 240;
const COLLAPSED_WIDTH = 0;

export const SidebarPanel = ({ active }: { active: ModuleNavItem | undefined }) => {
  const { t } = useTranslation(['navigation']);
  const open = useAppSelector((s) => s.ui.sidebarPanelOpen);
  const dispatch = useAppDispatch();
  const location = useLocation();

  const width = open ? PANEL_WIDTH : COLLAPSED_WIDTH;

  return (
    <Box
      component="aside"
      sx={{
        position: 'sticky',
        top: 0,
        width,
        flexShrink: 0,
        transition: 'width 250ms ease',
        overflow: 'visible',
        borderRight: open ? 1 : 0,
        borderColor: 'divider',
        bgcolor: 'background.paper',
        height: '100vh',
      }}
    >
      {open && active ? (
        <Box sx={{ width: PANEL_WIDTH, p: 2 }}>
          <Typography variant="overline" color="text.secondary">
            {t(active.labelKey)}
          </Typography>
          <List dense sx={{ mt: 1 }}>
            {(active.children ?? [{ id: active.id, labelKey: active.labelKey, to: active.to }]).map(
              (sub) => {
                const selected = location.pathname === sub.to;
                return (
                  <ListItemButton
                    key={sub.id}
                    component={RouterLink}
                    to={sub.to}
                    selected={selected}
                    sx={{ borderRadius: 1, mb: 0.5 }}
                  >
                    <ListItemText
                      primary={t(sub.labelKey)}
                      primaryTypographyProps={{ fontSize: 14 }}
                    />
                  </ListItemButton>
                );
              },
            )}
          </List>
        </Box>
      ) : null}
      <IconButton
        size="small"
        onClick={() => dispatch(toggleSidebarPanel())}
        aria-label={t('navigation:header.toggleSidebar')}
        sx={{
          position: 'absolute',
          top: 16,
          right: -14,
          zIndex: 2,
          bgcolor: 'background.paper',
          border: 1,
          borderColor: 'divider',
          '&:hover': { bgcolor: 'background.paper' },
        }}
      >
        {open ? <ChevronLeftIcon fontSize="small" /> : <ChevronRightIcon fontSize="small" />}
      </IconButton>
    </Box>
  );
};

export const SIDEBAR_PANEL_WIDTH = PANEL_WIDTH;
