import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import AccessibilityRail from './components/AccessibilityRail';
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
  const [demoModal, setDemoModal] = useState(null);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#F4F6F5] text-[#13221D]">
        <Header onOpenDemo={setDemoModal} />

        <main id="contenu-principal" className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage onOpenDemo={setDemoModal} />} />
            <Route path="/documentation" element={<DocumentationPage />} />
            <Route path="/actualites" element={<ActualitesPage />} />
            <Route
              path="/informations-pratiques"
              element={<InfosPratiquesPage onOpenDemo={setDemoModal} />}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer onOpenDemo={setDemoModal} />
        <AccessibilityRail />
        <DemoNoticeModal info={demoModal} onClose={() => setDemoModal(null)} />
      </div>
    </BrowserRouter>
  );
}
