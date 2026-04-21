import { PageHeader } from '@/components/common/PageHeader';
import { useAuth } from '@/hooks/useAuth';
import { Avatar, Card, CardContent, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';

const ProfilePage = () => {
  const { t } = useTranslation(['common', 'users']);
  const { user } = useAuth();
  return (
    <>
      <PageHeader title={t('common:labels.profile')} />
      <Card variant="outlined">
        <CardContent>
          <Stack direction="row" spacing={3} alignItems="center">
            <Avatar sx={{ width: 72, height: 72, fontSize: 28 }}>
              {user?.full_name?.charAt(0) ?? 'A'}
            </Avatar>
            <Stack>
              <Typography variant="h5">{user?.full_name}</Typography>
              <Typography variant="body2" color="text.secondary">
                {user?.email} · {user?.role}
              </Typography>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </>
  );
};

export default ProfilePage;
