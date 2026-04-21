import { FormSelect } from '@/components/forms/FormSelect';
import { FormTextField } from '@/components/forms/FormTextField';
import { ZONING_STATUS } from '@/constants/statuses';
import { useCreateListing, useUpdateListing } from '@/hooks/mutations/useListingMutations';
import { useCategories } from '@/hooks/queries/useCategories';
import { useLocations } from '@/hooks/queries/useLocations';
import type { ListingResponse } from '@/models/Listing';
import { PATHS, buildListingDetail } from '@/routes/paths';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Card, CardContent, Grid2 as Grid, Stack } from '@mui/material';
import { useSnackbar } from 'notistack';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';

const schema = z.object({
  title: z.string().trim().min(5, 'forms:validation.minLength'),
  description: z.string().trim().min(10, 'forms:validation.minLength'),
  price: z.coerce.number().positive('forms:validation.positive'),
  currency: z.enum(['TRY', 'USD', 'EUR']),
  category_id: z.string().min(1, 'forms:validation.required'),
  location_id: z.string().min(1, 'forms:validation.required'),
  area_m2: z.coerce.number().positive('forms:validation.positive'),
  zoning_status: z.enum([
    ZONING_STATUS.IMARLI,
    ZONING_STATUS.IMARSIZ,
    ZONING_STATUS.KOY_YERLESIK,
    ZONING_STATUS.IHTILAFLI,
    ZONING_STATUS.TARIM,
  ]),
});

type FormValues = z.infer<typeof schema>;

interface Props {
  existing?: ListingResponse;
}

export const ListingForm = ({ existing }: Props) => {
  const { t } = useTranslation(['listings', 'forms', 'common']);
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const { data: categories } = useCategories({ size: 100 });
  const { data: locations } = useLocations({ size: 200, level: 'neighborhood' });
  const create = useCreateListing();
  const update = useUpdateListing();

  const { control, handleSubmit, reset, formState } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: existing
      ? {
          title: existing.title,
          description: existing.description,
          price: existing.price,
          currency: existing.currency,
          category_id: existing.category_id,
          location_id: existing.location_id,
          area_m2: existing.area_m2,
          zoning_status: existing.zoning_status,
        }
      : {
          title: '',
          description: '',
          price: 0,
          currency: 'TRY',
          category_id: '',
          location_id: '',
          area_m2: 0,
          zoning_status: ZONING_STATUS.IMARLI,
        },
  });

  useEffect(() => {
    if (existing) {
      reset({
        title: existing.title,
        description: existing.description,
        price: existing.price,
        currency: existing.currency,
        category_id: existing.category_id,
        location_id: existing.location_id,
        area_m2: existing.area_m2,
        zoning_status: existing.zoning_status,
      });
    }
  }, [existing, reset]);

  const submit = handleSubmit(async (values) => {
    try {
      const saved = existing
        ? await update.mutateAsync({ id: existing.id, dto: values })
        : await create.mutateAsync(values);
      enqueueSnackbar(t('listings:form.success'), { variant: 'success' });
      navigate(buildListingDetail(saved.id));
    } catch {
      enqueueSnackbar(t('common:messages.error'), { variant: 'error' });
    }
  });

  const zoningOptions = Object.values(ZONING_STATUS).map((z) => ({
    value: z,
    label: t(`listings:zoning.${z}`),
  }));
  const currencyOptions = [
    { value: 'TRY', label: 'TRY' },
    { value: 'USD', label: 'USD' },
    { value: 'EUR', label: 'EUR' },
  ];
  const categoryOptions = categories?.items.map((c) => ({ value: c.id, label: c.name_tr })) ?? [];
  const locationOptions = locations?.items.map((l) => ({ value: l.id, label: l.name })) ?? [];

  return (
    <Card variant="outlined">
      <CardContent>
        <form onSubmit={submit} noValidate>
          <Grid container spacing={2}>
            <Grid size={12}>
              <FormTextField control={control} name="title" label={t('forms:fields.title')} />
            </Grid>
            <Grid size={12}>
              <FormTextField
                control={control}
                name="description"
                label={t('forms:fields.description')}
                multiline
                rows={4}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <FormTextField
                control={control}
                name="price"
                label={t('forms:fields.price')}
                type="number"
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <FormSelect
                control={control}
                name="currency"
                label={t('forms:fields.currency')}
                options={currencyOptions}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <FormTextField
                control={control}
                name="area_m2"
                label={t('forms:fields.areaM2')}
                type="number"
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <FormSelect
                control={control}
                name="category_id"
                label={t('forms:fields.category')}
                options={categoryOptions}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <FormSelect
                control={control}
                name="location_id"
                label={t('forms:fields.location')}
                options={locationOptions}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <FormSelect
                control={control}
                name="zoning_status"
                label={t('forms:fields.zoningStatus')}
                options={zoningOptions}
              />
            </Grid>
            <Grid size={12}>
              <Stack direction="row" spacing={1} justifyContent="flex-end">
                <Button onClick={() => navigate(PATHS.ADMIN.LISTINGS.ROOT)}>
                  {t('common:actions.cancel')}
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  disabled={formState.isSubmitting || create.isPending || update.isPending}
                >
                  {t('common:actions.save')}
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </form>
      </CardContent>
    </Card>
  );
};
