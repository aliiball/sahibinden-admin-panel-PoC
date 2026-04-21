import { zodResolver } from '@hookform/resolvers/zod';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from '@mui/material';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { z } from 'zod';

const schema = z.object({
  reason: z.string().trim().min(10, 'forms:validation.minLength'),
});

type FormValues = z.infer<typeof schema>;

interface Props {
  open: boolean;
  loading?: boolean;
  onClose: () => void;
  onSubmit: (reason: string) => void;
}

export const RejectDialog = ({ open, loading, onClose, onSubmit }: Props) => {
  const { t } = useTranslation(['listings', 'common', 'forms']);
  const { register, handleSubmit, formState, reset } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { reason: '' },
  });

  const submit = handleSubmit((v) => {
    onSubmit(v.reason);
    reset();
  });

  return (
    <Dialog
      open={open}
      onClose={() => {
        reset();
        onClose();
      }}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>{t('listings:dialogs.rejectTitle')}</DialogTitle>
      <form onSubmit={submit} noValidate>
        <DialogContent>
          <TextField
            {...register('reason')}
            label={t('listings:dialogs.rejectReasonLabel')}
            helperText={
              formState.errors.reason?.message
                ? t(formState.errors.reason.message, { n: 10 })
                : t('listings:dialogs.rejectMessage')
            }
            error={!!formState.errors.reason}
            multiline
            rows={4}
            fullWidth
            autoFocus
          />
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => {
              reset();
              onClose();
            }}
            disabled={loading}
          >
            {t('common:actions.cancel')}
          </Button>
          <Button type="submit" variant="contained" color="error" disabled={loading}>
            {t('listings:actions.reject')}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};
