import { PATHS } from '@/routes/paths';
import { Box, Button, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

const ForbiddenPage = () => {
  const { t } = useTranslation('errors');
  const navigate = useNavigate();
  return (
    <Box
      sx={{ minHeight: '60vh', display: 'grid', placeItems: 'center', textAlign: 'center', p: 3 }}
    >
      <Box>
        <Typography variant="h2" sx={{ fontWeight: 800, mb: 1 }}>
          403
        </Typography>
        <Typography variant="h5" sx={{ mb: 1 }}>
          {t('pages.forbiddenTitle')}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          {t('pages.forbiddenMessage')}
        </Typography>
        <Button variant="contained" onClick={() => navigate(PATHS.ADMIN.DASHBOARD)}>
          {t('pages.backHome')}
        </Button>
      </Box>
    </Box>
  );
};

export default ForbiddenPage;
