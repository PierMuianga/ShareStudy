import { useTranslation } from 'react-i18next';

export function MatrixUpload() {
  const { t } = useTranslation();

  return (
    <div className="stack">
      <p>{t('matrix.description')}</p>
      <div className="upload-row">
        <label className="upload-tile">
          <input type="file" accept=".pdf,.doc,.docx,.txt,.png,.jpg" aria-label={t('matrix.upload')} />
          <span>{t('matrix.upload')}</span>
        </label>
        <button type="button" className="primary-button">
          {t('matrix.extract')}
        </button>
      </div>
      <ul className="bullet-list">
        <li>{t('matrix.extractSubjects')}</li>
        <li>{t('matrix.autoPlans')}</li>
        <li>{t('matrix.weakness')}</li>
      </ul>
    </div>
  );
}
