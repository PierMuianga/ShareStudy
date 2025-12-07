import { useTranslation } from 'react-i18next';
import i18n from '../i18n/config';

const supported = [
  { code: 'en', label: 'English' },
  { code: 'pt', label: 'Português' },
  { code: 'fr', label: 'Français' },
  { code: 'es', label: 'Español' },
  { code: 'sw', label: 'Kiswahili' },
  { code: 'ar', label: 'العربية' },
  { code: 'zh', label: '中文' }
];

export function LanguageSelector() {
  const { t } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('preferred-language', lng);
  };

  return (
    <label className="language-selector">
      <span>{t('actions.language')}</span>
      <select
        aria-label={t('actions.language')}
        defaultValue={i18n.language}
        onChange={(event) => changeLanguage(event.target.value)}
      >
        {supported.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {lang.label}
          </option>
        ))}
      </select>
    </label>
  );
}
