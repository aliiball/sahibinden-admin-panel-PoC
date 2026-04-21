import { FormTextField } from '@/components/forms/FormTextField';
import { useAuth } from '@/hooks/useAuth';
import { PATHS } from '@/routes/paths';
import { zodResolver } from '@hookform/resolvers/zod';
import { Alert, Box, Button, Card, CardContent, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';
import { z } from 'zod';

const schema = z.object({
  email: z.string().min(1, 'forms:validation.required').email('forms:validation.email'),
  password: z.string().min(3, 'forms:validation.required'),
});

type FormValues = z.infer<typeof schema>;

const LoginPage = () => {
  const { t } = useTranslation(['forms', 'common']);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState<string | null>(null);

  const { control, handleSubmit, formState } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: 'admin@aperant.test', password: 'admin123' },
  });

  const onSubmit = async (values: FormValues) => {
    setError(null);
    const res = await login(values);
    if (res.ok) {
      const from = (location.state as { from?: string } | null)?.from;
      navigate(from ?? PATHS.ADMIN.DASHBOARD, { replace: true });
    } else {
      setError(t('forms:login.error'));
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        p: 2,
        bgcolor: 'background.default',
      }}
    >
      <Card sx={{ width: '100%', maxWidth: 420 }} variant="outlined">
        <CardContent sx={{ p: 4 }}>
          <Stack spacing={1} sx={{ mb: 3, textAlign: 'center' }}>
            <Typography variant="h5" fontWeight={700}>
              {t('forms:login.title')}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {t('forms:login.subtitle')}
            </Typography>
          </Stack>
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <Stack spacing={2}>
              {error ? <Alert severity="error">{error}</Alert> : null}
              <FormTextField
                control={control}
                name="email"
                label={t('forms:login.emailLabel')}
                type="email"
                autoComplete="email"
              />
              <FormTextField
                control={control}
                name="password"
                label={t('forms:login.passwordLabel')}
                type="password"
                autoComplete="current-password"
              />
              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={formState.isSubmitting}
              >
                {t('forms:login.submit')}
              </Button>
              <Typography variant="caption" color="text.secondary" textAlign="center">
                {t('forms:login.mockHint')}
              </Typography>
            </Stack>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
};

export default LoginPage;
