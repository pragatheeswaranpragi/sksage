import { useEffect, useState } from 'react';
import { AlertCircle, Calendar, CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import {
  CLINIC_INFO,
  CORE_HAIR_SERVICES,
  SERVICE_MENU,
  TREATMENTS,
} from '../data/clinicData';
import ClinicLocationsMap from '../components/ClinicLocationsMap';
import SectionReveal, { MOBILE_SPRING } from '../components/SectionReveal';
import SEOHead from '../components/SEOHead';
import type { VoiceBookingPrefill } from '../types/booking';

interface ContactPageProps {
  preselectedTreatmentSlug?: string;
  voiceBookingPrefill?: VoiceBookingPrefill | null;
}

interface BookingFormState {
  fullName: string;
  email: string;
  phone: string;
  branch: string;
  pillar: 'Hair Studio' | 'Skin Clinic' | 'Combined Hair + Skin Visit';
  treatmentSlug: string;
  preferredDate: string;
  preferredWindow: string;
  notes: string;
}

function formatLocalDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function resolveBranchFromVoice(rawBranch?: string): string {
  if (!rawBranch) return CLINIC_INFO.branches[0];
  const lower = rawBranch.toLowerCase();
  if (lower.includes('anna')) return 'Anna Nagar';
  if (lower.includes('kottur')) return 'Kotturpuram';
  if (lower.includes('omr')) return 'OMR';
  if (lower.includes('coimbatore') || lower.includes('kovai')) return 'Coimbatore';
  const exact = CLINIC_INFO.branches.find((b) => lower.includes(b.toLowerCase()));
  return exact || CLINIC_INFO.branches[0];
}

function resolvePreferredDateFromVoice(rawDate?: string, rawTime?: string): string {
  const combined = `${rawDate || ''} ${rawTime || ''}`.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(rawDate?.trim() || '')) {
    return rawDate!.trim();
  }
  const isoMatch = combined.match(/\b(\d{4}-\d{2}-\d{2})\b/);
  if (isoMatch) return isoMatch[1];

  const today = new Date();
  const lower = combined.toLowerCase();

  if (lower.includes('today') || lower.includes('இன்று')) {
    return formatLocalDate(today);
  }
  if (lower.includes('day after')) {
    const d = new Date(today);
    d.setDate(d.getDate() + 2);
    return formatLocalDate(d);
  }
  if (lower.includes('tomorrow') || lower.includes('நாளை')) {
    const d = new Date(today);
    d.setDate(d.getDate() + 1);
    return formatLocalDate(d);
  }

  const weekdays = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  for (let i = 0; i < weekdays.length; i += 1) {
    if (lower.includes(weekdays[i])) {
      const diff = (i - today.getDay() + 7) % 7 || 7;
      const d = new Date(today);
      d.setDate(d.getDate() + diff);
      return formatLocalDate(d);
    }
  }

  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  return formatLocalDate(tomorrow);
}

function resolvePreferredWindowFromVoice(rawTime?: string): string {
  const lower = (rawTime || '').toLowerCase();
  if (
    lower.includes('evening') ||
    lower.includes('night') ||
    /\b(5|6|7|8)\s*(pm|:00)?\b/.test(lower)
  ) {
    return 'Evening (4:30 PM – 8:00 PM)';
  }
  if (
    lower.includes('afternoon') ||
    lower.includes('noon') ||
    /\b(1|2|3|4)\s*(pm|:00)?\b/.test(lower)
  ) {
    return 'Afternoon (1:00 PM – 4:30 PM)';
  }
  return 'Morning (10:00 AM – 1:00 PM)';
}

