import { useTranslation } from 'react-i18next';
import { DashboardOverview } from './features/dashboard/DashboardOverview';
import { MatrixUpload } from './features/matrix/MatrixUpload';
import { ModeGrid } from './features/modes/ModeGrid';
import { AuthGate } from './features/auth/AuthGate';
import { LanguageSelector } from './components/LanguageSelector';

function App() {
  const { t } = useTranslation();

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="app-kicker">{t('brand.kicker')}</p>
          <h1 className="app-title">{t('brand.title')}</h1>
          <p className="app-subtitle">{t('brand.tagline')}</p>
        </div>
        <LanguageSelector />
      </header>

      <main className="app-grid">
        <section className="panel">
          <h2>{t('sections.auth')}</h2>
          <AuthGate />
        </section>

        <section className="panel">
          <h2>{t('sections.modes')}</h2>
          <ModeGrid />
        </section>

        <section className="panel">
          <h2>{t('sections.dashboard')}</h2>
          <DashboardOverview />
        </section>

        <section className="panel">
          <h2>{t('sections.matrix')}</h2>
          <MatrixUpload />
        </section>
      </main>
    </div>
  );
}

export default App;
