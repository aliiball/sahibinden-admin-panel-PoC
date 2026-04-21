import { TRANSACTION_STATUS } from '@/constants/statuses';
import { PACKAGES_FIXTURE } from '@/mocks/fixtures/packages';
import { USERS_FIXTURE } from '@/mocks/fixtures/users';
import { cycle, daysAgo } from '@/mocks/utils';
import type { TransactionResponse } from '@/models/Transaction';

const METHODS = ['credit_card', 'bank_transfer', 'wallet'] as const;
const STATUSES = [
  TRANSACTION_STATUS.COMPLETED,
  TRANSACTION_STATUS.COMPLETED,
  TRANSACTION_STATUS.COMPLETED,
  TRANSACTION_STATUS.PENDING,
  TRANSACTION_STATUS.FAILED,
  TRANSACTION_STATUS.REFUNDED,
] as const;

export const TRANSACTIONS_FIXTURE: TransactionResponse[] = Array.from({ length: 65 }, (_, i) => {
  const pkg = cycle(PACKAGES_FIXTURE, i);
  const user = cycle(USERS_FIXTURE, i * 3 + 5);
  const status = cycle(STATUSES, i);
  return {
    id: `txn_${4000 + i}`,
    user_id: user.id,
    user_name: user.full_name,
    package_id: pkg.id,
    package_name: pkg.name_tr,
    amount: pkg.price,
    currency: 'TRY',
    payment_method: cycle(METHODS, i),
    status,
    reference_code: `APR-${(100000 + i * 73).toString(36).toUpperCase()}`,
    refunded_at: status === TRANSACTION_STATUS.REFUNDED ? daysAgo(i % 10) : null,
    created_at: daysAgo(((i * 2) % 180) + 1),
    updated_at: daysAgo(i % 5),
  };
});
