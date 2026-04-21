import { ChartCard } from '@/components/charts/ChartCard';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { PageHeader } from '@/components/common/PageHeader';
import {
  useDashboardActivity,
  useDashboardCharts,
  useDashboardStats,
} from '@/hooks/queries/useDashboard';
import { formatNumber, formatPrice, formatRelative } from '@/utils/format';
import { StatCard } from '@/views/dashboard/components/StatCard';
import {
  Box,
  Card,
  CardContent,
  Grid2 as Grid,
  List,
  ListItem,
  ListItemText,
  Typography,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const PIE_COLORS = ['#1976d2', '#ffa000', '#2e7d32', '#9c27b0', '#0288d1', '#d32f2f'];

const DashboardPage = () => {
  const { t, i18n } = useTranslation(['dashboard']);
  const { data: stats, isLoading: statsLoading } = useDashboardStats();
  const { data: charts, isLoading: chartsLoading } = useDashboardCharts();
  const { data: activity } = useDashboardActivity();

  return (
    <>
      <PageHeader title={t('dashboard:title')} subtitle={t('dashboard:subtitle')} />
      {statsLoading || !stats ? (
        <LoadingSpinner />
      ) : (
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <StatCard
              label={t('dashboard:stats.activeListings')}
              value={formatNumber(stats.active_listings)}
              deltaPct={stats.active_listings_change_pct}
              helper={t('dashboard:stats.vsLastWeek')}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <StatCard
              label={t('dashboard:stats.pendingApprovals')}
              value={formatNumber(stats.pending_approvals)}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <StatCard
              label={t('dashboard:stats.registeredUsers')}
              value={formatNumber(stats.registered_users)}
              deltaPct={stats.registered_users_growth_pct}
              helper={t('dashboard:stats.growth')}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <StatCard
              label={t('dashboard:stats.monthlyRevenue')}
              value={formatPrice(stats.monthly_revenue)}
            />
          </Grid>
        </Grid>
      )}

      {chartsLoading || !charts ? (
        <LoadingSpinner />
      ) : (
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 6 }}>
            <ChartCard title={t('dashboard:charts.listingsTrend')}>
              <ResponsiveContainer>
                <LineChart data={charts.listings_trend}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="date" fontSize={12} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#1976d2"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <ChartCard title={t('dashboard:charts.usersPerDay')}>
              <ResponsiveContainer>
                <BarChart data={charts.users_per_day}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="date" fontSize={12} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#ffa000" />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <ChartCard title={t('dashboard:charts.categoryDistribution')}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={charts.category_distribution}
                    dataKey="count"
                    nameKey="category_name"
                    outerRadius={95}
                    label
                  >
                    {charts.category_distribution.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <ChartCard title={t('dashboard:charts.revenueTrend')}>
              <ResponsiveContainer>
                <AreaChart data={charts.revenue_trend}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="date" fontSize={12} />
                  <YAxis fontSize={12} />
                  <Tooltip formatter={(v: number) => formatPrice(v)} />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#2e7d32"
                    fill="#2e7d32"
                    fillOpacity={0.2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>
          <Grid size={12}>
            <Card variant="outlined">
              <CardContent>
                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                  {t('dashboard:activity.title')}
                </Typography>
                {activity?.length ? (
                  <List dense>
                    {activity.map((a) => (
                      <ListItem key={a.id} disableGutters>
                        <ListItemText
                          primary={`${a.admin_name} — ${a.action}`}
                          secondary={
                            <Box component="span" sx={{ display: 'flex', gap: 1 }}>
                              <Typography component="span" variant="caption" color="text.secondary">
                                {formatRelative(a.created_at, i18n.language)}
                              </Typography>
                              <Typography component="span" variant="caption" color="text.secondary">
                                · {a.target_label}
                              </Typography>
                            </Box>
                          }
                        />
                      </ListItem>
                    ))}
                  </List>
                ) : (
                  <Typography variant="body2" color="text.secondary">
                    {t('dashboard:activity.empty')}
                  </Typography>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}
    </>
  );
};

export default DashboardPage;
