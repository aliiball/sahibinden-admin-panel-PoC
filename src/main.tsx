import { App } from '@/App';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { SnackbarProvider } from 'notistack';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider as ReduxProvider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import '@/i18n';
import { store } from '@/store';
import { ThemeProvider } from '@/theme/ThemeProvider';
import { useMocks } from '@/utils/env';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

async function enableMocks(): Promise<void> {
  if (!useMocks) return;
  const { worker } = await import('@/mocks/browser');
  await worker.start({
    serviceWorker: {
      url: `${import.meta.env.BASE_URL}mockServiceWorker.js`,
    },
    onUnhandledRequest: 'warn',
    quiet: false,
  });
  // eslint-disable-next-line no-console
  console.info('[MSW] Mocking enabled');
}

const routerBasename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

const rootEl = document.getElementById('root');
if (!rootEl) throw new Error('Root element not found');

void enableMocks().then(() => {
  createRoot(rootEl).render(
    <StrictMode>
      <ReduxProvider store={store}>
        <ThemeProvider>
          <QueryClientProvider client={queryClient}>
            <SnackbarProvider
              maxSnack={3}
              anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
              autoHideDuration={3500}
            >
              <BrowserRouter basename={routerBasename}>
                <App />
              </BrowserRouter>
            </SnackbarProvider>
            {import.meta.env.DEV ? <ReactQueryDevtools buttonPosition="bottom-left" /> : null}
          </QueryClientProvider>
        </ThemeProvider>
      </ReduxProvider>
    </StrictMode>,
  );
});
