import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { StickyHeader } from './components/layout/StickyHeader';
import { HomePage, HOME_INTRO_SESSION_KEY } from './pages/HomePage';
import { GalleryPage } from './pages/GalleryPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    document.documentElement.scrollTop = 0;
  }, [pathname]);
  return null;
}

function hasSeenIntro(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(HOME_INTRO_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

function MinimalFooter() {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  // Keep Home as pure full-viewport canvas and avoid crowding gallery bottom controls
  if (pathname === '/' || pathname === '/projects' || pathname === '/commissions') return null;

  return (
    <footer className="border-t border-white/[0.08] bg-[#050505] py-6">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-2 px-5 font-mono text-[10px] tracking-[0.18em] text-[#8A8A8A] sm:flex-row sm:items-center md:px-8">
        <span>{t.footer.credit}</span>
        <span>{t.footer.location} — 2026</span>
      </div>
    </footer>
  );
}

function AppShell() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  const [homeHeaderVisible, setHomeHeaderVisible] = useState<boolean>(() => !isHome || hasSeenIntro());

  // Visiting any non-Home route marks the intro seen so returning to Home skips the 2.5s delay
  useEffect(() => {
    if (!isHome) {
      try {
        window.sessionStorage.setItem(HOME_INTRO_SESSION_KEY, '1');
      } catch {
        // Ignore restricted storage modes
      }
      setHomeHeaderVisible(true);
    } else if (hasSeenIntro()) {
      setHomeHeaderVisible(true);
    }
  }, [isHome]);

  const handleIntroComplete = useCallback(() => {
    setHomeHeaderVisible(true);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#050505] text-[#F5F5F5]">
      <StickyHeader isHidden={isHome && !homeHeaderVisible} overlayOnHome={isHome} />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage onIntroComplete={handleIntroComplete} />} />
          <Route path="/projects" element={<GalleryPage section="projects" />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage section="projects" />} />
          <Route path="/commissions" element={<GalleryPage section="commissions" />} />
          <Route path="/commissions/:slug" element={<ProjectDetailPage section="commissions" />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <MinimalFooter />
    </div>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <ScrollToTop />
        <AppShell />
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
