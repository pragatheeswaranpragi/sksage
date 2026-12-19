import { useMemo, useState } from 'react';
import { ArrowRight, ChevronDown, Search, X } from 'lucide-react';
import { motion } from 'motion/react';
import {
  PillarType,
  SERVICE_MENU,
  ServiceDiscipline,
} from '../data/clinicData';
import {
  EDITORIAL_EASE,
  MOBILE_SPRING,
  SECTION_VIEWPORT,
  STAGGER_CONTAINER_VARIANTS,
  STAGGER_ITEM_VARIANTS,
} from './SectionReveal';

interface ServiceDirectorySectionProps {
  onNavigate: (path: string, preselectedTreatment?: string) => void;
  onOpenQuickBooking?: (service?: string) => void;
  pillarFilter?: PillarType;
  sectionId?: string;
}

const DISCIPLINE_OPTIONS: ('All Services' | ServiceDiscipline)[] = [
  'All Services',
  'Skin Clinic',
  'Hair Studio',
  'Consultations & IV',
];

export default function ServiceDirectorySection({
  onNavigate,
  onOpenQuickBooking,
  pillarFilter,
  sectionId = 'complete-service-menu',
}: ServiceDirectorySectionProps) {
  const [discipline, setDiscipline] = useState<'All Services' | ServiceDiscipline>('All Services');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [expandedMobileIds, setExpandedMobileIds] = useState<string[]>(() =>
    SERVICE_MENU.slice(0, 2).map((c) => c.id)
  );

  const baseCategories = useMemo(() => {
    if (!pillarFilter) return SERVICE_MENU;
    return SERVICE_MENU.filter((cat) => cat.pillarTags.includes(pillarFilter));
  }, [pillarFilter]);

  const disciplineFilteredCategories = useMemo(() => {
    if (pillarFilter || discipline === 'All Services') return baseCategories;
    return baseCategories.filter((cat) => cat.discipline === discipline);
  }, [baseCategories, discipline, pillarFilter]);

  const visibleCategories = useMemo(() => {
    const cleanQuery = query.trim().toLowerCase();

    return disciplineFilteredCategories
      .filter((cat) => (selectedCategoryId === 'all' ? true : cat.id === selectedCategoryId))
      .map((cat) => {
        if (!cleanQuery) return cat;
        const catMatches =
          cat.name.toLowerCase().includes(cleanQuery) ||
          cat.summary.toLowerCase().includes(cleanQuery);
        if (catMatches) return cat;
        const matchingServices = cat.services.filter(
          (svc) =>
            svc.name.toLowerCase().includes(cleanQuery) ||
            (svc.note && svc.note.toLowerCase().includes(cleanQuery))
        );
        return { ...cat, services: matchingServices };
      })
      .filter((cat) => cat.services.length > 0);
  }, [disciplineFilteredCategories, selectedCategoryId, query]);

  const totalDisplayedServices = useMemo(
    () => visibleCategories.reduce((acc, cat) => acc + cat.services.length, 0),
    [visibleCategories]
  );

  const handleDisciplineChange = (next: 'All Services' | ServiceDiscipline) => {
    setDiscipline(next);
    setSelectedCategoryId('all');
  };

  const toggleMobileCategory = (catId: string) => {
    setExpandedMobileIds((prev) =>
      prev.includes(catId) ? prev.filter((id) => id !== catId) : [...prev, catId]
    );
  };

  const isForceExpanded =
    query.trim().length > 0 || selectedCategoryId !== 'all';

  const allMobileOpen =
    visibleCategories.length > 0 &&
    visibleCategories.every((cat) => expandedMobileIds.includes(cat.id));

  return (
    <div id={sectionId} className="space-y-6 sm:space-y-8 scroll-mt-20">
      {/* Header + Live Search */}
      <motion.div
        variants={STAGGER_CONTAINER_VARIANTS}
        initial="hidden"
        whileInView="visible"
        viewport={SECTION_VIEWPORT}
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-5"
      >
        <div className="max-w-2xl">
          <motion.p
            variants={STAGGER_ITEM_VARIANTS}
            className="text-xs font-semibold uppercase tracking-wider text-[#4B5563] mb-1.5"
          >
            Official SKSage Menu · {totalDisplayedServices} Services
          </motion.p>
          <motion.h2
            variants={STAGGER_ITEM_VARIANTS}
            className="font-display text-3xl sm:text-4xl font-semibold text-[#1D1D1F] tracking-tight text-balance"
          >
            {pillarFilter
              ? `${pillarFilter} Menu`
              : 'Complete Service Directory'}
          </motion.h2>
          <motion.p
            variants={STAGGER_ITEM_VARIANTS}
            className="mt-1.5 text-sm text-[#6E6E73]"
          >
            Search facials, peels, boosters, scalp care, and laser options.
          </motion.p>
        </div>

        {/* Live Search Box */}
        <motion.div variants={STAGGER_ITEM_VARIANTS} className="w-full lg:w-[340px]">
          <label htmlFor={`${sectionId}-search`} className="sr-only">
            Search services or categories
          </label>
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#6E6E73] pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              id={`${sectionId}-search`}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search HydraFacial, GFC, LHR, Dr. Vignesh..."
              className="w-full min-h-[44px] pl-10 pr-10 py-2.5 text-base sm:text-sm bg-white text-[#1D1D1F] placeholder:text-[#6E6E73]/70 border border-black/[0.08] rounded-xl shadow-[0_1px_4px_rgba(0,0,0,0.03)] focus:outline-none focus:border-[#4B5563]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear service search"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-[#6E6E73] hover:text-[#1D1D1F] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </motion.div>
      </motion.div>

      {/* Discipline Filter Tabs + Mobile Expand All */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {!pillarFilter ? (
          <div
            role="group"
            aria-label="Filter service directory by discipline"
            className="flex overflow-x-auto no-scrollbar snap-x items-center gap-1 p-1 bg-[#ECECF0] border border-black/[0.06] rounded-2xl w-full sm:w-fit"
          >
            {DISCIPLINE_OPTIONS.map((option) => {
              const active = discipline === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleDisciplineChange(option)}
                  className={`relative z-10 snap-start min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'text-[#1D1D1F] font-semibold' : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={`${sectionId}-discipline-tab`}
                      transition={MOBILE_SPRING}
                      className="absolute inset-0 rounded-xl bg-white border border-black/[0.06] shadow-[0_1px_4px_rgba(0,0,0,0.08)] -z-10"
                    />
                  )}
                  {option}
                </button>
              );
            })}
          </div>
        ) : (
          <div />
        )}

        {!isForceExpanded && visibleCategories.length > 2 && (
          <button
            type="button"
            onClick={() =>
              setExpandedMobileIds(
                allMobileOpen ? [] : visibleCategories.map((cat) => cat.id)
              )
            }
            className="md:hidden self-start min-h-[38px] px-3 py-1.5 text-xs font-medium text-[#4B5563] bg-white border border-black/[0.08] hover:border-[#4B5563]/45 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
          >
            {allMobileOpen ? 'Collapse All Categories' : 'Expand All Categories'}
          </button>
        )}
      </div>

      {/* Category Jump Bar */}
      <div
        role="tablist"
        aria-label="Service categories"
        className="flex overflow-x-auto no-scrollbar snap-x items-center gap-2 -mx-4 px-4 sm:mx-0 sm:px-0 pb-1"
      >
        <motion.button
          type="button"
          role="tab"
          whileTap={{ scale: 0.96 }}
          aria-selected={selectedCategoryId === 'all'}
          onClick={() => setSelectedCategoryId('all')}
          className={`snap-start min-h-[40px] px-3.5 py-2 text-xs font-medium rounded-full border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            selectedCategoryId === 'all'
              ? 'bg-[#1D1D1F] text-white border-[#1D1D1F]'
              : 'bg-white text-[#1D1D1F] border-black/[0.08] hover:border-[#4B5563]/45'
          }`}
        >
          All Categories ({disciplineFilteredCategories.length})
        </motion.button>

        {disciplineFilteredCategories.map((cat) => {
          const active = selectedCategoryId === cat.id;
          return (
            <motion.button
              key={cat.id}
              type="button"
              role="tab"
              whileTap={{ scale: 0.96 }}
              aria-selected={active}
              onClick={() => setSelectedCategoryId(cat.id)}
              className={`snap-start min-h-[40px] px-3.5 py-2 text-xs font-medium rounded-full border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#1D1D1F] text-white border-[#1D1D1F]'
                  : 'bg-white text-[#1D1D1F] border-black/[0.08] hover:border-[#4B5563]/45'
              }`}
            >
              {cat.name}{' '}
              <span className={active ? 'text-white/75 tabular-nums' : 'text-[#6E6E73] tabular-nums'}>
                ({cat.services.length})
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Service Categories Cards: Expanded Grid on Desktop, Collapsible on Mobile */}
      {visibleCategories.length === 0 ? (
        <div className="p-8 rounded-2xl bg-white border border-black/[0.07] text-center space-y-3 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
          <p className="font-display text-2xl font-semibold text-[#1D1D1F]">
            No matching services found
          </p>
          <p className="text-sm text-[#6E6E73]">
            Try clearing your search or switching category filters to browse all SKSage protocols.
          </p>
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              setQuery('');
              setDiscipline('All Services');
              setSelectedCategoryId('all');
            }}
            className="min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 text-sm text-white font-semibold bg-[#1D1D1F] hover:bg-[#323236] rounded-xl transition-colors cursor-pointer"
          >
            Reset Filters
          </motion.button>
        </div>
      ) : (
        <div className="space-y-4 sm:space-y-6">
          {visibleCategories.map((category, idx) => {
            const isMobileOpen =
              isForceExpanded || expandedMobileIds.includes(category.id);
            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={SECTION_VIEWPORT}
                transition={{
                  duration: 0.45,
                  delay: Math.min((idx % 3) * 0.05, 0.14),
                  ease: EDITORIAL_EASE,
                }}
                className="rounded-2xl bg-white border border-black/[0.07] shadow-[0_2px_16px_rgba(0,0,0,0.025)] overflow-hidden"
              >
                <div className="p-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-black/[0.07]">
                  <button
                    type="button"
                    onClick={() => !isForceExpanded && toggleMobileCategory(category.id)}
                    aria-expanded={isMobileOpen}
                    className="flex-1 text-left flex items-start sm:items-center justify-between gap-3 md:cursor-default cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E6E73] tabular-nums">
                        <span className="font-semibold text-[#4B5563]">
                          {String(idx + 1).padStart(2, '0')}. {category.discipline}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {category.services.length}{' '}
                          {category.services.length === 1 ? 'Service' : 'Services'}
                        </span>
                      </div>
                      <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#1D1D1F] leading-snug">
                        {category.name}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-[#6E6E73]">
                        {category.summary}
                      </p>
                    </div>

                    {!isForceExpanded && (
                      <span className="md:hidden inline-flex items-center gap-1 min-h-[38px] px-2.5 rounded-xl bg-[#F5F5F7] border border-black/[0.07] text-xs font-medium text-[#1D1D1F] shrink-0">
                        <span>{isMobileOpen ? 'Hide' : 'View'}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#4B5563] transition-transform duration-200 ${
                            isMobileOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </span>
                    )}
                  </button>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => {
                      const val = `service:${category.name} Consultation`;
                      if (onOpenQuickBooking) {
                        onOpenQuickBooking(val);
                      } else {
                        onNavigate('/contact', val);
                      }
                    }}
                    className="hidden md:inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-medium text-[#1D1D1F] bg-[#F5F5F7] border border-black/[0.08] hover:bg-[#1D1D1F] hover:border-[#1D1D1F] hover:text-white rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Book Category</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </motion.button>
                </div>

                <div
                  className={`${
                    isMobileOpen ? 'block' : 'hidden md:block'
                  } p-3.5 sm:p-6 bg-[#F5F5F7]/75`}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                        {category.services.map((service, sIdx) => (
                          <motion.div
                            key={`${category.id}-${service.name}`}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: 0.3,
                              delay: Math.min(sIdx * 0.025, 0.18),
                              ease: EDITORIAL_EASE,
                            }}
                            className="flex items-center justify-between gap-3 p-3 sm:p-3.5 rounded-xl bg-white border border-black/[0.07] hover:border-[#4B5563]/45 shadow-[0_1px_4px_rgba(0,0,0,0.02)] transition-colors"
                          >
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-[#1D1D1F] leading-snug">
                                {service.name}
                              </p>
                              {service.note && (
                                <p className="mt-1 text-xs text-[#6E6E73] leading-snug">
                                  {service.note}
                                </p>
                              )}
                              {service.linkedTreatmentSlug && (
                                <a
                                  href={`/treatments/${service.linkedTreatmentSlug}`}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate(`/treatments/${service.linkedTreatmentSlug}`);
                                  }}
                                  className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[#4B5563] hover:text-[#1F2937] transition-colors"
                                >
                                  <span>Protocol guide</span>
                                  <ArrowRight className="w-3 h-3" />
                                </a>
                              )}
                            </div>

                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.94 }}
                              onClick={() => {
                                const val = `service:${service.name}`;
                                if (onOpenQuickBooking) {
                                  onOpenQuickBooking(val);
                                } else {
                                  onNavigate('/contact', val);
                                }
                              }}
                              className="min-h-[38px] px-3.5 py-1.5 text-xs font-medium text-[#1D1D1F] bg-[#F5F5F7] border border-black/[0.08] hover:bg-[#1D1D1F] hover:text-white hover:border-[#1D1D1F] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              Book
                            </motion.button>
                          </motion.div>
                        ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </div>
  );
}
