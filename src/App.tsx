import { useLocale } from '@/hooks/useLocale';
import { AppRoutes } from '@/routes';
import { useEffect } from 'react';

export const App = () => {
  const { language } = useLocale();
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  return <AppRoutes />;
};
