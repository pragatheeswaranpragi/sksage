import { useEffect, useRef, useState } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { BranchPlacesProvider } from './context/MapsBranchesContext';
import DivisionTransitionOverlay, {
  DivisionTransitionState,
} from './components/DivisionTransitionOverlay';
import Footer from './components/Footer';
import Header from './components/Header';
import MobileBottomBar from './components/MobileBottomBar';
import QuickBookingModal from './components/QuickBookingModal';
import SKSageConciergeChat from './components/SKSageConciergeChat';
import { BANNER_DIVISIONS, DivisionId } from './data/divisionsData';
import type { ClinicCollectionId } from './data/skSageCollections';
import AboutPage from './pages/AboutPage';
import BlogPage from './pages/BlogPage';
import ClinicSpecialtyPage from './pages/ClinicSpecialtyPage';
import ContactPage from './pages/ContactPage';
import DivisionFullViewPage from './pages/DivisionFullViewPage';
import HomePage from './pages/HomePage';
import HomeV2Page from './pages/HomeV2Page';
import ResultsPage from './pages/ResultsPage';
import TreatmentDetailPage from './pages/TreatmentDetailPage';
import TreatmentsCatalogPage from './pages/TreatmentsCatalogPage';
import type { VoiceBookingPrefill } from './types/booking';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

