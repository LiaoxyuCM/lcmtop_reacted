import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import en from './locales/en.json';
import zhCN from './locales/zh-CN.json';
import zhHK from './locales/zh-HK.json';
import zhTW from './locales/zh-TW.json';

const resources: Record<string, { translation: unknown }> = {
  // baseline
  en: { translation: en },
  'zh-CN': { translation: zhCN },
  'zh-HK': { translation: zhHK },
  'zh-TW': { translation: zhTW },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    },
    debug: false,
    ns: ['translation'],
    defaultNS: 'translation'
  });

export default i18n;