function resolveServiceSelection(raw?: string): {
  treatmentSlug: string;
  pillar: BookingFormState['pillar'];
} {
  if (!raw || !raw.trim()) {
    return {
      treatmentSlug: 'diagnostic-consultation',
      pillar: 'Skin Clinic',
    };
  }

  const trimmed = raw.trim();
  if (trimmed.startsWith('service:')) {
    const targetName = trimmed.slice('service:'.length);
    const matchedCat = SERVICE_MENU.find(
      (cat) =>
        `${cat.name} Consultation` === targetName ||
        cat.services.some((s) => s.name === targetName)
    );
    const inferredPillar: BookingFormState['pillar'] = matchedCat
      ? matchedCat.discipline === 'Hair Studio'
        ? 'Hair Studio'
        : matchedCat.discipline === 'Consultations & IV'
          ? 'Combined Hair + Skin Visit'
          : 'Skin Clinic'
      : 'Skin Clinic';
    return {
      treatmentSlug: trimmed,
      pillar: inferredPillar,
    };
  }

  const exactSlug = TREATMENTS.find((t) => t.slug === trimmed);
  if (exactSlug) {
    return {
      treatmentSlug: exactSlug.slug,
      pillar: exactSlug.pillar as BookingFormState['pillar'],
    };
  }

  const lower = trimmed.toLowerCase();

  // Direct keyword matches for spoken treatment names
  const directTreatment = TREATMENTS.find(
    (t) =>
      lower.includes(t.name.toLowerCase()) ||
      t.name.toLowerCase().includes(lower)
  );
  if (directTreatment) {
    return {
      treatmentSlug: directTreatment.slug,
      pillar: directTreatment.pillar as BookingFormState['pillar'],
    };
  }

  if (lower.includes('patch')) {
    return { treatmentSlug: 'service:Hair Patch', pillar: 'Hair Studio' };
  }
  if (lower.includes('extension')) {
    return { treatmentSlug: 'service:Hair Extensions', pillar: 'Hair Studio' };
  }
  if (lower.includes('wig') || lower.includes('topper') || lower.includes('hair system') || lower.includes('replacement')) {
    return { treatmentSlug: 'sage-human-hair-wigs', pillar: 'Hair Studio' };
  }
  if (lower.includes('prp') || lower.includes('gfc') || lower.includes('hair loss') || lower.includes('hair fall')) {
    return { treatmentSlug: 'prp-hair-restoration', pillar: 'Hair Studio' };
  }
  if (lower.includes('keratin') || lower.includes('smooth')) {
    return { treatmentSlug: 'keratin-silk-infusion', pillar: 'Hair Studio' };
  }
  if (lower.includes('scalp') || lower.includes('dandruff') || lower.includes('detox')) {
    return { treatmentSlug: 'scalp-detox-microtherapy', pillar: 'Hair Studio' };
  }
  if (lower.includes('cut') || lower.includes('color') || lower.includes('balayage')) {
    return { treatmentSlug: 'precision-cut-dimensional-color', pillar: 'Hair Studio' };
  }
  if (lower.includes('hydrafacial') || lower.includes('hydra')) {
    return { treatmentSlug: 'hydrafacial-md-protocol', pillar: 'Skin Clinic' };
  }
  if (lower.includes('pigment') || lower.includes('melasma') || lower.includes('laser') || lower.includes('tan')) {
    return { treatmentSlug: 'laser-pigment-correction', pillar: 'Skin Clinic' };
  }
  if (lower.includes('peel') || lower.includes('acne')) {
    return { treatmentSlug: 'clinical-chemical-peel', pillar: 'Skin Clinic' };
  }
  if (lower.includes('scar') || lower.includes('microneedling')) {
    return { treatmentSlug: 'acne-scar-microneedling', pillar: 'Skin Clinic' };
  }

  for (const cat of SERVICE_MENU) {
    const matchedService = cat.services.find((svc) =>
      lower.includes(svc.name.toLowerCase()) || svc.name.toLowerCase().includes(lower)
    );
    if (matchedService) {
      return {
        treatmentSlug: `service:${matchedService.name}`,
        pillar:
          cat.discipline === 'Hair Studio'
            ? 'Hair Studio'
            : cat.discipline === 'Consultations & IV'
              ? 'Combined Hair + Skin Visit'
              : 'Skin Clinic',
      };
    }
  }

  if (lower.includes('general') || lower.includes('free consultation') || lower.includes('consult')) {
    return {
      treatmentSlug: 'diagnostic-consultation',
      pillar: lower.includes('hair') ? 'Hair Studio' : 'Skin Clinic',
    };
  }

  const inferredPillar: BookingFormState['pillar'] = lower.includes('hair')
    ? 'Hair Studio'
    : 'Skin Clinic';
  return {
    treatmentSlug: `service:${trimmed}`,
    pillar: inferredPillar,
  };
}

