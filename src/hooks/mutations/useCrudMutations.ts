import type { BaseService } from '@/services/BaseService';
import { type QueryKey, useMutation, useQueryClient } from '@tanstack/react-query';

type AnyService = BaseService<unknown, unknown, unknown>;

export const useGenericCreate = <TR, TC>(
  service: BaseService<TR, TC, unknown>,
  invalidateKey: QueryKey,
) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (dto: TC) => service.create(dto),
    onSuccess: () => qc.invalidateQueries({ queryKey: invalidateKey }),
  });
};

export const useGenericUpdate = <TR, TU>(
  service: BaseService<TR, unknown, TU>,
  invalidateKey: QueryKey,
) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, dto }: { id: string; dto: TU }) => service.update(id, dto),
    onSuccess: () => qc.invalidateQueries({ queryKey: invalidateKey }),
  });
};

export const useGenericDelete = (service: AnyService, invalidateKey: QueryKey) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => service.remove(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: invalidateKey }),
  });
};
