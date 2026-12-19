import { ArrowUpRight, Check, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import {
  findDedicatedService,
  findServicePillar,
  getServiceSessionProfile,
  SERVICE_PILLARS,
  type DedicatedServiceItem,
  type ServicePillarConfig,
} from '../data/servicesCatalog';
import { BRAND_IDENTITY } from '../data/skSageCollections';
import FAQAccordion from '../components/FAQAccordion';
import ResilientImage from '../components/ResilientImage';
import SectionReveal, { EDITORIAL_EASE } from '../components/SectionReveal';
import SEOHead from '../components/SEOHead';
import ServiceDetailSections from '../components/ServiceDetailSections';
import ServiceHeroTemplate from '../components/ServiceHeroTemplate';

interface ServicePillarPageProps {
  pillarSlug: string;
  serviceSlug?: string;
  onNavigate: (path: string, preselectedTreatment?: string) => void;
  onOpenQuickBooking?: (service?: string) => void;
}

function DedicatedServiceView({
  pillar,
  service,
  onNavigate,
  onOpenQuickBooking,
}: {
  pillar: ServicePillarConfig;
  service: DedicatedServiceItem;
  onNavigate: (path: string, preselectedTreatment?: string) => void;
  onOpenQuickBooking?: (service?: string) => void;
}) {
  const siblingServices = pillar.services.filter((s) => s.slug !== service.slug);
  const sessionProfile = getServiceSessionProfile(service);
  const handleBook = () =>
    onOpenQuickBooking
      ? onOpenQuickBooking(service.bookingService)
      : onNavigate('/contact', service.bookingService);

  return (
    <>
      <SEOHead
        title={`${service.name} in Chennai & Coimbatore | ${pillar.title} — SK Sage`}
        description={service.summary}
        canonicalPath={service.path}
        keywords={`${service.name} Chennai, ${service.shortLabel} Anna Nagar, ${pillar.title} Chennai, ${service.shortLabel} Coimbatore, SK Sage`}
        ogImage={service.image}
        jsonLd={[
          {
            '@type': 'Service',
            name: service.name,
            serviceType: pillar.title,
            description: service.description,
            provider: { '@id': 'https://sksage.com/#organization' },
            areaServed: ['Chennai', 'Coimbatore'],
            url: `https://sksage.com${service.path}`,
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://sksage.com/' },
              {
                '@type': 'ListItem',
                position: 2,
                name: pillar.title,
                item: `https://sksage.com${pillar.path}`,
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: service.shortLabel,
                item: `https://sksage.com${service.path}`,
              },
            ],
          },
          ...(service.faqs.length > 0
            ? [
                {
                  '@type': 'FAQPage',
                  mainEntity: service.faqs.map((faq) => ({
                    '@type': 'Question',
                    name: faq.question,
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: faq.answer,
                    },
                  })),
                },
              ]
            : []),
        ]}
      />

      {/* Minimal Pattern + Seamless Transparent Hero Banner */}
      <ServiceHeroTemplate
        title={`${service.name} in Chennai`}
        bullets={service.highlights}
        ctaLabel="Book Your Appointment"
        image={service.image}
        imageAlt={service.imageAlt}
        imagePosition={service.imagePosition ?? pillar.imagePosition}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: pillar.title, path: pillar.path },
          { label: service.shortLabel },
        ]}
        onNavigate={onNavigate}
        onBookClick={handleBook}
      />

      {/* Marquee + Side-by-Side (What is / Ideal For) + Dark Session Overview + Session & Aftercare */}
      <ServiceDetailSections
        serviceName={service.name}
        tagline={service.tagline}
        description={service.description}
        highlights={service.highlights}
        idealFor={service.idealFor}
        sessionOverview={{
          noOfSessions: sessionProfile.noOfSessions,
          gapBetweenSessions: sessionProfile.gapBetweenSessions,
          duration: sessionProfile.duration,
          downtime: sessionProfile.downtime,
          note: sessionProfile.note,
        }}
        protocolSteps={service.protocolSteps}
        aftercare={sessionProfile.aftercare}
        backLink={{
          label: `All ${pillar.title} Services`,
          path: pillar.path,
        }}
        onNavigate={onNavigate}
        onBookClick={handleBook}
      />

      {/* FAQs */}
      {service.faqs.length > 0 && (
        <section className="py-11 sm:py-14 bg-[#F7F7F9] border-b border-[#E8E7EB]">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A4F60] mb-2">
                Protocol FAQs
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#2F3136]">
                Common Questions
              </h2>
            </div>
            <div className="lg:col-span-8">
              <FAQAccordion items={service.faqs} />
            </div>
          </div>
        </section>
      )}

      {/* Related Services in Same Pillar */}
      {siblingServices.length > 0 && (
        <section className="py-11 sm:py-14 bg-white">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="flex items-end justify-between gap-4 mb-9">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A4F60] mb-1.5">
                  Continue Exploring
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#2F3136]">
                  More in {pillar.title}
                </h2>
              </div>
              <a
                href={pillar.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(pillar.path);
                }}
                className="text-xs sm:text-sm font-semibold text-[#2F3136] hover:text-[#7A4F60] transition-colors"
              >
                View all →
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {siblingServices.slice(0, 3).map((item) => (
                <a
                  key={item.slug}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.path);
                  }}
                  className="group p-6 rounded-[22px] bg-[#FAFAFB] hover:bg-white border border-[#EAE8EE] hover:border-[#F1D4DF] transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#7F828B]">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#7A4F60]" />
                        <span>{item.duration}</span>
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#7A4F60] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-[#2F3136] group-hover:text-[#7A4F60] transition-colors">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#5D6068] leading-relaxed line-clamp-2">
                      {item.summary}
                    </p>
                  </div>
                  <span className="mt-5 pt-3.5 border-t border-[#EFEFF2] text-xs font-semibold text-[#2F3136]">
                    View dedicated protocol →
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export default function ServicePillarPage({
  pillarSlug,
  serviceSlug,
  onNavigate,
  onOpenQuickBooking,
}: ServicePillarPageProps) {
  if (serviceSlug) {
    const matched = findDedicatedService(pillarSlug, serviceSlug);
    if (matched) {
      return (
        <DedicatedServiceView
          pillar={matched.pillar}
          service={matched.service}
          onNavigate={onNavigate}
          onOpenQuickBooking={onOpenQuickBooking}
        />
      );
    }
  }

  const pillar = findServicePillar(pillarSlug) ?? SERVICE_PILLARS[0];

  return (
    <>
      <SEOHead
        title={`${pillar.title} in Chennai & Coimbatore — SK Sage | ${BRAND_IDENTITY.tagline}`}
        description={pillar.subtitle}
        canonicalPath={pillar.path}
        keywords={`${pillar.title} Chennai, ${pillar.title} Anna Nagar, ${pillar.title} Coimbatore, SK Sage`}
        ogImage={pillar.image}
        jsonLd={[
          {
            '@type': 'CollectionPage',
            name: `${pillar.title} — SK Sage`,
            description: pillar.subtitle,
            url: `https://sksage.com${pillar.path}`,
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://sksage.com/' },
              {
                '@type': 'ListItem',
                position: 2,
                name: pillar.title,
                item: `https://sksage.com${pillar.path}`,
              },
            ],
          },
        ]}
      />

      {/* Client-Template Split-Fade Editorial Pillar Hero */}
      <ServiceHeroTemplate
        title={pillar.heroTitle}
        bullets={pillar.heroBullets}
        ctaLabel="Book Your Appointment"
        image={pillar.image}
        imageAlt={pillar.imageAlt}
        imagePosition={pillar.imagePosition}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Services' },
          { label: pillar.title },
        ]}
        onNavigate={onNavigate}
        onBookClick={() =>
          onOpenQuickBooking
            ? onOpenQuickBooking(`service:${pillar.title} Consultation`)
            : onNavigate('/contact')
        }
      />

      {/* Subtle Continuous Editorial Marquee Strip */}
      <div
        aria-label={`${pillar.title} treatments ribbon`}
        className="relative bg-[#FDFBFC] border-b border-[#ECE6EC] py-2.5 overflow-hidden"
      >
        <div className="marquee-wrapper marquee-mask overflow-hidden">
          <div className="animate-marquee items-center gap-6 sm:gap-8">
            {[0, 1].map((dupIdx) => (
              <div
                key={dupIdx}
                aria-hidden={dupIdx === 1}
                className="flex items-center gap-6 sm:gap-8 shrink-0 pr-6 sm:pr-8"
              >
                {pillar.services.map((svc, idx) => (
                  <span
                    key={`${dupIdx}-${svc.slug}`}
                    className="inline-flex items-center gap-3 whitespace-nowrap"
                  >
                    <span aria-hidden="true" className="text-[#C995AA] text-[9px]">
                      ✦
                    </span>
                    <span
                      className={
                        idx % 2 === 0
                          ? 'text-[11px] font-medium tracking-[0.06em] uppercase text-[#56505A]'
                          : 'px-2.5 py-0.5 rounded-full bg-[#FAF2F6] border border-[#F1D4DF]/65 text-[10.5px] font-medium tracking-[0.05em] uppercase text-[#754B5D]'
                      }
                    >
                      {svc.shortLabel}
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick 4-Pillar Switcher & Overview Strip */}
      <section className="relative py-6 sm:py-8 bg-[#FAF8FA] border-b border-[#E8E7EB] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 muffled-grid-light opacity-70"
        />
        <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10 space-y-6">
          <div className="flex flex-wrap items-center gap-2.5">
            {SERVICE_PILLARS.map((item) => {
              const active = item.slug === pillar.slug;
              return (
                <a
                  key={item.slug}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.path);
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#36383E] text-white shadow-[0_3px_12px_rgba(47,49,54,0.12)]'
                      : 'bg-white border border-[#E6E6EB] text-[#5D6068] hover:border-[#F1D4DF] hover:text-[#2F3136]'
                  }`}
                >
                  {item.number} · {item.title}
                </a>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="text-sm sm:text-base text-[#5D6068] leading-relaxed">
                {pillar.subtitle} {pillar.overview}
              </p>
            </div>
            <div className="lg:col-span-5 grid grid-cols-3 gap-4 lg:border-l lg:border-[#E6E6EB] lg:pl-8">
              {pillar.metrics.map((m) => (
                <div key={m.label}>
                  <p className="font-display text-xl sm:text-2xl font-semibold text-[#2F3136]">
                    {m.value}
                  </p>
                  <p className="mt-0.5 text-xs text-[#757882]">{m.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* All Dedicated Services Inside This Pillar */}
      <section className="relative py-10 sm:py-14 bg-white overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 muffled-grid-light opacity-45"
        />
        <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10">
          <SectionReveal>
            <div className="max-w-2xl mb-11">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A4F60] mb-2">
                Dedicated Protocols
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2F3136]">
                {pillar.title} Treatments
              </h2>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8">
            {pillar.services.map((svc, idx) => (
              <motion.article
                key={svc.slug}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.04, ease: EDITORIAL_EASE }}
                className="group rounded-[24px] overflow-hidden bg-[#FAFAFB] hover:bg-white border border-[#EAE8EE] hover:border-[#F1D4DF] shadow-[0_4px_20px_rgba(47,49,54,0.03)] hover:shadow-[0_14px_38px_rgba(47,49,54,0.07)] transition-all flex flex-col justify-between"
              >
                <div>
                  <a
                    href={svc.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(svc.path);
                    }}
                    className="relative block aspect-[16/10] bg-[#F5F1F4] overflow-hidden"
                  >
                    <ResilientImage
                      src={svc.image}
                      alt={svc.imageAlt}
                      fallbackLabel={svc.name}
                      className={`w-full h-full object-cover ${svc.imagePosition ?? pillar.imagePosition} service-card-image-tone transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 mix-blend-soft-light bg-gradient-to-br from-[#FBF4F7]/32 via-transparent to-[#F1D4DF]/18"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2F3136]/18 via-transparent to-[#F8F3F6]/16"
                    />
                  </a>

                  <div className="p-7 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#757882]">
                      <span className="font-semibold text-[#7A4F60] tabular-nums">
                        0{idx + 1} · {svc.duration}
                      </span>
                      <span>{svc.sessions}</span>
                    </div>

                    <a
                      href={svc.path}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(svc.path);
                      }}
                      className="block mt-2.5"
                    >
                      <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#2F3136] group-hover:text-[#7A4F60] transition-colors">
                        {svc.name}
                      </h3>
                    </a>
                    <p className="mt-2.5 text-sm text-[#5D6068] leading-relaxed">{svc.summary}</p>

                    <ul className="mt-5 space-y-2">
                      {svc.highlights.slice(0, 3).map((hl) => (
                        <li key={hl} className="flex items-start gap-2 text-xs text-[#555861]">
                          <Check className="w-3.5 h-3.5 text-[#7A4F60] shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-7 sm:px-8 pb-7 pt-4 border-t border-[#ECEBEF] flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={svc.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(svc.path);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#2F3136] hover:text-[#7A4F60] transition-colors"
                  >
                    <span>View Dedicated Page</span>
                    <ArrowUpRight className="w-4 h-4 text-[#7A4F60]" />
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenQuickBooking
                        ? onOpenQuickBooking(svc.bookingService)
                        : onNavigate('/contact', svc.bookingService)
                    }
                    className="px-4 py-2 rounded-full bg-[#F1D4DF]/65 hover:bg-[#F1D4DF] text-[#2F3136] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Book Consult
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
