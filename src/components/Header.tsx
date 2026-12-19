import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { CLINIC_INFO } from '../data/clinicData';
import { SERVICE_PILLARS } from '../data/servicesCatalog';
import { BRAND_IDENTITY } from '../data/skSageCollections';
import BrandWordmark from './BrandWordmark';
import { EDITORIAL_EASE, MOBILE_SPRING } from './SectionReveal';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenQuickBooking: () => void;
}

export default function Header({ currentPath, onNavigate, onOpenQuickBooking }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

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
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setServicesMenuOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setServicesMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.removeEventListener('mousedown', handleClickOutside);
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  const handleNav = (
    e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    path: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setServicesMenuOpen(false);
    onNavigate(path);
  };

  const openServicesDropdown = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    setServicesMenuOpen(true);
  };

  const scheduleCloseServicesDropdown = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setServicesMenuOpen(false);
    }, 150);
  };

  const isServicesActive =
    currentPath.startsWith('/services') ||
    currentPath === '/treatments' ||
    currentPath.startsWith('/treatments/') ||
    currentPath === '/hair-studio' ||
    currentPath === '/skin-clinic';

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 border-b border-[#E8E7EB] transition-[background-color,box-shadow] duration-200 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_6px_28px_rgba(47,49,54,0.05)]'
          : 'bg-white/90 backdrop-blur-xl backdrop-saturate-150'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 h-16 md:h-[74px] flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand Wordmark — SK Inside Top-Corner Circle + Sage */}
        <motion.a
          whileTap={{ scale: 0.96 }}
          href="/"
          onClick={(e) => handleNav(e, '/')}
          aria-label="SK Sage — Where Expertise Meets Elegance Home"
          className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-[#7A4F60] rounded-sm py-1"
        >
          <BrandWordmark size="md" tone="dark" />
        </motion.a>

        {/* Zone 2: Clean Editorial Primary Navigation (No Jobs, No Korean Skin Analyzer) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 lg:gap-8"
        >
          <a
            href="/"
            onClick={(e) => handleNav(e, '/')}
            aria-current={currentPath === '/' ? 'page' : undefined}
            className={`text-sm font-medium whitespace-nowrap py-1.5 border-b-2 transition-colors ${
              currentPath === '/'
                ? 'text-[#2F3136] border-[#F1D4DF] font-semibold'
                : 'text-[#62656E] border-transparent hover:text-[#2F3136] hover:border-[#F1D4DF]/70'
            }`}
          >
            Home
          </a>

          <a
            href="/about"
            onClick={(e) => handleNav(e, '/about')}
            aria-current={currentPath === '/about' ? 'page' : undefined}
            className={`text-sm font-medium whitespace-nowrap py-1.5 border-b-2 transition-colors ${
              currentPath === '/about'
                ? 'text-[#2F3136] border-[#F1D4DF] font-semibold'
                : 'text-[#62656E] border-transparent hover:text-[#2F3136] hover:border-[#F1D4DF]/70'
            }`}
          >
            About SK Sage
          </a>

          {/* Services Mega-Menu Trigger */}
          <div
            onMouseEnter={openServicesDropdown}
            onMouseLeave={scheduleCloseServicesDropdown}
            className="relative"
          >
            <button
              type="button"
              onClick={() => setServicesMenuOpen((prev) => !prev)}
              aria-expanded={servicesMenuOpen}
              aria-haspopup="true"
              className={`inline-flex items-center gap-1.5 text-sm font-medium whitespace-nowrap py-1.5 border-b-2 transition-colors cursor-pointer ${
                isServicesActive || servicesMenuOpen
                  ? 'text-[#2F3136] border-[#F1D4DF] font-semibold'
                  : 'text-[#62656E] border-transparent hover:text-[#2F3136] hover:border-[#F1D4DF]/70'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#7A4F60] transition-transform duration-200 ${
                  servicesMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>

          <a
            href="/blog"
            onClick={(e) => handleNav(e, '/blog')}
            aria-current={currentPath.startsWith('/blog') ? 'page' : undefined}
            className={`text-sm font-medium whitespace-nowrap py-1.5 border-b-2 transition-colors ${
              currentPath.startsWith('/blog')
                ? 'text-[#2F3136] border-[#F1D4DF] font-semibold'
                : 'text-[#62656E] border-transparent hover:text-[#2F3136] hover:border-[#F1D4DF]/70'
            }`}
          >
            Blog
          </a>

          <a
            href="/contact"
            onClick={(e) => handleNav(e, '/contact')}
            aria-current={currentPath === '/contact' ? 'page' : undefined}
            className={`text-sm font-medium whitespace-nowrap py-1.5 border-b-2 transition-colors ${
              currentPath === '/contact'
                ? 'text-[#2F3136] border-[#F1D4DF] font-semibold'
                : 'text-[#62656E] border-transparent hover:text-[#2F3136] hover:border-[#F1D4DF]/70'
            }`}
          >
            Contact Us
          </a>
        </nav>

        {/* Zone 3: Book Appointment CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={onOpenQuickBooking}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#36383E] hover:bg-[#494C54] rounded-full shadow-[0_3px_14px_rgba(47,49,54,0.12)] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A4F60] cursor-pointer"
          >
            Book An Appointment
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#2F3136] hover:bg-[#F6F6F8] active:bg-[#F1D4DF]/30 transition-colors cursor-pointer"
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

      {/* Desktop 4-Column Services Mega-Menu (Populated from Single Source SERVICE_PILLARS) */}
      <AnimatePresence>
        {servicesMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
            onMouseEnter={openServicesDropdown}
            onMouseLeave={scheduleCloseServicesDropdown}
            className="hidden md:block absolute inset-x-0 top-full bg-white/98 backdrop-blur-2xl border-b border-[#E7E5EB] shadow-[0_24px_60px_rgba(47,49,54,0.10)]"
          >
            <div className="max-w-[1280px] mx-auto px-8 lg:px-10 py-9">
              <div className="grid grid-cols-4 gap-8 lg:gap-10">
                {SERVICE_PILLARS.map((pillar) => (
                  <div key={pillar.slug} className="space-y-4">
                    <a
                      href={pillar.path}
                      onClick={(e) => handleNav(e, pillar.path)}
                      className="group inline-flex items-center gap-2 pb-2 border-b border-[#F1D4DF]/80 w-full justify-between"
                    >
                      <span className="font-sans text-xs font-bold tracking-[0.14em] uppercase text-[#2F3136] group-hover:text-[#7A4F60] transition-colors">
                        {pillar.menuHeading}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#7A4F60] opacity-70 group-hover:translate-x-0.5 group-hover:opacity-100 transition-all" />
                    </a>

                    <ul className="space-y-2">
                      {pillar.services.map((svc) => {
                        const isActive = currentPath === svc.path;
                        return (
                          <li key={svc.slug}>
                            <a
                              href={svc.path}
                              onClick={(e) => handleNav(e, svc.path)}
                              className={`block text-[13.5px] leading-snug py-0.5 transition-colors ${
                                isActive
                                  ? 'text-[#7A4F60] font-semibold'
                                  : 'text-[#5D6068] hover:text-[#2F3136]'
                              }`}
                            >
                              {svc.shortLabel}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-5 border-t border-[#F0EFF3] flex items-center justify-between gap-4 text-xs text-[#6B6E77]">
                <p className="inline-flex items-center">
                  <BrandWordmark size="xs" tone="dark" />
                  <span aria-hidden="true" className="mx-2 text-[#D4CFD6]">
                    ·
                  </span>
                  <span>{CLINIC_INFO.branchesLine}</span>
                </p>
                <a
                  href="/treatments"
                  onClick={(e) => handleNav(e, '/treatments')}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#2F3136] hover:text-[#7A4F60] transition-colors"
                >
                  <span>View Complete Treatment Directory</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#7A4F60]" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hairline Blush Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2px] w-full origin-left pointer-events-none bg-gradient-to-r from-[#F1D4DF] via-[#E2B7C8] to-[#F1D4DF]"
      />

      {/* Animated Mobile Drawer */}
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
              className="md:hidden fixed inset-0 top-16 bg-[#2F3136]/20 backdrop-blur-xs z-30"
            />
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={MOBILE_SPRING}
              className="md:hidden relative z-40 border-t border-[#ECEBEF] bg-white/98 backdrop-blur-2xl px-4 py-5 shadow-[0_20px_50px_rgba(47,49,54,0.12)] max-h-[calc(100dvh-4rem)] overflow-y-auto"
            >
              <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
                {[
                  { label: 'Home', path: '/' },
                  { label: 'About SK Sage', path: '/about' },
                  { label: 'Blog', path: '/blog' },
                  { label: 'Contact Us', path: '/contact' },
                ].map((link) => {
                  const isActive = currentPath === link.path;
                  return (
                    <a
                      key={link.path}
                      href={link.path}
                      onClick={(e) => handleNav(e, link.path)}
                      className={`px-3.5 py-2.5 rounded-xl text-base font-medium min-h-[44px] flex items-center justify-between ${
                        isActive
                          ? 'bg-[#FCF6F8] text-[#2F3136] font-semibold border border-[#F1D4DF]'
                          : 'text-[#2F3136] hover:bg-[#F6F6F8]'
                      }`}
                    >
                      <span>{link.label}</span>
                    </a>
                  );
                })}

                {/* Mobile Services Grouped by the 4 Pillars */}
                <div className="pt-3 mt-2 border-t border-[#E8E7EB] space-y-4">
                  <p className="px-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7A4F60]">
                    Services
                  </p>
                  {SERVICE_PILLARS.map((pillar) => (
                    <div key={pillar.slug} className="space-y-1">
                      <a
                        href={pillar.path}
                        onClick={(e) => handleNav(e, pillar.path)}
                        className="px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-[0.12em] text-[#2F3136] hover:bg-[#FCF6F8] flex items-center justify-between"
                      >
                        <span>
                          {pillar.number} · {pillar.title}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#7A4F60]" />
                      </a>
                      <div className="pl-3 grid grid-cols-1 gap-0.5">
                        {pillar.services.map((svc) => (
                          <a
                            key={svc.slug}
                            href={svc.path}
                            onClick={(e) => handleNav(e, svc.path)}
                            className={`px-3 py-1.5 rounded-lg text-sm ${
                              currentPath === svc.path
                                ? 'bg-[#FCF6F8] text-[#7A4F60] font-semibold'
                                : 'text-[#5D6068] hover:bg-[#F6F6F8]'
                            }`}
                          >
                            {svc.shortLabel}
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 mt-3 border-t border-[#E8E7EB] grid grid-cols-2 gap-2.5">
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="min-h-[44px] flex items-center justify-center gap-1.5 px-3 py-2.5 text-sm font-medium text-[#2F3136] bg-[#F6F6F8] border border-[#E6E7EB] rounded-xl"
                  >
                    <Phone className="w-4 h-4 text-[#7A4F60]" />
                    <span>Call Desk</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenQuickBooking();
                    }}
                    className="min-h-[44px] flex items-center justify-center px-3 py-2.5 text-sm font-semibold text-white bg-[#36383E] hover:bg-[#494C54] rounded-xl transition-colors cursor-pointer"
                  >
                    Book Consult
                  </button>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
