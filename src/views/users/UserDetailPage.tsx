import { EmptyState } from '@/components/common/EmptyState';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { PageHeader } from '@/components/common/PageHeader';
import { StatusChip, userStatusTone } from '@/components/common/StatusChip';
import { ROLES, type UserRole } from '@/constants/roles';
import {
  useBanUser,
  useChangeUserRole,
  useUnbanUser,
  useVerifyUser,
} from '@/hooks/mutations/useUserMutations';
import { useUser } from '@/hooks/queries/useUsers';
import { useAuth } from '@/hooks/useAuth';
import { PATHS } from '@/routes/paths';
import { formatDateTime } from '@/utils/format';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid2 as Grid,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useSnackbar } from 'notistack';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';

const UserDetailPage = () => {
  const { t } = useTranslation(['users', 'common']);
  const { id } = useParams<{ id: string }>();
  const { data: user, isLoading } = useUser(id);
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const { can } = useAuth();
  const banMut = useBanUser();
  const unbanMut = useUnbanUser();
  const roleMut = useChangeUserRole();
  const verifyMut = useVerifyUser();

  const [banOpen, setBanOpen] = useState(false);
  const [roleOpen, setRoleOpen] = useState(false);
  const [banReason, setBanReason] = useState('');
  const [banDuration, setBanDuration] = useState<number | null>(7);
  const [newRole, setNewRole] = useState<UserRole>(ROLES.MODERATOR);

  if (isLoading) return <LoadingSpinner fullHeight />;
  if (!user) return <EmptyState title={t('common:labels.empty')} />;

  const handleBan = async () => {
    try {
      await banMut.mutateAsync({
        id: user.id,
        payload: { reason: banReason, duration_days: banDuration },
      });
      enqueueSnackbar(t('users:toasts.banned'), { variant: 'success' });
    } catch {
      enqueueSnackbar(t('common:messages.error'), { variant: 'error' });
    }
    setBanOpen(false);
    setBanReason('');
  };

  const handleUnban = async () => {
    try {
      await unbanMut.mutateAsync(user.id);
      enqueueSnackbar(t('users:toasts.unbanned'), { variant: 'success' });
    } catch {
      enqueueSnackbar(t('common:messages.error'), { variant: 'error' });
    }
  };

  const handleChangeRole = async () => {
    try {
      await roleMut.mutateAsync({ id: user.id, role: newRole });
      enqueueSnackbar(t('users:toasts.roleChanged'), { variant: 'success' });
    } catch {
      enqueueSnackbar(t('common:messages.error'), { variant: 'error' });
    }
    setRoleOpen(false);
  };

  const handleVerify = async () => {
    try {
      await verifyMut.mutateAsync(user.id);
      enqueueSnackbar(t('users:toasts.verified'), { variant: 'success' });
    } catch {
      enqueueSnackbar(t('common:messages.error'), { variant: 'error' });
    }
  };

  return (
    <>
      <PageHeader
        title={user.full_name}
        subtitle={user.email}
        actions={
          <Stack direction="row" spacing={1}>
            <Button startIcon={<ArrowBackIcon />} onClick={() => navigate(PATHS.ADMIN.USERS.ROOT)}>
              {t('common:actions.back')}
            </Button>
            {can('users.changeRole') ? (
              <Button variant="outlined" onClick={() => setRoleOpen(true)}>
                {t('users:actions.changeRole')}
              </Button>
            ) : null}
            {can('users.ban') &&
              (user.status === 'banned' ? (
                <Button variant="outlined" color="warning" onClick={handleUnban}>
                  {t('users:actions.unban')}
                </Button>
              ) : (
                <Button variant="outlined" color="error" onClick={() => setBanOpen(true)}>
                  {t('users:actions.ban')}
                </Button>
              ))}
            {user.status === 'pending_verification' ? (
              <Button variant="contained" onClick={handleVerify}>
                {t('users:actions.verify')}
              </Button>
            ) : null}
          </Stack>
        }
      />
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Card variant="outlined">
            <CardContent>
              <Stack direction="row" spacing={2} alignItems="center">
                <Avatar sx={{ width: 64, height: 64 }}>{user.full_name.charAt(0)}</Avatar>
                <Box>
                  <Typography variant="h6">{user.full_name}</Typography>
                  <StatusChip
                    tone={userStatusTone(user.status)}
                    label={t(`users:status.${user.status}`)}
                  />
                </Box>
              </Stack>
              <Stack spacing={0.5} sx={{ mt: 2 }}>
                <Typography variant="body2">{user.email}</Typography>
                <Typography variant="body2">{user.phone}</Typography>
                <Typography variant="body2">{t(`users:roles.${user.role}`)}</Typography>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 8 }}>
          <Card variant="outlined">
            <CardContent>
              <Typography variant="overline" color="text.secondary">
                {t('users:detail.profile')}
              </Typography>
              <Stack spacing={1} sx={{ mt: 1 }}>
                <Typography variant="body2">
                  {t('users:detail.joinedAt')}: {formatDateTime(user.created_at)}
                </Typography>
                <Typography variant="body2">
                  {t('users:detail.lastLogin')}:{' '}
                  {user.last_login_at ? formatDateTime(user.last_login_at) : '—'}
                </Typography>
                <Typography variant="body2">
                  {t('users:detail.emailVerified')}:{' '}
                  {user.email_verified ? t('common:labels.yes') : t('common:labels.no')}
                </Typography>
                <Typography variant="body2">
                  {t('users:detail.phoneVerified')}:{' '}
                  {user.phone_verified ? t('common:labels.yes') : t('common:labels.no')}
                </Typography>
                {user.banned_until ? (
                  <Typography variant="body2" color="error">
                    {t('users:detail.bannedUntil')}: {formatDateTime(user.banned_until)}
                  </Typography>
                ) : null}
                {user.ban_reason ? (
                  <Typography variant="body2" color="error">
                    {user.ban_reason}
                  </Typography>
                ) : null}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Dialog open={banOpen} onClose={() => setBanOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>{t('users:dialogs.banTitle')}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              label={t('users:dialogs.banReasonLabel')}
              multiline
              rows={3}
              value={banReason}
              onChange={(e) => setBanReason(e.target.value)}
              fullWidth
            />
            <TextField
              select
              label={t('users:dialogs.banDurationLabel')}
              value={banDuration ?? 'permanent'}
              onChange={(e) =>
                setBanDuration(e.target.value === 'permanent' ? null : Number(e.target.value))
              }
              fullWidth
            >
              <MenuItem value="permanent">{t('users:dialogs.banPermanent')}</MenuItem>
              <MenuItem value={7}>{t('users:dialogs.ban7')}</MenuItem>
              <MenuItem value={30}>{t('users:dialogs.ban30')}</MenuItem>
            </TextField>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setBanOpen(false)}>{t('common:actions.cancel')}</Button>
          <Button
            variant="contained"
            color="error"
            onClick={handleBan}
            disabled={banMut.isPending || banReason.trim().length < 3}
          >
            {t('users:actions.ban')}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={roleOpen} onClose={() => setRoleOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>{t('users:dialogs.changeRoleTitle')}</DialogTitle>
        <DialogContent>
          <TextField
            select
            fullWidth
            value={newRole}
            onChange={(e) => setNewRole(e.target.value as UserRole)}
            sx={{ mt: 1 }}
          >
            {Object.values(ROLES).map((r) => (
              <MenuItem key={r} value={r}>
                {t(`users:roles.${r}`)}
              </MenuItem>
            ))}
          </TextField>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setRoleOpen(false)}>{t('common:actions.cancel')}</Button>
          <Button variant="contained" onClick={handleChangeRole} disabled={roleMut.isPending}>
            {t('common:actions.save')}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default UserDetailPage;
