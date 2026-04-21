import { PATHS } from '@/routes/paths';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import { Link, Breadcrumbs as MuiBreadcrumbs, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Link as RouterLink, useLocation } from 'react-router-dom';

const LABEL_MAP: Record<string, string> = {
  admin: 'navigation:modules.dashboard',
  dashboard: 'navigation:modules.dashboard',
  listings: 'navigation:modules.listings',
  users: 'navigation:modules.users',
  categories: 'navigation:modules.categories',
  locations: 'navigation:modules.locations',
  zonings: 'navigation:modules.zonings',
  reports: 'navigation:modules.reports',
  moderation: 'navigation:modules.moderation',
  packages: 'navigation:modules.packages',
  transactions: 'navigation:modules.transactions',
  content: 'navigation:modules.content',
  banners: 'navigation:modules.banners',
  faqs: 'navigation:modules.faqs',
  blog: 'navigation:modules.blog',
  settings: 'navigation:modules.settings',
  logs: 'navigation:modules.logs',
  audit: 'navigation:modules.auditLog',
  activity: 'navigation:modules.activityLog',
  profile: 'navigation:modules.profile',
  new: 'navigation:breadcrumbs.new',
  edit: 'navigation:breadcrumbs.edit',
};

export const Breadcrumbs = () => {
  const { t } = useTranslation(['navigation']);
  const location = useLocation();
  const parts = location.pathname.split('/').filter(Boolean);

  if (parts.length === 0 || parts[0] !== 'admin') return null;

  let accumulated = '';
  const crumbs = parts.map((part, i) => {
    accumulated += `/${part}`;
    const key = LABEL_MAP[part];
    const label = key ? t(key) : part;
    const isLast = i === parts.length - 1;
    return { href: accumulated, label, isLast };
  });

  return (
    <MuiBreadcrumbs
      separator={<NavigateNextIcon fontSize="small" />}
      aria-label="breadcrumb"
      sx={{ mb: 2 }}
    >
      <Link component={RouterLink} to={PATHS.ADMIN.DASHBOARD} underline="hover" color="inherit">
        {t('navigation:breadcrumbs.home')}
      </Link>
      {crumbs.slice(1).map((c) =>
        c.isLast ? (
          <Typography key={c.href} color="text.primary">
            {c.label}
          </Typography>
        ) : (
          <Link key={c.href} component={RouterLink} to={c.href} underline="hover" color="inherit">
            {c.label}
          </Link>
        ),
      )}
    </MuiBreadcrumbs>
  );
};
