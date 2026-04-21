import { queryKeys } from '@/constants/queryKeys';
import { moderationService } from '@/services/ModerationService';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useDismissReport = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, note }: { id: string; note?: string }) =>
      moderationService.dismiss(id, note),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.moderation.all }),
  });
};

export const useResolveReport = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, note }: { id: string; note?: string }) =>
      moderationService.resolve(id, note),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.moderation.all }),
  });
};
