import { queryKeys } from '@/constants/queryKeys';
import { transactionsService } from '@/services/TransactionsService';
import type { ListParams } from '@/types/common';
import { useQuery } from '@tanstack/react-query';

export const useTransactions = (params?: ListParams) =>
  useQuery({
    queryKey: queryKeys.transactions.list(params),
    queryFn: () => transactionsService.list(params),
    staleTime: 30_000,
    placeholderData: (prev) => prev,
  });

export const useTransaction = (id: string | undefined) =>
  useQuery({
    queryKey: queryKeys.transactions.detail(id ?? ''),
    queryFn: () => transactionsService.getById(id as string),
    enabled: !!id,
  });
