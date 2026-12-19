import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { CLINIC_INFO } from '../data/clinicData';
import { BRAND_IDENTITY, CLINIC_COLLECTION_LIST } from '../data/skSageCollections';
import { EDITORIAL_EASE, MOBILE_SPRING } from './SectionReveal';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenQuickBooking: () => void;
}

const NAV_LINKS = [
  { label: 'Hair Studio', path: '/hair-studio' },
  { label: 'Skin & Hair Clinic', path: '/skin-clinic' },
  { label: 'Home V2', path: '/home-v2' },
  { label: 'About', path: '/about' },
  { label: 'Results', path: '/results' },
];

const CLINIC_SUB_PATHS = new Set(CLINIC_COLLECTION_LIST.map((c) => c.path));

export default function Header({ currentPath, onNavigate, onOpenQuickBooking }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileMenuOpen]);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, path: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  const isHairStudioRoute =
    currentPath === '/hair-studio' || currentPath === '/non-surgical-hair-studio';
  const isClinicRoute =
    currentPath === '/skin-clinic' ||
    currentPath === '/hair-clinic' ||
    CLINIC_SUB_PATHS.has(currentPath);

  return (
    <header
      className={`sticky top-0 z-40 border-b border-black/[0.07] transition-[background-color,box-shadow] duration-200 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_4px_24px_rgba(0,0,0,0.04)]'
          : 'bg-[#FAF8F6]/92 backdrop-blur-xl backdrop-saturate-150'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <motion.a
          whileTap={{ scale: 0.96 }}
          href="/"
          onClick={(e) => handleNav(e, '/')}
          aria-label="SK Sage — Where Expertise Meets Elegance Home"
          className="inline-flex items-start font-display text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-[#181618] leading-none whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#8A682A] rounded-sm"
        >
          <span className="font-sans text-[10px] sm:text-[11px] font-bold tracking-[0.14em] uppercase text-[#A61C24] leading-none mt-[2px] mr-[3px]">
            SK
          </span>
          <span>Sage</span>
        </motion.a>

        {/* Zone 2: 5 single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6 lg:gap-7">
          {NAV_LINKS.map((link) => {
            const isActive =
              currentPath === link.path ||
              (link.path === '/home-v2' && currentPath === '/v2') ||
              (link.path === '/hair-studio' && isHairStudioRoute) ||
              (link.path === '/skin-clinic' && isClinicRoute);
            return (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => handleNav(e, link.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 ${
                  isActive
                    ? link.path === '/hair-studio'
                      ? 'text-[#181618] border-[#A61C24]'
                      : 'text-[#261E1C] border-[#8A682A]'
                    : 'text-[#5E504B] border-transparent hover:text-[#181618] hover:border-black/15'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary consultation CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={onOpenQuickBooking}
            className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white rounded-full shadow-[0_2px_10px_rgba(24,22,24,0.14)] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A682A] cursor-pointer ${
              isHairStudioRoute
                ? 'bg-[#B91C24] hover:bg-[#9E161D]'
                : 'bg-[#261E1C] hover:bg-[#8A682A]'
            }`}
          >
            {BRAND_IDENTITY.ctaPrimary}
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#181618] hover:bg-black/[0.04] active:bg-black/[0.06] transition-colors cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileMenuOpen ? (
                <motion.span
                  key="close"
                  initial={{ opacity: 0, rotate: -45, scale: 0.85 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.85 }}
                  transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
                  className="inline-flex"
                >
                  <X className="w-5 h-5" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ opacity: 0, rotate: 45, scale: 0.85 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -45, scale: 0.85 }}
                  transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
                  className="inline-flex"
                >
                  <Menu className="w-5 h-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* GPU-composited hairline scroll progress bar matching active house palette */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className={`h-[2px] w-full origin-left pointer-events-none ${
          isHairStudioRoute ? 'bg-[#B91C24]/80' : 'bg-[#C5A059]/85'
        }`}
      />

      {/* Animated Mobile Drawer + Backdrop */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setMobileMenuOpen(false)}
              className="md:hidden fixed inset-0 top-14 bg-black/25 backdrop-blur-xs z-30"
            />
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={MOBILE_SPRING}
              className="md:hidden relative z-40 border-t border-black/[0.06] bg-white/95 backdrop-blur-2xl px-4 py-4 shadow-[0_20px_50px_rgba(0,0,0,0.12)] max-h-[calc(100dvh-3.5rem)] overflow-y-auto"
            >
              <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
                {NAV_LINKS.map((link, idx) => {
                  const isActive =
                    currentPath === link.path ||
                    (link.path === '/home-v2' && currentPath === '/v2') ||
                    (link.path === '/hair-studio' && isHairStudioRoute) ||
                    (link.path === '/skin-clinic' && isClinicRoute);
                  return (
                    <motion.a
                      key={link.path}
                      href={link.path}
                      onClick={(e) => handleNav(e, link.path)}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, delay: idx * 0.03, ease: EDITORIAL_EASE }}
                      whileTap={{ scale: 0.985 }}
                      className={`px-3.5 py-3 rounded-xl text-base font-medium min-h-[46px] flex items-center justify-between ${
                        isActive
                          ? 'bg-[#FAF4F1] text-[#261E1C] font-semibold border border-[#C5A059]/30'
                          : 'text-[#181618] hover:bg-[#F8F6F4]'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="text-xs font-semibold text-[#8A682A]">Current</span>
                      )}
                    </motion.a>
                  );
                })}

                <div className="pt-3 mt-2 border-t border-black/[0.07]">
                  <p className="px-3.5 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A682A]">
                    Skin &amp; Hair Clinic Collections
                  </p>
                  <div className="grid grid-cols-1 gap-0.5">
                    {CLINIC_COLLECTION_LIST.map((col) => {
                      const active = currentPath === col.path;
                      return (
                        <a
                          key={col.id}
                          href={col.path}
                          onClick={(e) => handleNav(e, col.path)}
                          className={`px-3.5 py-2.5 rounded-xl text-sm font-medium min-h-[42px] flex items-center justify-between ${
                            active
                              ? 'bg-[#FAF4F1] text-[#261E1C] font-semibold'
                              : 'text-[#5E504B] hover:bg-[#F8F6F4]'
                          }`}
                        >
                          <span>{col.shortTitle}</span>
                        </a>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-2 mt-1 border-t border-black/[0.07] flex flex-col gap-0.5">
                  <a
                    href="/treatments"
                    onClick={(e) => handleNav(e, '/treatments')}
                    className="px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#5E504B] hover:bg-[#F8F6F4]"
                  >
                    Full Service Directory
                  </a>
                  <a
                    href="/blog"
                    onClick={(e) => handleNav(e, '/blog')}
                    className="px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#5E504B] hover:bg-[#F8F6F4]"
                  >
                    Clinical Journal
                  </a>
                </div>

                <div className="pt-3 mt-2 border-t border-black/[0.06] space-y-3">
                  <div className="px-1 text-xs text-[#6B7280] space-y-1">
                    <p className="font-medium text-[#181618]">{BRAND_IDENTITY.tagline}</p>
                    <p className="tabular-nums">
                      {CLINIC_INFO.branchesLine} · {CLINIC_INFO.hours}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <motion.a
                      whileTap={{ scale: 0.96 }}
                      href={CLINIC_INFO.phoneHref}
                      className="min-h-[44px] flex items-center justify-center gap-1.5 px-3 py-2.5 text-sm font-medium text-[#181618] bg-[#F8F6F4] border border-black/[0.06] rounded-xl"
                    >
                      <Phone className="w-4 h-4 text-[#8A682A]" />
                      <span>Call Desk</span>
                    </motion.a>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenQuickBooking();
                      }}
                      className="min-h-[44px] flex items-center justify-center px-3 py-2.5 text-sm font-semibold text-white bg-[#261E1C] hover:bg-[#A61C24] rounded-xl transition-colors cursor-pointer"
                    >
                      Book Consult
                    </motion.button>
                  </div>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
