import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { Treatment, TREATMENTS } from '../data/clinicData';
import { MOBILE_SPRING, EDITORIAL_EASE, SECTION_VIEWPORT } from './SectionReveal';

export interface ComparisonPreset {
  id: string;
  label: string;
  slugs: [string, string, string];
}

export const COMPARISON_PRESETS: ComparisonPreset[] = [
  {
    id: 'skin-protocols',
    label: 'Skin Clarity & Lasers',
    slugs: [
      'hydrafacial-md-protocol',
      'laser-pigment-correction',
      'acne-scar-microneedling',
    ],
  },
  {
    id: 'hair-restoration',
    label: 'Hair Density & Wigs',
    slugs: [
      'scalp-detox-microtherapy',
      'prp-hair-restoration',
      'sage-human-hair-wigs',
    ],
  },
  {
    id: 'hair-skin-pairing',
    label: 'Cut, Keratin & Facial Pair',
    slugs: [
      'keratin-silk-infusion',
      'precision-cut-dimensional-color',
      'clinical-chemical-peel',
    ],
  },
];

interface TreatmentComparisonChartProps {
  selectedSlugs: string[];
  onChangeSlugs: (nextSlugs: string[]) => void;
  onNavigate: (path: string, preselectedTreatment?: string) => void;
  onOpenQuickBooking?: (service?: string) => void;
}

