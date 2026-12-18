import { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import AccessibilityRail from './components/AccessibilityRail';
import DemoNoticeModal from './components/DemoNoticeModal';
import PageLoader from './components/PageLoader';
import HomePage from './pages/HomePage';
import DocumentationPage from './pages/DocumentationPage';
import ActualitesPage from './pages/ActualitesPage';
import InfosPratiquesPage from './pages/InfosPratiquesPage';

const LOADER_DURATION_MS = 2000;

function AppShell() {
  const [demoModalInfo, setDemoModalInfo] = useState(null);
  const [lang, setLang] = useState('fr');
  const [isLoading, setIsLoading] = useState(true);
  const [loadKey, setLoadKey] = useState(1);
  const timerRef = useRef(null);
  const { pathname, hash } = useLocation();

  const isAr = lang === 'ar';

  useEffect(() => {
    document.documentElement.lang = isAr ? 'ar' : 'fr';
  }, [isAr]);

  const triggerLoader = (nextLang = null) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    // Applique immédiatement la langue cible en arrière-plan pour que la nouvelle page soit visible sous le voile blanc
    if (nextLang) {
      setLang(nextLang);
    }
    setIsLoading(true);
    setLoadKey((prev) => prev + 1);
    timerRef.current = setTimeout(() => {
      setIsLoading(false);
    }, LOADER_DURATION_MS);
  };

  // Déclenche le chargement 2s à l'ouverture et à chaque changement de page (Accueil, Actualités, Documentation, Infos pratiques)
  useEffect(() => {
    triggerLoader();
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [pathname]);

  // Changement de langue : affiche la page traduite sous le voile blanc pendant le chargement 2s
  const handleChangeLang = (nextLang) => {
    if (nextLang === lang) return;
    triggerLoader(nextLang);
  };

  // Repositionnement fluide en haut ou sur l'ancre juste après la fin du chargement
  useEffect(() => {
    if (isLoading) return;
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash, isLoading]);

  return (
    <>
      <PageLoader visible={isLoading} durationMs={LOADER_DURATION_MS} loadKey={loadKey} />

      <div
        aria-busy={isLoading}
        className={`min-h-screen flex flex-col bg-white text-[#111111] overflow-x-clip ${
          isAr ? 'lang-ar' : ''
        } ${isLoading ? 'pointer-events-none select-none' : ''}`}
      >
        {/* Header garde le logo officiel fixe à gauche, tandis que les menus basculent en Arabe RTL */}
        <Header onOpenDemo={setDemoModalInfo} lang={lang} onChangeLang={handleChangeLang} />

        {/* Tout le contenu principal et le pied de page basculent intégralement en RTL lorsque l'Arabe est actif */}
        <main id="contenu-principal" dir={isAr ? 'rtl' : 'ltr'} className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage onOpenDemo={setDemoModalInfo} lang={lang} />} />
            <Route path="/documentation" element={<DocumentationPage lang={lang} />} />
            <Route path="/actualites" element={<ActualitesPage lang={lang} />} />
            <Route
              path="/informations-pratiques"
              element={<InfosPratiquesPage onOpenDemo={setDemoModalInfo} lang={lang} />}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer onOpenDemo={setDemoModalInfo} lang={lang} />
        <AccessibilityRail onOpenDemo={setDemoModalInfo} lang={lang} />
        <DemoNoticeModal info={demoModalInfo} onClose={() => setDemoModalInfo(null)} lang={lang} />
      </div>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
