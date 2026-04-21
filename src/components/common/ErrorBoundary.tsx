import { Box, Button, Typography } from '@mui/material';
import { Component, type ErrorInfo, type ReactNode } from 'react';
import { type WithTranslation, withTranslation } from 'react-i18next';

interface Props extends WithTranslation {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundaryBase extends Component<Props, State> {
  public state: State = { hasError: false, error: null };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('ErrorBoundary caught:', error, info);
  }

  private handleReset = () => this.setState({ hasError: false, error: null });

  public render(): ReactNode {
    if (this.state.hasError) {
      const { t } = this.props;
      return (
        <Box sx={{ p: 6, textAlign: 'center' }}>
          <Typography variant="h5" sx={{ mb: 2 }}>
            {t('errors:pages.errorBoundaryTitle')}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            {t('errors:pages.errorBoundaryMessage')}
          </Typography>
          <Button variant="contained" onClick={this.handleReset}>
            {t('common:actions.retry')}
          </Button>
        </Box>
      );
    }
    return this.props.children;
  }
}

export const ErrorBoundary = withTranslation(['errors', 'common'])(ErrorBoundaryBase);
