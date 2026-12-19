import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { CLINIC_INFO } from '../data/clinicData';
import { SERVICE_PILLARS, type ServicePillarSlug } from '../data/servicesCatalog';
import { BRAND_IDENTITY } from '../data/skSageCollections';
import ClinicLocationsMap from '../components/ClinicLocationsMap';
import SectionReveal, { MOBILE_SPRING } from '../components/SectionReveal';
import SEOHead from '../components/SEOHead';

interface ContactPageProps {
  preselectedTreatmentSlug?: string;
}

interface BookingFormState {
  fullName: string;
  phone: string;
  email: string;
  branch: string;
  pillarSlug: ServicePillarSlug;
  serviceName: string;
  preferredDate: string;
  preferredWindow: string;
  notes: string;
}

const TIME_WINDOWS = [
  { id: 'morning', label: 'Morning', range: '10:00 AM – 1:00 PM' },
  { id: 'afternoon', label: 'Afternoon', range: '1:00 PM – 4:30 PM' },
  { id: 'evening', label: 'Evening', range: '4:30 PM – 8:00 PM' },
];

function inferInitialSelection(raw?: string): {
  pillarSlug: ServicePillarSlug;
  serviceName: string;
} {
  if (!raw || !raw.trim()) {
    return {
      pillarSlug: 'hair-system',
      serviceName: 'General Specialist Consultation',
    };
  }

  const clean = raw.trim().replace(/^service:/i, '').trim();
  const lower = clean.toLowerCase();

  // Direct match against our 4 service pillars & their 21 dedicated services
  for (const pillar of SERVICE_PILLARS) {
    const matched = pillar.services.find(
      (s) =>
        s.slug === clean ||
        s.name.toLowerCase() === lower ||
        s.shortLabel.toLowerCase() === lower ||
        lower.includes(s.shortLabel.toLowerCase())
    );
    if (matched) {
      return { pillarSlug: pillar.slug, serviceName: matched.name };
    }
    if (lower.includes(pillar.title.toLowerCase())) {
      return { pillarSlug: pillar.slug, serviceName: `${pillar.title} Consultation` };
    }
  }

  if (lower.includes('transplant') || lower.includes('fue') || lower.includes('dhi')) {
    return { pillarSlug: 'hair-transplant', serviceName: clean };
  }
  if (
    lower.includes('hydra') ||
    lower.includes('laser') ||
    lower.includes('peel') ||
    lower.includes('mnrf') ||
    lower.includes('skin') ||
    lower.includes('pigment') ||
    lower.includes('botox') ||
    lower.includes('hifu')
  ) {
    return { pillarSlug: 'skin-aesthetic', serviceName: clean };
  }
  if (
    lower.includes('prp') ||
    lower.includes('gfc') ||
    lower.includes('scalp') ||
    lower.includes('exosome') ||
    lower.includes('keravive') ||
    lower.includes('hair loss')
  ) {
    return { pillarSlug: 'hair-aesthetic', serviceName: clean };
  }
  return { pillarSlug: 'hair-system', serviceName: clean };
}

