import { useState } from 'react';
import { ArrowUpRight, Pause, Play, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { CLIENT_TESTIMONIALS, CLINIC_INFO } from '../data/clinicData';
import ResilientImage from './ResilientImage';

interface TestimonialCarouselProps {
  onNavigate: (path: string, preselectedTreatment?: string) => void;
  onOpenQuickBooking?: (service?: string) => void;
}

export default function TestimonialCarousel({
  onNavigate,
}: TestimonialCarouselProps) {
  const [isPaused, setIsPaused] = useState(false);

  const marqueeItems = [...CLIENT_TESTIMONIALS, ...CLIENT_TESTIMONIALS];

  return (
    <div
      role="region"
      aria-label="Verified SAGE client testimonials"
      className="space-y-6 sm:space-y-8"
    >
      {/* Header + Pause Control */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="max-w-xl">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#4B5563] mb-1.5">
            {CLINIC_INFO.clientsCount} Clients Since {CLINIC_INFO.established}
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#1D1D1F] tracking-tight text-balance">
            Real Client Stories
          </h2>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsPaused((prev) => !prev)}
          aria-pressed={isPaused}
          className="self-start sm:self-auto min-h-[40px] inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#1D1D1F] bg-white border border-black/[0.09] hover:border-[#4B5563]/45 rounded-full shadow-[0_1px_6px_rgba(0,0,0,0.04)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {isPaused ? (
            <>
              <Play className="w-3.5 h-3.5" />
              <span>Resume</span>
            </>
          ) : (
            <>
              <Pause className="w-3.5 h-3.5" />
              <span>Pause</span>
            </>
          )}
        </motion.button>
      </div>

      {/* Visual-First Marquee Cards */}
      <div className="marquee-wrapper marquee-mask relative overflow-hidden py-2">
        <div
          className={`animate-marquee gap-4 sm:gap-6 ${
            isPaused ? 'animate-marquee-paused' : ''
          }`}
        >
          {marqueeItems.map((item, idx) => {
            const duplicateCopy = idx >= CLIENT_TESTIMONIALS.length;
            return (
              <article
                key={`${item.id}-${idx}`}
                aria-hidden={duplicateCopy}
                onClick={() => onNavigate(`/treatments/${item.treatmentSlug}`)}
                className="group w-[300px] sm:w-[360px] shrink-0 rounded-[22px] border border-black/[0.07] bg-white overflow-hidden shadow-[0_2px_14px_rgba(0,0,0,0.03)] hover:border-[#4B5563]/45 transition-all cursor-pointer flex flex-col"
              >
                {/* Story Photo Header */}
                <div className="relative aspect-[4/3] bg-[#F2EDF1] overflow-hidden">
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt}
                    className={`w-full h-full object-cover ${
                      item.imagePosition ?? 'object-[50%_35%]'
                    } service-card-image-tone transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#191B22]/70 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-xs">
                    <span className="font-medium">{item.treatmentName}</span>
                    <div
                      className="flex items-center gap-0.5"
                      aria-label={`${item.rating} out of 5 stars`}
                    >
                      {Array.from({ length: item.rating }).map((_, sIdx) => (
                        <Star key={sIdx} className="w-3 h-3 fill-white text-white" />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Crisp Quote + Attribution */}
                <div className="p-5 flex flex-col flex-1 justify-between">
                  <blockquote className="font-display text-xl font-medium text-[#1D1D1F] leading-snug">
                    “{item.quote}”
                  </blockquote>

                  <div className="mt-4 pt-3.5 border-t border-black/[0.07] flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#1D1D1F] truncate">
                        {item.clientName}
                      </p>
                      <p className="text-xs text-[#6E6E73] truncate">{item.clientContext}</p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#4B5563] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
