import { ENDPOINTS } from '@/api/endpoints';
import type {
  TransactionCreate,
  TransactionResponse,
  TransactionUpdate,
} from '@/models/Transaction';
import { BaseService } from '@/services/BaseService';

export class TransactionsService extends BaseService<
  TransactionResponse,
  TransactionCreate,
  TransactionUpdate
> {
  protected readonly endpoint = ENDPOINTS.TRANSACTIONS;

  public async refund(id: string): Promise<TransactionResponse> {
    return this.client.post<TransactionResponse>(`${this.endpoint}/${id}/refund`);
  }
}

export const transactionsService = new TransactionsService();
