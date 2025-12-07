import { useTranslation } from 'react-i18next';

const subjects = ['math', 'physics', 'chemistry', 'biology', 'history', 'english', 'computerScience'];

export function DashboardOverview() {
  const { t } = useTranslation();

  return (
    <div className="grid">
      <article className="card">
        <h3>{t('dashboard.accuracy')}</h3>
        <p className="stat">92%</p>
        <p className="label">{t('dashboard.trending')}</p>
      </article>
      <article className="card">
        <h3>{t('dashboard.examReadiness')}</h3>
        <p className="stat">78%</p>
        <p className="label">{t('dashboard.examBlurb')}</p>
      </article>
      <article className="card">
        <h3>{t('dashboard.xp')}</h3>
        <p className="stat">12,400</p>
        <p className="label">{t('dashboard.rankProgress')}</p>
      </article>
      <article className="card">
        <h3>{t('dashboard.subjects')}</h3>
        <ul className="bullet-list">
          {subjects.map((subject) => (
            <li key={subject}>{t(`subjects.${subject}` as const)}</li>
          ))}
        </ul>
      </article>
    </div>
  );
}
