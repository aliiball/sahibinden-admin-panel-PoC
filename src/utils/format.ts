import dayjs from 'dayjs';
import 'dayjs/locale/tr';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

export const formatPrice = (value: number, currency: 'TRY' | 'USD' | 'EUR' = 'TRY'): string => {
  try {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(value);
  } catch {
    return `${value} ${currency}`;
  }
};

export const formatNumber = (value: number): string => {
  return new Intl.NumberFormat('tr-TR').format(value);
};

export const formatArea = (m2: number): string => {
  return `${formatNumber(m2)} m²`;
};

export const formatDate = (iso: string, pattern = 'DD MMM YYYY', locale = 'tr'): string => {
  if (!iso) return '';
  return dayjs(iso).locale(locale).format(pattern);
};

export const formatDateTime = (iso: string, locale = 'tr'): string => {
  return formatDate(iso, 'DD MMM YYYY HH:mm', locale);
};

export const formatRelative = (iso: string, locale = 'tr'): string => {
  if (!iso) return '';
  return dayjs(iso).locale(locale).fromNow();
};
