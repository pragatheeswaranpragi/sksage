import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICE_PILLARS } from '../data/servicesCatalog';
import ResilientImage from './ResilientImage';
import { EDITORIAL_EASE } from './SectionReveal';

interface ServicesShowcaseSectionProps {
  onNavigate: (path: string, preselectedTreatment?: string) => void;
  onOpenQuickBooking?: (service?: string) => void;
}

const SHORT_PILLAR_CAPTIONS: Record<string, string> = {
  'hair-system': 'Custom non-surgical systems, breathable patches & Virgin Remy silk wigs.',
  'hair-aesthetic': '200x digital trichoscopy, PRP, GFC, exosomes & clinical scalp care.',
  'skin-aesthetic': 'HydraFacial MD, couture peels, MNRF & US-FDA medical laser care.',
  'hair-transplant': 'Surgeon-led Sapphire FUE, DHI & natural architectural hairline design.',
};

const PILLAR_WIDE_IMAGE_POSITION: Record<string, string> = {
  'hair-system': 'object-[50%_38%]',
  'hair-aesthetic': 'object-[50%_52%]',
  'skin-aesthetic': 'object-[50%_46%]',
  'hair-transplant': 'object-[54%_52%]',
};

export default function ServicesShowcaseSection({
  onNavigate,
  onOpenQuickBooking,
}: ServicesShowcaseSectionProps) {
  return (
    <section
      aria-label="SK Sage Signature Services"
      className="relative py-14 sm:py-18 lg:py-20 bg-white border-b border-[#EAE5EC] overflow-hidden"
    >
      {/* Subtle Muffled Architectural Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 muffled-grid-light opacity-60"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-9 sm:mb-11">
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7A4F60] mb-2">
              <span className="w-5 h-[1.5px] bg-[#F1D4DF]" aria-hidden="true" />
              <span>Our Services</span>
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold text-[#23252A] leading-[1.06] tracking-tight">
              Four Signature Specialties
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/treatments"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/treatments');
              }}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#4B444D] hover:text-[#7A4F60] transition-colors whitespace-nowrap"
            >
              <span>View Full Menu</span>
              <ArrowUpRight className="w-4 h-4 text-[#7A4F60]" />
            </a>

            <button
              type="button"
              onClick={() =>
                onOpenQuickBooking ? onOpenQuickBooking() : onNavigate('/contact')
              }
              className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#26282E] hover:bg-[#3B3E47] text-white text-xs sm:text-sm font-semibold shadow-[0_6px_18px_rgba(38,40,46,0.14)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Book Consultation</span>
              <ArrowRight className="w-4 h-4 text-[#F1D4DF]" />
            </button>
          </div>
        </div>

        {/* 4 Slightly Wider Cards on One Row — Zero Pills, Pure Photography + Title, Short Desc & Nav Link */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {SERVICE_PILLARS.map((pillar, idx) => (
            <motion.a
              key={pillar.slug}
              href={pillar.path}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.42, delay: idx * 0.06, ease: EDITORIAL_EASE }}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(pillar.path);
              }}
              className="group relative h-[390px] sm:h-[420px] lg:h-[445px] rounded-[24px] overflow-hidden bg-[#1B1D25] border border-[#E8E1E8] hover:border-[#F1D4DF] shadow-[0_12px_34px_rgba(35,37,42,0.08)] hover:shadow-[0_20px_46px_rgba(35,37,42,0.16)] transition-all duration-500 flex flex-col justify-end"
            >
              {/* Full-Bleed Real Clinic Photography */}
              <ResilientImage
                src={pillar.image}
                alt={pillar.imageAlt}
                fallbackLabel={pillar.title}
                className={`absolute inset-0 w-full h-full object-cover ${
                  PILLAR_WIDE_IMAGE_POSITION[pillar.slug] ?? pillar.imagePosition
                } transition-transform duration-700 ease-out group-hover:scale-[1.05]`}
              />

              {/* Smooth Bottom Editorial Readability Gradient (Clear Upper Photo) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14161D]/92 via-[#14161D]/36 via-[46%] to-transparent"
              />

              {/* Subtle Top Blush Shimmer Accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#F1D4DF]/85 via-white/40 to-transparent opacity-60 group-hover:opacity-100 transition-opacity"
              />

              {/* Clean Bottom Content: Title + Short Description + Editorial Nav Link */}
              <div className="relative z-10 p-5 sm:p-6 flex flex-col justify-end">
                <h3 className="font-display text-[1.85rem] xl:text-[2rem] font-semibold text-white leading-[1.06] tracking-tight group-hover:text-[#F9E3EC] transition-colors">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs sm:text-[13px] text-white/82 leading-relaxed line-clamp-2">
                  {SHORT_PILLAR_CAPTIONS[pillar.slug] ?? pillar.eyebrow}
                </p>

                <div className="mt-4 pt-3.5 border-t border-white/15 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.06em] uppercase text-[#F5D9E4] group-hover:text-white transition-colors">
                    <span>Explore {pillar.title}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#F5D9E4] group-hover:text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
