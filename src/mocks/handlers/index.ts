import { authHandlers } from '@/mocks/handlers/auth';
import { categoriesHandlers } from '@/mocks/handlers/categories';
import { contentHandlers } from '@/mocks/handlers/content';
import { dashboardHandlers } from '@/mocks/handlers/dashboard';
import { listingsHandlers } from '@/mocks/handlers/listings';
import { locationsHandlers } from '@/mocks/handlers/locations';
import { logsHandlers } from '@/mocks/handlers/logs';
import { moderationHandlers } from '@/mocks/handlers/moderation';
import { notificationsHandlers } from '@/mocks/handlers/notifications';
import { packagesHandlers } from '@/mocks/handlers/packages';
import { reportsHandlers } from '@/mocks/handlers/reports';
import { settingsHandlers } from '@/mocks/handlers/settings';
import { transactionsHandlers } from '@/mocks/handlers/transactions';
import { usersHandlers } from '@/mocks/handlers/users';

export const handlers = [
  ...authHandlers,
  ...listingsHandlers,
  ...usersHandlers,
  ...categoriesHandlers,
  ...locationsHandlers,
  ...moderationHandlers,
  ...packagesHandlers,
  ...transactionsHandlers,
  ...contentHandlers,
  ...settingsHandlers,
  ...logsHandlers,
  ...dashboardHandlers,
  ...reportsHandlers,
  ...notificationsHandlers,
];
