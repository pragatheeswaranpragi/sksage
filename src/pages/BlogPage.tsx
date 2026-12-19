import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { BLOG_ARTICLES, CLINIC_INFO } from '../data/clinicData';
import ResilientImage from '../components/ResilientImage';
import SectionReveal from '../components/SectionReveal';
import SEOHead from '../components/SEOHead';

interface BlogPageProps {
  slug?: string;
  onNavigate: (path: string) => void;
  onOpenQuickBooking?: (service?: string) => void;
}

export default function BlogPage({ slug, onNavigate, onOpenQuickBooking }: BlogPageProps) {
  if (slug) {
    const article = BLOG_ARTICLES.find((a) => a.slug === slug) || BLOG_ARTICLES[0];

    return (
      <>
        <SEOHead
          title={`${article.title} | SKSage Journal`}
          description={article.metaDescription}
          canonicalPath={`/blog/${article.slug}`}
        />

        <article className="bg-[#F4F5F7] py-12 sm:py-16">
          <div className="max-w-[820px] mx-auto px-4 sm:px-6 lg:px-8">
            <SectionReveal>
              <a
                href="/blog"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/blog');
                }}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6B7280] hover:text-[#1F2937] mb-6"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>All Clinical Articles</span>
              </a>

              <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B7280] tabular-nums mb-3">
                <span className="font-semibold text-[#4B5563]">{article.category}</span>
                <span aria-hidden="true">·</span>
                <span>{article.publishedAt}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>

              <h1 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.1] tracking-tight text-[#1F2937] text-balance">
                {article.title}
              </h1>

              <p className="mt-3 text-sm text-[#6B7280]">Written by {article.author}</p>

              <div className="mt-8 aspect-[16/9] rounded-[24px] overflow-hidden border border-black/[0.08] bg-[#EAECEF] shadow-[0_8px_24px_rgba(0,0,0,0.05)]">
                <ResilientImage
                  src={article.image}
                  alt={article.imageAlt}
                  fallbackLabel={article.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </SectionReveal>

            <SectionReveal delay={0.08}>
              <div className="mt-10 space-y-8 bg-white border border-black/[0.07] rounded-2xl p-6 sm:p-10 shadow-[0_2px_16px_rgba(0,0,0,0.03)]">
                <p className="text-base sm:text-lg text-[#1F2937] leading-relaxed font-medium">
                  {article.excerpt}
                </p>

                {article.sections.map((section, idx) => (
                  <SectionReveal key={section.heading} delay={idx * 0.04} yOffset={16}>
                    <section className="space-y-3 pt-4 border-t border-black/[0.07]">
                      <h2 className="font-display text-2xl font-semibold text-[#1F2937]">
                        {section.heading}
                      </h2>
                      {section.paragraphs.map((p) => (
                        <p key={p} className="text-base text-[#6B7280] leading-relaxed">
                          {p}
                        </p>
                      ))}
                    </section>
                  </SectionReveal>
                ))}

                <SectionReveal delay={0.06} yOffset={14}>
                  <div className="pt-6 border-t border-black/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-sm text-[#6B7280]">
                      Want personalized guidance for your hair or skin concerns?
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenQuickBooking ? onOpenQuickBooking() : onNavigate('/contact')
                      }
                      className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#1F2937] hover:bg-[#374151] rounded-full shadow-[0_2px_10px_rgba(29,29,31,0.14)] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Book a Consultation
                    </button>
                  </div>
                </SectionReveal>
              </div>
            </SectionReveal>
          </div>
        </article>
      </>
    );
  }

  return (
    <>
      <SEOHead
        title={`Clinical Skin & Hair Journal | SKSage ${CLINIC_INFO.city}`}
        description="Evidence-based educational guides on scalp trichology, melanin-safe lasers, keratin chemistry, and skin barrier care from SKSage specialists."
        canonicalPath="/blog"
      />

      <section className="bg-[#F4F5F7] border-b border-black/[0.06] py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#4B5563] mb-3">
              SAGE Studio &amp; Clinical Journal
            </p>
            <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.08] tracking-tight text-[#1F2937]">
              Hair Restoration &amp; Care Guides
            </h1>
            <p className="mt-3 text-base text-[#6B7280] max-w-2xl leading-relaxed">
              Practical guides from SAGE specialists on breathable Swiss-lace and silk-base hair
              patches, choosing a privacy-first hair replacement studio, and comparing patches with
              transplants.
            </p>
          </SectionReveal>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-[#F4F5F7]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {BLOG_ARTICLES.map((article, idx) => (
            <SectionReveal key={article.slug} delay={(idx % 3) * 0.07}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2, ease: [0.32, 0.72, 0, 1] }}
                className="h-full flex flex-col bg-white border border-black/[0.07] rounded-2xl overflow-hidden shadow-[0_2px_14px_rgba(0,0,0,0.03)]"
              >
                <a
                  href={`/blog/${article.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/blog/${article.slug}`);
                  }}
                  className="block aspect-[4/3] bg-[#EAECEF] overflow-hidden"
                >
                  <ResilientImage
                    src={article.image}
                    alt={article.imageAlt}
                    fallbackLabel={article.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                  />
                </a>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B7280] tabular-nums">
                    <span className="font-semibold text-[#4B5563]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-[#1F2937] leading-snug">
                    <a
                      href={`/blog/${article.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/blog/${article.slug}`);
                      }}
                      className="hover:text-[#4B5563] transition-colors"
                    >
                      {article.title}
                    </a>
                  </h2>
                  <p className="mt-2.5 text-sm text-[#6B7280] leading-relaxed flex-1">
                    {article.excerpt}
                  </p>
                  <div className="mt-5 pt-4 border-t border-black/[0.07] flex items-center justify-between text-xs text-[#6B7280]">
                    <span>{article.publishedAt}</span>
                    <a
                      href={`/blog/${article.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/blog/${article.slug}`);
                      }}
                      className="inline-flex items-center gap-1 font-medium text-[#1F2937] hover:text-[#4B5563] transition-colors"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            </SectionReveal>
          ))}
        </div>
      </section>
    </>
  );
}
