import { ArrowUpRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { Treatment } from '../data/clinicData';
import ResilientImage from './ResilientImage';

interface TreatmentCardProps {
  treatment: Treatment;
  onNavigate: (path: string) => void;
  isCompared?: boolean;
  onToggleCompare?: (slug: string) => void;
}

export default function TreatmentCard({
  treatment,
  onNavigate,
  isCompared = false,
  onToggleCompare,
}: TreatmentCardProps) {
  const href = `/treatments/${treatment.slug}`;

  return (
    <motion.article
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.2, ease: [0.32, 0.72, 0, 1] }}
      className={`group flex flex-col bg-white rounded-[22px] overflow-hidden shadow-[0_2px_16px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.07)] transition-all ${
        isCompared ? 'border-[1.5px] border-[#1F2937]' : 'border border-black/[0.07]'
      }`}
    >
      <a
        href={href}
        onClick={(e) => {
          e.preventDefault();
          onNavigate(href);
        }}
        className="block aspect-[4/3] overflow-hidden bg-[#ECECF0]"
      >
        <ResilientImage
          src={treatment.image}
          alt={treatment.imageAlt}
          fallbackLabel={treatment.name}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </a>

      <div className="flex flex-col flex-1 p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs text-[#6B7280] tabular-nums">
          <span className="font-semibold text-[#4B5563]">{treatment.pillar}</span>
          <span aria-hidden="true">·</span>
          <span>{treatment.duration}</span>
        </div>

        <h3 className="mt-1.5 font-display text-xl font-semibold text-[#1F2937] leading-snug">
          <a
            href={href}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(href);
            }}
            className="hover:text-[#4B5563] transition-colors"
          >
            {treatment.name}
          </a>
        </h3>

        <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#6B7280] line-clamp-2 flex-1">
          {treatment.summary}
        </p>

        <div className="mt-4 pt-3.5 border-t border-black/[0.07] flex items-center justify-between gap-2 text-xs sm:text-sm">
          <span className="font-medium text-[#4B5563] tabular-nums truncate">
            {treatment.sessions}
          </span>
          <div className="flex items-center gap-3 shrink-0">
            {onToggleCompare && (
              <button
                type="button"
                onClick={() => onToggleCompare(treatment.slug)}
                aria-pressed={isCompared}
                className={`inline-flex items-center gap-1 min-h-[36px] px-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isCompared
                    ? 'text-[#1F2937] font-semibold'
                    : 'text-[#6B7280] hover:text-[#1F2937]'
                }`}
              >
                {isCompared && <Check className="w-3.5 h-3.5" />}
                <span>{isCompared ? 'In Chart' : 'Compare'}</span>
              </button>
            )}
            <a
              href={href}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(href);
              }}
              className="inline-flex items-center gap-1 min-h-[36px] font-medium text-[#1F2937] hover:text-[#4B5563] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Protocol</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
