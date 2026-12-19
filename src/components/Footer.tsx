import { useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { SERVICE_PILLARS } from '../data/servicesCatalog';
import { BRAND_IDENTITY } from '../data/skSageCollections';
import BrandWordmark from './BrandWordmark';
import ClinicLocationsMap from './ClinicLocationsMap';
import SectionReveal from './SectionReveal';

interface FooterProps {
  onNavigate: (path: string) => void;
  onOpenQuickBooking?: () => void;
}

export default function Footer({ onNavigate, onOpenQuickBooking }: FooterProps) {
  const [footerBranch, setFooterBranch] = useState<string>(CLINIC_INFO.branchDetails[0].name);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const activeBranchInfo =
    CLINIC_INFO.branchDetails.find((b) => b.name === footerBranch) ||
    CLINIC_INFO.branchDetails[0];

  return (
    <footer className="bg-[#F6F6F8] border-t border-[#F1D4DF]/80 text-[#2F3136]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10 pt-14 pb-28 sm:pt-18 sm:pb-24 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-9 sm:gap-10 lg:gap-12 items-start">
          {/* Brand Summary + Houses & 6 Clinical Collections Navigation */}
          <SectionReveal className="md:col-span-5 lg:col-span-4 space-y-7" yOffset={16}>
            <div>
              <a
                href="/"
                onClick={(e) => handleLink(e, '/')}
                aria-label="SK Sage Home"
                className="inline-flex items-center py-1"
              >
                <BrandWordmark size="lg" tone="dark" />
              </a>
              <p className="mt-2 font-display italic text-base text-[#7A4F60]">
                {BRAND_IDENTITY.tagline}
              </p>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#5D6068] max-w-sm">
                {BRAND_IDENTITY.heritage} · {CLINIC_INFO.clientsCount} clients across SK Sage Hair
                Studio &amp; SK Sage Skin &amp; Hair Clinic.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2.5 text-xs font-medium text-[#2F3136]">
                <a
                  href={CLINIC_INFO.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3 py-1.5 rounded-full bg-white border border-[#E6E7EB] hover:border-[#F1D4DF] hover:bg-[#FCF6F8] text-[#2F3136] transition-colors"
                >
                  Instagram
                </a>
                <a
                  href={CLINIC_INFO.facebookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3 py-1.5 rounded-full bg-white border border-[#E6E7EB] hover:border-[#F1D4DF] hover:bg-[#FCF6F8] text-[#2F3136] transition-colors"
                >
                  Facebook
                </a>
                <a
                  href={CLINIC_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3 py-1.5 rounded-full bg-white border border-[#E6E7EB] hover:border-[#F1D4DF] hover:bg-[#FCF6F8] text-[#2F3136] transition-colors"
                >
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-5 gap-y-5">
              <div>
                <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7A4F60] mb-2.5">
                  Houses &amp; Pages
                </h2>
                <ul className="space-y-1 text-xs sm:text-sm">
                  <li>
                    <a
                      href="/"
                      onClick={(e) => handleLink(e, '/')}
                      className="inline-flex items-center min-h-[30px] text-[#2F3136] hover:text-[#7A4F60] transition-colors"
                    >
                      Home
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hair-studio"
                      onClick={(e) => handleLink(e, '/hair-studio')}
                      className="inline-flex items-center min-h-[30px] text-[#2F3136] hover:text-[#7A4F60] transition-colors"
                    >
                      Hair Studio
                    </a>
                  </li>
                  <li>
                    <a
                      href="/skin-clinic"
                      onClick={(e) => handleLink(e, '/skin-clinic')}
                      className="inline-flex items-center min-h-[30px] text-[#2F3136] hover:text-[#7A4F60] transition-colors"
                    >
                      Skin &amp; Hair Clinic
                    </a>
                  </li>
                  <li>
                    <a
                      href="/about"
                      onClick={(e) => handleLink(e, '/about')}
                      className="inline-flex items-center min-h-[30px] text-[#2F3136] hover:text-[#7A4F60] transition-colors"
                    >
                      About SK Sage
                    </a>
                  </li>
                  <li>
                    <a
                      href="/offers"
                      onClick={(e) => handleLink(e, '/offers')}
                      className="inline-flex items-center min-h-[30px] text-[#2F3136] hover:text-[#7A4F60] transition-colors"
                    >
                      More Details
                    </a>
                  </li>
                  <li>
                    <a
                      href="/blog"
                      onClick={(e) => handleLink(e, '/blog')}
                      className="inline-flex items-center min-h-[30px] text-[#2F3136] hover:text-[#7A4F60] transition-colors"
                    >
                      Clinical Journal
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7A4F60] mb-2.5">
                  Our Services
                </h2>
                <ul className="space-y-1 text-xs sm:text-sm">
                  {SERVICE_PILLARS.map((pillar) => (
                    <li key={pillar.slug}>
                      <a
                        href={pillar.path}
                        onClick={(e) => handleLink(e, pillar.path)}
                        className="inline-flex items-center min-h-[30px] text-[#2F3136] hover:text-[#7A4F60] transition-colors"
                      >
                        {pillar.title}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href="/treatments"
                      onClick={(e) => handleLink(e, '/treatments')}
                      className="inline-flex items-center min-h-[30px] text-[#5D6068] hover:text-[#2F3136] transition-colors"
                    >
                      Full Service Menu
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs sm:text-sm">
              <a
                href="/contact"
                onClick={(e) => handleLink(e, '/contact')}
                className="inline-flex items-center min-h-[34px] font-semibold text-[#2F3136] hover:text-[#7A4F60] transition-colors"
              >
                {BRAND_IDENTITY.ctaPrimary}
              </a>
              {onOpenQuickBooking && (
                <>
                  <span aria-hidden="true" className="text-[#C7B8BF]">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={onOpenQuickBooking}
                    className="inline-flex items-center min-h-[34px] text-xs font-semibold text-[#7A4F60] hover:text-[#2F3136] transition-colors cursor-pointer"
                  >
                    {BRAND_IDENTITY.ctaSubmit}
                  </button>
                </>
              )}
            </div>
          </SectionReveal>

          {/* Contact Us */}
          <SectionReveal className="md:col-span-7 lg:col-span-3" delay={0.07} yOffset={16}>
            <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7A4F60] mb-3.5">
              Concierge &amp; Locations
            </h2>
            <address className="not-italic text-sm leading-relaxed text-[#5D6068] space-y-3.5">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#7A4F60] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#2F3136]">
                    SK Sage — {activeBranchInfo.name}
                  </p>
                  <p className="text-xs sm:text-sm text-[#5D6068] mt-0.5">
                    {activeBranchInfo.address}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#7A4F60] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="text-sm text-[#2F3136] hover:text-[#7A4F60] transition-colors break-all"
                >
                  {CLINIC_INFO.email}
                </a>
              </div>

              <div className="flex items-center gap-2.5 tabular-nums">
                <Phone className="w-4 h-4 text-[#7A4F60] shrink-0" aria-hidden="true" />
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="text-sm text-[#2F3136] hover:text-[#7A4F60] transition-colors"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </div>

              <p className="pt-1 text-xs text-[#757882]">
                {CLINIC_INFO.hours}
                <br />
                {CLINIC_INFO.sundayHours}
              </p>
            </address>
          </SectionReveal>

          {/* Interactive All-Branches Google Map Widget */}
          <SectionReveal className="md:col-span-12 lg:col-span-5" delay={0.12} yOffset={16}>
            <ClinicLocationsMap
              selectedBranch={footerBranch}
              onSelectBranch={setFooterBranch}
              heightClassName="h-[260px] sm:h-[280px]"
              showBranchBar={true}
            />
          </SectionReveal>
        </div>

        <SectionReveal delay={0.18} yOffset={12}>
          <div className="mt-12 pt-7 border-t border-[#E6E6EA] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#757882]">
            <p>
              © {new Date().getFullYear()} {BRAND_IDENTITY.name} — {BRAND_IDENTITY.tagline} All
              rights reserved.
            </p>
            <p>{CLINIC_INFO.branchesLine}</p>
          </div>
        </SectionReveal>
      </div>
    </footer>
  );
}
