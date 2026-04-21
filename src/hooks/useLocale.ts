import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { type Language, setLanguage } from '@/store/slices/localeSlice';
import { useCallback, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export const useLocale = () => {
  const language = useAppSelector((s) => s.locale.language);
  const dispatch = useAppDispatch();
  const { i18n } = useTranslation();

  useEffect(() => {
    if (i18n.language !== language) {
      void i18n.changeLanguage(language);
    }
  }, [language, i18n]);

  const change = useCallback((next: Language) => dispatch(setLanguage(next)), [dispatch]);

  return { language, change };
};
