import { EmptyState } from '@/components/common/EmptyState';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { PageHeader } from '@/components/common/PageHeader';
import { useListing } from '@/hooks/queries/useListings';
import { ListingForm } from '@/views/listings/components/ListingForm';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';

const ListingEditPage = () => {
  const { t } = useTranslation(['listings', 'common']);
  const { id } = useParams<{ id: string }>();
  const { data, isLoading } = useListing(id);
  if (isLoading) return <LoadingSpinner fullHeight />;
  if (!data) return <EmptyState title={t('common:labels.empty')} />;
  return (
    <>
      <PageHeader title={t('listings:form.editTitle')} subtitle={data.title} />
      <ListingForm existing={data} />
    </>
  );
};

export default ListingEditPage;
