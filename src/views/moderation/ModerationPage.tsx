import { PageHeader } from '@/components/common/PageHeader';
import { StatusChip, reportStatusTone } from '@/components/common/StatusChip';
import { DataGridWrapper } from '@/components/tables/DataGridWrapper';
import { REPORT_STATUS } from '@/constants/statuses';
import { useDismissReport, useResolveReport } from '@/hooks/mutations/useModerationMutations';
import { useReports } from '@/hooks/queries/useModeration';
import type { ReportResponse } from '@/models/Report';
import { formatDateTime } from '@/utils/format';
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import type { GridColDef } from '@mui/x-data-grid';
import { useSnackbar } from 'notistack';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';

const ModerationPage = () => {
  const { t } = useTranslation(['modules', 'common']);
  const { enqueueSnackbar } = useSnackbar();
  const [params, setParams] = useSearchParams();
  const filters = {
    page: Number(params.get('page') ?? 1),
    size: Number(params.get('size') ?? 25),
    status: params.get('status') ?? undefined,
  };
  const { data, isLoading } = useReports(filters);
  const dismissMut = useDismissReport();
  const resolveMut = useResolveReport();
  const [selected, setSelected] = useState<ReportResponse | null>(null);
  const [note, setNote] = useState('');

  const update = (patch: Record<string, string | undefined>) => {
    const next = new URLSearchParams(params);
    for (const [k, v] of Object.entries(patch)) {
      if (!v) next.delete(k);
      else next.set(k, v);
    }
    setParams(next, { replace: true });
  };

  const columns: GridColDef<ReportResponse>[] = [
    { field: 'reporter_name', headerName: t('modules:moderation.columns.reporter'), flex: 1 },
    {
      field: 'target_type',
      headerName: t('modules:moderation.columns.targetType'),
      width: 120,
      valueFormatter: (v: string) => t(`modules:moderation.targets.${v}` as never),
    },
    { field: 'reason', headerName: t('modules:moderation.columns.reason'), flex: 1.5 },
    {
      field: 'status',
      headerName: t('modules:moderation.columns.status'),
      width: 140,
      renderCell: (p) => (
        <StatusChip
          tone={reportStatusTone(p.row.status)}
          label={t(`modules:moderation.status.${p.row.status}`)}
        />
      ),
    },
    {
      field: 'created_at',
      headerName: t('modules:moderation.columns.createdAt'),
      width: 160,
      valueFormatter: (v) => (typeof v === 'string' ? formatDateTime(v) : ''),
    },
  ];

  const handleDismiss = async () => {
    if (!selected) return;
    try {
      await dismissMut.mutateAsync({ id: selected.id, note });
      enqueueSnackbar(t('modules:moderation.toasts.dismissed'), { variant: 'success' });
    } catch {
      enqueueSnackbar(t('common:messages.error'), { variant: 'error' });
    }
    setSelected(null);
    setNote('');
  };

  const handleResolve = async () => {
    if (!selected) return;
    try {
      await resolveMut.mutateAsync({ id: selected.id, note });
      enqueueSnackbar(t('modules:moderation.toasts.resolved'), { variant: 'success' });
    } catch {
      enqueueSnackbar(t('common:messages.error'), { variant: 'error' });
    }
    setSelected(null);
    setNote('');
  };

  return (
    <>
      <PageHeader
        title={t('modules:moderation.title')}
        subtitle={t('modules:moderation.subtitle')}
      />
      <Stack direction="row" spacing={1.5} sx={{ mb: 2 }}>
        <TextField
          select
          size="small"
          label={t('modules:moderation.columns.status')}
          value={filters.status ?? ''}
          onChange={(e) => update({ status: e.target.value || undefined, page: undefined })}
          sx={{ minWidth: 200 }}
        >
          <MenuItem value="">{t('common:labels.all')}</MenuItem>
          {Object.values(REPORT_STATUS).map((s) => (
            <MenuItem key={s} value={s}>
              {t(`modules:moderation.status.${s}`)}
            </MenuItem>
          ))}
        </TextField>
      </Stack>
      <DataGridWrapper<ReportResponse>
        rows={data?.items ?? []}
        columns={columns}
        loading={isLoading}
        rowCount={data?.total ?? 0}
        paginationModel={{ page: filters.page - 1, pageSize: filters.size }}
        onPaginationModelChange={(m) =>
          update({ page: String(m.page + 1), size: String(m.pageSize) })
        }
        onRowClick={(p) => {
          setSelected(p.row);
          setNote('');
        }}
      />

      <Dialog open={!!selected} onClose={() => setSelected(null)} fullWidth maxWidth="sm">
        <DialogTitle>{selected?.reason}</DialogTitle>
        <DialogContent>
          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" color="text.secondary">
              {t('modules:moderation.columns.reporter')}: {selected?.reporter_name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {t('modules:moderation.columns.targetType')}:{' '}
              {selected ? t(`modules:moderation.targets.${selected.target_type}`) : ''}
            </Typography>
            <Typography variant="body2" sx={{ mt: 1 }}>
              {selected?.description}
            </Typography>
          </Box>
          <TextField
            label={t('common:labels.description')}
            fullWidth
            multiline
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSelected(null)}>{t('common:actions.close')}</Button>
          <Button onClick={handleDismiss} color="warning">
            {t('modules:moderation.actions.dismiss')}
          </Button>
          <Button onClick={handleResolve} variant="contained">
            {t('modules:moderation.actions.removeContent')}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default ModerationPage;
