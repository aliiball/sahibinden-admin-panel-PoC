import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';
import { Card, CardContent, Stack, Typography } from '@mui/material';
import type { ReactNode } from 'react';

interface Props {
  label: string;
  value: ReactNode;
  helper?: string;
  deltaPct?: number;
}

export const StatCard = ({ label, value, helper, deltaPct }: Props) => {
  const positive = (deltaPct ?? 0) >= 0;
  return (
    <Card variant="outlined" sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="caption" color="text.secondary" textTransform="uppercase">
          {label}
        </Typography>
        <Typography variant="h4" sx={{ mt: 0.5, fontWeight: 700 }}>
          {value}
        </Typography>
        {typeof deltaPct === 'number' ? (
          <Stack direction="row" alignItems="center" spacing={0.5} sx={{ mt: 1 }}>
            {positive ? <ArrowDropUpIcon color="success" /> : <ArrowDropDownIcon color="error" />}
            <Typography
              variant="caption"
              color={positive ? 'success.main' : 'error.main'}
              sx={{ fontWeight: 600 }}
            >
              {Math.abs(deltaPct).toFixed(1)}%
            </Typography>
            {helper ? (
              <Typography variant="caption" color="text.secondary">
                {helper}
              </Typography>
            ) : null}
          </Stack>
        ) : helper ? (
          <Typography variant="caption" color="text.secondary">
            {helper}
          </Typography>
        ) : null}
      </CardContent>
    </Card>
  );
};
