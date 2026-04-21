import InboxOutlinedIcon from '@mui/icons-material/InboxOutlined';
import { Box, Typography } from '@mui/material';
import type { ReactNode } from 'react';

interface Props {
  title?: string;
  message?: string;
  icon?: ReactNode;
  action?: ReactNode;
}

export const EmptyState = ({ title, message, icon, action }: Props) => (
  <Box
    sx={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      py: 6,
      px: 2,
      textAlign: 'center',
      color: 'text.secondary',
    }}
  >
    <Box sx={{ mb: 2, display: 'flex', '& svg': { fontSize: 56, opacity: 0.6 } }}>
      {icon ?? <InboxOutlinedIcon />}
    </Box>
    {title ? (
      <Typography variant="h6" sx={{ mb: 1 }}>
        {title}
      </Typography>
    ) : null}
    {message ? <Typography variant="body2">{message}</Typography> : null}
    {action ? <Box sx={{ mt: 2 }}>{action}</Box> : null}
  </Box>
);
