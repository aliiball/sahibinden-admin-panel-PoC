import { queryKeys } from '@/constants/queryKeys';
import { usersService } from '@/services/UsersService';
import type { ListParams } from '@/types/common';
import { useQuery } from '@tanstack/react-query';

export const useUsers = (params?: ListParams) =>
  useQuery({
    queryKey: queryKeys.users.list(params),
    queryFn: () => usersService.list(params),
    staleTime: 60_000,
    placeholderData: (prev) => prev,
  });

export const useUser = (id: string | undefined) =>
  useQuery({
    queryKey: queryKeys.users.detail(id ?? ''),
    queryFn: () => usersService.getById(id as string),
    enabled: !!id,
  });
