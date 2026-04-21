import { Card, CardContent, Typography } from '@mui/material';
import type { ReactNode } from 'react';

interface Props {
  title: string;
  height?: number;
  children: ReactNode;
}

export const ChartCard = ({ title, height = 280, children }: Props) => (
  <Card variant="outlined" sx={{ height: '100%' }}>
    <CardContent>
      <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
        {title}
      </Typography>
      <div style={{ width: '100%', height }}>{children}</div>
    </CardContent>
  </Card>
);
