import { EmptyState } from '@/components/common/EmptyState';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { PageHeader } from '@/components/common/PageHeader';
import { useReportAnalytics } from '@/hooks/queries/useReports';
import DownloadIcon from '@mui/icons-material/Download';
import { Button, Card, CardContent, MenuItem, Stack, TextField, Typography } from '@mui/material';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

type ReportType = 'listings' | 'users' | 'revenue' | 'activity';

const TYPES: ReportType[] = ['listings', 'users', 'revenue', 'activity'];

const toCsv = (rows: Record<string, unknown>[]): string => {
  if (rows.length === 0) return '';
  const first = rows[0];
  if (!first) return '';
  const headers = Object.keys(first);
  const lines = [headers.join(',')];
  for (const r of rows) {
    lines.push(headers.map((h) => JSON.stringify(r[h] ?? '')).join(','));
  }
  return lines.join('\n');
};

const ReportsPage = () => {
  const { t } = useTranslation(['modules', 'common']);
  const [type, setType] = useState<ReportType>('listings');
  const [generated, setGenerated] = useState(false);
  const { data, isLoading } = useReportAnalytics({ report_type: type }, generated);

  const handleExport = () => {
    if (!data) return;
    const csv = toCsv(data.rows);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${type}-report.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <PageHeader title={t('modules:reports.title')} subtitle={t('modules:reports.subtitle')} />
      <Stack direction="row" spacing={1.5} sx={{ mb: 2 }} alignItems="center">
        <TextField
          select
          size="small"
          value={type}
          onChange={(e) => {
            setType(e.target.value as ReportType);
            setGenerated(false);
          }}
          label={t('modules:reports.selectType')}
          sx={{ minWidth: 220 }}
        >
          {TYPES.map((tp) => (
            <MenuItem key={tp} value={tp}>
              {t(`modules:reports.types.${tp}`)}
            </MenuItem>
          ))}
        </TextField>
        <Button variant="contained" onClick={() => setGenerated(true)}>
          {t('modules:reports.generate')}
        </Button>
        <Button
          variant="outlined"
          startIcon={<DownloadIcon />}
          onClick={handleExport}
          disabled={!data}
        >
          {t('modules:reports.exportCsv')}
        </Button>
      </Stack>

      <Card variant="outlined">
        <CardContent>
          {!generated ? (
            <EmptyState title={t('modules:reports.empty')} />
          ) : isLoading || !data ? (
            <LoadingSpinner />
          ) : (
            <>
              <Typography variant="h6" sx={{ mb: 2 }}>
                {t(`modules:reports.types.${type}`)} — {t('common:labels.total')}: {data.total}
              </Typography>
              <div style={{ width: '100%', height: 360 }}>
                <ResponsiveContainer>
                  <BarChart data={data.rows}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                    <XAxis dataKey="date" fontSize={12} />
                    <YAxis fontSize={12} />
                    <Tooltip />
                    <Bar dataKey="value" fill="#1976d2" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </>
  );
};

export default ReportsPage;
