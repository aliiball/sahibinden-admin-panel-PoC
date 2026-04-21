import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';

import commonEn from '@/i18n/locales/en/common.json';
import dashboardEn from '@/i18n/locales/en/dashboard.json';
import errorsEn from '@/i18n/locales/en/errors.json';
import formsEn from '@/i18n/locales/en/forms.json';
import listingsEn from '@/i18n/locales/en/listings.json';
import modulesEn from '@/i18n/locales/en/modules.json';
import navigationEn from '@/i18n/locales/en/navigation.json';
import settingsEn from '@/i18n/locales/en/settings.json';
import usersEn from '@/i18n/locales/en/users.json';

import commonTr from '@/i18n/locales/tr/common.json';
import dashboardTr from '@/i18n/locales/tr/dashboard.json';
import errorsTr from '@/i18n/locales/tr/errors.json';
import formsTr from '@/i18n/locales/tr/forms.json';
import listingsTr from '@/i18n/locales/tr/listings.json';
import modulesTr from '@/i18n/locales/tr/modules.json';
import navigationTr from '@/i18n/locales/tr/navigation.json';
import settingsTr from '@/i18n/locales/tr/settings.json';
import usersTr from '@/i18n/locales/tr/users.json';

import { STORAGE_KEYS } from '@/utils/storage';

export const NAMESPACES = [
  'common',
  'navigation',
  'listings',
  'users',
  'forms',
  'errors',
  'dashboard',
  'settings',
  'modules',
] as const;

export const resources = {
  tr: {
    common: commonTr,
    navigation: navigationTr,
    listings: listingsTr,
    users: usersTr,
    forms: formsTr,
    errors: errorsTr,
    dashboard: dashboardTr,
    settings: settingsTr,
    modules: modulesTr,
  },
  en: {
    common: commonEn,
    navigation: navigationEn,
    listings: listingsEn,
    users: usersEn,
    forms: formsEn,
    errors: errorsEn,
    dashboard: dashboardEn,
    settings: settingsEn,
    modules: modulesEn,
  },
} as const;

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    lng: localStorage.getItem(STORAGE_KEYS.LOCALE) || 'tr',
    fallbackLng: 'tr',
    supportedLngs: ['tr', 'en'],
    defaultNS: 'common',
    ns: [...NAMESPACES],
    interpolation: { escapeValue: false },
    detection: {
      order: ['localStorage', 'navigator'],
      lookupLocalStorage: STORAGE_KEYS.LOCALE,
      caches: ['localStorage'],
    },
    react: { useSuspense: false },
  });

export default i18n;
