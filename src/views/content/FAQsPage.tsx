import { PageHeader } from '@/components/common/PageHeader';
import { StatusChip } from '@/components/common/StatusChip';
import { DataGridWrapper } from '@/components/tables/DataGridWrapper';
import { useFaqs } from '@/hooks/queries/useContent';
import type { FAQResponse } from '@/models/FAQ';
import type { GridColDef } from '@mui/x-data-grid';
import { useTranslation } from 'react-i18next';

const FAQsPage = () => {
  const { t } = useTranslation(['modules', 'common']);
  const { data, isLoading } = useFaqs({ size: 100 });
  const columns: GridColDef<FAQResponse>[] = [
    { field: 'question_tr', headerName: t('modules:content.faqs.columns.question'), flex: 3 },
    { field: 'category', headerName: t('modules:content.faqs.columns.category'), width: 160 },
    { field: 'sort_order', headerName: t('modules:content.faqs.columns.sortOrder'), width: 100 },
    {
      field: 'is_active',
      headerName: t('modules:content.faqs.columns.isActive'),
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
      <PageHeader
        title={t('modules:content.faqs.title')}
        subtitle={t('modules:content.faqs.subtitle')}
      />
      <DataGridWrapper<FAQResponse>
        rows={data?.items ?? []}
        columns={columns}
        loading={isLoading}
        rowCount={data?.total ?? 0}
        paginationMode="client"
      />
    </>
  );
};

export default FAQsPage;
