import { PageHeader } from '@/components/common/PageHeader';
import { StatusChip } from '@/components/common/StatusChip';
import { DataGridWrapper } from '@/components/tables/DataGridWrapper';
import { useBlogPosts } from '@/hooks/queries/useContent';
import type { BlogPostResponse } from '@/models/BlogPost';
import { formatDate } from '@/utils/format';
import type { GridColDef } from '@mui/x-data-grid';
import { useTranslation } from 'react-i18next';

const BlogPage = () => {
  const { t } = useTranslation(['modules', 'common']);
  const { data, isLoading } = useBlogPosts({ size: 100 });
  const columns: GridColDef<BlogPostResponse>[] = [
    { field: 'title_tr', headerName: t('modules:content.blog.columns.title'), flex: 2 },
    { field: 'slug', headerName: t('modules:content.blog.columns.slug'), flex: 1 },
    { field: 'author_name', headerName: t('modules:content.blog.columns.author'), flex: 1 },
    {
      field: 'status',
      headerName: t('modules:content.blog.columns.status'),
      width: 140,
      renderCell: (p) => (
        <StatusChip
          tone={
            p.row.status === 'published'
              ? 'success'
              : p.row.status === 'archived'
                ? 'default'
                : 'warning'
          }
          label={t(`modules:content.blog.status.${p.row.status}`)}
        />
      ),
    },
    {
      field: 'published_at',
      headerName: t('modules:content.blog.columns.publishedAt'),
      width: 140,
      valueFormatter: (v) => (typeof v === 'string' ? formatDate(v) : '—'),
    },
  ];
  return (
    <>
      <PageHeader
        title={t('modules:content.blog.title')}
        subtitle={t('modules:content.blog.subtitle')}
      />
      <DataGridWrapper<BlogPostResponse>
        rows={data?.items ?? []}
        columns={columns}
        loading={isLoading}
        rowCount={data?.total ?? 0}
        paginationMode="client"
      />
    </>
  );
};

export default BlogPage;
