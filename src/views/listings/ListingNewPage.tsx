import { PageHeader } from '@/components/common/PageHeader';
import { ListingForm } from '@/views/listings/components/ListingForm';
import { useTranslation } from 'react-i18next';

const ListingNewPage = () => {
  const { t } = useTranslation('listings');
  return (
    <>
      <PageHeader title={t('form.newTitle')} />
      <ListingForm />
    </>
  );
};

export default ListingNewPage;
