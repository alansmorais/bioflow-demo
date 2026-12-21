import { useEffect, useState } from 'react';
import { Navbar, type AppView } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { CommunityPage } from './pages/CommunityPage';

export function App() {
  const [currentView, setCurrentView] = useState<AppView>(() =>
    window.location.hash === '#comunidade' ? 'comunidade' : 'site',
  );

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === '#comunidade') {
        setCurrentView('comunidade');
      }
    };
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const handleNavigateView = (view: AppView, sectionId?: string) => {
    setCurrentView(view);

    if (view === 'comunidade') {
      window.history.replaceState(null, '', '#comunidade');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (sectionId) {
      window.history.replaceState(null, '', `#${sectionId}`);
      // Aguarda a montagem da página institucional antes de rolar suavemente
      window.setTimeout(() => {
        if (sectionId === 'inicio') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const target = document.getElementById(sectionId);
        target?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.history.replaceState(null, '', '#inicio');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <Navbar currentView={currentView} onNavigateView={handleNavigateView} />
      {currentView === 'site' ? (
        <HomePage onOpenCommunity={() => handleNavigateView('comunidade')} />
      ) : (
        <CommunityPage onBackToSite={(sectionId) => handleNavigateView('site', sectionId)} />
      )}
      <Footer onNavigateView={handleNavigateView} />
    </>
  );
}

export default App;
