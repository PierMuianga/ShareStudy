import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import pt from './locales/pt.json';
import fr from './locales/fr.json';
import es from './locales/es.json';
import sw from './locales/sw.json';
import ar from './locales/ar.json';
import zh from './locales/zh.json';

const resources = {
  en: { translation: en },
  pt: { translation: pt },
  fr: { translation: fr },
  es: { translation: es },
  sw: { translation: sw },
  ar: { translation: ar },
  zh: { translation: zh }
};

const savedLanguage = localStorage.getItem('preferred-language');
const browserLanguage = navigator.language.split('-')[0];

const initialLanguage = savedLanguage && resources[savedLanguage as keyof typeof resources]
  ? savedLanguage
  : resources[browserLanguage as keyof typeof resources]
    ? browserLanguage
    : 'en';

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: initialLanguage,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
