import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  MapPin,
  Phone,
  Sparkles,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CLINIC_INFO,
  CORE_HAIR_SERVICES,
  SERVICE_MENU,
  TREATMENTS,
} from '../data/clinicData';
import { EDITORIAL_EASE, MOBILE_SPRING } from './SectionReveal';
import BrandWordmark from './BrandWordmark';

interface QuickBookingModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
  onNavigateToContact?: (preselectedService?: string) => void;
}

interface QuickServiceOption {
  value: string;
  label: string;
  categoryLabel: string;
  discipline: 'Hair Studio' | 'Skin Clinic' | 'Consultation';
}

const TIME_SLOTS = [
  'Earliest Available',
  'Morning (10 AM – 1 PM)',
  'Afternoon (1 – 4:30 PM)',
  'Evening (4:30 – 8 PM)',
] as const;

export default function QuickBookingModal({
  isOpen,
  initialService,
  onClose,
  onNavigateToContact,
}: QuickBookingModalProps) {
  const quickServices: QuickServiceOption[] = useMemo(() => {
    const base: QuickServiceOption[] = [
      {
        value: 'diagnostic-consultation',
        label: 'Private Consultation',
        categoryLabel: 'Hair Studio or Skin & Hair Clinic',
        discipline: 'Consultation',
      },
      {
        value: 'service:Hair Transplant Consultation',
        label: 'Hair Transplantation Planning',
        categoryLabel: 'Doctor-Led Surgical Consult',
        discipline: 'Skin Clinic' as const,
      },
      {
        value: 'service:QR 678 Hair Restoration',
        label: 'QR 678 / PRP / GFC / Exosomes',
        categoryLabel: 'Clinical Hair Restoration',
        discipline: 'Skin Clinic' as const,
      },
      ...CORE_HAIR_SERVICES.map((core) => ({
        value: `service:${core.title}`,
        label: core.title,
        categoryLabel: 'SK Sage Hair Studio',
        discipline: 'Hair Studio' as const,
      })),
      ...TREATMENTS.filter((t) => t.featured).map((t) => ({
        value: t.slug,
        label: t.name,
        categoryLabel: t.category,
        discipline: t.pillar as 'Hair Studio' | 'Skin Clinic',
      })),
    ];

    const seen = new Set<string>();
    return base.filter((item) => {
      if (seen.has(item.value)) return false;
      seen.add(item.value);
      return true;
    });
  }, []);

  const resolveInitialService = (raw?: string): string => {
    if (!raw) return 'diagnostic-consultation';
    return raw;
  };

  const [step, setStep] = useState<1 | 2>(1);
  const [disciplineFilter, setDisciplineFilter] = useState<'All' | 'Hair Studio' | 'Skin Clinic'>(
    'All'
  );
  const [selectedService, setSelectedService] = useState<string>(() =>
    resolveInitialService(initialService)
  );
  const [selectedLocation, setSelectedLocation] = useState<string>(CLINIC_INFO.branches[0]);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredSlot, setPreferredSlot] = useState<string>(TIME_SLOTS[0]);
  const [errors, setErrors] = useState<{ fullName?: string; phone?: string; email?: string }>({});
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setStep(1);
    setConfirmedRef(null);
    setErrors({});
    setSelectedService(resolveInitialService(initialService));
    setDisciplineFilter('All');
  }, [isOpen, initialService]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const visibleQuickServices = useMemo(() => {
    if (disciplineFilter === 'All') return quickServices;
    return quickServices.filter(
      (s) => s.discipline === disciplineFilter || s.discipline === 'Consultation'
    );
  }, [disciplineFilter, quickServices]);

  const selectedServiceDisplay = useMemo(() => {
    if (selectedService === 'diagnostic-consultation') {
      return 'Free Private Consultation — Scalp & Hair Evaluation';
    }
    if (selectedService.startsWith('service:')) {
      return selectedService.slice('service:'.length);
    }
    const found = TREATMENTS.find((t) => t.slug === selectedService);
    return found ? found.name : 'Private Clinic Consultation';
  }, [selectedService]);

  const selectedBranchDetail = useMemo(
    () =>
      CLINIC_INFO.branchDetails.find((b) => b.name === selectedLocation) ||
      CLINIC_INFO.branchDetails[0],
    [selectedLocation]
  );

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { fullName?: string; phone?: string; email?: string } = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const ref = `SK-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmedRef(ref);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-booking-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          {/* Soft Translucent Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-black/35 backdrop-blur-xs"
          />

          {/* iOS Frosted Modal Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={MOBILE_SPRING}
            className="relative z-10 w-full sm:max-w-[600px] max-h-[92dvh] sm:max-h-[88dvh] bg-white/95 backdrop-blur-2xl backdrop-saturate-150 border border-black/[0.08] sm:rounded-[24px] rounded-t-[26px] shadow-[0_24px_64px_rgba(0,0,0,0.16)] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-5 py-4 sm:px-6 sm:py-5 bg-[#F5F5F7]/85 border-b border-black/[0.07] flex items-center justify-between gap-4 shrink-0">
              <div className="min-w-0">
                <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7A4F60]">
                  <BrandWordmark size="xs" tone="dark" />
                  <span aria-hidden="true" className="text-[#D4C4CC]">
                    ·
                  </span>
                  <span>Where Expertise Meets Elegance.</span>
                </p>
                <h2
                  id="quick-booking-title"
                  className="mt-0.5 font-display text-2xl sm:text-[1.75rem] font-semibold text-[#1D1D1F] leading-tight truncate"
                >
                  {confirmedRef
                    ? 'Consultation Request Confirmed'
                    : step === 1
                      ? 'Book Your Consultation'
                      : 'Your Contact Details'}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking modal"
                className="w-9 h-9 rounded-full border border-black/[0.09] hover:border-[#4B5563]/45 bg-white text-[#1D1D1F] hover:text-[#4B5563] inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer shadow-[0_1px_4px_rgba(0,0,0,0.05)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Clean Step Bar (hidden once confirmed) */}
            {!confirmedRef && (
              <div className="px-5 sm:px-6 py-2.5 bg-[#ECECF0]/60 border-b border-black/[0.06] flex items-center justify-between gap-3 text-xs shrink-0">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className={`font-medium transition-colors cursor-pointer ${
                      step === 1 ? 'text-[#4B5563] font-semibold' : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                    }`}
                  >
                    <span className="tabular-nums mr-1">01.</span>
                    <span>Service &amp; Location</span>
                  </button>
                  <span aria-hidden="true" className="text-black/20">
                    /
                  </span>
                  <span
                    className={`font-medium ${
                      step === 2 ? 'text-[#4B5563] font-semibold' : 'text-[#6E6E73]'
                    }`}
                  >
                    <span className="tabular-nums mr-1">02.</span>
                    <span>Contact Details</span>
                  </span>
                </div>

                <span className="hidden sm:inline text-[11px] text-[#6E6E73]">
                  {CLINIC_INFO.consultationType}
                </span>
              </div>
            )}

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 overscroll-contain bg-white">
              <AnimatePresence mode="wait">
                {confirmedRef ? (
                  <motion.div
                    key="booking-confirmed"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                    className="space-y-5"
                  >
                    <div className="p-5 rounded-2xl bg-[#F5F5F7] border border-[#4B5563]/30 space-y-3">
                      <div className="flex items-center gap-2.5 text-[#4B5563]">
                        <CheckCircle2 className="w-5 h-5 shrink-0" />
                        <span className="text-sm font-semibold text-[#1D1D1F]">
                          Thank you, {fullName.trim()}
                        </span>
                      </div>
                      <p className="text-sm text-[#6E6E73] leading-relaxed">
                        Our concierge desk has received your request and will confirm your exact
                        private consultation slot via phone &amp; WhatsApp within 2 business hours.
                      </p>

                      <dl className="pt-3 border-t border-black/[0.07] grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm">
                        <div>
                          <dt className="text-xs text-[#6E6E73]">Reference</dt>
                          <dd className="mt-0.5 font-semibold text-[#4B5563] tabular-nums">
                            {confirmedRef}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-[#6E6E73]">Preferred Location</dt>
                          <dd className="mt-0.5 font-medium text-[#1D1D1F]">
                            {selectedBranchDetail.name} · {selectedBranchDetail.city}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-[#6E6E73]">Selected Service</dt>
                          <dd className="mt-0.5 font-medium text-[#1D1D1F]">
                            {selectedServiceDisplay}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-[#6E6E73]">Preferred Time</dt>
                          <dd className="mt-0.5 font-medium text-[#1D1D1F]">{preferredSlot}</dd>
                        </div>
                      </dl>
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                      <a
                        href={CLINIC_INFO.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-[#1D1D1F] bg-[#F5F5F7] border border-black/[0.08] hover:border-[#4B5563]/45 rounded-xl transition-colors"
                      >
                        <Phone className="w-4 h-4 text-[#4B5563]" />
                        <span>Message on WhatsApp</span>
                      </a>

                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => {
                            setConfirmedRef(null);
                            setStep(1);
                          }}
                          className="min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-medium text-[#6E6E73] hover:text-[#1D1D1F] transition-colors cursor-pointer"
                        >
                          Book Another
                        </button>
                        <button
                          type="button"
                          onClick={onClose}
                          className="flex-1 sm:flex-initial min-h-[44px] px-6 py-2.5 text-sm font-semibold text-white bg-[#1D1D1F] hover:bg-[#323236] rounded-xl shadow-[0_2px_10px_rgba(29,29,31,0.14)] transition-colors cursor-pointer"
                        >
                          Done
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ) : step === 1 ? (
                  <motion.div
                    key="booking-step-1"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                    className="space-y-6"
                  >
                    {/* Section 1: Service Selection */}
                    <div className="space-y-3">
                      <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#6E6E73]">
                          1. Select Service
                        </span>

                        <div
                          role="group"
                          aria-label="Filter quick booking services"
                          className="inline-flex items-center gap-1 p-1 bg-[#ECECF0] border border-black/[0.06] rounded-xl self-start xs:self-auto"
                        >
                          {(['All', 'Hair Studio', 'Skin Clinic'] as const).map((tab) => {
                            const active = disciplineFilter === tab;
                            return (
                              <button
                                key={tab}
                                type="button"
                                onClick={() => setDisciplineFilter(tab)}
                                className={`px-2.5 py-1 text-[11px] font-medium rounded-lg transition-colors cursor-pointer ${
                                  active
                                    ? 'bg-white text-[#1D1D1F] shadow-[0_1px_4px_rgba(0,0,0,0.08)]'
                                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                                }`}
                              >
                                {tab}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {visibleQuickServices.map((svc) => {
                          const active = selectedService === svc.value;
                          return (
                            <button
                              key={svc.value}
                              type="button"
                              onClick={() => setSelectedService(svc.value)}
                              className={`text-left p-3 rounded-xl border transition-all cursor-pointer flex items-start justify-between gap-2.5 ${
                                active
                                  ? 'bg-[#F3F4F6] border-[#4B5563]/55 text-[#1D1D1F] shadow-[0_1px_6px_rgba(31,41,55,0.08)]'
                                  : 'bg-[#F5F5F7] border-black/[0.06] hover:border-black/[0.15] text-[#1D1D1F]'
                              }`}
                            >
                              <div className="min-w-0">
                                <p className="text-xs font-semibold leading-snug text-[#1D1D1F]">
                                  {svc.label}
                                </p>
                                <p className="mt-0.5 text-[11px] text-[#6E6E73] truncate">
                                  {svc.categoryLabel}
                                </p>
                              </div>
                              <span
                                className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                                  active
                                    ? 'bg-[#4B5563] border-[#4B5563] text-white'
                                    : 'border-black/20 bg-white'
                                }`}
                              >
                                {active && <Check className="w-2.5 h-2.5" strokeWidth={2.5} />}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Full Menu Dropdown */}
                      <div>
                        <label
                          htmlFor="quick-booking-all-services"
                          className="block text-[11px] font-medium text-[#6E6E73] mb-1.5"
                        >
                          Or pick any specific protocol from the 21-category menu:
                        </label>
                        <select
                          id="quick-booking-all-services"
                          value={selectedService}
                          onChange={(e) => setSelectedService(e.target.value)}
                          className="w-full min-h-[42px] px-3 py-2 text-sm bg-[#F5F5F7] text-[#1D1D1F] border border-black/[0.08] rounded-xl focus:outline-none focus:bg-white focus:border-[#4B5563]"
                        >
                          <option value="diagnostic-consultation">
                            Free Private Consultation — Scalp &amp; Hair Evaluation
                          </option>
                          <optgroup label="Core Non-Surgical Hair Services">
                            {CORE_HAIR_SERVICES.map((core) => (
                              <option key={core.title} value={`service:${core.title}`}>
                                {core.title}
                              </option>
                            ))}
                          </optgroup>
                          <optgroup label="Signature Clinical &amp; Hair Protocols">
                            {TREATMENTS.map((t) => (
                              <option key={t.slug} value={t.slug}>
                                {t.pillar}: {t.name}
                              </option>
                            ))}
                          </optgroup>
                          {SERVICE_MENU.map((cat) => (
                            <optgroup key={cat.id} label={cat.name}>
                              <option value={`service:${cat.name} Consultation`}>
                                {cat.name} — Specialist Assessment
                              </option>
                              {cat.services.map((svc) => (
                                <option key={`${cat.id}-${svc.name}`} value={`service:${svc.name}`}>
                                  {svc.name}
                                </option>
                              ))}
                            </optgroup>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Section 2: Preferred Studio Location */}
                    <div className="space-y-3 pt-2 border-t border-black/[0.07]">
                      <span className="block text-xs font-semibold uppercase tracking-wider text-[#6E6E73]">
                        2. Preferred Studio Location
                      </span>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {CLINIC_INFO.branchDetails.map((branch) => {
                          const active = selectedLocation === branch.name;
                          return (
                            <button
                              key={branch.name}
                              type="button"
                              onClick={() => setSelectedLocation(branch.name)}
                              className={`text-left p-3 rounded-xl border transition-all cursor-pointer flex items-start justify-between gap-2.5 ${
                                active
                                  ? 'bg-[#F3F4F6] border-[#4B5563]/55 shadow-[0_1px_6px_rgba(31,41,55,0.08)]'
                                  : 'bg-[#F5F5F7] border-black/[0.06] hover:border-black/[0.15]'
                              }`}
                            >
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5">
                                  <MapPin
                                    className={`w-3.5 h-3.5 shrink-0 ${
                                      active ? 'text-[#4B5563]' : 'text-[#6E6E73]'
                                    }`}
                                  />
                                  <span className="text-xs font-semibold text-[#1D1D1F]">
                                    {branch.name}
                                  </span>
                                  <span className="text-[11px] text-[#6E6E73]">· {branch.city}</span>
                                </div>
                                <p className="mt-1 text-[11px] text-[#6E6E73] truncate pl-5">
                                  {branch.note}
                                </p>
                              </div>
                              <span
                                className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                                  active
                                    ? 'bg-[#4B5563] border-[#4B5563] text-white'
                                    : 'border-black/20 bg-white'
                                }`}
                              >
                                {active && <Check className="w-2.5 h-2.5" strokeWidth={2.5} />}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Step 1 Footer CTA */}
                    <div className="pt-3 border-t border-black/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="text-xs text-[#6E6E73] min-w-0">
                        <span className="text-[#1D1D1F] font-medium truncate block">
                          {selectedServiceDisplay}
                        </span>
                        <span className="text-[#4B5563] font-medium">{selectedLocation} Studio</span>
                      </div>

                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setStep(2)}
                        className="w-full sm:w-auto min-h-[46px] px-5 py-2.5 rounded-xl bg-[#1D1D1F] hover:bg-[#323236] text-white text-sm font-semibold shadow-[0_2px_10px_rgba(29,29,31,0.14)] inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Continue to Details</span>
                        <ArrowRight className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="booking-step-2"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                    onSubmit={handleConfirm}
                    noValidate
                    className="space-y-4"
                  >
                    {/* Selected Summary Strip */}
                    <div className="p-3.5 rounded-xl bg-[#F5F5F7] border border-black/[0.07] flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                          Selected Request
                        </p>
                        <p className="text-sm font-medium text-[#1D1D1F] truncate mt-0.5">
                          {selectedServiceDisplay} · {selectedLocation}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="text-xs font-semibold text-[#4B5563] hover:underline shrink-0 cursor-pointer"
                      >
                        Change
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="quick-full-name"
                          className="block text-xs font-medium text-[#1D1D1F] mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="quick-full-name"
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Priya Venkatesh"
                          autoFocus
                          className="w-full min-h-[44px] px-3.5 py-2 text-base sm:text-sm bg-[#F5F5F7] text-[#1D1D1F] placeholder:text-[#6E6E73]/70 border border-black/[0.08] rounded-xl focus:outline-none focus:bg-white focus:border-[#4B5563]"
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-xs text-[#B42318]">{errors.fullName}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="quick-phone"
                          className="block text-xs font-medium text-[#1D1D1F] mb-1.5"
                        >
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="quick-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98409 65555"
                          className="w-full min-h-[44px] px-3.5 py-2 text-base sm:text-sm bg-[#F5F5F7] text-[#1D1D1F] placeholder:text-[#6E6E73]/70 border border-black/[0.08] rounded-xl focus:outline-none focus:bg-white focus:border-[#4B5563]"
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs text-[#B42318]">{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="quick-email"
                        className="block text-xs font-medium text-[#1D1D1F] mb-1.5"
                      >
                        Email Address (Optional)
                      </label>
                      <input
                        id="quick-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full min-h-[44px] px-3.5 py-2 text-base sm:text-sm bg-[#F5F5F7] text-[#1D1D1F] placeholder:text-[#6E6E73]/70 border border-black/[0.08] rounded-xl focus:outline-none focus:bg-white focus:border-[#4B5563]"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-[#B42318]">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <span className="block text-xs font-medium text-[#1D1D1F] mb-2">
                        Preferred Time Window
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        {TIME_SLOTS.map((slot) => {
                          const active = preferredSlot === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setPreferredSlot(slot)}
                              className={`min-h-[38px] px-3 py-1.5 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#F3F4F6] border-[#4B5563]/55 text-[#4B5563] font-semibold'
                                  : 'bg-[#F5F5F7] border-black/[0.06] text-[#6E6E73] hover:text-[#1D1D1F]'
                              }`}
                            >
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-black/[0.07] flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="min-h-[44px] px-3.5 py-2 rounded-xl border border-black/[0.08] hover:border-black/[0.18] text-xs font-medium text-[#6E6E73] hover:text-[#1D1D1F] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                          <span>Back</span>
                        </button>

                        {onNavigateToContact && (
                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onNavigateToContact(selectedService);
                            }}
                            className="text-xs text-[#6E6E73] hover:text-[#4B5563] underline underline-offset-2 cursor-pointer"
                          >
                            Full booking form
                          </button>
                        )}
                      </div>

                      <motion.button
                        type="submit"
                        whileTap={{ scale: 0.97 }}
                        className="w-full sm:w-auto min-h-[46px] px-6 py-2.5 rounded-xl bg-[#261E1C] hover:bg-[#A61C24] text-white text-sm font-semibold shadow-[0_2px_10px_rgba(29,29,31,0.14)] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Request My Consultation</span>
                      </motion.button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
