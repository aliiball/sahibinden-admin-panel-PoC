import { PageHeader } from '@/components/common/PageHeader';
import { StatusChip } from '@/components/common/StatusChip';
import { DataGridWrapper } from '@/components/tables/DataGridWrapper';
import { useBanners } from '@/hooks/queries/useContent';
import type { BannerResponse } from '@/models/Banner';
import { formatDate } from '@/utils/format';
import { Avatar } from '@mui/material';
import type { GridColDef } from '@mui/x-data-grid';
import { useTranslation } from 'react-i18next';

const BannersPage = () => {
  const { t } = useTranslation(['modules', 'common']);
  const { data, isLoading } = useBanners({ size: 100 });
  const columns: GridColDef<BannerResponse>[] = [
    {
      field: 'image_url',
      headerName: t('modules:content.banners.columns.image'),
      width: 80,
      renderCell: (p) => <Avatar src={p.row.image_url} variant="rounded" />,
      sortable: false,
    },
    { field: 'title_tr', headerName: t('modules:content.banners.columns.title'), flex: 1.5 },
    {
      field: 'start_date',
      headerName: t('modules:content.banners.columns.period'),
      flex: 1,
      valueGetter: (_v, row) => `${formatDate(row.start_date)} - ${formatDate(row.end_date)}`,
    },
    {
      field: 'is_active',
      headerName: t('modules:content.banners.columns.isActive'),
      width: 120,
      renderCell: (p) => (
        <StatusChip
          tone={p.row.is_active ? 'success' : 'default'}
          label={t(p.row.is_active ? 'common:labels.active' : 'common:labels.inactive')}
        />
      ),
    },
    {
      field: 'sort_order',
      headerName: t('modules:content.banners.columns.sortOrder'),
      width: 100,
    },
  ];
  return (
    <>
      <PageHeader
        title={t('modules:content.banners.title')}
        subtitle={t('modules:content.banners.subtitle')}
      />
      <DataGridWrapper<BannerResponse>
        rows={data?.items ?? []}
        columns={columns}
        loading={isLoading}
        rowCount={data?.total ?? 0}
        paginationMode="client"
      />
    </>
  );
};

export default BannersPage;
