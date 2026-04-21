import { components } from '@/theme/components';
import { darkPalette, lightPalette } from '@/theme/palette';
import { typography } from '@/theme/typography';
import { type Theme, createTheme } from '@mui/material/styles';

export type ResolvedMode = 'light' | 'dark';

export const createAppTheme = (mode: ResolvedMode): Theme => {
  return createTheme({
    palette: mode === 'dark' ? darkPalette : lightPalette,
    typography,
    shape: { borderRadius: 10 },
    components,
    breakpoints: {
      values: { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1536 },
    },
  });
};
