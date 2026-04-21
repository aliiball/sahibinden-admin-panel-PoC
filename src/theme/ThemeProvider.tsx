import { useAppSelector } from '@/store/hooks';
import { type ResolvedMode, createAppTheme } from '@/theme';
import { CssBaseline } from '@mui/material';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { type ReactNode, useMemo } from 'react';

interface Props {
  children: ReactNode;
}

export const ThemeProvider = ({ children }: Props) => {
  const mode = useAppSelector((s) => s.theme.mode);
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)', { noSsr: true });

  const resolved: ResolvedMode = mode === 'system' ? (prefersDark ? 'dark' : 'light') : mode;
  const theme = useMemo(() => createAppTheme(resolved), [resolved]);

  return (
    <MuiThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </MuiThemeProvider>
  );
};
