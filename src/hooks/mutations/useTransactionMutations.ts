import { queryKeys } from '@/constants/queryKeys';
import { transactionsService } from '@/services/TransactionsService';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useRefundTransaction = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => transactionsService.refund(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.transactions.all }),
  });
};
