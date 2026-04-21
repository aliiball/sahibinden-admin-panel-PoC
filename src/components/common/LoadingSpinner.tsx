import { Box, CircularProgress } from '@mui/material';

interface Props {
  fullHeight?: boolean;
  size?: number;
}

export const LoadingSpinner = ({ fullHeight = false, size = 32 }: Props) => (
  <Box
    sx={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: fullHeight ? '60vh' : 120,
      width: '100%',
    }}
  >
    <CircularProgress size={size} />
  </Box>
);
