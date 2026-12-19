import { ArrowLeft, ArrowRight, Check, ShieldCheck, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { CLINIC_INFO } from '../data/clinicData';
import SectionReveal, { EDITORIAL_EASE } from './SectionReveal';

export interface ServiceSessionOverviewData {
  noOfSessions: string;
  gapBetweenSessions: string;
  duration: string;
  downtime: string;
  note: string;
}

export interface ServiceDetailSectionsProps {
  serviceName: string;
  tagline?: string;
  description: string;
  highlights: string[];
  idealFor: string[];
  sessionOverview: ServiceSessionOverviewData;
  protocolSteps: string[];
  aftercare: string[];
  backLink?: {
    label: string;
    path: string;
  };
  onNavigate: (path: string) => void;
  onBookClick: () => void;
}

function splitStepText(step: string): { title?: string; body: string } {
  const colonIdx = step.indexOf(':');
  if (colonIdx > 0 && colonIdx < 36) {
    return {
      title: step.slice(0, colonIdx).trim(),
      body: step.slice(colonIdx + 1).trim(),
    };
  }
  return { body: step };
}

export default function ServiceDetailSections({
  serviceName,
  tagline,
  description,
  highlights,
  idealFor,
  sessionOverview,
  protocolSteps,
  aftercare,
  backLink,
  onNavigate,
  onBookClick,
}: ServiceDetailSectionsProps) {
  const marqueeItems = [
    ...highlights.slice(0, 3),
    `Duration · ${sessionOverview.duration}`,
    `Downtime · ${sessionOverview.downtime}`,
    'Enclosed Private Suites',
    'Chennai & Coimbatore · Since 2011',
  ];

  const overviewCards = [
    {
      index: '01',
      label: 'No. Of Sessions',
      value: sessionOverview.noOfSessions,
    },
    {
      index: '02',
      label: 'Gap Between Sessions',
      value: sessionOverview.gapBetweenSessions,
    },
    {
      index: '03',
      label: 'Duration',
      value: sessionOverview.duration,
    },
    {
      index: '04',
      label: 'Downtime',
      value: sessionOverview.downtime,
    },
  ];

  return (
    <>
      {/* 1. Sleek Compact Editorial Marquee Ribbon Directly Joined to Banner */}
      <div
        aria-label={`${serviceName} highlights`}
        className="relative bg-[#FDFBFC] border-b border-[#ECE6ED] py-2.5 overflow-hidden"
      >
        <div className="marquee-wrapper marquee-mask overflow-hidden">
          <div className="animate-marquee items-center gap-5 sm:gap-7">
            {[0, 1].map((dupIdx) => (
              <div
                key={dupIdx}
                aria-hidden={dupIdx === 1}
                className="flex items-center gap-5 sm:gap-7 shrink-0 pr-5 sm:pr-7"
              >
                {marqueeItems.map((item, idx) => (
                  <span
                    key={`${dupIdx}-${item}`}
                    className="inline-flex items-center gap-3 whitespace-nowrap"
                  >
                    <span
                      aria-hidden="true"
                      className="text-[#C893A8] text-[9px] leading-none"
                    >
                      ✦
                    </span>
                    <span
                      className={
                        idx % 2 === 0
                          ? 'text-[11px] font-medium tracking-[0.06em] uppercase text-[#56505A]'
                          : 'px-2.5 py-0.5 rounded-full bg-[#FAF2F6] border border-[#F1D4DF]/65 text-[10.5px] font-medium tracking-[0.05em] uppercase text-[#754B5D]'
                      }
                    >
                      {item}
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Connected Architectural Split Bento: What is {serviceName}? | Who is it ideal for? */}
      <section className="relative pt-6 pb-11 sm:pt-8 sm:pb-14 bg-[#FAF8FA] border-b border-[#EAE4EB] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 muffled-grid-light opacity-85"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/3 w-[380px] h-[200px] rounded-full bg-[#F1D4DF]/22 blur-3xl"
        />

        <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10">
          <SectionReveal>
            <div className="rounded-[26px] border border-[#E7E0E8] bg-white/92 backdrop-blur-md shadow-[0_14px_44px_rgba(47,49,54,0.045)] overflow-hidden">
              {/* Sleek Aligned Architectural Top Bar */}
              <div className="px-6 sm:px-9 py-3 border-b border-[#EFEAEF] bg-[#FCFAFC]/90 flex flex-wrap items-center justify-between gap-3">
                {backLink ? (
                  <a
                    href={backLink.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(backLink.path);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#57545E] hover:text-[#7A4F60] transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 text-[#7A4F60]" />
                    <span>{backLink.label}</span>
                  </a>
                ) : (
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7A4F60]">
                    SK Sage Clinical Protocol
                  </span>
                )}

                <span className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#867A82]">
                  Private Sanctuary · Est. 2011
                </span>
              </div>

              {/* Razor-Aligned 50/50 Side-by-Side Editorial Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#ECE6ED]">
                {/* Left Pane: What is {serviceName}? */}
                <article className="p-7 sm:p-9 lg:p-10 flex flex-col justify-between bg-white/95">
                  <div>
                    <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7A4F60] mb-2.5">
                      <span className="tabular-nums text-[#A6788C]">01</span>
                      <span aria-hidden="true" className="w-4 h-[1px] bg-[#DFBAC9]" />
                      <span>Protocol Insight</span>
                    </p>

                    <h2 className="font-display text-3xl sm:text-[2.1rem] font-semibold text-[#26282E] leading-[1.12] tracking-tight text-balance">
                      What is {serviceName}?
                    </h2>

                    {tagline && (
                      <p className="mt-3.5 font-display italic text-lg sm:text-[1.18rem] text-[#7A4F60] leading-snug">
                        {tagline}
                      </p>
                    )}

                    <p className="mt-3.5 text-sm sm:text-[15px] text-[#555861] leading-[1.76]">
                      {description}
                    </p>
                  </div>

                  {highlights.length > 0 && (
                    <div className="mt-7 pt-5 border-t border-[#EFEAF0] flex flex-wrap gap-2">
                      {highlights.slice(0, 3).map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF6F8] border border-[#EFE2E8] text-[11.5px] font-medium text-[#4D4750]"
                        >
                          <Check className="w-3 h-3 text-[#7A4F60] shrink-0" />
                          <span>{item}</span>
                        </span>
                      ))}
                    </div>
                  )}
                </article>

                {/* Right Pane: Who is it ideal for? */}
                <article className="relative p-7 sm:p-9 lg:p-10 flex flex-col justify-between bg-[#FCF7F9]/88 overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 muffled-grid-light opacity-55"
                  />

                  <div className="relative z-10">
                    <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7A4F60] mb-2.5">
                      <span className="tabular-nums text-[#A6788C]">02</span>
                      <span aria-hidden="true" className="w-4 h-[1px] bg-[#DFBAC9]" />
                      <span>Tailored Candidacy</span>
                    </p>

                    <h2 className="font-display text-3xl sm:text-[2.1rem] font-semibold text-[#26282E] leading-[1.12] tracking-tight text-balance">
                      Who is it ideal for?
                    </h2>

                    <ul className="mt-5 rounded-2xl bg-white/85 backdrop-blur-sm border border-[#F1D4DF]/65 divide-y divide-[#F4E4EB] overflow-hidden shadow-[0_2px_12px_rgba(47,49,54,0.02)]">
                      {idealFor.map((point, idx) => (
                        <li
                          key={point}
                          className="flex items-start gap-3.5 px-4 py-3.5 sm:px-5 sm:py-4"
                        >
                          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#F1D4DF]/65 text-[11px] font-semibold text-[#694152] shrink-0 tabular-nums mt-0.5">
                            0{idx + 1}
                          </span>
                          <span className="text-sm sm:text-[14.5px] text-[#3F424A] leading-relaxed">
                            {point}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative z-10 mt-7 pt-5 border-t border-[#F1D4DF]/65 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
                    <p className="text-xs text-[#6B646C]">
                      Suites in {CLINIC_INFO.branchesLine}
                    </p>
                    <button
                      type="button"
                      onClick={onBookClick}
                      className="min-h-[40px] inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full bg-[#2F3136] hover:bg-[#43464E] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Book Consultation</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#F1D4DF]" />
                    </button>
                  </div>
                </article>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* 3. Session Overview — Dark Velvet Architectural 4-Card Band */}
      <section
        aria-label="Session Overview"
        className="relative py-12 sm:py-16 bg-[#1D202A] text-white overflow-hidden border-b border-white/10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 muffled-grid-dark opacity-90"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[200px] rounded-full bg-[#F1D4DF]/[0.08] blur-3xl"
        />

        <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10">
          <SectionReveal>
            <div className="text-center mb-8 sm:mb-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F1D4DF]/80 mb-2">
                At a Glance
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-white tracking-tight">
                Session Overview
              </h2>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
            {overviewCards.map((card, idx) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.36, delay: idx * 0.05, ease: EDITORIAL_EASE }}
                className="group relative rounded-[20px] border border-white/22 hover:border-[#F1D4DF]/60 bg-white/[0.03] hover:bg-white/[0.06] backdrop-blur-sm px-6 py-8 sm:py-9 flex flex-col items-center justify-center text-center transition-all duration-300"
              >
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F1D4DF]/65 tabular-nums mb-2.5">
                  {card.index}
                </span>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-8 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#F1D4DF]/45 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                />
                <h3 className="font-display text-xl sm:text-[1.35rem] font-semibold text-white tracking-[0.01em] leading-snug">
                  {card.label}
                </h3>
                <p className="mt-2.5 text-xs sm:text-[13.5px] text-[#D7DAE2] leading-relaxed max-w-[230px]">
                  {card.value}
                </p>
              </motion.div>
            ))}
          </div>

          <p className="mt-8 sm:mt-9 text-center text-xs sm:text-sm italic text-[#D5D8E1]">
            <span className="font-semibold not-italic tracking-[0.04em] text-white">NOTE:</span>{' '}
            {sessionOverview.note}
          </p>
        </div>
      </section>

      {/* 4. What to Expect: Session and Aftercare — Hairline Muffled Architectural Bento */}
      <section className="relative py-12 sm:py-16 bg-white border-b border-[#EAE5EC] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 muffled-grid-light opacity-50"
        />

        <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10">
          <SectionReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
              <div>
                <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7A4F60] mb-1.5">
                  <span className="w-5 h-[1.5px] bg-[#F1D4DF]" aria-hidden="true" />
                  <span>Your Visit &amp; Recovery</span>
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#26282E] tracking-tight text-balance">
                  What to Expect: Session and Aftercare
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#6A6770] max-w-md">
                Every stage is performed unhurriedly inside enclosed private suites with clear post-visit guidance.
              </p>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
            {/* Left 7 Cols: Connected 1px-Hairline Muffled Bento Grid */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="flex items-center justify-between mb-3.5">
                <h3 className="font-display text-2xl font-semibold text-[#26282E]">
                  During Your Session
                </h3>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8E7B84] tabular-nums">
                  {protocolSteps.length} Guided Steps
                </span>
              </div>

              <div className="flex-1 rounded-[24px] border border-[#E9E2EA] bg-[#EAE3EC] grid grid-cols-1 sm:grid-cols-2 gap-px overflow-hidden shadow-[0_8px_30px_rgba(47,49,54,0.03)]">
                {protocolSteps.map((rawStep, idx) => {
                  const parsed = splitStepText(rawStep);
                  return (
                    <motion.div
                      key={rawStep}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.32, delay: idx * 0.04, ease: EDITORIAL_EASE }}
                      className="group bg-white hover:bg-[#FDF9FB] p-6 sm:p-7 flex flex-col justify-between transition-colors"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="font-display text-2xl font-semibold text-[#C396A9] group-hover:text-[#7A4F60] tabular-nums leading-none transition-colors">
                            0{idx + 1}
                          </span>
                          <span
                            aria-hidden="true"
                            className="w-7 h-[1px] bg-[#ECE1E7] group-hover:bg-[#E1B4C7] transition-colors"
                          />
                        </div>
                        {parsed.title && (
                          <h4 className="font-display text-xl font-semibold text-[#26282E] mb-1.5">
                            {parsed.title}
                          </h4>
                        )}
                        <p className="text-sm text-[#555861] leading-relaxed">{parsed.body}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Right 5 Cols: Matching Full-Height Frosted Aftercare Drawer */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="flex items-center justify-between mb-3.5">
                <h3 className="font-display text-2xl font-semibold text-[#26282E]">
                  Aftercare Guidance
                </h3>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7A4F60]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Care Ritual</span>
                </span>
              </div>

              <div className="relative flex-1 rounded-[24px] bg-[#FCF7F9]/92 backdrop-blur-md border border-[#F1D4DF]/80 p-6 sm:p-7 flex flex-col justify-between overflow-hidden shadow-[0_8px_28px_rgba(122,79,96,0.04)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 muffled-grid-light opacity-50"
                />

                <ul className="relative z-10 rounded-2xl bg-white/85 border border-[#F1D4DF]/60 divide-y divide-[#F4E4EB] overflow-hidden">
                  {aftercare.map((item) => (
                    <li key={item} className="flex items-start gap-3 px-4 py-3.5">
                      <Sparkles className="w-4 h-4 text-[#7A4F60] shrink-0 mt-0.5" />
                      <span className="text-sm text-[#43464E] leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="relative z-10 mt-5 pt-4 border-t border-[#F1D4DF]/65 flex items-center justify-between gap-3 flex-wrap">
                  <span className="text-xs text-[#6B646C]">
                    Post-visit check-in included
                  </span>
                  <button
                    type="button"
                    onClick={onBookClick}
                    className="min-h-[40px] inline-flex items-center gap-2 px-4.5 py-2 rounded-full bg-[#2F3136] hover:bg-[#444750] text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <span>Book Your Visit</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#F1D4DF]" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