export default function ContactPage({ preselectedTreatmentSlug }: ContactPageProps) {
  const todayIso = useMemo(() => new Date().toISOString().split('T')[0], []);
  const initialSelection = useMemo(
    () => inferInitialSelection(preselectedTreatmentSlug),
    [preselectedTreatmentSlug]
  );

  const [form, setForm] = useState<BookingFormState>(() => ({
    fullName: '',
    phone: '',
    email: '',
    branch: CLINIC_INFO.branchDetails[0].name,
    pillarSlug: initialSelection.pillarSlug,
    serviceName: initialSelection.serviceName,
    preferredDate: '',
    preferredWindow: 'Morning (10:00 AM – 1:00 PM)',
    notes: '',
  }));

  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormState, string>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!preselectedTreatmentSlug) return;
    const next = inferInitialSelection(preselectedTreatmentSlug);
    setForm((prev) => ({
      ...prev,
      pillarSlug: next.pillarSlug,
      serviceName: next.serviceName,
    }));
    setSubmittedRef(null);
  }, [preselectedTreatmentSlug]);

  const activePillar =
    SERVICE_PILLARS.find((p) => p.slug === form.pillarSlug) ?? SERVICE_PILLARS[0];
  const activeBranchInfo =
    CLINIC_INFO.branchDetails.find((b) => b.name === form.branch) ??
    CLINIC_INFO.branchDetails[0];

  const isCustomService =
    form.serviceName !== 'General Specialist Consultation' &&
    form.serviceName !== `${activePillar.title} Consultation` &&
    !activePillar.services.some((s) => s.name === form.serviceName);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof BookingFormState, string>> = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile or WhatsApp number.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address (or leave it blank).';
    }
    if (!form.preferredDate) {
      nextErrors.preferredDate = 'Please choose your preferred appointment date.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const refId = `SKS-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refId);
  };

  const whatsappSummaryHref = useMemo(() => {
    const text = `Hi SK Sage, I requested a private consultation (Ref: ${submittedRef ?? 'New'}).\nName: ${form.fullName}\nBranch: ${form.branch}\nSpecialty: ${activePillar.title} — ${form.serviceName}\nPreferred Date: ${form.preferredDate || 'Flexible'} (${form.preferredWindow})`;
    return `${CLINIC_INFO.whatsappHref}?text=${encodeURIComponent(text)}`;
  }, [submittedRef, form, activePillar.title]);

  return (
    <>
      <SEOHead
        title="Book Your Consultation | SK Sage Chennai & Coimbatore"
        description="Reserve a private consultation at SK Sage Hair Studio or SK Sage Skin & Hair Clinic across Anna Nagar, Kotturpuram, OMR (Chennai), and RS Puram (Coimbatore)."
        canonicalPath="/contact"
        keywords="book appointment SK Sage, hair clinic Anna Nagar contact, skin clinic Chennai appointment, hair studio Coimbatore booking"
      />

      {/* 1. Compact Serene Sanctuary Header */}
      <section className="relative bg-[#F8F4F7] border-b border-[#EAE3EB] py-9 sm:py-12 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 muffled-grid-light opacity-70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/4 w-[420px] h-[180px] rounded-full bg-[#F1D4DF]/35 blur-3xl"
        />

        <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7A4F60] mb-2">
                <span className="w-5 h-[1.5px] bg-[#F1D4DF]" aria-hidden="true" />
                <span>
                  {BRAND_IDENTITY.name} · {BRAND_IDENTITY.tagline}
                </span>
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.95rem] font-semibold leading-[1.06] tracking-tight text-[#23252A]">
                Book Your Private Consultation
              </h1>
              <p className="mt-2.5 text-sm sm:text-base text-[#5D5A63] max-w-2xl leading-relaxed">
                Unhurried 1-on-1 evaluation inside enclosed private suites across Anna Nagar,
                Kotturpuram, OMR, and Coimbatore.
              </p>
            </div>

            {/* Quick Concierge Actions */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={CLINIC_INFO.phoneHref}
                className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-[#FCF3F7] border border-[#E8DFE7] text-xs sm:text-sm font-semibold text-[#23252A] tabular-nums transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#7A4F60]" />
                <span>{CLINIC_INFO.phoneDisplay}</span>
              </a>
              <a
                href={CLINIC_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] inline-flex items-center gap-2 px-4.5 py-2 rounded-full bg-[#23202A] hover:bg-[#7A4F60] text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#F1D4DF]" />
                <span>WhatsApp Concierge</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Balanced Architectural Split: Clean 3-Part Form (Left) + Dynamic Branch & Live Map (Right) */}
      <section className="relative py-10 sm:py-14 bg-[#FAF8FA] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 muffled-grid-light opacity-50"
        />

        <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-start">
          {/* LEFT 7 COLS: Clean Structured Appointment Form */}
          <SectionReveal className="lg:col-span-7">
            {submittedRef ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
                className="rounded-[26px] bg-white border border-[#E7DFE7] shadow-[0_14px_42px_rgba(47,49,54,0.05)] p-7 sm:p-10"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FCF3F7] border border-[#F1D4DF] text-xs font-semibold text-[#7A4F60] mb-4">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Request Confirmed · {submittedRef}</span>
                </div>

                <h2 className="font-display text-3xl font-semibold text-[#23252A]">
                  We&apos;ve Reserved Your Request, {form.fullName}
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#5D5A63] leading-relaxed">
                  Our <strong>{form.branch}</strong> concierge will call or WhatsApp you on{' '}
                  <strong className="tabular-nums">{form.phone}</strong> within 30 minutes during
                  clinic hours to confirm your private suite slot.
                </p>

                <dl className="mt-6 rounded-2xl bg-[#FAF7F9] border border-[#EFE5EC] divide-y sm:divide-y-0 sm:grid sm:grid-cols-2 gap-4 p-5 text-sm">
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A4F60]">
                      Selected Branch
                    </dt>
                    <dd className="mt-1 font-semibold text-[#23252A]">
                      {activeBranchInfo.name} ({activeBranchInfo.city})
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A4F60]">
                      Specialty &amp; Protocol
                    </dt>
                    <dd className="mt-1 font-semibold text-[#23252A]">{form.serviceName}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A4F60]">
                      Preferred Date
                    </dt>
                    <dd className="mt-1 font-medium text-[#23252A] tabular-nums">
                      {form.preferredDate}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A4F60]">
                      Time Window
                    </dt>
                    <dd className="mt-1 font-medium text-[#23252A]">{form.preferredWindow}</dd>
                  </div>
                </dl>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappSummaryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#23202A] hover:bg-[#7A4F60] text-white text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#F1D4DF]" />
                    <span>Send Summary on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setForm({
                        fullName: '',
                        phone: '',
                        email: '',
                        branch: form.branch,
                        pillarSlug: 'hair-system',
                        serviceName: 'General Specialist Consultation',
                        preferredDate: '',
                        preferredWindow: 'Morning (10:00 AM – 1:00 PM)',
                        notes: '',
                      });
                    }}
                    className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#FAF6F8] hover:bg-[#F3E9EE] border border-[#E8DCE3] text-xs sm:text-sm font-semibold text-[#23252A] transition-colors cursor-pointer"
                  >
                    Book Another Visit
                  </button>
                </div>
              </motion.div>
            ) : (
              <form
                id="booking-form"
                onSubmit={handleSubmit}
                noValidate
                className="relative rounded-[26px] bg-white border border-[#E7E0E8] shadow-[0_14px_44px_rgba(47,49,54,0.045)] overflow-hidden scroll-mt-24"
              >
                <div
                  aria-hidden="true"
                  className="h-[2px] w-full bg-gradient-to-r from-[#F1D4DF] via-[#E5BECD] to-transparent"
                />

                {/* Form Header */}
                <div className="px-6 sm:px-8 py-5 border-b border-[#EFEAEF] bg-[#FCFAFC] flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-2xl sm:text-[1.75rem] font-semibold text-[#23252A] leading-tight">
                      Appointment Request
                    </h2>
                    <p className="mt-0.5 text-xs text-[#6B646C]">
                      Takes under 45 seconds · Free 1-on-1 evaluation
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCF3F7] border border-[#F1D4DF]/80 text-[11px] font-semibold text-[#7A4F60]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Private Suites</span>
                  </span>
                </div>

                <div className="p-6 sm:p-8 space-y-6">
                  {/* Step 01: Branch & Specialty */}
                  <div className="space-y-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7A4F60]">
                      01 · Select Branch &amp; Specialty
                    </p>

                    <div>
                      <span className="block text-xs font-semibold text-[#2F3136] mb-2">
                        Preferred Clinic Location
                      </span>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {CLINIC_INFO.branchDetails.map((b) => {
                          const active = form.branch === b.name;
                          return (
                            <motion.button
                              key={b.id}
                              type="button"
                              whileTap={{ scale: 0.97 }}
                              onClick={() => setForm((prev) => ({ ...prev, branch: b.name }))}
                              className={`relative z-10 min-h-[42px] px-3 py-2 text-xs sm:text-[13px] font-semibold rounded-xl border text-center transition-colors cursor-pointer ${
                                active
                                  ? 'text-white border-[#23202A]'
                                  : 'bg-[#FAF8FA] text-[#2F3136] border-[#EAE3EB] hover:border-[#DFBAC9]'
                              }`}
                            >
                              {active && (
                                <motion.span
                                  layoutId="contact-branch-pill"
                                  transition={MOBILE_SPRING}
                                  className="absolute inset-0 rounded-xl bg-[#23202A] -z-10"
                                />
                              )}
                              {b.name}
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <span className="block text-xs font-semibold text-[#2F3136] mb-2">
                        Service Category
                      </span>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {SERVICE_PILLARS.map((pillar) => {
                          const active = form.pillarSlug === pillar.slug;
                          return (
                            <motion.button
                              key={pillar.slug}
                              type="button"
                              whileTap={{ scale: 0.97 }}
                              onClick={() =>
                                setForm((prev) => ({
                                  ...prev,
                                  pillarSlug: pillar.slug,
                                  serviceName: `${pillar.title} Consultation`,
                                }))
                              }
                              className={`relative z-10 min-h-[42px] px-2.5 py-2 text-xs font-semibold rounded-xl border text-center transition-colors cursor-pointer ${
                                active
                                  ? 'text-[#23202A] border-[#E0B7C8]'
                                  : 'bg-[#FAF8FA] text-[#555861] border-[#EAE3EB] hover:border-[#DFBAC9] hover:text-[#23252A]'
                              }`}
                            >
                              {active && (
                                <motion.span
                                  layoutId="contact-pillar-pill"
                                  transition={MOBILE_SPRING}
                                  className="absolute inset-0 rounded-xl bg-[#FCF0F5] -z-10"
                                />
                              )}
                              {pillar.title}
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs font-semibold text-[#2F3136] mb-1.5"
                      >
                        Specific Treatment or Consultation
                      </label>
                      <select
                        id="contact-service"
                        value={form.serviceName}
                        onChange={(e) => setForm((p) => ({ ...p, serviceName: e.target.value }))}
                        className="w-full h-11 px-3.5 text-sm bg-[#FAF8FA] text-[#23252A] border border-[#E6DFE7] rounded-xl focus:outline-none focus:bg-white focus:border-[#7A4F60] transition-colors"
                      >
                        <option value="General Specialist Consultation">
                          General Specialist Consultation (Not Sure Yet)
                        </option>
                        <option value={`${activePillar.title} Consultation`}>
                          {activePillar.title} — Private Evaluation
                        </option>
                        {isCustomService && (
                          <option value={form.serviceName}>{form.serviceName}</option>
                        )}
                        {activePillar.services.map((svc) => (
                          <option key={svc.slug} value={svc.name}>
                            {svc.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Step 02: Contact & Schedule */}
                  <div className="pt-5 border-t border-[#F0EBF1] space-y-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7A4F60]">
                      02 · Your Details &amp; Preferred Timing
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block text-xs font-semibold text-[#2F3136] mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="fullName"
                          type="text"
                          required
                          value={form.fullName}
                          onChange={(e) => {
                            setForm((p) => ({ ...p, fullName: e.target.value }));
                            if (errors.fullName) setErrors((e2) => ({ ...e2, fullName: undefined }));
                          }}
                          placeholder="e.g. Priya Venkatesh"
                          className={`w-full h-11 px-3.5 text-sm bg-[#FAF8FA] text-[#23252A] placeholder:text-[#8E8B94] border rounded-xl focus:outline-none focus:bg-white transition-colors ${
                            errors.fullName
                              ? 'border-[#C43232]'
                              : 'border-[#E6DFE7] focus:border-[#7A4F60]'
                          }`}
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-xs text-[#B42318]">{errors.fullName}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-xs font-semibold text-[#2F3136] mb-1.5"
                        >
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          required
                          value={form.phone}
                          onChange={(e) => {
                            setForm((p) => ({ ...p, phone: e.target.value }));
                            if (errors.phone) setErrors((e2) => ({ ...e2, phone: undefined }));
                          }}
                          placeholder="+91 98409 65555"
                          className={`w-full h-11 px-3.5 text-sm bg-[#FAF8FA] text-[#23252A] placeholder:text-[#8E8B94] border rounded-xl focus:outline-none focus:bg-white tabular-nums transition-colors ${
                            errors.phone
                              ? 'border-[#C43232]'
                              : 'border-[#E6DFE7] focus:border-[#7A4F60]'
                          }`}
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs text-[#B42318]">{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="preferredDate"
                          className="block text-xs font-semibold text-[#2F3136] mb-1.5"
                        >
                          Preferred Date *
                        </label>
                        <input
                          id="preferredDate"
                          type="date"
                          min={todayIso}
                          required
                          value={form.preferredDate}
                          onChange={(e) => {
                            setForm((p) => ({ ...p, preferredDate: e.target.value }));
                            if (errors.preferredDate)
                              setErrors((e2) => ({ ...e2, preferredDate: undefined }));
                          }}
                          className={`w-full h-11 px-3.5 text-sm bg-[#FAF8FA] text-[#23252A] border rounded-xl focus:outline-none focus:bg-white tabular-nums transition-colors ${
                            errors.preferredDate
                              ? 'border-[#C43232]'
                              : 'border-[#E6DFE7] focus:border-[#7A4F60]'
                          }`}
                        />
                        {errors.preferredDate && (
                          <p className="mt-1 text-xs text-[#B42318]">{errors.preferredDate}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-semibold text-[#2F3136] mb-1.5"
                        >
                          Email Address <span className="text-[#8E8B94] font-normal">(Optional)</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={form.email}
                          onChange={(e) => {
                            setForm((p) => ({ ...p, email: e.target.value }));
                            if (errors.email) setErrors((e2) => ({ ...e2, email: undefined }));
                          }}
                          placeholder="name@example.com"
                          className={`w-full h-11 px-3.5 text-sm bg-[#FAF8FA] text-[#23252A] placeholder:text-[#8E8B94] border rounded-xl focus:outline-none focus:bg-white transition-colors ${
                            errors.email
                              ? 'border-[#C43232]'
                              : 'border-[#E6DFE7] focus:border-[#7A4F60]'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-[#B42318]">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    {/* Clean Selectable Time Window Chips */}
                    <div>
                      <span className="block text-xs font-semibold text-[#2F3136] mb-2">
                        Preferred Time Slot
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {TIME_WINDOWS.map((slot) => {
                          const fullVal = `${slot.label} (${slot.range})`;
                          const active = form.preferredWindow === fullVal;
                          return (
                            <button
                              key={slot.id}
                              type="button"
                              onClick={() =>
                                setForm((prev) => ({ ...prev, preferredWindow: fullVal }))
                              }
                              className={`px-3.5 py-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#FCF2F6] border-[#DFBAC9] text-[#23252A]'
                                  : 'bg-[#FAF8FA] border-[#EAE3EB] text-[#5B5E67] hover:border-[#DFBAC9]'
                              }`}
                            >
                              <p className="text-xs font-semibold text-[#23252A]">{slot.label}</p>
                              <p className="text-[11px] text-[#75707A] tabular-nums">
                                {slot.range}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="notes"
                        className="block text-xs font-semibold text-[#2F3136] mb-1.5"
                      >
                        Concerns or Privacy Preferences{' '}
                        <span className="text-[#8E8B94] font-normal">(Optional)</span>
                      </label>
                      <textarea
                        id="notes"
                        rows={2}
                        value={form.notes}
                        onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
                        placeholder="Share upcoming events, hair/skin goals, or preferred doctor..."
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8FA] text-[#23252A] placeholder:text-[#8E8B94] border border-[#E6DFE7] rounded-xl focus:outline-none focus:bg-white focus:border-[#7A4F60] transition-colors"
                      />
                    </div>
                  </div>

                  {/* Submit Footer */}
                  <div className="pt-4 border-t border-[#F0EBF1] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[#6B646C] leading-relaxed">
                      Selected: <strong className="text-[#23252A]">{form.branch}</strong> ·{' '}
                      <strong className="text-[#7A4F60]">{activePillar.title}</strong>
                    </p>
                    <button
                      type="submit"
                      className="min-h-[46px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#23202A] hover:bg-[#7A4F60] text-white text-sm font-semibold shadow-[0_8px_22px_rgba(35,32,42,0.18)] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Confirm Appointment Request</span>
                      <ArrowRight className="w-4 h-4 text-[#F1D4DF]" />
                    </button>
                  </div>
                </div>
              </form>
            )}
          </SectionReveal>

          {/* RIGHT 5 COLS: Dynamic Active-Branch Sanctuary Card + Synced Interactive Map */}
          <div className="lg:col-span-5 space-y-6">
            <SectionReveal delay={0.05}>
              <div className="rounded-[26px] bg-[#FCF7F9] border border-[#F1D4DF]/80 p-6 sm:p-7 shadow-[0_10px_32px_rgba(122,79,96,0.04)] space-y-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7A4F60]">
                      Selected Sanctuary
                    </p>
                    <h2 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#23252A]">
                      SK Sage — {activeBranchInfo.name}
                    </h2>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-white border border-[#EED9E3] text-[10.5px] font-semibold text-[#7A4F60] shrink-0">
                    {activeBranchInfo.city}
                  </span>
                </div>

                <div className="rounded-2xl bg-white/90 border border-[#F1D4DF]/60 divide-y divide-[#F4E6EC] text-sm">
                  <div className="p-4 flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#7A4F60] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold text-[#23252A]">Address</p>
                      <p className="text-xs sm:text-[13px] text-[#5D5A63] mt-0.5 leading-relaxed">
                        {activeBranchInfo.address}
                      </p>
                    </div>
                  </div>

                  <div className="p-4 flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#7A4F60] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold text-[#23252A]">Clinic Hours</p>
                      <p className="text-xs sm:text-[13px] text-[#5D5A63] mt-0.5 tabular-nums">
                        {CLINIC_INFO.hours}
                      </p>
                      <p className="text-[11px] text-[#7F7A84] mt-0.5">{CLINIC_INFO.sundayHours}</p>
                    </div>
                  </div>

                  <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <a
                      href={CLINIC_INFO.phoneHref}
                      className="flex items-center gap-2.5 text-xs font-semibold text-[#23252A] hover:text-[#7A4F60] transition-colors tabular-nums"
                    >
                      <Phone className="w-4 h-4 text-[#7A4F60] shrink-0" />
                      <span>{CLINIC_INFO.phoneDisplay}</span>
                    </a>
                    <a
                      href={`mailto:${CLINIC_INFO.email}`}
                      className="flex items-center gap-2.5 text-xs font-medium text-[#5D5A63] hover:text-[#7A4F60] transition-colors truncate"
                    >
                      <Mail className="w-4 h-4 text-[#7A4F60] shrink-0" />
                      <span className="truncate">{CLINIC_INFO.email}</span>
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 text-xs text-[#615C65]">
                  <Calendar className="w-4 h-4 text-[#7A4F60] shrink-0" />
                  <span>
                    Dedicated valet parking &amp; enclosed private fitting suites available at all
                    four locations.
                  </span>
                </div>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.1}>
              <div className="rounded-[26px] bg-white border border-[#E7E0E8] p-5 sm:p-6 shadow-[0_10px_32px_rgba(47,49,54,0.04)]">
                <ClinicLocationsMap
                  selectedBranch={form.branch}
                  onSelectBranch={(branchName) => {
                    if (branchName !== 'ALL') {
                      setForm((prev) => ({ ...prev, branch: branchName }));
                    }
                  }}
                  heightClassName="h-[310px] sm:h-[340px]"
                  showBranchBar={true}
                />
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>
    </>
  );
}
