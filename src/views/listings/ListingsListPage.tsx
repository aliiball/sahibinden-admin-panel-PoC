import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { PageHeader } from '@/components/common/PageHeader';
import { StatusChip, listingStatusTone } from '@/components/common/StatusChip';
import { DataGridWrapper } from '@/components/tables/DataGridWrapper';
import {
  useApproveListing,
  useFeatureListing,
  useRejectListing,
} from '@/hooks/mutations/useListingMutations';
import { useListings } from '@/hooks/queries/useListings';
import { useAuth } from '@/hooks/useAuth';
import type { ListingResponse } from '@/models/Listing';
import { PATHS, buildListingDetail } from '@/routes/paths';
import { formatDate, formatPrice } from '@/utils/format';
import { FeatureDialog } from '@/views/listings/components/FeatureDialog';
import { ListingsFilters } from '@/views/listings/components/ListingsFilters';
import { RejectDialog } from '@/views/listings/components/RejectDialog';
import { useListingFilters } from '@/views/listings/hooks/useListingFilters';
import AddIcon from '@mui/icons-material/Add';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import StarIcon from '@mui/icons-material/Star';
import { Avatar, Button, Chip, IconButton, Stack, Tooltip } from '@mui/material';
import type { GridColDef, GridPaginationModel } from '@mui/x-data-grid';
import { useSnackbar } from 'notistack';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link as RouterLink, useNavigate } from 'react-router-dom';

const ListingsListPage = () => {
  const { t } = useTranslation(['listings', 'common']);
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const { can } = useAuth();
  const { filters, update, reset } = useListingFilters();
  const { data, isLoading, isFetching } = useListings(filters);
  const approve = useApproveListing();
  const reject = useRejectListing();
  const feature = useFeatureListing();

  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [rejectId, setRejectId] = useState<string | null>(null);
  const [featureId, setFeatureId] = useState<string | null>(null);

  const canApprove = can('listings.approve');
  const canReject = can('listings.reject');
  const canFeature = can('listings.feature');

  const columns: GridColDef<ListingResponse>[] = [
    {
      field: 'thumbnail',
      headerName: t('listings:columns.thumbnail'),
      width: 80,
      sortable: false,
      filterable: false,
      renderCell: (p) => (
        <Avatar
          variant="rounded"
          src={p.row.media[0]?.url}
          alt={p.row.title}
          sx={{ width: 40, height: 40 }}
        />
      ),
    },
    { field: 'title', headerName: t('listings:columns.title'), flex: 2, minWidth: 220 },
    {
      field: 'owner_name',
      headerName: t('listings:columns.owner'),
      flex: 1,
      minWidth: 140,
    },
    {
      field: 'price',
      headerName: t('listings:columns.price'),
      width: 140,
      valueFormatter: (v) => (typeof v === 'number' ? formatPrice(v) : ''),
    },
    {
      field: 'area_m2',
      headerName: t('listings:columns.areaM2'),
      width: 100,
      valueFormatter: (v) => `${v} m²`,
    },
    {
      field: 'status',
      headerName: t('listings:columns.status'),
      width: 140,
      renderCell: (p) => {
        const s = p.row.status;
        return (
          <Stack direction="row" spacing={0.5}>
            <StatusChip tone={listingStatusTone(s)} label={t(`listings:status.${s}`)} />
            {p.row.is_featured ? (
              <Chip
                size="small"
                variant="outlined"
                color="secondary"
                icon={<StarIcon />}
                label="★"
              />
            ) : null}
          </Stack>
        );
      },
    },
    {
      field: 'created_at',
      headerName: t('listings:columns.createdAt'),
      width: 140,
      valueFormatter: (v) => (typeof v === 'string' ? formatDate(v) : ''),
    },
    {
      field: 'actions',
      headerName: t('listings:columns.actions'),
      width: 160,
      sortable: false,
      filterable: false,
      renderCell: (p) => (
        <Stack direction="row" spacing={0.5} onClick={(e) => e.stopPropagation()}>
          {canApprove && p.row.status === 'pending' ? (
            <Tooltip title={t('listings:actions.approve')}>
              <IconButton
                size="small"
                color="success"
                onClick={() => setConfirmId(p.row.id)}
                aria-label={t('listings:actions.approve')}
              >
                <CheckIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          ) : null}
          {canReject && p.row.status === 'pending' ? (
            <Tooltip title={t('listings:actions.reject')}>
              <IconButton
                size="small"
                color="error"
                onClick={() => setRejectId(p.row.id)}
                aria-label={t('listings:actions.reject')}
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          ) : null}
          {canFeature && p.row.status === 'approved' ? (
            <Tooltip title={t('listings:actions.feature')}>
              <IconButton
                size="small"
                color="secondary"
                onClick={() => setFeatureId(p.row.id)}
                aria-label={t('listings:actions.feature')}
              >
                <StarIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          ) : null}
        </Stack>
      ),
    },
  ];

  const handleApprove = async () => {
    if (!confirmId) return;
    try {
      await approve.mutateAsync(confirmId);
      enqueueSnackbar(t('listings:toasts.approved'), { variant: 'success' });
    } catch {
      enqueueSnackbar(t('common:messages.error'), { variant: 'error' });
    }
    setConfirmId(null);
  };

  const handleReject = async (reason: string) => {
    if (!rejectId) return;
    try {
      await reject.mutateAsync({ id: rejectId, reason });
      enqueueSnackbar(t('listings:toasts.rejected'), { variant: 'success' });
    } catch {
      enqueueSnackbar(t('common:messages.error'), { variant: 'error' });
    }
    setRejectId(null);
  };

  const handleFeature = async (durationDays: number) => {
    if (!featureId) return;
    try {
      await feature.mutateAsync({ id: featureId, durationDays });
      enqueueSnackbar(t('listings:toasts.featured'), { variant: 'success' });
    } catch {
      enqueueSnackbar(t('common:messages.error'), { variant: 'error' });
    }
    setFeatureId(null);
  };

  const paginationModel: GridPaginationModel = {
    page: filters.page - 1,
    pageSize: filters.size,
  };

  return (
    <>
      <PageHeader
        title={t('listings:title')}
        subtitle={t('listings:subtitle')}
        actions={
          can('listings.create') ? (
            <Button
              variant="contained"
              component={RouterLink}
              to={PATHS.ADMIN.LISTINGS.NEW}
              startIcon={<AddIcon />}
            >
              {t('listings:new')}
            </Button>
          ) : null
        }
      />
      <ListingsFilters filters={filters} onChange={update} onReset={reset} />
      <DataGridWrapper<ListingResponse>
        rows={data?.items ?? []}
        columns={columns}
        loading={isLoading || isFetching}
        rowCount={data?.total ?? 0}
        paginationModel={paginationModel}
        onPaginationModelChange={(m) => update({ page: m.page + 1, size: m.pageSize })}
        onRowClick={(p) => navigate(buildListingDetail(p.row.id))}
      />
      <ConfirmDialog
        open={!!confirmId}
        title={t('listings:dialogs.approveTitle')}
        message={t('listings:dialogs.approveMessage')}
        onConfirm={handleApprove}
        onClose={() => setConfirmId(null)}
        loading={approve.isPending}
      />
      <RejectDialog
        open={!!rejectId}
        onSubmit={handleReject}
        onClose={() => setRejectId(null)}
        loading={reject.isPending}
      />
      <FeatureDialog
        open={!!featureId}
        onSubmit={handleFeature}
        onClose={() => setFeatureId(null)}
        loading={feature.isPending}
      />
    </>
  );
};

export default ListingsListPage;
