import type { PaymentMethod, TransactionStatus } from '@/models/enums';

export interface TransactionBase {
  user_id: string;
  package_id: string;
  amount: number;
  currency: 'TRY';
  payment_method: PaymentMethod;
  status: TransactionStatus;
}

export interface TransactionCreate extends Omit<TransactionBase, 'status'> {}

export interface TransactionUpdate {
  status?: TransactionStatus;
}

export interface TransactionResponse extends TransactionBase {
  id: string;
  user_name: string;
  package_name: string;
  reference_code: string;
  refunded_at: string | null;
  created_at: string;
  updated_at: string;
}
