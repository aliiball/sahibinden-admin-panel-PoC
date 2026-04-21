import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { EmptyState } from '@/components/common/EmptyState';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { PageHeader } from '@/components/common/PageHeader';
import { StatusChip, listingStatusTone } from '@/components/common/StatusChip';
import {
  useApproveListing,
  useFeatureListing,
  useRejectListing,
} from '@/hooks/mutations/useListingMutations';
import { useListing } from '@/hooks/queries/useListings';
import { useAuth } from '@/hooks/useAuth';
import { PATHS, buildListingEdit } from '@/routes/paths';
import { formatDate, formatDateTime, formatPrice } from '@/utils/format';
import { FeatureDialog } from '@/views/listings/components/FeatureDialog';
import { RejectDialog } from '@/views/listings/components/RejectDialog';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditIcon from '@mui/icons-material/Edit';
import {
  Button,
  Card,
  CardContent,
  Divider,
  Grid2 as Grid,
  ImageList,
  ImageListItem,
  Stack,
  Typography,
} from '@mui/material';
import { useSnackbar } from 'notistack';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';

const ListingDetailPage = () => {
  const { t } = useTranslation(['listings', 'common']);
  const { id } = useParams<{ id: string }>();
  const { data: listing, isLoading } = useListing(id);
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const { can } = useAuth();
  const approve = useApproveListing();
  const reject = useRejectListing();
  const feature = useFeatureListing();

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [rejectOpen, setRejectOpen] = useState(false);
  const [featureOpen, setFeatureOpen] = useState(false);

  if (isLoading) return <LoadingSpinner fullHeight />;
  if (!listing) return <EmptyState title={t('common:labels.empty')} />;

  const handleApprove = async () => {
    try {
      await approve.mutateAsync(listing.id);
      enqueueSnackbar(t('listings:toasts.approved'), { variant: 'success' });
    } catch {
      enqueueSnackbar(t('common:messages.error'), { variant: 'error' });
    }
    setConfirmOpen(false);
  };

  const handleReject = async (reason: string) => {
    try {
      await reject.mutateAsync({ id: listing.id, reason });
      enqueueSnackbar(t('listings:toasts.rejected'), { variant: 'success' });
    } catch {
      enqueueSnackbar(t('common:messages.error'), { variant: 'error' });
    }
    setRejectOpen(false);
  };

  const handleFeature = async (durationDays: number) => {
    try {
      await feature.mutateAsync({ id: listing.id, durationDays });
      enqueueSnackbar(t('listings:toasts.featured'), { variant: 'success' });
    } catch {
      enqueueSnackbar(t('common:messages.error'), { variant: 'error' });
    }
    setFeatureOpen(false);
  };

  return (
    <>
      <PageHeader
        title={listing.title}
        subtitle={`#${listing.id}`}
        actions={
          <Stack direction="row" spacing={1}>
            <Button
              startIcon={<ArrowBackIcon />}
              onClick={() => navigate(PATHS.ADMIN.LISTINGS.ROOT)}
            >
              {t('common:actions.back')}
            </Button>
            {can('listings.edit') ? (
              <Button
                variant="outlined"
                startIcon={<EditIcon />}
                onClick={() => navigate(buildListingEdit(listing.id))}
              >
                {t('listings:actions.edit')}
              </Button>
            ) : null}
            {can('listings.approve') && listing.status === 'pending' ? (
              <Button variant="contained" color="success" onClick={() => setConfirmOpen(true)}>
                {t('listings:actions.approve')}
              </Button>
            ) : null}
            {can('listings.reject') && listing.status === 'pending' ? (
              <Button variant="outlined" color="error" onClick={() => setRejectOpen(true)}>
                {t('listings:actions.reject')}
              </Button>
            ) : null}
            {can('listings.feature') && listing.status === 'approved' ? (
              <Button variant="outlined" color="secondary" onClick={() => setFeatureOpen(true)}>
                {t('listings:actions.feature')}
              </Button>
            ) : null}
          </Stack>
        }
      />

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Card variant="outlined" sx={{ mb: 2 }}>
            <CardContent>
              <Typography variant="overline" color="text.secondary">
                {t('listings:detail.overview')}
              </Typography>
              <Stack spacing={1} sx={{ mt: 1 }}>
                <Typography variant="body2" color="text.secondary" whiteSpace="pre-line">
                  {listing.description}
                </Typography>
              </Stack>
              <Divider sx={{ my: 2 }} />
              <Grid container spacing={2}>
                <Grid size={{ xs: 6, sm: 3 }}>
                  <Typography variant="caption" color="text.secondary">
                    {t('listings:columns.price')}
                  </Typography>
                  <Typography variant="body1" fontWeight={600}>
                    {formatPrice(listing.price, listing.currency)}
                  </Typography>
                </Grid>
                <Grid size={{ xs: 6, sm: 3 }}>
                  <Typography variant="caption" color="text.secondary">
                    {t('listings:columns.areaM2')}
                  </Typography>
                  <Typography variant="body1" fontWeight={600}>
                    {listing.area_m2} m²
                  </Typography>
                </Grid>
                <Grid size={{ xs: 6, sm: 3 }}>
                  <Typography variant="caption" color="text.secondary">
                    {t('listings:columns.status')}
                  </Typography>
                  <div>
                    <StatusChip
                      tone={listingStatusTone(listing.status)}
                      label={t(`listings:status.${listing.status}`)}
                    />
                  </div>
                </Grid>
                <Grid size={{ xs: 6, sm: 3 }}>
                  <Typography variant="caption" color="text.secondary">
                    İmar
                  </Typography>
                  <Typography variant="body2">
                    {t(`listings:zoning.${listing.zoning_status}`)}
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          <Card variant="outlined">
            <CardContent>
              <Typography variant="overline" color="text.secondary">
                {t('listings:detail.media')}
              </Typography>
              {listing.media.length ? (
                <ImageList cols={3} gap={8} sx={{ mt: 1 }}>
                  {listing.media.map((m) => (
                    <ImageListItem key={m.id}>
                      <img
                        src={m.url}
                        alt={m.alt ?? ''}
                        loading="lazy"
                        style={{ borderRadius: 8 }}
                      />
                    </ImageListItem>
                  ))}
                </ImageList>
              ) : (
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  {t('listings:detail.noMedia')}
                </Typography>
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Card variant="outlined" sx={{ mb: 2 }}>
            <CardContent>
              <Typography variant="overline" color="text.secondary">
                {t('listings:detail.owner')}
              </Typography>
              <Typography variant="body1" fontWeight={600} sx={{ mt: 1 }}>
                {listing.owner_name}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {listing.owner_id}
              </Typography>
            </CardContent>
          </Card>
          <Card variant="outlined">
            <CardContent>
              <Typography variant="overline" color="text.secondary">
                {t('listings:detail.stats')}
              </Typography>
              <Stack spacing={1} sx={{ mt: 1 }}>
                <Typography variant="body2">
                  {t('listings:detail.viewCount')}: <strong>{listing.view_count}</strong>
                </Typography>
                <Typography variant="body2">
                  {t('listings:detail.favoriteCount')}: <strong>{listing.favorite_count}</strong>
                </Typography>
                <Typography variant="body2">
                  {t('common:labels.created')}: {formatDateTime(listing.created_at)}
                </Typography>
                {listing.approved_at ? (
                  <Typography variant="body2">
                    {t('listings:status.approved')}: {formatDate(listing.approved_at)}
                  </Typography>
                ) : null}
                {listing.is_featured ? (
                  <Typography variant="body2" color="secondary.main">
                    {t('listings:detail.featured')}:{' '}
                    {listing.featured_until ? formatDate(listing.featured_until) : '—'}
                  </Typography>
                ) : null}
                {listing.rejection_reason ? (
                  <Typography variant="body2" color="error">
                    {t('listings:detail.rejectionReason')}: {listing.rejection_reason}
                  </Typography>
                ) : null}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <ConfirmDialog
        open={confirmOpen}
        title={t('listings:dialogs.approveTitle')}
        message={t('listings:dialogs.approveMessage')}
        onConfirm={handleApprove}
        onClose={() => setConfirmOpen(false)}
        loading={approve.isPending}
      />
      <RejectDialog
        open={rejectOpen}
        onSubmit={handleReject}
        onClose={() => setRejectOpen(false)}
        loading={reject.isPending}
      />
      <FeatureDialog
        open={featureOpen}
        onSubmit={handleFeature}
        onClose={() => setFeatureOpen(false)}
        loading={feature.isPending}
      />
    </>
  );
};

export default ListingDetailPage;
