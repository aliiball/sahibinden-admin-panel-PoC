import { PATHS } from '@/routes/paths';
import ArticleIcon from '@mui/icons-material/Article';
import AssessmentIcon from '@mui/icons-material/Assessment';
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';
import CategoryIcon from '@mui/icons-material/Category';
import DashboardIcon from '@mui/icons-material/Dashboard';
import GroupIcon from '@mui/icons-material/Group';
import HistoryIcon from '@mui/icons-material/History';
import LandscapeIcon from '@mui/icons-material/Landscape';
import PaymentIcon from '@mui/icons-material/Payment';
import PlaceIcon from '@mui/icons-material/Place';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import SettingsIcon from '@mui/icons-material/Settings';
import type { ReactElement } from 'react';

export interface SubNavItem {
  id: string;
  labelKey: string;
  to: string;
}

export interface ModuleNavItem {
  id: string;
  labelKey: string;
  icon: ReactElement;
  to: string;
  children?: SubNavItem[];
}

export const MODULES: readonly ModuleNavItem[] = [
  {
    id: 'dashboard',
    labelKey: 'navigation:modules.dashboard',
    icon: <DashboardIcon />,
    to: PATHS.ADMIN.DASHBOARD,
  },
  {
    id: 'listings',
    labelKey: 'navigation:modules.listings',
    icon: <LandscapeIcon />,
    to: PATHS.ADMIN.LISTINGS.ROOT,
    children: [
      {
        id: 'listings-all',
        labelKey: 'navigation:modules.listings',
        to: PATHS.ADMIN.LISTINGS.ROOT,
      },
      { id: 'listings-new', labelKey: 'navigation:breadcrumbs.new', to: PATHS.ADMIN.LISTINGS.NEW },
    ],
  },
  {
    id: 'users',
    labelKey: 'navigation:modules.users',
    icon: <GroupIcon />,
    to: PATHS.ADMIN.USERS.ROOT,
  },
  {
    id: 'categories',
    labelKey: 'navigation:modules.categories',
    icon: <CategoryIcon />,
    to: PATHS.ADMIN.CATEGORIES,
    children: [
      { id: 'cat-list', labelKey: 'navigation:modules.categories', to: PATHS.ADMIN.CATEGORIES },
      { id: 'loc-list', labelKey: 'navigation:modules.locations', to: PATHS.ADMIN.LOCATIONS },
      { id: 'zon-list', labelKey: 'navigation:modules.zonings', to: PATHS.ADMIN.ZONINGS },
    ],
  },
  {
    id: 'moderation',
    labelKey: 'navigation:modules.moderation',
    icon: <ReportProblemIcon />,
    to: PATHS.ADMIN.MODERATION,
  },
  {
    id: 'packages',
    labelKey: 'navigation:modules.packages',
    icon: <CardGiftcardIcon />,
    to: PATHS.ADMIN.PACKAGES,
    children: [
      { id: 'pkg-list', labelKey: 'navigation:modules.packages', to: PATHS.ADMIN.PACKAGES },
      {
        id: 'txn-list',
        labelKey: 'navigation:modules.transactions',
        to: PATHS.ADMIN.TRANSACTIONS,
      },
    ],
  },
  {
    id: 'content',
    labelKey: 'navigation:modules.content',
    icon: <ArticleIcon />,
    to: PATHS.ADMIN.CONTENT.BANNERS,
    children: [
      { id: 'cnt-ban', labelKey: 'navigation:modules.banners', to: PATHS.ADMIN.CONTENT.BANNERS },
      { id: 'cnt-faq', labelKey: 'navigation:modules.faqs', to: PATHS.ADMIN.CONTENT.FAQS },
      { id: 'cnt-blog', labelKey: 'navigation:modules.blog', to: PATHS.ADMIN.CONTENT.BLOG },
    ],
  },
  {
    id: 'reports',
    labelKey: 'navigation:modules.reports',
    icon: <AssessmentIcon />,
    to: PATHS.ADMIN.REPORTS,
  },
  {
    id: 'transactions',
    labelKey: 'navigation:modules.transactions',
    icon: <PaymentIcon />,
    to: PATHS.ADMIN.TRANSACTIONS,
  },
  {
    id: 'logs',
    labelKey: 'navigation:modules.logs',
    icon: <HistoryIcon />,
    to: PATHS.ADMIN.LOGS.AUDIT,
    children: [
      { id: 'log-aud', labelKey: 'navigation:modules.auditLog', to: PATHS.ADMIN.LOGS.AUDIT },
      { id: 'log-act', labelKey: 'navigation:modules.activityLog', to: PATHS.ADMIN.LOGS.ACTIVITY },
    ],
  },
  {
    id: 'settings',
    labelKey: 'navigation:modules.settings',
    icon: <SettingsIcon />,
    to: PATHS.ADMIN.SETTINGS,
  },
];

export { PlaceIcon };

export const findModuleForPath = (pathname: string): ModuleNavItem | undefined => {
  return MODULES.find((m) => {
    const base = m.to.split(':')[0]?.replace(/\/$/, '') ?? '';
    return base !== '' && pathname.startsWith(base);
  });
};
