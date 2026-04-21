import { PageHeader } from '@/components/common/PageHeader';
import { StatusChip } from '@/components/common/StatusChip';
import { DataGridWrapper } from '@/components/tables/DataGridWrapper';
import { usePackages } from '@/hooks/queries/usePackages';
import type { PackageResponse } from '@/models/Package';
import { formatPrice } from '@/utils/format';
import type { GridColDef } from '@mui/x-data-grid';
import { useTranslation } from 'react-i18next';

const PackagesPage = () => {
  const { t } = useTranslation(['modules', 'common']);
  const { data, isLoading } = usePackages({ size: 100 });
  const columns: GridColDef<PackageResponse>[] = [
    { field: 'name_tr', headerName: t('modules:packages.columns.name'), flex: 1.5 },
    {
      field: 'type',
      headerName: t('modules:packages.columns.type'),
      width: 120,
      valueFormatter: (v: string) => t(`modules:packages.types.${v}` as never),
    },
    {
      field: 'price',
      headerName: t('modules:packages.columns.price'),
      width: 140,
      valueFormatter: (v) => (typeof v === 'number' ? formatPrice(v) : ''),
    },
    {
      field: 'duration_days',
      headerName: t('modules:packages.columns.duration'),
      width: 120,
    },
    {
      field: 'purchase_count',
      headerName: t('modules:packages.columns.purchaseCount'),
      width: 140,
    },
    {
      field: 'is_active',
      headerName: t('modules:packages.columns.isActive'),
      width: 120,
      renderCell: (p) => (
        <StatusChip
          tone={p.row.is_active ? 'success' : 'default'}
          label={t(p.row.is_active ? 'common:labels.active' : 'common:labels.inactive')}
        />
      ),
    },
  ];
  return (
    <>
      <PageHeader title={t('modules:packages.title')} subtitle={t('modules:packages.subtitle')} />
      <DataGridWrapper<PackageResponse>
        rows={data?.items ?? []}
        columns={columns}
        loading={isLoading}
        rowCount={data?.total ?? 0}
        paginationMode="client"
      />
    </>
  );
};

export default PackagesPage;
