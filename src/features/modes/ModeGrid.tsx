import { useTranslation } from 'react-i18next';

const modeKeys = [
  'practice',
  'exam',
  'survival',
  'speed',
  'aiBattle',
  'multiplayer',
  'daily',
  'marathon'
];

export function ModeGrid() {
  const { t } = useTranslation();

  return (
    <div className="grid">
      {modeKeys.map((mode) => (
        <article key={mode} className="card">
          <h3>{t(`modes.${mode}.title` as const)}</h3>
          <p>{t(`modes.${mode}.description` as const)}</p>
          <p className="label">{t('modes.duration', { value: t(`modes.${mode}.duration` as const) })}</p>
        </article>
      ))}
    </div>
  );
}
