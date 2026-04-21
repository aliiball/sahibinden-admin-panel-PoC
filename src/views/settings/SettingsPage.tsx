import { PageHeader } from '@/components/common/PageHeader';
import { useSettings } from '@/hooks/queries/useSettings';
import type { SettingCategory } from '@/models/Setting';
import {
  Card,
  CardContent,
  Grid2 as Grid,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

const CATEGORIES: SettingCategory[] = ['general', 'email', 'storage', 'sms', 'payment_gateway'];

const SettingsPage = () => {
  const { t } = useTranslation(['settings', 'common']);
  const [category, setCategory] = useState<SettingCategory | ''>('');
  const { data, isLoading } = useSettings({ size: 200, category: category || undefined });

  return (
    <>
      <PageHeader title={t('settings:title')} subtitle={t('settings:subtitle')} />
      <Stack direction="row" spacing={1.5} sx={{ mb: 2 }}>
        <TextField
          select
          size="small"
          label={t('settings:columns.category')}
          value={category}
          onChange={(e) => setCategory((e.target.value as SettingCategory) || '')}
          sx={{ minWidth: 220 }}
        >
          <MenuItem value="">{t('common:labels.all')}</MenuItem>
          {CATEGORIES.map((c) => (
            <MenuItem key={c} value={c}>
              {t(`settings:categories.${c}`)}
            </MenuItem>
          ))}
        </TextField>
      </Stack>
      {isLoading ? (
        <Typography>{t('common:labels.loading')}</Typography>
      ) : (
        <Grid container spacing={2}>
          {data?.items.map((s) => (
            <Grid size={{ xs: 12, md: 6 }} key={s.id}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="overline" color="text.secondary">
                    {t(`settings:categories.${s.category}`)}
                  </Typography>
                  <Typography variant="subtitle1" fontWeight={600}>
                    {s.key}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    {s.description_tr}
                  </Typography>
                  <TextField
                    size="small"
                    fullWidth
                    value={s.value}
                    type={s.is_secret ? 'password' : 'text'}
                    InputProps={{ readOnly: true }}
                  />
                  {s.is_secret ? (
                    <Typography variant="caption" color="warning.main">
                      {t('settings:secret')}
                    </Typography>
                  ) : null}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </>
  );
};

export default SettingsPage;
