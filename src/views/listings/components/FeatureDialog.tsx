import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  MenuItem,
  TextField,
} from '@mui/material';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

interface Props {
  open: boolean;
  loading?: boolean;
  onClose: () => void;
  onSubmit: (durationDays: number) => void;
}

export const FeatureDialog = ({ open, loading, onClose, onSubmit }: Props) => {
  const { t } = useTranslation(['listings', 'common', 'forms']);
  const [duration, setDuration] = useState(7);
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>{t('listings:dialogs.featureTitle')}</DialogTitle>
      <DialogContent>
        <DialogContentText sx={{ mb: 2 }}>{t('listings:dialogs.featureMessage')}</DialogContentText>
        <TextField
          select
          fullWidth
          value={duration}
          onChange={(e) => setDuration(Number(e.target.value))}
          label={t('forms:fields.durationDays')}
        >
          <MenuItem value={7}>7</MenuItem>
          <MenuItem value={14}>14</MenuItem>
          <MenuItem value={30}>30</MenuItem>
        </TextField>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={loading}>
          {t('common:actions.cancel')}
        </Button>
        <Button onClick={() => onSubmit(duration)} variant="contained" disabled={loading}>
          {t('common:actions.confirm')}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
