import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { PageHeader } from '@/components/common/PageHeader';
import { StatusChip } from '@/components/common/StatusChip';
import { FormSwitch } from '@/components/forms/FormSwitch';
import { FormTextField } from '@/components/forms/FormTextField';
import { DataGridWrapper } from '@/components/tables/DataGridWrapper';
import { queryKeys } from '@/constants/queryKeys';
import {
  useGenericCreate,
  useGenericDelete,
  useGenericUpdate,
} from '@/hooks/mutations/useCrudMutations';
import { useCategories } from '@/hooks/queries/useCategories';
import type { CategoryCreate, CategoryResponse, CategoryUpdate } from '@/models/Category';
import { categoriesService } from '@/services/CategoriesService';
import { zodResolver } from '@hookform/resolvers/zod';
import AddIcon from '@mui/icons-material/Add';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import EditIcon from '@mui/icons-material/Edit';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid2 as Grid,
  IconButton,
  Stack,
} from '@mui/material';
import type { GridColDef } from '@mui/x-data-grid';
import { useSnackbar } from 'notistack';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { z } from 'zod';

const schema = z.object({
  name_tr: z.string().trim().min(2, 'forms:validation.minLength'),
  name_en: z.string().trim().min(2, 'forms:validation.minLength'),
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9-]+$/, 'forms:validation.slug'),
  icon: z.string().optional().nullable(),
  sort_order: z.coerce.number().int().min(0),
  is_active: z.boolean(),
});
type FormValues = z.infer<typeof schema>;

const CategoriesPage = () => {
  const { t } = useTranslation(['modules', 'common', 'forms']);
  const { enqueueSnackbar } = useSnackbar();
  const { data, isLoading } = useCategories({ size: 200 });
  const createMut = useGenericCreate<CategoryResponse, CategoryCreate>(
    categoriesService,
    queryKeys.categories.all,
  );
  const updateMut = useGenericUpdate<CategoryResponse, CategoryUpdate>(
    categoriesService,
    queryKeys.categories.all,
  );
  const deleteMut = useGenericDelete(categoriesService, queryKeys.categories.all);

  const [editing, setEditing] = useState<CategoryResponse | null>(null);
  const [open, setOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const { control, handleSubmit, reset } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name_tr: '',
      name_en: '',
      slug: '',
      icon: '',
      sort_order: 0,
      is_active: true,
    },
  });

  const openCreate = () => {
    setEditing(null);
    reset({ name_tr: '', name_en: '', slug: '', icon: '', sort_order: 0, is_active: true });
    setOpen(true);
  };

  const openEdit = (row: CategoryResponse) => {
    setEditing(row);
    reset({
      name_tr: row.name_tr,
      name_en: row.name_en,
      slug: row.slug,
      icon: row.icon ?? '',
      sort_order: row.sort_order,
      is_active: row.is_active,
    });
    setOpen(true);
  };

  const submit = handleSubmit(async (values) => {
    try {
      if (editing) {
        await updateMut.mutateAsync({ id: editing.id, dto: values });
        enqueueSnackbar(t('common:messages.updated'), { variant: 'success' });
      } else {
        await createMut.mutateAsync(values);
        enqueueSnackbar(t('common:messages.created'), { variant: 'success' });
      }
      setOpen(false);
    } catch {
      enqueueSnackbar(t('common:messages.error'), { variant: 'error' });
    }
  });

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteMut.mutateAsync(deleteId);
      enqueueSnackbar(t('common:messages.deleted'), { variant: 'success' });
    } catch {
      enqueueSnackbar(t('common:messages.error'), { variant: 'error' });
    }
    setDeleteId(null);
  };

  const columns: GridColDef<CategoryResponse>[] = [
    { field: 'name_tr', headerName: t('modules:categories.columns.name'), flex: 1, minWidth: 180 },
    { field: 'slug', headerName: t('modules:categories.columns.slug'), flex: 1, minWidth: 160 },
    {
      field: 'listing_count',
      headerName: t('modules:categories.columns.listingCount'),
      width: 120,
    },
    { field: 'sort_order', headerName: t('modules:categories.columns.sortOrder'), width: 100 },
    {
      field: 'is_active',
      headerName: t('modules:categories.columns.isActive'),
      width: 120,
      renderCell: (p) => (
        <StatusChip
          tone={p.row.is_active ? 'success' : 'default'}
          label={t(p.row.is_active ? 'common:labels.active' : 'common:labels.inactive')}
        />
      ),
    },
    {
      field: 'actions',
      headerName: t('modules:categories.columns.actions'),
      width: 120,
      sortable: false,
      filterable: false,
      renderCell: (p) => (
        <Stack direction="row" spacing={0.5} onClick={(e) => e.stopPropagation()}>
          <IconButton size="small" onClick={() => openEdit(p.row)} aria-label="edit">
            <EditIcon fontSize="small" />
          </IconButton>
          <IconButton
            size="small"
            color="error"
            onClick={() => setDeleteId(p.row.id)}
            aria-label="delete"
          >
            <DeleteOutlineIcon fontSize="small" />
          </IconButton>
        </Stack>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title={t('modules:categories.title')}
        subtitle={t('modules:categories.subtitle')}
        actions={
          <Button variant="contained" startIcon={<AddIcon />} onClick={openCreate}>
            {t('common:actions.create')}
          </Button>
        }
      />
      <DataGridWrapper<CategoryResponse>
        rows={data?.items ?? []}
        columns={columns}
        loading={isLoading}
        rowCount={data?.total ?? 0}
        paginationMode="client"
        onRowClick={(p) => openEdit(p.row)}
      />

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>
          {editing ? t('modules:categories.form.editTitle') : t('modules:categories.form.newTitle')}
        </DialogTitle>
        <form onSubmit={submit} noValidate>
          <DialogContent>
            <Grid container spacing={2}>
              <Grid size={12}>
                <FormTextField control={control} name="name_tr" label={t('forms:fields.nameTr')} />
              </Grid>
              <Grid size={12}>
                <FormTextField control={control} name="name_en" label={t('forms:fields.nameEn')} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <FormTextField control={control} name="slug" label={t('forms:fields.slug')} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <FormTextField control={control} name="icon" label={t('forms:fields.icon')} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <FormTextField
                  control={control}
                  name="sort_order"
                  label={t('forms:fields.sortOrder')}
                  type="number"
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <FormSwitch control={control} name="is_active" label={t('forms:fields.isActive')} />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpen(false)}>{t('common:actions.cancel')}</Button>
            <Button type="submit" variant="contained">
              {t('common:actions.save')}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      <ConfirmDialog
        open={!!deleteId}
        title={t('common:confirmations.areYouSure')}
        message={t('common:confirmations.thisCannotBeUndone')}
        confirmColor="error"
        onConfirm={handleDelete}
        onClose={() => setDeleteId(null)}
      />
    </>
  );
};

export default CategoriesPage;
