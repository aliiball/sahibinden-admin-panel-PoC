import { REPORT_STATUS } from '@/constants/statuses';
import { LISTINGS_FIXTURE } from '@/mocks/fixtures/listings';
import { USERS_FIXTURE } from '@/mocks/fixtures/users';
import { cycle, daysAgo } from '@/mocks/utils';
import type { ReportResponse } from '@/models/Report';

const REASONS = [
  'Uygunsuz içerik',
  'Yanıltıcı fiyat',
  'Sahte ilan şüphesi',
  'Dolandırıcılık şikayeti',
  'Tekrarlayan spam',
  'Yasaklı ürün',
];

const STATUSES = [
  REPORT_STATUS.OPEN,
  REPORT_STATUS.OPEN,
  REPORT_STATUS.IN_REVIEW,
  REPORT_STATUS.RESOLVED,
  REPORT_STATUS.DISMISSED,
] as const;

export const REPORTS_FIXTURE: ReportResponse[] = Array.from({ length: 28 }, (_, i) => {
  const reporter = cycle(USERS_FIXTURE, i * 3);
  const target = cycle(LISTINGS_FIXTURE, i * 5);
  const status = cycle(STATUSES, i);
  return {
    id: `rep_${3000 + i}`,
    target_type: 'listing',
    target_id: target.id,
    reason: cycle(REASONS, i),
    description: 'Kullanıcı tarafından iletilen şikayet.',
    reporter_id: reporter.id,
    reporter_name: reporter.full_name,
    status,
    resolution_note:
      status === 'resolved' ? 'İlan kaldırıldı ve kullanıcıya uyarı gönderildi.' : null,
    resolved_by: status === 'resolved' || status === 'dismissed' ? 'usr_admin' : null,
    resolved_at: status === 'resolved' || status === 'dismissed' ? daysAgo(i) : null,
    created_at: daysAgo(((i * 2) % 90) + 1),
    updated_at: daysAgo(i % 20),
  };
});
