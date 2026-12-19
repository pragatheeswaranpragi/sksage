import { useState } from 'react';
import { CheckCircle2, Lock, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { CLINIC_INFO, CORE_HAIR_SERVICES } from '../data/clinicData';

interface HeroConsultationCardProps {
  onOpenQuickBooking?: (service?: string) => void;
}

const CONCERN_OPTIONS = [
  { value: 'diagnostic-consultation', label: 'Free Scalp & Hair Evaluation' },
  ...CORE_HAIR_SERVICES.map((s) => ({
    value: `service:${s.title}`,
    label: s.title,
  })),
  { value: 'hydrafacial-md-protocol', label: 'HydraFacial MD / Skin Glow' },
  { value: 'laser-pigment-correction', label: 'Laser Pigmentation & Acne' },
];

export default function HeroConsultationCard({
  onOpenQuickBooking,
}: HeroConsultationCardProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [branch, setBranch] = useState(CLINIC_INFO.branches[0]);
  const [concern, setConcern] = useState(CONCERN_OPTIONS[0].value);
  const [error, setError] = useState('');
  const [bookingRef, setBookingRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (name.trim().length < 2) {
      setError('Enter your name.');
      return;
    }
    if (digits.length < 7) {
      setError('Enter a valid phone or WhatsApp number.');
      return;
    }
    setError('');
    setBookingRef(`SK-${Math.floor(100000 + Math.random() * 900000)}`);
  };

  if (bookingRef) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-[24px] bg-white/96 backdrop-blur-2xl border border-white/80 shadow-[0_24px_60px_rgba(0,0,0,0.20)] p-6 text-[#1F2937] space-y-4"
      >
        <div className="flex items-center gap-2.5 text-[#374151]">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <h2 className="font-display text-2xl font-semibold text-[#1F2937]">
            Consultation Reserved
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed">
          Thank you, <span className="font-semibold text-[#1F2937]">{name}</span>. Our{' '}
          <span className="font-semibold text-[#1F2937]">{branch}</span> desk will confirm your
          private suite slot shortly.
        </p>
        <div className="p-3.5 rounded-xl bg-[#F4F5F7] border border-black/[0.06] flex items-center justify-between text-xs">
          <span className="text-[#6B7280]">Reference</span>
          <span className="font-semibold text-[#1F2937] tabular-nums">{bookingRef}</span>
        </div>
        <div className="flex items-center gap-2.5 pt-1">
          <a
            href={CLINIC_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-h-[42px] inline-flex items-center justify-center px-4 py-2 rounded-xl bg-[#1D1D1F] text-white text-xs font-semibold hover:bg-[#323236] transition-colors"
          >
            WhatsApp Desk
          </a>
          <button
            type="button"
            onClick={() => {
              setBookingRef(null);
              setName('');
              setPhone('');
            }}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-[#F5F5F7] text-[#1D1D1F] text-xs font-medium hover:bg-[#ECECF0] transition-colors cursor-pointer"
          >
            New Request
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[24px] bg-white/96 backdrop-blur-2xl border border-white/80 shadow-[0_24px_60px_rgba(0,0,0,0.22)] p-5 sm:p-6 text-[#1F2937] space-y-3.5"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
            Free Private Evaluation
          </p>
          <h2 className="font-display text-2xl font-semibold text-[#1F2937] leading-tight">
            Book Your Consultation
          </h2>
        </div>
        <a
          href={CLINIC_INFO.phoneHref}
          aria-label="Call clinic directly"
          className="w-9 h-9 rounded-full bg-[#F4F5F7] border border-black/[0.06] flex items-center justify-center text-[#374151] hover:bg-[#1F2937] hover:text-white transition-colors shrink-0"
        >
          <Phone className="w-4 h-4" />
        </a>
      </div>

      {/* Studio Branch Selector */}
      <div>
        <span className="block text-[11px] font-medium text-[#6B7280] mb-1.5">
          Select Studio
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {CLINIC_INFO.branches.map((b) => {
            const active = branch === b;
            return (
              <button
                key={b}
                type="button"
                onClick={() => setBranch(b)}
                className={`min-h-[34px] px-2 py-1 rounded-lg text-[11px] font-medium transition-colors whitespace-nowrap truncate cursor-pointer border ${
                  active
                    ? 'bg-[#1F2937] text-white border-[#1F2937]'
                    : 'bg-[#F4F5F7] text-[#1F2937] border-black/[0.06] hover:border-[#4B5563]/45'
                }`}
              >
                {b}
              </button>
            );
          })}
        </div>
      </div>

      {/* Concern Selector */}
      <div>
        <label htmlFor="hero-concern" className="block text-[11px] font-medium text-[#6B7280] mb-1">
          Treatment Interest
        </label>
        <select
          id="hero-concern"
          value={concern}
          onChange={(e) => setConcern(e.target.value)}
          className="w-full min-h-[42px] px-3 py-2 text-xs sm:text-sm bg-[#F4F5F7] text-[#1F2937] border border-black/[0.08] rounded-xl focus:outline-none focus:bg-white focus:border-[#4B5563]"
        >
          {CONCERN_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Name + Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div>
          <label htmlFor="hero-name" className="sr-only">
            Full Name
          </label>
          <input
            id="hero-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name *"
            className="w-full min-h-[42px] px-3 py-2 text-sm bg-[#F4F5F7] text-[#1F2937] placeholder:text-[#6B7280]/75 border border-black/[0.08] rounded-xl focus:outline-none focus:bg-white focus:border-[#4B5563]"
          />
        </div>
        <div>
          <label htmlFor="hero-phone" className="sr-only">
            Phone or WhatsApp Number
          </label>
          <input
            id="hero-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone / WhatsApp *"
            className="w-full min-h-[42px] px-3 py-2 text-sm bg-[#F4F5F7] text-[#1F2937] placeholder:text-[#6B7280]/75 border border-black/[0.08] rounded-xl focus:outline-none focus:bg-white focus:border-[#4B5563]"
          />
        </div>
      </div>

      {error && (
        <p role="alert" className="text-xs font-medium text-[#B42318]">
          {error}
        </p>
      )}

      <motion.button
        type="submit"
        whileTap={{ scale: 0.98 }}
        className="w-full min-h-[46px] inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#1F2937] hover:bg-[#374151] rounded-xl shadow-[0_6px_18px_rgba(31,41,55,0.22)] transition-colors cursor-pointer"
      >
        Book Free Consultation
      </motion.button>

      <div className="flex items-center justify-between gap-2 pt-0.5 text-[11px] text-[#6B7280]">
        <span className="inline-flex items-center gap-1">
          <Lock className="w-3 h-3 text-[#4B5563]" />
          <span>100% Private Suite</span>
        </span>
        {onOpenQuickBooking && (
          <button
            type="button"
            onClick={() => onOpenQuickBooking(concern)}
            className="font-medium text-[#1F2937] hover:text-[#4B5563] underline underline-offset-2 cursor-pointer"
          >
            Pick date &amp; time
          </button>
        )}
      </div>
    </form>
  );
}
