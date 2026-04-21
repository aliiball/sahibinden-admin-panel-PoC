import { PageHeader } from '@/components/common/PageHeader';
import { StatusChip, userStatusTone } from '@/components/common/StatusChip';
import { DataGridWrapper } from '@/components/tables/DataGridWrapper';
import { ROLES } from '@/constants/roles';
import { USER_STATUS } from '@/constants/statuses';
import { useUsers } from '@/hooks/queries/useUsers';
import type { UserResponse } from '@/models/User';
import { buildUserDetail } from '@/routes/paths';
import { formatDate } from '@/utils/format';
import { Avatar, MenuItem, Stack, TextField } from '@mui/material';
import type { GridColDef, GridPaginationModel } from '@mui/x-data-grid';
import { useTranslation } from 'react-i18next';
import { useNavigate, useSearchParams } from 'react-router-dom';

const UsersListPage = () => {
  const { t } = useTranslation(['users', 'common']);
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();

  const filters = {
    page: Number(params.get('page') ?? 1),
    size: Number(params.get('size') ?? 25),
    role: params.get('role') ?? undefined,
    status: params.get('status') ?? undefined,
    search: params.get('search') ?? undefined,
  };

  const { data, isLoading, isFetching } = useUsers(filters);

  const update = (patch: Record<string, string | undefined>) => {
    const next = new URLSearchParams(params);
    for (const [k, v] of Object.entries(patch)) {
      if (!v) next.delete(k);
      else next.set(k, v);
    }
    setParams(next, { replace: true });
  };

  const columns: GridColDef<UserResponse>[] = [
    {
      field: 'avatar',
      headerName: t('users:columns.avatar'),
      width: 70,
      sortable: false,
      filterable: false,
      renderCell: (p) => (
        <Avatar src={p.row.avatar_url ?? undefined}>{p.row.full_name.charAt(0)}</Avatar>
      ),
    },
    { field: 'full_name', headerName: t('users:columns.fullName'), flex: 1.5, minWidth: 180 },
    { field: 'email', headerName: t('users:columns.email'), flex: 1.5, minWidth: 200 },
    { field: 'phone', headerName: t('users:columns.phone'), width: 160 },
    {
      field: 'role',
      headerName: t('users:columns.role'),
      width: 150,
      valueFormatter: (v: string) => t(`users:roles.${v}` as never),
    },
    {
      field: 'status',
      headerName: t('users:columns.status'),
      width: 150,
      renderCell: (p) => (
        <StatusChip tone={userStatusTone(p.row.status)} label={t(`users:status.${p.row.status}`)} />
      ),
    },
    {
      field: 'listing_count',
      headerName: t('users:columns.listingCount'),
      width: 120,
    },
    {
      field: 'created_at',
      headerName: t('users:columns.createdAt'),
      width: 140,
      valueFormatter: (v) => (typeof v === 'string' ? formatDate(v) : ''),
    },
  ];

  const paginationModel: GridPaginationModel = {
    page: filters.page - 1,
    pageSize: filters.size,
  };

  return (
    <>
      <PageHeader title={t('users:title')} subtitle={t('users:subtitle')} />
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={1.5} sx={{ mb: 2 }}>
        <TextField
          label={t('users:filters.search')}
          size="small"
          value={filters.search ?? ''}
          onChange={(e) => update({ search: e.target.value, page: undefined })}
          sx={{ flex: 2, minWidth: 240 }}
        />
        <TextField
          select
          label={t('users:filters.role')}
          size="small"
          value={filters.role ?? ''}
          onChange={(e) => update({ role: e.target.value || undefined, page: undefined })}
          sx={{ minWidth: 180 }}
        >
          <MenuItem value="">{t('common:labels.all')}</MenuItem>
          {Object.values(ROLES).map((r) => (
            <MenuItem key={r} value={r}>
              {t(`users:roles.${r}`)}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          select
          label={t('users:filters.status')}
          size="small"
          value={filters.status ?? ''}
          onChange={(e) => update({ status: e.target.value || undefined, page: undefined })}
          sx={{ minWidth: 180 }}
        >
          <MenuItem value="">{t('common:labels.all')}</MenuItem>
          {Object.values(USER_STATUS).map((s) => (
            <MenuItem key={s} value={s}>
              {t(`users:status.${s}`)}
            </MenuItem>
          ))}
        </TextField>
      </Stack>
      <DataGridWrapper<UserResponse>
        rows={data?.items ?? []}
        columns={columns}
        loading={isLoading || isFetching}
        rowCount={data?.total ?? 0}
        paginationModel={paginationModel}
        onPaginationModelChange={(m) =>
          update({ page: String(m.page + 1), size: String(m.pageSize) })
        }
        onRowClick={(p) => navigate(buildUserDetail(p.row.id))}
      />
    </>
  );
};

export default UsersListPage;
