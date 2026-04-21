import { PageHeader } from '@/components/common/PageHeader';
import { DataGridWrapper } from '@/components/tables/DataGridWrapper';
import { useActivityLogs } from '@/hooks/queries/useLogs';
import type { ActivityLogResponse } from '@/models/ActivityLog';
import { formatDateTime } from '@/utils/format';
import { Stack, TextField } from '@mui/material';
import type { GridColDef, GridPaginationModel } from '@mui/x-data-grid';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';

const ActivityLogPage = () => {
  const { t } = useTranslation(['modules', 'common']);
  const [params, setParams] = useSearchParams();
  const filters = {
    page: Number(params.get('page') ?? 1),
    size: Number(params.get('size') ?? 25),
    search: params.get('search') ?? undefined,
  };
  const { data, isLoading } = useActivityLogs(filters);

  const update = (patch: Record<string, string | undefined>) => {
    const next = new URLSearchParams(params);
    for (const [k, v] of Object.entries(patch)) {
      if (!v) next.delete(k);
      else next.set(k, v);
    }
    setParams(next, { replace: true });
  };

  const columns: GridColDef<ActivityLogResponse>[] = [
    { field: 'user_name', headerName: t('modules:logs.activity.columns.user'), flex: 1 },
    { field: 'action', headerName: t('modules:logs.activity.columns.action'), flex: 1 },
    { field: 'ip_address', headerName: t('modules:logs.activity.columns.ip'), width: 160 },
    {
      field: 'created_at',
      headerName: t('modules:logs.activity.columns.createdAt'),
      width: 180,
      valueFormatter: (v) => (typeof v === 'string' ? formatDateTime(v) : ''),
    },
  ];

  const paginationModel: GridPaginationModel = { page: filters.page - 1, pageSize: filters.size };

  return (
    <>
      <PageHeader
        title={t('modules:logs.activity.title')}
        subtitle={t('modules:logs.activity.subtitle')}
      />
      <Stack direction="row" spacing={1.5} sx={{ mb: 2 }}>
        <TextField
          size="small"
          label={t('common:actions.search')}
          value={filters.search ?? ''}
          onChange={(e) => update({ search: e.target.value, page: undefined })}
          sx={{ flex: 1, minWidth: 240 }}
        />
      </Stack>
      <DataGridWrapper<ActivityLogResponse>
        rows={data?.items ?? []}
        columns={columns}
        loading={isLoading}
        rowCount={data?.total ?? 0}
        paginationModel={paginationModel}
        onPaginationModelChange={(m) =>
          update({ page: String(m.page + 1), size: String(m.pageSize) })
        }
      />
    </>
  );
};

export default ActivityLogPage;
