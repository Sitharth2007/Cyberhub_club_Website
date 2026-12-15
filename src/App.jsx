import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { LOADER_SESSION_KEY } from './config/constants';
import { CyberBackground } from './components/common/CyberBackground';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { FloatingJoinButton } from './components/common/FloatingJoinButton';
import { ScrollToTop } from './components/common/ScrollToTop';
import { LoadingScreen } from './components/loader/LoadingScreen';
import { PageSkeleton } from './components/common/PageSkeleton';

const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const TeamPage = lazy(() => import('./pages/TeamPage'));
const EventsPage = lazy(() => import('./pages/EventsPage'));
const EventDetailPage = lazy(() => import('./pages/EventDetailPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));


function RouteFallback() {
  return <PageSkeleton />;
}

function AppShell() {
  const location = useLocation();
  const [showLoader, setShowLoader] = useState(() => {
    if (typeof window === 'undefined') return false;
    const isHomeRoute = window.location.pathname === '/';
    const hasSeenLoader = window.sessionStorage.getItem(LOADER_SESSION_KEY) === 'true';
    return isHomeRoute && !hasSeenLoader;
  });

  const handleLoaderComplete = useCallback(() => {
    try {
      window.sessionStorage.setItem(LOADER_SESSION_KEY, 'true');
    } catch {
      // Ignore storage failures in restricted browsing modes
    }
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
    setShowLoader(false);
  }, []);

  const prevShowLoaderRef = useRef(showLoader);

  useEffect(() => {
    if (prevShowLoaderRef.current && !showLoader) {
      let cancelled = false;
      const refreshLayout = () => {
        if (!cancelled) {
          window.dispatchEvent(new Event('resize'));
        }
      };

      const rafId = requestAnimationFrame(() => {
        requestAnimationFrame(refreshLayout);
      });

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(refreshLayout).catch(() => {});
      }

      prevShowLoaderRef.current = false;
      return () => {
        cancelled = true;
        cancelAnimationFrame(rafId);
      };
    }
    prevShowLoaderRef.current = showLoader;
    return undefined;
  }, [showLoader]);

  return (
    <div className="relative flex min-h-screen flex-col bg-bg text-text">
      {showLoader && <LoadingScreen onComplete={handleLoaderComplete} />}

      <CyberBackground />
      <ScrollToTop />
      <Navbar />

      <main className="relative z-10 flex-1">
        <ErrorBoundary>
          <Suspense fallback={<RouteFallback />}>
            <AnimatePresence mode="wait" initial={false}>
              <Routes location={location} key={location.pathname}>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/team" element={<TeamPage />} />
                <Route path="/events" element={<EventsPage />} />
                <Route path="/events/:eventId" element={<EventDetailPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </AnimatePresence>
          </Suspense>
        </ErrorBoundary>
      </main>

      <Footer />
      <FloatingJoinButton />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
