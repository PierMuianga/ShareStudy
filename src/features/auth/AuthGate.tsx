import { useTranslation } from 'react-i18next';

export function AuthGate() {
  const { t } = useTranslation();

  const providers = ['google', 'email', 'school'];

  return (
    <div className="stack">
      <p>{t('auth.description')}</p>
      <div className="button-row">
        {providers.map((provider) => (
          <button key={provider} className="ghost-button" type="button">
            {t(`auth.${provider}` as const)}
          </button>
        ))}
      </div>
      <ul className="bullet-list">
        <li>{t('auth.roles.student')}</li>
        <li>{t('auth.roles.teacher')}</li>
        <li>{t('auth.roles.solo')}</li>
        <li>{t('auth.roles.admin')}</li>
      </ul>
    </div>
  );
}
