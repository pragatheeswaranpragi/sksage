import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { IMAGES } from '../data/clinicData';
import ResilientImage from './ResilientImage';
import { EDITORIAL_EASE } from './SectionReveal';

interface InteractiveAssessmentStripProps {
  onNavigate: (path: string, preselectedTreatment?: string) => void;
  onOpenQuickBooking?: (service?: string) => void;
}

interface GoalOption {
  id: string;
  title: string;
  stageLabel: string;
  image: string;
  imageAlt: string;
  recommendedMethod: string;
  treatmentSlug: string;
  duration: string;
  downtime: string;
  highlights: string[];
}

const GOAL_OPTIONS: GoalOption[] = [
  {
    id: 'hairline',
    title: 'Receding Hairline',
    stageLabel: 'Frontal & Temple Density',
    image: IMAGES.hairSystem,
    imageAlt: 'Natural non-surgical hairline restoration with breathable Swiss-lace base',
    recommendedMethod: 'Swiss-Lace Hair System',
    treatmentSlug: 'sage-human-hair-wigs',
    duration: '90 min fitting',
    downtime: 'Zero downtime',
    highlights: [
      'Invisible daylight hairline',
      '100% Virgin Remy hair',
      'Sweat & monsoon breathable',
    ],
  },
  {
    id: 'crown',
    title: 'Crown & Parting',
    stageLabel: 'Localized Thinning',
    image: IMAGES.hairPatch,
    imageAlt: 'Master stylist blending a breathable hair patch into the crown',
    recommendedMethod: 'Silk-Base Hair Patch & Topper',
    treatmentSlug: 'sage-human-hair-wigs',
    duration: '90 min fitting',
    downtime: 'Zero adhesive option',
    highlights: [
      'Custom-mapped crown contour',
      'Multi-directional scalp parting',
      'Seamless shade integration',
    ],
  },
  {
    id: 'volume',
    title: 'Length & Volume',
    stageLabel: 'Fullness & Dimension',
    image: IMAGES.hairExtensions,
    imageAlt: 'Voluminous natural Remy hair extensions in warm studio daylight',
    recommendedMethod: 'Remy Hair Extensions',
    treatmentSlug: 'precision-cut-dimensional-color',
    duration: '120 min session',
    downtime: 'Zero tension damage',
    highlights: [
      'Matched to your wave & tone',
      'Zero traction on roots',
      'Natural bounce & movement',
    ],
  },
  {
    id: 'shedding',
    title: 'Hair Fall & Scalp',
    stageLabel: 'Early Miniaturization',
    image: IMAGES.trichology,
    imageAlt: '200x digital trichoscopy scalp evaluation at SAGE',
    recommendedMethod: '200x Trichoscopy + PRP / GFC',
    treatmentSlug: 'prp-hair-restoration',
    duration: '60 min session',
    downtime: '24 hr mild tenderness',
    highlights: [
      'Digital follicle density map',
      'Autologous growth factors',
      'Targeted scalp peptide detox',
    ],
  },
  {
    id: 'skin',
    title: 'Melasma & Skin Glow',
    stageLabel: 'Clinical Dermatology',
    image: IMAGES.laserSuite,
    imageAlt: 'US-FDA Q-Switched laser dermatology suite at SAGE Skin Clinic',
    recommendedMethod: 'Q-Switched Laser & HydraFacial MD',
    treatmentSlug: 'laser-pigment-correction',
    duration: '45–60 min',
    downtime: 'Minimal / Zero',
    highlights: [
      'Calibrated for Indian skin',
      'US-FDA nanosecond toning',
      'Barrier-first peptide finish',
    ],
  },
];

export default function InteractiveAssessmentStrip({
  onNavigate,
  onOpenQuickBooking,
}: InteractiveAssessmentStripProps) {
  const [selectedId, setSelectedId] = useState<string>(GOAL_OPTIONS[0].id);
  const active = GOAL_OPTIONS.find((g) => g.id === selectedId) || GOAL_OPTIONS[0];

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#4B5563] mb-1">
            Method Finder
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#1D1D1F] tracking-tight text-balance">
            Select Your Goal for an Instant Match
          </h2>
        </div>
        <span className="text-xs text-[#6E6E73]">Tap any concern to preview your protocol</span>
      </div>

      {/* Visual 5-Card Selector Row */}
      <div
        role="tablist"
        aria-label="Select hair or skin goal"
        className="flex overflow-x-auto no-scrollbar snap-x -mx-4 px-4 pb-1 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-5 gap-3 sm:gap-4"
      >
        {GOAL_OPTIONS.map((item) => {
          const isSelected = item.id === active.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(item.id)}
              className={`group snap-start w-[160px] sm:w-auto shrink-0 text-left rounded-[20px] overflow-hidden border transition-all cursor-pointer ${
                isSelected
                  ? 'bg-white border-[#4B5563] shadow-[0_10px_28px_rgba(31,41,55,0.12)] -translate-y-0.5'
                  : 'bg-white border-black/[0.07] hover:border-[#4B5563]/45'
              }`}
            >
              <div className="relative aspect-[4/3] bg-[#ECECF0] overflow-hidden">
                <ResilientImage
                  src={item.image}
                  alt={item.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity ${
                    isSelected ? 'bg-[#4B5563]/15' : 'bg-black/10 group-hover:bg-transparent'
                  }`}
                />
              </div>
              <div className="p-3">
                <p className="text-[11px] font-medium text-[#4B5563] truncate">
                  {item.stageLabel}
                </p>
                <p className="mt-0.5 font-display text-lg font-semibold text-[#1D1D1F] leading-tight truncate">
                  {item.title}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Matched Recommendation Stage */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
          className="rounded-[24px] bg-white border border-black/[0.07] shadow-[0_4px_24px_rgba(0,0,0,0.04)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          <div className="lg:col-span-5 aspect-[16/10] lg:aspect-auto bg-[#ECECF0] overflow-hidden">
            <ResilientImage
              src={active.image}
              alt={active.imageAlt}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-7 p-5 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E6E73] tabular-nums">
                <span className="font-semibold text-[#4B5563]">Recommended Match</span>
                <span aria-hidden="true">·</span>
                <span>{active.duration}</span>
                <span aria-hidden="true">·</span>
                <span>{active.downtime}</span>
              </div>

              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#1D1D1F] leading-tight">
                {active.recommendedMethod}
              </h3>

              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-4 border-t border-black/[0.07] text-xs sm:text-sm text-[#1D1D1F]">
                {active.highlights.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#4B5563] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-black/[0.07] flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onOpenQuickBooking
                    ? onOpenQuickBooking(active.treatmentSlug)
                    : onNavigate('/contact', active.treatmentSlug)
                }
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#1D1D1F] hover:bg-[#323236] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Book Your Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={`/treatments/${active.treatmentSlug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/treatments/${active.treatmentSlug}`);
                }}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium text-[#1D1D1F] hover:text-[#4B5563] transition-colors"
              >
                <span>Protocol Details</span>
                <ArrowUpRight className="w-4 h-4 text-[#4B5563]" />
              </a>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