const CLINIC_COLLECTION_ROUTES: Record<string, ClinicCollectionId> = {
  '/clinical-hair-restoration': 'clinical-hair-restoration',
  '/hair-transplantation': 'hair-transplantation',
  '/skin-rejuvenation': 'skin-rejuvenation',
  '/peels-pigmentation': 'peels-pigmentation',
  '/advanced-aesthetics': 'advanced-aesthetics',
  '/laser-dermatology': 'laser-dermatology',
};

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(typeof window !== 'undefined' ? window.location.pathname : '/')
  );
  const [preselectedTreatmentSlug, setPreselectedTreatmentSlug] = useState<string | undefined>(
    undefined
  );
  const [quickBookingOpen, setQuickBookingOpen] = useState(false);
  const [quickBookingService, setQuickBookingService] = useState<string | undefined>(undefined);
  const [voiceBookingPrefill, setVoiceBookingPrefill] = useState<VoiceBookingPrefill | null>(null);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);
  const [divisionTransition, setDivisionTransition] = useState<DivisionTransitionState | null>(
    null
  );
  const transitionTimersRef = useRef<number[]>([]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    const handleQuotaExceeded = () => {
      setMapsQuotaExceeded(true);
    };
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
      transitionTimersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const navigate = (path: string, treatmentSlug?: string) => {
    const normalized = normalizePath(path);
    setPreselectedTreatmentSlug(treatmentSlug);
    if (normalized !== currentPath) {
      window.history.pushState({}, '', normalized);
      setCurrentPath(normalized);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectDivisionWithTransition = (
    divisionId: DivisionId,
    origin: 'split' | 'switch' = 'split'
  ) => {
    const targetPath = BANNER_DIVISIONS[divisionId].path;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      navigate(targetPath);
      return;
    }

    transitionTimersRef.current.forEach((id) => window.clearTimeout(id));
    transitionTimersRef.current = [];

    setDivisionTransition({
      divisionId,
      origin,
      key: Date.now(),
    });

    const swapTimer = window.setTimeout(() => {
      setPreselectedTreatmentSlug(undefined);
      if (targetPath !== currentPath) {
        window.history.pushState({}, '', targetPath);
        setCurrentPath(targetPath);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, 380);

    const clearTimer = window.setTimeout(() => {
      setDivisionTransition(null);
    }, 520);

    transitionTimersRef.current = [swapTimer, clearTimer];
  };

  const openQuickBooking = (service?: string) => {
    setQuickBookingService(service);
    setQuickBookingOpen(true);
  };

  const renderPage = () => {
    if (currentPath === '/') {
      return (
        <HomePage
          onNavigate={navigate}
          onSelectDivision={selectDivisionWithTransition}
          onOpenQuickBooking={openQuickBooking}
        />
      );
    }
    if (currentPath === '/home-v2' || currentPath === '/v2') {
      return (
        <HomeV2Page
          onNavigate={navigate}
          onSelectDivision={selectDivisionWithTransition}
          onOpenQuickBooking={openQuickBooking}
        />
      );
    }
    if (currentPath === '/skin-clinic' || currentPath === '/hair-clinic') {
      return (
        <DivisionFullViewPage
          divisionId="hair-clinic"
          onNavigate={navigate}
          onSelectDivision={selectDivisionWithTransition}
          onOpenQuickBooking={openQuickBooking}
        />
      );
    }
    if (currentPath === '/non-surgical-hair-studio' || currentPath === '/hair-studio') {
      return (
        <DivisionFullViewPage
          divisionId="non-surgical-hair-studio"
          onNavigate={navigate}
          onSelectDivision={selectDivisionWithTransition}
          onOpenQuickBooking={openQuickBooking}
        />
      );
    }
    const matchedCollectionId = CLINIC_COLLECTION_ROUTES[currentPath];
    if (matchedCollectionId) {
      return (
        <ClinicSpecialtyPage
          collectionId={matchedCollectionId}
          onNavigate={navigate}
          onOpenQuickBooking={openQuickBooking}
        />
      );
    }
    if (currentPath === '/treatments') {
      return (
        <TreatmentsCatalogPage
          onNavigate={navigate}
          onOpenQuickBooking={openQuickBooking}
        />
      );
    }
    if (currentPath.startsWith('/treatments/')) {
      const slug = currentPath.replace('/treatments/', '');
      return (
        <TreatmentDetailPage
          slug={slug}
          onNavigate={navigate}
          onOpenQuickBooking={openQuickBooking}
        />
      );
    }
    if (currentPath === '/about') {
      return <AboutPage onOpenQuickBooking={openQuickBooking} onNavigate={navigate} />;
    }
    if (currentPath === '/results') {
      return <ResultsPage onNavigate={navigate} onOpenQuickBooking={openQuickBooking} />;
    }
    if (currentPath === '/blog') {
      return <BlogPage onNavigate={navigate} onOpenQuickBooking={openQuickBooking} />;
    }
    if (currentPath.startsWith('/blog/')) {
      const slug = currentPath.replace('/blog/', '');
      return <BlogPage slug={slug} onNavigate={navigate} onOpenQuickBooking={openQuickBooking} />;
    }
    if (currentPath === '/contact') {
      return (
        <ContactPage
          preselectedTreatmentSlug={preselectedTreatmentSlug}
          voiceBookingPrefill={voiceBookingPrefill}
        />
      );
    }

    return (
      <HomePage
        onNavigate={navigate}
        onSelectDivision={selectDivisionWithTransition}
        onOpenQuickBooking={openQuickBooking}
      />
    );
  };

  const appContent = (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F8F6F4] text-[#181618] overflow-x-clip">
        {mapsQuotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}
        <Header
          currentPath={currentPath}
          onNavigate={navigate}
          onOpenQuickBooking={() => openQuickBooking()}
        />
        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPath}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.24, ease: [0.32, 0.72, 0, 1] }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>
        <Footer onNavigate={navigate} onOpenQuickBooking={() => openQuickBooking()} />
        <SKSageConciergeChat
          currentPath={currentPath}
          onNavigate={navigate}
          onOpenQuickBooking={() => openQuickBooking()}
          onVoiceBookingReady={(booking) => {
            setVoiceBookingPrefill({ ...booking, receivedAt: Date.now() });
            navigate('/contact');
          }}
        />
        <MobileBottomBar
          currentPath={currentPath}
          onOpenQuickBooking={() => openQuickBooking()}
        />
        <QuickBookingModal
          isOpen={quickBookingOpen}
          initialService={quickBookingService}
          onClose={() => setQuickBookingOpen(false)}
          onNavigateToContact={(svc) => navigate('/contact', svc)}
        />
        <DivisionTransitionOverlay transition={divisionTransition} />
      </div>
    </MotionConfig>
  );

  if (MAPS_API_KEY) {
    return (
      <APIProvider
        apiKey={MAPS_API_KEY}
        libraries={['places', 'marker', 'core']}
        language="en"
        region="IN"
      >
        <BranchPlacesProvider hasApiKey={true}>{appContent}</BranchPlacesProvider>
      </APIProvider>
    );
  }

  return <BranchPlacesProvider hasApiKey={false}>{appContent}</BranchPlacesProvider>;
}
