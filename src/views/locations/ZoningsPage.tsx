import { PageHeader } from '@/components/common/PageHeader';
import { StatusChip } from '@/components/common/StatusChip';
import { DataGridWrapper } from '@/components/tables/DataGridWrapper';
import { useZonings } from '@/hooks/queries/useLocations';
import type { ZoningStatusResponse } from '@/models/Location';
import type { GridColDef } from '@mui/x-data-grid';
import { useTranslation } from 'react-i18next';

const ZoningsPage = () => {
  const { t } = useTranslation(['modules', 'common']);
  const { data, isLoading } = useZonings();
  const columns: GridColDef<ZoningStatusResponse>[] = [
    { field: 'code', headerName: 'Code', flex: 0.7 },
    { field: 'name_tr', headerName: 'TR', flex: 1 },
    { field: 'name_en', headerName: 'EN', flex: 1 },
    { field: 'description_tr', headerName: t('common:labels.description'), flex: 2 },
    {
      field: 'is_active',
      headerName: t('common:labels.status'),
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
      <PageHeader title={t('modules:zonings.title')} subtitle={t('modules:zonings.subtitle')} />
      <DataGridWrapper<ZoningStatusResponse>
        rows={data?.items ?? []}
        columns={columns}
        loading={isLoading}
        rowCount={data?.total ?? 0}
        paginationMode="client"
      />
    </>
  );
};

export default ZoningsPage;
