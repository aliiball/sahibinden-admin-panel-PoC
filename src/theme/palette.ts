import type { PaletteOptions } from '@mui/material/styles';

export const lightPalette: PaletteOptions = {
  mode: 'light',
  primary: {
    main: '#1976d2',
    light: '#63a4ff',
    dark: '#004ba0',
    contrastText: '#ffffff',
  },
  secondary: {
    main: '#ffa000',
    light: '#ffd149',
    dark: '#c67100',
    contrastText: '#1a1a1a',
  },
  success: { main: '#2e7d32' },
  warning: { main: '#ed6c02' },
  error: { main: '#d32f2f' },
  info: { main: '#0288d1' },
  background: {
    default: '#f5f7fa',
    paper: '#ffffff',
  },
  text: {
    primary: '#1a2029',
    secondary: '#4f5b6b',
  },
  divider: 'rgba(0, 0, 0, 0.08)',
};

export const darkPalette: PaletteOptions = {
  mode: 'dark',
  primary: {
    main: '#90caf9',
    light: '#c3fdff',
    dark: '#5d99c6',
    contrastText: '#0f1419',
  },
  secondary: {
    main: '#ffb74d',
    light: '#ffe97d',
    dark: '#c88719',
    contrastText: '#0f1419',
  },
  success: { main: '#66bb6a' },
  warning: { main: '#ffa726' },
  error: { main: '#f44336' },
  info: { main: '#29b6f6' },
  background: {
    default: '#0f1419',
    paper: '#1a2029',
  },
  text: {
    primary: '#e6edf3',
    secondary: '#9aa7b4',
  },
  divider: 'rgba(255, 255, 255, 0.08)',
};
