import { PageHeader } from '@/components/common/PageHeader';
import { StatusChip, txnStatusTone } from '@/components/common/StatusChip';
import { DataGridWrapper } from '@/components/tables/DataGridWrapper';
import { TRANSACTION_STATUS } from '@/constants/statuses';
import { useTransactions } from '@/hooks/queries/useTransactions';
import type { TransactionResponse } from '@/models/Transaction';
import { formatDateTime, formatPrice } from '@/utils/format';
import { MenuItem, Stack, TextField } from '@mui/material';
import type { GridColDef, GridPaginationModel } from '@mui/x-data-grid';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';

const TransactionsPage = () => {
  const { t } = useTranslation(['modules', 'common']);
  const [params, setParams] = useSearchParams();
  const filters = {
    page: Number(params.get('page') ?? 1),
    size: Number(params.get('size') ?? 25),
    status: params.get('status') ?? undefined,
    search: params.get('search') ?? undefined,
  };
  const { data, isLoading } = useTransactions(filters);

  const update = (patch: Record<string, string | undefined>) => {
    const next = new URLSearchParams(params);
    for (const [k, v] of Object.entries(patch)) {
      if (!v) next.delete(k);
      else next.set(k, v);
    }
    setParams(next, { replace: true });
  };

  const columns: GridColDef<TransactionResponse>[] = [
    { field: 'reference_code', headerName: t('modules:transactions.columns.reference'), flex: 1 },
    { field: 'user_name', headerName: t('modules:transactions.columns.user'), flex: 1 },
    { field: 'package_name', headerName: t('modules:transactions.columns.package'), flex: 1 },
    {
      field: 'amount',
      headerName: t('modules:transactions.columns.amount'),
      width: 140,
      valueFormatter: (v) => (typeof v === 'number' ? formatPrice(v) : ''),
    },
    {
      field: 'payment_method',
      headerName: t('modules:transactions.columns.method'),
      width: 140,
      valueFormatter: (v: string) => t(`modules:transactions.methods.${v}` as never),
    },
    {
      field: 'status',
      headerName: t('modules:transactions.columns.status'),
      width: 140,
      renderCell: (p) => (
        <StatusChip
          tone={txnStatusTone(p.row.status)}
          label={t(`modules:transactions.status.${p.row.status}`)}
        />
      ),
    },
    {
      field: 'created_at',
      headerName: t('modules:transactions.columns.createdAt'),
      width: 160,
      valueFormatter: (v) => (typeof v === 'string' ? formatDateTime(v) : ''),
    },
  ];

  const paginationModel: GridPaginationModel = { page: filters.page - 1, pageSize: filters.size };

  return (
    <>
      <PageHeader
        title={t('modules:transactions.title')}
        subtitle={t('modules:transactions.subtitle')}
      />
      <Stack direction="row" spacing={1.5} sx={{ mb: 2 }}>
        <TextField
          size="small"
          label={t('common:actions.search')}
          value={filters.search ?? ''}
          onChange={(e) => update({ search: e.target.value, page: undefined })}
          sx={{ flex: 1, minWidth: 200 }}
        />
        <TextField
          select
          size="small"
          label={t('modules:transactions.columns.status')}
          value={filters.status ?? ''}
          onChange={(e) => update({ status: e.target.value || undefined, page: undefined })}
          sx={{ minWidth: 180 }}
        >
          <MenuItem value="">{t('common:labels.all')}</MenuItem>
          {Object.values(TRANSACTION_STATUS).map((s) => (
            <MenuItem key={s} value={s}>
              {t(`modules:transactions.status.${s}`)}
            </MenuItem>
          ))}
        </TextField>
      </Stack>
      <DataGridWrapper<TransactionResponse>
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

export default TransactionsPage;