export default function ContactPage({
  preselectedTreatmentSlug,
  voiceBookingPrefill,
}: ContactPageProps) {
  const initialSelection = resolveServiceSelection(
    voiceBookingPrefill?.service || preselectedTreatmentSlug
  );

  const [form, setForm] = useState<BookingFormState>(() => {
    if (voiceBookingPrefill) {
      return {
        fullName: voiceBookingPrefill.patientName || '',
        email: voiceBookingPrefill.email || '',
        phone: voiceBookingPrefill.phone || '',
        branch: resolveBranchFromVoice(voiceBookingPrefill.branch),
        pillar: initialSelection.pillar,
        treatmentSlug: initialSelection.treatmentSlug,
        preferredDate: resolvePreferredDateFromVoice(
          voiceBookingPrefill.preferredDate,
          voiceBookingPrefill.preferredTime
        ),
        preferredWindow: resolvePreferredWindowFromVoice(voiceBookingPrefill.preferredTime),
        notes: [
          voiceBookingPrefill.notes,
          `Voice Call Ref: ${voiceBookingPrefill.bookingRef} (${voiceBookingPrefill.service} · ${voiceBookingPrefill.preferredTime})`,
        ]
          .filter(Boolean)
          .join(' — '),
      };
    }
    return {
      fullName: '',
      email: '',
      phone: '',
      branch: CLINIC_INFO.branches[0],
      pillar: initialSelection.pillar,
      treatmentSlug: initialSelection.treatmentSlug,
      preferredDate: '',
      preferredWindow: 'Morning (10:00 AM – 1:00 PM)',
      notes: '',
    };
  });

  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormState, string>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [appliedVoiceRef, setAppliedVoiceRef] = useState<string | null>(
    voiceBookingPrefill?.bookingRef || null
  );
  const [voiceNotice, setVoiceNotice] = useState<{
    message: string;
    missingFields?: string[];
  } | null>(() =>
    voiceBookingPrefill?.errorMessage
      ? {
          message: voiceBookingPrefill.errorMessage,
          missingFields: voiceBookingPrefill.missingFields,
        }
      : null
  );

  useEffect(() => {
    if (!voiceBookingPrefill) return;
    const selection = resolveServiceSelection(voiceBookingPrefill.service);
    setForm((prev) => ({
      ...prev,
      fullName: voiceBookingPrefill.patientName || prev.fullName,
      email: voiceBookingPrefill.email || prev.email,
      phone: voiceBookingPrefill.phone || prev.phone,
      branch: resolveBranchFromVoice(voiceBookingPrefill.branch),
      pillar: selection.pillar,
      treatmentSlug: selection.treatmentSlug,
      preferredDate: resolvePreferredDateFromVoice(
        voiceBookingPrefill.preferredDate,
        voiceBookingPrefill.preferredTime
      ),
      preferredWindow: resolvePreferredWindowFromVoice(voiceBookingPrefill.preferredTime),
      notes: [
        voiceBookingPrefill.notes,
        `Voice Call Ref: ${voiceBookingPrefill.bookingRef} (${voiceBookingPrefill.service} · ${voiceBookingPrefill.preferredTime})`,
      ]
        .filter(Boolean)
        .join(' — '),
    }));
    setAppliedVoiceRef(voiceBookingPrefill.bookingRef);
    setVoiceNotice(
      voiceBookingPrefill.errorMessage
        ? {
            message: voiceBookingPrefill.errorMessage,
            missingFields: voiceBookingPrefill.missingFields,
          }
        : null
    );
    setSubmittedRef(null);
    setErrors({});

    window.setTimeout(() => {
      document.getElementById('booking-form')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 180);
  }, [voiceBookingPrefill?.bookingRef, voiceBookingPrefill?.receivedAt]);

  useEffect(() => {
    if (!preselectedTreatmentSlug) return;
    const next = resolveServiceSelection(preselectedTreatmentSlug);
    setForm((prev) => ({
      ...prev,
      pillar: next.pillar,
      treatmentSlug: next.treatmentSlug,
    }));
    setSubmittedRef(null);
  }, [preselectedTreatmentSlug]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof BookingFormState, string>> = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const trimmedEmail = form.email.trim();
    if (!appliedVoiceRef || trimmedEmail.length > 0) {
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
      if (!emailOk) {
        nextErrors.email = 'Please enter a valid email address.';
      }
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 7) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!form.preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred appointment date.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const refId = appliedVoiceRef || `SK-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refId);
  };

  const selectedTreatmentName = form.treatmentSlug.startsWith('service:')
    ? form.treatmentSlug.slice('service:'.length)
    : form.treatmentSlug === 'diagnostic-consultation'
      ? 'Comprehensive Diagnostic Consultation'
      : TREATMENTS.find((t) => t.slug === form.treatmentSlug)?.name || 'Diagnostic Consultation';

  const hasCustomServiceOption =
    form.treatmentSlug.startsWith('service:') &&
    !CORE_HAIR_SERVICES.some((c) => `service:${c.title}` === form.treatmentSlug) &&
    !SERVICE_MENU.some(
      (cat) =>
        `service:${cat.name} Consultation` === form.treatmentSlug ||
        cat.services.some((svc) => `service:${svc.name}` === form.treatmentSlug)
    );

  return (
    <>
      <SEOHead
        title={`Book Your Consultation | SK Sage — Where Expertise Meets Elegance`}
        description={`Request a private consultation at SK Sage Hair Studio or SK Sage Skin & Hair Clinic across Anna Nagar, Kotturpuram, OMR Chennai, and Coimbatore.`}
        canonicalPath="/contact"
      />

      <section className="bg-[#FAF4F1] border-b border-[#C5A059]/25 py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#8A682A] mb-3">
              SK Sage · Where Expertise Meets Elegance.
            </p>
            <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.08] tracking-tight text-[#261E1C] text-balance">
              Book Your Consultation
            </h1>
            <p className="mt-3 text-base text-[#5E504B] max-w-2xl leading-relaxed">
              Reserve an unhurried, private consultation at SK Sage Hair Studio or SK Sage Skin
              &amp; Hair Clinic across Chennai and Coimbatore.
            </p>
          </SectionReveal>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-[#F4F5F7]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Booking Form */}
          <SectionReveal className="lg:col-span-7">
            {submittedRef ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
                className="p-8 rounded-2xl bg-white border border-[#4B5563]/35 shadow-[0_4px_20px_rgba(0,0,0,0.04)]"
              >
                <div className="flex items-center gap-3 text-[#4B5563]">
                  <CheckCircle2 className="w-6 h-6 shrink-0" />
                  <h2 className="font-display text-2xl font-semibold text-[#1F2937]">
                    Consultation Request Received
                  </h2>
                </div>
                <p className="mt-3 text-sm sm:text-base text-[#6B7280] leading-relaxed">
                  Thank you, <span className="font-semibold text-[#1F2937]">{form.fullName}</span>.
                  Our clinical concierge will confirm your exact specialist slot via phone and
                  WhatsApp within 2 business hours.
                </p>

                <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 bg-[#F4F5F7] border border-black/[0.07] rounded-xl text-sm">
                  <div>
                    <dt className="text-xs text-[#6B7280]">Reference Number</dt>
                    <dd className="mt-1 font-semibold text-[#4B5563] tabular-nums">
                      {submittedRef}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6B7280]">Location &amp; Discipline</dt>
                    <dd className="mt-1 font-medium text-[#1F2937]">
                      {form.branch} · {form.pillar}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6B7280]">Requested Protocol</dt>
                    <dd className="mt-1 font-medium text-[#1F2937]">{selectedTreatmentName}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6B7280]">Preferred Timing</dt>
                    <dd className="mt-1 font-medium text-[#1F2937] tabular-nums">
                      {form.preferredDate} · {form.preferredWindow}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    setAppliedVoiceRef(null);
                    setVoiceNotice(null);
                    setForm({
                      fullName: '',
                      email: '',
                      phone: '',
                      branch: CLINIC_INFO.branches[0],
                      pillar: 'Skin Clinic',
                      treatmentSlug: 'diagnostic-consultation',
                      preferredDate: '',
                      preferredWindow: 'Morning (10:00 AM – 1:00 PM)',
                      notes: '',
                    });
                  }}
                  className="mt-6 px-5 py-2.5 text-sm font-medium text-[#1F2937] bg-[#F4F5F7] border border-black/[0.09] hover:border-[#4B5563]/45 rounded-full transition-colors cursor-pointer"
                >
                  Schedule Another Visit
                </button>
              </motion.div>
            ) : (
              <form
                id="booking-form"
                onSubmit={handleSubmit}
                noValidate
                className="p-5 sm:p-8 rounded-2xl bg-white border border-black/[0.07] shadow-[0_4px_24px_rgba(0,0,0,0.03)] space-y-5 sm:space-y-6 scroll-mt-20"
              >
                {voiceNotice ? (
                  <div
                    role="alert"
                    className="p-3.5 rounded-xl bg-[#FFF7ED] border border-[#C2410C]/25 flex items-start gap-2.5"
                  >
                    <AlertCircle className="w-4 h-4 text-[#C2410C] shrink-0 mt-0.5" />
                    <div className="min-w-0 space-y-1">
                      <p className="text-xs font-semibold text-[#9A3412]">
                        Voice Booking Notice ({appliedVoiceRef})
                      </p>
                      <p className="text-xs text-[#9A3412]/90 leading-relaxed">
                        {voiceNotice.message}
                      </p>
                      <p className="text-[11px] text-[#9A3412]/75">
                        Your spoken details are pre-filled below—please verify or fill any missing field and tap Request My Consultation.
                      </p>
                    </div>
                  </div>
                ) : appliedVoiceRef ? (
                  <div className="p-3.5 rounded-xl bg-[#ECFDF3] border border-[#027A48]/20 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <CheckCircle2 className="w-4 h-4 text-[#027A48] shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#027A48]">
                          Pre-filled from Ask Sage Voice Call ({appliedVoiceRef})
                        </p>
                        <p className="text-[11px] text-[#027A48]/80 truncate">
                          Review your details below and tap Request My Consultation to finalize.
                        </p>
                      </div>
                    </div>
                  </div>
                ) : null}

                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#1F2937]">
                    Appointment Request Form
                  </h2>
                  <p className="mt-1 text-sm text-[#6B7280]">
                    Fields marked with * are required to coordinate your specialist slot.
                  </p>
                </div>

                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-2">
                    Select Clinic Wing
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {(
                      ['Skin Clinic', 'Hair Studio', 'Combined Hair + Skin Visit'] as const
                    ).map((option) => {
                      const active = form.pillar === option;
                      return (
                        <motion.button
                          key={option}
                          type="button"
                          whileTap={{ scale: 0.97 }}
                          onClick={() => setForm((prev) => ({ ...prev, pillar: option }))}
                          className={`relative z-10 min-h-[44px] px-3 py-2.5 text-xs sm:text-sm font-medium rounded-xl border text-center transition-colors cursor-pointer ${
                            active
                              ? 'text-white border-[#1F2937]'
                              : 'bg-[#F4F5F7] text-[#1F2937] border-black/[0.07] hover:border-[#4B5563]/45'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="contact-wing-selector"
                              transition={MOBILE_SPRING}
                              className="absolute inset-0 rounded-xl bg-[#1F2937] -z-10"
                            />
                          )}
                          {option}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-2">
                    Select Studio &amp; Clinic Branch
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {CLINIC_INFO.branches.map((branchOption) => {
                      const active = form.branch === branchOption;
                      return (
                        <motion.button
                          key={branchOption}
                          type="button"
                          whileTap={{ scale: 0.96 }}
                          onClick={() => setForm((prev) => ({ ...prev, branch: branchOption }))}
                          className={`relative z-10 min-h-[44px] px-3 py-2 text-xs sm:text-sm font-medium rounded-xl border text-center transition-colors cursor-pointer ${
                            active
                              ? 'text-white border-[#1F2937]'
                              : 'bg-[#F4F5F7] text-[#1F2937] border-black/[0.07] hover:border-[#4B5563]/45'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="contact-branch-selector"
                              transition={MOBILE_SPRING}
                              className="absolute inset-0 rounded-xl bg-[#1F2937] -z-10"
                            />
                          )}
                          {branchOption}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-sm font-medium text-[#1F2937] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
                      placeholder="Priya Venkatesh"
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F4F5F7] text-[#1F2937] placeholder:text-[#6B7280]/65 border border-black/[0.08] rounded-xl focus:outline-none focus:bg-white focus:border-[#4B5563]"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-[#B42318]">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-[#1F2937] mb-1.5"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                      placeholder="+91 98409 65555"
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F4F5F7] text-[#1F2937] placeholder:text-[#6B7280]/65 border border-black/[0.08] rounded-xl focus:outline-none focus:bg-white focus:border-[#4B5563]"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-[#B42318]">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-[#1F2937] mb-1.5"
                    >
                      {appliedVoiceRef ? 'Email Address (Optional)' : 'Email Address *'}
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                      placeholder={
                        appliedVoiceRef ? 'Optional for voice-booked slots' : 'name@example.com'
                      }
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F4F5F7] text-[#1F2937] placeholder:text-[#6B7280]/65 border border-black/[0.08] rounded-xl focus:outline-none focus:bg-white focus:border-[#4B5563]"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#B42318]">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="treatmentSlug"
                      className="block text-sm font-medium text-[#1F2937] mb-1.5"
                    >
                      Treatment Interest
                    </label>
                    <select
                      id="treatmentSlug"
                      value={form.treatmentSlug}
                      onChange={(e) => setForm((p) => ({ ...p, treatmentSlug: e.target.value }))}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F4F5F7] text-[#1F2937] border border-black/[0.08] rounded-xl focus:outline-none focus:bg-white focus:border-[#4B5563]"
                    >
                      <option value="diagnostic-consultation">
                        Private Consultation — Hair Studio or Skin &amp; Hair Clinic
                      </option>
                      {hasCustomServiceOption && (
                        <option value={form.treatmentSlug}>
                          {form.treatmentSlug.slice('service:'.length)}
                        </option>
                      )}
                      <optgroup label="SK Sage Hair Studio (Non-Surgical)">
                        {CORE_HAIR_SERVICES.map((core) => (
                          <option key={core.title} value={`service:${core.title}`}>
                            {core.title}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="SK Sage Skin &amp; Hair Clinic Collections">
                        <option value="service:Clinical Hair Restoration Consultation">
                          Clinical Hair Restoration (Hair Restore Infusion, PRP/GFC, QR 678, Exosomes)
                        </option>
                        <option value="service:Hair Transplant Consultation">
                          Hair Transplantation — Surgical Consultation &amp; Planning
                        </option>
                        <option value="service:Skin Rejuvenation Consultation">
                          Skin Rejuvenation (HydraFacial, Medifacials &amp; SAGE Celebrity Collection)
                        </option>
                        <option value="service:Peels & Pigmentation Consultation">
                          Peels &amp; Pigmentation (Couture Peels &amp; Melasma Care)
                        </option>
                        <option value="service:Advanced Aesthetics Consultation">
                          Advanced Aesthetics (MNRF, Boosters, Botox, Fillers, HIFU &amp; Wellness IV)
                        </option>
                        <option value="service:Laser & Dermatology Consultation">
                          Laser &amp; Dermatology (Laser Hair Reduction &amp; MD Dermatology)
                        </option>
                      </optgroup>
                      <optgroup label="Featured Clinical &amp; Hair Protocols">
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
                            <option
                              key={`${cat.id}-${svc.name}`}
                              value={`service:${svc.name}`}
                            >
                              {svc.name}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label
                      htmlFor="preferredDate"
                      className="block text-sm font-medium text-[#1F2937] mb-1.5"
                    >
                      Preferred Date *
                    </label>
                    <input
                      id="preferredDate"
                      type="date"
                      value={form.preferredDate}
                      onChange={(e) => setForm((p) => ({ ...p, preferredDate: e.target.value }))}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F4F5F7] text-[#1F2937] border border-black/[0.08] rounded-xl focus:outline-none focus:bg-white focus:border-[#4B5563]"
                    />
                    {errors.preferredDate && (
                      <p className="mt-1.5 text-xs text-[#B42318]">{errors.preferredDate}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="preferredWindow"
                      className="block text-sm font-medium text-[#1F2937] mb-1.5"
                    >
                      Preferred Time Window
                    </label>
                    <select
                      id="preferredWindow"
                      value={form.preferredWindow}
                      onChange={(e) => setForm((p) => ({ ...p, preferredWindow: e.target.value }))}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F4F5F7] text-[#1F2937] border border-black/[0.08] rounded-xl focus:outline-none focus:bg-white focus:border-[#4B5563]"
                    >
                      <option>Morning (10:00 AM – 1:00 PM)</option>
                      <option>Afternoon (1:00 PM – 4:30 PM)</option>
                      <option>Evening (4:30 PM – 8:00 PM)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="notes"
                    className="block text-sm font-medium text-[#1F2937] mb-1.5"
                  >
                    Skin or Hair Concerns (Optional)
                  </label>
                  <textarea
                    id="notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
                    placeholder="Share upcoming events, wig fitting privacy preferences, current actives, or hair history..."
                    className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-[#F4F5F7] text-[#1F2937] placeholder:text-[#6B7280]/65 border border-black/[0.08] rounded-xl focus:outline-none focus:bg-white focus:border-[#4B5563]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto min-h-[46px] px-7 py-3 text-sm font-semibold text-white bg-[#261E1C] hover:bg-[#A61C24] rounded-full shadow-[0_4px_14px_rgba(29,29,31,0.16)] transition-colors cursor-pointer"
                >
                  Request My Consultation
                </button>
              </form>
            )}
          </SectionReveal>

          {/* Direct NAP & Clinic Details */}
          <div className="lg:col-span-5 space-y-6">
            <SectionReveal delay={0.06}>
              <div className="p-5 sm:p-8 rounded-2xl bg-white border border-black/[0.07] shadow-[0_2px_16px_rgba(0,0,0,0.03)] space-y-5">
                <h2 className="font-display text-2xl font-semibold text-[#1F2937]">
                  Visit {CLINIC_INFO.brandStudio}
                </h2>

                <div className="flex items-start gap-3 text-sm">
                  <MapPin className="w-4 h-4 text-[#4B5563] shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-[#1F2937]">{CLINIC_INFO.brandFull}</p>
                    <p className="text-[#6B7280] mt-0.5">
                      {CLINIC_INFO.streetAddress}
                      <br />
                      {CLINIC_INFO.cityPostal}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-sm">
                  <Clock className="w-4 h-4 text-[#4B5563] shrink-0 mt-1" />
                  <div className="text-[#6B7280]">
                    <p className="font-medium text-[#1F2937]">Hours &amp; Private Consultations</p>
                    <p className="mt-0.5 tabular-nums">{CLINIC_INFO.hours}</p>
                    <p className="text-xs mt-0.5">{CLINIC_INFO.sundayHours}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-sm">
                  <Phone className="w-4 h-4 text-[#4B5563] shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-[#1F2937]">Direct Desk</p>
                    <a
                      href={CLINIC_INFO.phoneHref}
                      className="inline-flex items-center py-1 text-[#4B5563] hover:underline tabular-nums"
                    >
                      {CLINIC_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-sm">
                  <Mail className="w-4 h-4 text-[#4B5563] shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-[#1F2937]">Concierge Email</p>
                    <a
                      href={`mailto:${CLINIC_INFO.email}`}
                      className="inline-flex items-center py-1 text-[#4B5563] hover:underline break-all"
                    >
                      {CLINIC_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="pt-4 border-t border-black/[0.07] grid grid-cols-1 xs:grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3">
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium text-[#1F2937] bg-[#F4F5F7] border border-black/[0.08] hover:border-[#4B5563]/45 rounded-full transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#4B5563]" />
                    <span>Call Clinic Desk</span>
                  </a>
                  <a
                    href={CLINIC_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium text-[#1F2937] bg-[#F4F5F7] border border-black/[0.08] hover:border-[#4B5563]/45 rounded-full transition-colors"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#4B5563]" />
                    <span>WhatsApp Concierge</span>
                  </a>
                </div>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.12}>
              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-black/[0.07] shadow-[0_2px_16px_rgba(0,0,0,0.03)] space-y-4">
                <div>
                  <h3 className="font-sans text-sm font-semibold text-[#1F2937]">
                    Four Studio &amp; Clinic Locations
                  </h3>
                  <p className="mt-1 text-xs text-[#6B7280]">
                    Tap any location to select it in your booking request form.
                  </p>
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                    {CLINIC_INFO.branchDetails.map((b) => {
                      const isSelected = form.branch === b.name;
                      return (
                        <motion.button
                          key={b.name}
                          type="button"
                          whileTap={{ scale: 0.98 }}
                          onClick={() => {
                            setForm((prev) => ({ ...prev, branch: b.name }));
                            const formEl = document.getElementById('booking-form');
                            if (formEl) {
                              formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                            }
                          }}
                          className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border flex items-center justify-between gap-2 text-left text-xs sm:text-sm transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#F3F4F6] border-[#4B5563]/55 text-[#1F2937]'
                              : 'bg-[#F4F5F7] border-black/[0.06] text-[#1F2937] hover:border-[#4B5563]/45'
                          }`}
                        >
                          <span className="font-semibold">{b.name}</span>
                          <span className={isSelected ? 'text-[#4B5563] font-medium' : 'text-[#6B7280]'}>
                            {isSelected ? `Selected · ${b.city}` : b.city}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
                <ClinicLocationsMap
                  selectedBranch={form.branch}
                  onSelectBranch={(branchName) => {
                    if (branchName !== 'ALL') {
                      setForm((prev) => ({ ...prev, branch: branchName }));
                    }
                  }}
                  heightClassName="h-[265px] sm:h-[290px]"
                  showBranchBar={true}
                  className="pt-1"
                />
                <div className="pt-3 border-t border-black/[0.07]">
                  <h4 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                    Private Suites &amp; Parking Access
                  </h4>
                  <p className="mt-1.5 text-sm text-[#6B7280] leading-relaxed">
                    Dedicated valet parking is available at the 3rd Avenue, Anna Nagar flagship
                    entrance. All Sage hair replacement and patch fittings take place in enclosed
                    private suites upon request.
                  </p>
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>
    </>
  );
}