export default function TreatmentComparisonChart({
  selectedSlugs,
  onChangeSlugs,
  onNavigate,
  onOpenQuickBooking,
}: TreatmentComparisonChartProps) {
  const [mobilePair, setMobilePair] = useState<[number, number]>([0, 1]);

  const columns: Treatment[] = selectedSlugs
    .slice(0, 3)
    .map((slug) => TREATMENTS.find((t) => t.slug === slug) || TREATMENTS[0]);

  const handleSlotChange = (slotIndex: number, nextSlug: string) => {
    const updated = [...selectedSlugs];
    updated[slotIndex] = nextSlug;
    onChangeSlugs(updated);
  };

  const activePresetId = COMPARISON_PRESETS.find(
    (preset) =>
      preset.slugs.length === columns.length &&
      preset.slugs.every((slug, idx) => columns[idx]?.slug === slug)
  )?.id;

  const mobileColumns = [
    { slotIdx: mobilePair[0], treatment: columns[mobilePair[0]] || columns[0] },
    { slotIdx: mobilePair[1], treatment: columns[mobilePair[1]] || columns[1] },
  ];

  return (
    <div id="protocol-comparison-chart" className="space-y-6">
      {/* Header + Preset Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#4B5563] mb-2">
            Side-by-Side Protocol Matrix
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1F2937] tracking-tight text-balance">
            Compare Hair &amp; Skin Protocols
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#6B7280] leading-relaxed">
            Compare session length, clinical downtime, and recommended cadence across SKSage
            protocols—or swap columns directly using the selectors below.
          </p>
        </div>

        <div
          role="group"
          aria-label="Comparison protocol presets"
          className="flex overflow-x-auto no-scrollbar snap-x items-center gap-1 p-1 bg-[#ECECF0] border border-black/[0.06] rounded-2xl w-full lg:w-auto"
        >
          {COMPARISON_PRESETS.map((preset) => {
            const isActive = activePresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onChangeSlugs([...preset.slugs])}
                className={`relative z-10 snap-start min-h-[40px] px-3 py-2 text-xs font-medium rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive ? 'text-[#1D1D1F] font-semibold' : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="comparison-preset-pill"
                    transition={MOBILE_SPRING}
                    className="absolute inset-0 rounded-xl bg-white border border-black/[0.06] shadow-[0_1px_4px_rgba(0,0,0,0.08)] -z-10"
                  />
                )}
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dedicated Mobile 2-Column Side-by-Side Matrix (No Horizontal Scrolling Needed) */}
      <div className="md:hidden space-y-4">
        <div
          role="group"
          aria-label="Choose protocol pair to view side-by-side on mobile"
          className="grid grid-cols-3 gap-1 p-1 bg-[#ECECF0] border border-black/[0.06] rounded-2xl"
        >
          {(
            [
              { label: '01 vs 02', pair: [0, 1] as [number, number] },
              { label: '02 vs 03', pair: [1, 2] as [number, number] },
              { label: '01 vs 03', pair: [0, 2] as [number, number] },
            ] as const
          ).map((option) => {
            const active =
              mobilePair[0] === option.pair[0] && mobilePair[1] === option.pair[1];
            return (
              <button
                key={option.label}
                type="button"
                onClick={() => setMobilePair(option.pair)}
                className={`relative z-10 min-h-[40px] px-2 py-1.5 text-xs font-medium rounded-xl transition-colors cursor-pointer ${
                  active ? 'text-[#1D1D1F] font-semibold' : 'text-[#6E6E73]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="comparison-mobile-pair"
                    transition={MOBILE_SPRING}
                    className="absolute inset-0 rounded-xl bg-white border border-black/[0.06] shadow-[0_1px_4px_rgba(0,0,0,0.08)] -z-10"
                  />
                )}
                {option.label}
              </button>
            );
          })}
        </div>

        {/* Mobile Protocol Selectors */}
        <div className="grid grid-cols-2 gap-2.5">
          {mobileColumns.map(({ slotIdx, treatment }) => (
            <div
              key={`mobile-slot-${slotIdx}`}
              className="p-3.5 rounded-2xl bg-white border border-black/[0.07] shadow-[0_2px_10px_rgba(0,0,0,0.025)] space-y-2"
            >
              <label
                htmlFor={`mobile-compare-slot-${slotIdx}`}
                className="block text-[11px] font-semibold text-[#4B5563]"
              >
                Protocol 0{slotIdx + 1} · {treatment.pillar}
              </label>
              <select
                id={`mobile-compare-slot-${slotIdx}`}
                value={treatment.slug}
                onChange={(e) => handleSlotChange(slotIdx, e.target.value)}
                className="w-full min-h-[44px] px-2.5 py-2 text-base sm:text-sm font-medium bg-[#F4F5F7] text-[#1F2937] border border-black/[0.08] rounded-xl focus:outline-none focus:bg-white focus:border-[#4B5563]"
              >
                {TREATMENTS.map((option) => (
                  <option key={option.slug} value={option.slug}>
                    {option.name}
                  </option>
                ))}
              </select>
              <p className="font-display text-lg font-semibold text-[#1D1D1F] leading-snug">
                {treatment.name}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile Criteria Cards */}
        <div className="rounded-2xl border border-black/[0.07] bg-white shadow-[0_2px_12px_rgba(0,0,0,0.03)] divide-y divide-black/[0.07]">
          {[
            {
              label: 'Session Duration',
              render: (t: Treatment) => (
                <span className="font-semibold text-[#1F2937] tabular-nums">{t.duration}</span>
              ),
            },
            {
              label: 'Expected Downtime',
              render: (t: Treatment) => <span className="text-[#1F2937]">{t.downtime}</span>,
            },
            {
              label: 'Session Cadence',
              render: (t: Treatment) => (
                <span className="text-[#6B7280] tabular-nums">{t.sessions}</span>
              ),
            },
            {
              label: 'Ideal For',
              render: (t: Treatment) => (
                <ul className="space-y-1.5 text-xs text-[#6B7280]">
                  {t.idealFor.slice(0, 2).map((point) => (
                    <li key={point} className="flex items-start gap-1.5">
                      <Check className="w-3.5 h-3.5 text-[#4B5563] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              ),
            },
            {
              label: 'Key Aftercare',
              render: (t: Treatment) => (
                <span className="text-xs text-[#6E6E73] leading-relaxed">{t.aftercare[0]}</span>
              ),
            },
          ].map((row, idx) => (
            <motion.div
              key={row.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SECTION_VIEWPORT}
              transition={{ duration: 0.36, delay: idx * 0.04, ease: EDITORIAL_EASE }}
              className="p-3.5 space-y-2"
            >
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6E6E73]">
                {row.label}
              </p>
              <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm">
                {mobileColumns.map(({ slotIdx, treatment }) => (
                  <div
                    key={`${row.label}-${slotIdx}`}
                    className={
                      slotIdx === mobileColumns[1].slotIdx
                        ? 'border-l border-black/[0.07] pl-3'
                        : ''
                    }
                  >
                    {row.render(treatment)}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}

          <div className="p-3.5 bg-[#F5F5F7] grid grid-cols-2 gap-2.5 rounded-b-2xl">
            {mobileColumns.map(({ slotIdx, treatment }) => (
              <div key={`mobile-cta-${slotIdx}`} className="flex flex-col gap-2">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() =>
                    onOpenQuickBooking
                      ? onOpenQuickBooking(treatment.slug)
                      : onNavigate('/contact', treatment.slug)
                  }
                  className="w-full min-h-[44px] inline-flex items-center justify-center px-3 py-2 text-xs text-white font-semibold bg-[#1D1D1F] hover:bg-[#323236] rounded-xl shadow-[0_2px_8px_rgba(29,29,31,0.12)] transition-colors cursor-pointer"
                >
                  Book Protocol
                </motion.button>
                <a
                  href={`/treatments/${treatment.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/treatments/${treatment.slug}`);
                  }}
                  className="min-h-[36px] inline-flex items-center justify-center gap-1 text-xs font-medium text-[#1F2937] hover:text-[#4B5563] transition-colors"
                >
                  <span>Full Protocol</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Desktop 3-Column Comparison Table */}
      <div className="hidden md:block overflow-x-auto rounded-2xl border border-black/[0.07] bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)]">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <thead>
            <tr className="bg-[#F5F5F7] border-b border-black/[0.07]">
              <th
                scope="col"
                className="w-[190px] p-5 align-bottom text-xs font-semibold uppercase tracking-wider text-[#6E6E73]"
              >
                Protocol Criteria
              </th>
              {columns.map((treatment, slotIdx) => (
                <th
                  key={`slot-${slotIdx}`}
                  scope="col"
                  className="p-5 align-top border-l border-black/[0.07] w-[calc((100%-190px)/3)]"
                >
                  <div className="space-y-2.5">
                    <label
                      htmlFor={`compare-slot-${slotIdx}`}
                      className="block text-xs font-semibold text-[#4B5563]"
                    >
                      Protocol 0{slotIdx + 1} · {treatment.pillar}
                    </label>
                    <select
                      id={`compare-slot-${slotIdx}`}
                      value={treatment.slug}
                      onChange={(e) => handleSlotChange(slotIdx, e.target.value)}
                      className="w-full px-3 py-2 text-sm font-medium bg-white text-[#1F2937] border border-black/[0.09] rounded-xl focus:outline-none focus:border-[#4B5563] cursor-pointer"
                    >
                      {TREATMENTS.map((option) => (
                        <option key={option.slug} value={option.slug}>
                          {option.pillar}: {option.name}
                        </option>
                      ))}
                    </select>
                    <p className="font-display text-xl font-semibold text-[#1F2937] leading-snug">
                      {treatment.name}
                    </p>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-black/[0.07] text-sm">
            <tr>
              <th
                scope="row"
                className="p-5 align-top font-medium text-[#1F2937] bg-[#F4F5F7]/70"
              >
                Discipline &amp; Focus
              </th>
              {columns.map((treatment, idx) => (
                <td
                  key={`${treatment.slug}-cat-${idx}`}
                  className="p-5 align-top border-l border-black/[0.07] text-[#6B7280]"
                >
                  <span className="font-medium text-[#1F2937]">{treatment.pillar}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{treatment.category}</span>
                </td>
              ))}
            </tr>

            <tr>
              <th
                scope="row"
                className="p-5 align-top font-medium text-[#1D1D1F] bg-[#F5F5F7]/70"
              >
                Session Duration
              </th>
              {columns.map((treatment, idx) => (
                <td
                  key={`${treatment.slug}-dur-${idx}`}
                  className="p-5 align-top border-l border-black/[0.07] text-[#1D1D1F] tabular-nums"
                >
                  {treatment.duration}
                </td>
              ))}
            </tr>

            <tr>
              <th
                scope="row"
                className="p-5 align-top font-medium text-[#1D1D1F] bg-[#F5F5F7]/70"
              >
                Expected Downtime
              </th>
              {columns.map((treatment, idx) => (
                <td
                  key={`${treatment.slug}-down-${idx}`}
                  className="p-5 align-top border-l border-black/[0.07] text-[#1D1D1F]"
                >
                  {treatment.downtime}
                </td>
              ))}
            </tr>

            <tr>
              <th
                scope="row"
                className="p-5 align-top font-medium text-[#1D1D1F] bg-[#F5F5F7]/70"
              >
                Session Cadence
              </th>
              {columns.map((treatment, idx) => (
                <td
                  key={`${treatment.slug}-cad-${idx}`}
                  className="p-5 align-top border-l border-black/[0.07] text-[#6E6E73] tabular-nums"
                >
                  {treatment.sessions}
                </td>
              ))}
            </tr>

            <tr>
              <th
                scope="row"
                className="p-5 align-top font-medium text-[#1D1D1F] bg-[#F5F5F7]/70"
              >
                Ideal For
              </th>
              {columns.map((treatment, idx) => (
                <td
                  key={`${treatment.slug}-ideal-${idx}`}
                  className="p-5 align-top border-l border-black/[0.07] text-[#6E6E73]"
                >
                  <ul className="space-y-2">
                    {treatment.idealFor.slice(0, 2).map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#4B5563] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </td>
              ))}
            </tr>

            <tr>
              <th
                scope="row"
                className="p-5 align-top font-medium text-[#1D1D1F] bg-[#F5F5F7]/70"
              >
                Diagnostic &amp; Active Step
              </th>
              {columns.map((treatment, idx) => (
                <td
                  key={`${treatment.slug}-step-${idx}`}
                  className="p-5 align-top border-l border-black/[0.07] text-[#6E6E73] leading-relaxed"
                >
                  {treatment.protocolSteps[0]} {treatment.protocolSteps[2] || ''}
                </td>
              ))}
            </tr>

            <tr>
              <th
                scope="row"
                className="p-5 align-top font-medium text-[#1D1D1F] bg-[#F5F5F7]/70"
              >
                Key Aftercare Rule
              </th>
              {columns.map((treatment, idx) => (
                <td
                  key={`${treatment.slug}-after-${idx}`}
                  className="p-5 align-top border-l border-black/[0.07] text-[#6E6E73] leading-relaxed"
                >
                  {treatment.aftercare[0]}
                </td>
              ))}
            </tr>

            <tr className="bg-[#F5F5F7]">
              <th scope="row" className="p-5 align-middle font-medium text-[#1D1D1F]">
                Next Step
              </th>
              {columns.map((treatment, idx) => (
                <td
                  key={`${treatment.slug}-cta-${idx}`}
                  className="p-5 align-middle border-l border-black/[0.07]"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenQuickBooking
                          ? onOpenQuickBooking(treatment.slug)
                          : onNavigate('/contact', treatment.slug)
                      }
                      className="inline-flex items-center justify-center px-4 py-2 text-xs text-white font-semibold bg-[#1D1D1F] hover:bg-[#323236] rounded-xl shadow-[0_2px_8px_rgba(29,29,31,0.12)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Book Protocol
                    </button>
                    <a
                      href={`/treatments/${treatment.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/treatments/${treatment.slug}`);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#1F2937] hover:text-[#4B5563] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Full Protocol</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
