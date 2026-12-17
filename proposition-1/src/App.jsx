import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import DemoNoticeModal from './components/DemoNoticeModal';
import HomePage from './pages/HomePage';
import DocumentationPage from './pages/DocumentationPage';
import ActualitesPage from './pages/ActualitesPage';
import InfosPratiquesPage from './pages/InfosPratiquesPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [demoModalInfo, setDemoModalInfo] = useState(null);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#17202A]">
        <Header onOpenDemo={setDemoModalInfo} />

        <main id="contenu-principal" className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage onOpenDemo={setDemoModalInfo} />} />
            <Route path="/documentation" element={<DocumentationPage />} />
            <Route path="/actualites" element={<ActualitesPage />} />
            <Route
              path="/informations-pratiques"
              element={<InfosPratiquesPage onOpenDemo={setDemoModalInfo} />}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer onOpenDemo={setDemoModalInfo} />
        <DemoNoticeModal info={demoModalInfo} onClose={() => setDemoModalInfo(null)} />
      </div>
    </BrowserRouter>
  );
}
