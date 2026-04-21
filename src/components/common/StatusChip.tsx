import { Chip } from '@mui/material';

type ChipColor = 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning';

interface Props {
  label: string;
  tone?: ChipColor;
  size?: 'small' | 'medium';
}

export const StatusChip = ({ label, tone = 'default', size = 'small' }: Props) => (
  <Chip label={label} color={tone} size={size} variant="outlined" />
);

export const listingStatusTone = (status: string): ChipColor => {
  if (status === 'approved') return 'success';
  if (status === 'pending') return 'warning';
  if (status === 'rejected') return 'error';
  if (status === 'expired') return 'default';
  return 'default';
};

export const userStatusTone = (status: string): ChipColor => {
  if (status === 'active') return 'success';
  if (status === 'banned') return 'error';
  if (status === 'pending_verification') return 'warning';
  return 'default';
};

export const txnStatusTone = (status: string): ChipColor => {
  if (status === 'completed') return 'success';
  if (status === 'pending') return 'warning';
  if (status === 'failed') return 'error';
  if (status === 'refunded') return 'info';
  return 'default';
};

export const reportStatusTone = (status: string): ChipColor => {
  if (status === 'resolved') return 'success';
  if (status === 'dismissed') return 'default';
  if (status === 'in_review') return 'info';
  if (status === 'open') return 'warning';
  return 'default';
};
