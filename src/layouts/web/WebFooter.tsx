import { appVersion } from '@/utils/env';
import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';

export const WebFooter = () => {
  const { t } = useTranslation('common');
  const year = new Date().getFullYear();
  return (
    <Box
      component="footer"
      sx={{
        py: 1.5,
        px: 3,
        borderTop: 1,
        borderColor: 'divider',
        bgcolor: 'background.paper',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <Typography variant="caption" color="text.secondary">
        © {year} {t('app.name')}
      </Typography>
      <Typography variant="caption" color="text.secondary">
        v{appVersion}
      </Typography>
    </Box>
  );
};
