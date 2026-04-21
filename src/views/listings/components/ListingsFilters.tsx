import { LISTING_STATUS } from '@/constants/statuses';
import { useCategories } from '@/hooks/queries/useCategories';
import type { ListingFilters } from '@/views/listings/hooks/useListingFilters';
import { Button, MenuItem, Stack, TextField } from '@mui/material';
import { useTranslation } from 'react-i18next';

interface Props {
  filters: ListingFilters;
  onChange: (patch: Partial<ListingFilters>) => void;
  onReset: () => void;
}

export const ListingsFilters = ({ filters, onChange, onReset }: Props) => {
  const { t } = useTranslation(['listings', 'common']);
  const { data: categories } = useCategories({ size: 100 });

  return (
    <Stack direction={{ xs: 'column', md: 'row' }} spacing={1.5} sx={{ mb: 2 }}>
      <TextField
        label={t('listings:filters.search')}
        size="small"
        value={filters.search ?? ''}
        onChange={(e) => onChange({ search: e.target.value || undefined })}
        sx={{ flex: 2, minWidth: 200 }}
      />
      <TextField
        select
        label={t('listings:filters.status')}
        size="small"
        value={filters.status ?? ''}
        onChange={(e) =>
          onChange({ status: (e.target.value || undefined) as ListingFilters['status'] })
        }
        sx={{ minWidth: 160 }}
      >
        <MenuItem value="">{t('common:labels.all')}</MenuItem>
        {Object.values(LISTING_STATUS).map((s) => (
          <MenuItem key={s} value={s}>
            {t(`listings:status.${s}`)}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        select
        label={t('listings:filters.category')}
        size="small"
        value={filters.category_id ?? ''}
        onChange={(e) => onChange({ category_id: e.target.value || undefined })}
        sx={{ minWidth: 180 }}
      >
        <MenuItem value="">{t('common:labels.all')}</MenuItem>
        {categories?.items.map((c) => (
          <MenuItem key={c.id} value={c.id}>
            {c.name_tr}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        label={t('listings:filters.priceMin')}
        size="small"
        type="number"
        value={filters.price_min ?? ''}
        onChange={(e) =>
          onChange({ price_min: e.target.value ? Number(e.target.value) : undefined })
        }
        sx={{ width: 140 }}
      />
      <TextField
        label={t('listings:filters.priceMax')}
        size="small"
        type="number"
        value={filters.price_max ?? ''}
        onChange={(e) =>
          onChange({ price_max: e.target.value ? Number(e.target.value) : undefined })
        }
        sx={{ width: 140 }}
      />
      <Button onClick={onReset} size="small">
        {t('common:actions.clear')}
      </Button>
    </Stack>
  );
};
