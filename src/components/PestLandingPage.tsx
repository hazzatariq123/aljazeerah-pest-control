import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock,
  Droplets,
  Eye,
  Home,
  Layers,
  Lock,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Sun,
  Thermometer,
  Trash2,
  Utensils,
  Wind,
} from 'lucide-react';
import {
  PEST_LANDING_PAGES,
  PestLandingConfig,
  TipIconKey,
} from '../data/pestPagesData';
import { CLEANING_LANDING_PAGES } from '../data/cleaningPagesData';
import type { ServicePageId } from '../data/insectraData';

const ALL_SERVICE_PAGES: Record<ServicePageId, PestLandingConfig> = {
  ...PEST_LANDING_PAGES,
  ...CLEANING_LANDING_PAGES,
};

interface PestLandingPageProps {
  pageId: ServicePageId;
  onBackHome: () => void;
  onSelectPestPage: (pageId: ServicePageId) => void;
  onOpenQuote: (serviceTitle?: string) => void;
}

const TipIcon: React.FC<{ iconKey: TipIconKey }> = ({ iconKey }) => {
  switch (iconKey) {
    case 'utensils':
      return <Utensils className="w-5 h-5" />;
    case 'droplets':
      return <Droplets className="w-5 h-5" />;
    case 'shield':
      return <ShieldCheck className="w-5 h-5" />;
    case 'sparkles':
      return <Sparkles className="w-5 h-5" />;
    case 'trash':
      return <Trash2 className="w-5 h-5" />;
    case 'thermometer':
      return <Thermometer className="w-5 h-5" />;
    case 'wind':
      return <Wind className="w-5 h-5" />;
    case 'lock':
      return <Lock className="w-5 h-5" />;
    case 'eye':
      return <Eye className="w-5 h-5" />;
    case 'sun':
      return <Sun className="w-5 h-5" />;
    case 'layers':
      return <Layers className="w-5 h-5" />;
    case 'home':
    default:
      return <Home className="w-5 h-5" />;
  }
};

const ALL_PEST_PAGES = Object.values(PEST_LANDING_PAGES);
const ALL_CLEANING_PAGES = Object.values(CLEANING_LANDING_PAGES);

export const PestLandingPage: React.FC<PestLandingPageProps> = ({
  pageId,
  onBackHome,
  onSelectPestPage,
  onOpenQuote,
}) => {
  const page = ALL_SERVICE_PAGES[pageId] || ALL_SERVICE_PAGES['cockroach-pest-control'];
  const [openFaqId, setOpenFaqId] = useState<string>(page.faqs[0]?.id ?? '');
  const isCleaning = page.categoryGroup === 'cleaning';
  const relatedPages = isCleaning ? ALL_CLEANING_PAGES : ALL_PEST_PAGES;

  useEffect(() => {
    setOpenFaqId(page.faqs[0]?.id ?? '');
  }, [page]);

  return (
    <div className="w-full bg-white pest-page">
      {/* 1. Hero Banner (Cockroach Standard) */}
      <section className="relative w-full min-h-[520px] sm:min-h-[600px] lg:min-h-[680px] flex flex-col justify-end overflow-hidden bg-[#04281A]">
        <img
          src={page.heroImage}
          srcSet={`${page.heroImage.replace('.webp', '-480.webp')} 480w, ${page.heroImage.replace('.webp', '-800.webp')} 800w, ${page.heroImage.replace('.webp', '-1280.webp')} 1280w, ${page.heroImage} 1920w`}
          sizes="(max-width: 767px) 170vw, 100vw"
          width={1920}
          height={1080}
          alt={page.heroAlt}
          referrerPolicy="no-referrer"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#031F14] via-[#04281A]/60 to-[#04281A]/75"
        />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16 pt-20 sm:pt-28 pb-8 sm:pb-16">
          {/* Breadcrumb & Back to Home */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 sm:mb-8">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-medium text-white transition-colors active:scale-95 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#C4F44E]" />
              <span>Back to Home</span>
            </button>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C4F44E]/15 border border-[#C4F44E]/40 text-xs font-medium text-[#C4F44E]">
              <Clock className="w-3.5 h-3.5" />
              <span>{page.heroBadge}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <h1 className="font-display font-bold uppercase tracking-[-0.02em] leading-[0.94] text-white text-[clamp(2.8rem,6.8vw,6.2rem)]">
                <span className="inline-flex items-start gap-2 sm:gap-4">
                  <span>{page.heroTopWord}</span>
                  <svg
                    viewBox="0 0 28 24"
                    fill="none"
                    className="w-6 h-5 sm:w-8 sm:h-7 mt-2 sm:mt-4 shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M14 23L0.5 1.5H27.5L14 23Z" fill="#B4F042" />
                  </svg>
                </span>
                <span className="block">{page.heroBottomWord}</span>
              </h1>

              <p className="mt-5 max-w-2xl text-sm sm:text-base text-white/90 leading-relaxed font-normal">
                {page.heroDescription}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenQuote(page.bookingServiceTitle)}
                  className="inline-flex items-center gap-3.5 min-h-[46px] pl-6 pr-2 py-2 rounded-full bg-[#C4F44E] hover:bg-[#B4F042] text-[#05412D] text-sm font-semibold transition-colors active:scale-95 cursor-pointer"
                >
                  <span>{page.heroPrimaryCta || 'Book Free Inspection'}</span>
                  <span className="w-9 h-9 rounded-full bg-[#05412D] text-white flex items-center justify-center">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </button>

                <a
                  href="#pest-methods"
                  className="inline-flex items-center min-h-[46px] px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-sm font-medium text-white transition-colors active:scale-95"
                >
                  {page.heroSecondaryCta || 'View Treatment Methods'}
                </a>
              </div>
            </div>

            {/* Right Proof Block */}
            <div className="lg:col-span-4 lg:flex lg:flex-col lg:items-end lg:text-right">
              <div className="inline-flex flex-col items-start lg:items-end bg-[#07251B]/80 backdrop-blur-md border border-white/15 rounded-2xl p-5 sm:p-6 max-w-xs w-full">
                <div className="flex items-center gap-4 mb-3">
                  {page.badgeImage ? (
                    <img
                      src={page.badgeImage}
                      alt={`Protected against ${page.breadcrumbName}`}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className="w-16 h-auto object-contain bg-white rounded-full p-1"
                    />
                  ) : (
                    <span className="w-14 h-14 rounded-full bg-[#C4F44E] text-[#05412D] flex items-center justify-center shrink-0">
                      <Sparkles className="w-7 h-7" />
                    </span>
                  )}
                  <div className="text-left">
                    <div className="font-display font-bold text-4xl leading-none text-[#B4F042] tabular-nums">
                      {page.statValue}
                    </div>
                    <div className="text-xs text-white/85 mt-1">{page.statLabel}</div>
                  </div>
                </div>
                <p className="text-xs text-white/75 text-left leading-relaxed">{page.statNote}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Approved By Trust Strip */}
      <section
        aria-label="Municipality approvals"
        className="w-full py-8 sm:py-12 bg-[#F5F7F2] border-b border-[#E6EBE5]"
      >
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8">
            <h2 className="font-display font-semibold text-lg sm:text-2xl text-[#222B26] shrink-0">
              Approved By
            </h2>
            <div className="grid grid-cols-3 items-center justify-items-center gap-4 sm:gap-8 lg:gap-14 w-full max-w-4xl">
              <img
                src="/assets/logo-dubai.webp"
                alt="Dubai Municipality Approved"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                className="h-10 sm:h-14 w-auto object-contain"
              />
              <img
                src="/assets/logo-sharjah.webp"
                alt="Sharjah City Municipality Approved"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                className="h-11 sm:h-16 w-auto object-contain"
              />
              <img
                src="/assets/logo-npma.webp"
                alt="NPMA National Pest Management Association"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                className="h-10 sm:h-14 w-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Full-Width Service Overview & Guarantees */}
      <section className="w-full bg-[#F5F6F4] py-12 sm:py-22 relative overflow-x-clip border-b border-[#E5EAE5] app-cv-section">
        {!isCleaning && (
          <img
            src="/assets/corner-bug.webp"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            className="hidden sm:block absolute bottom-2 left-8 w-24 h-auto pointer-events-none select-none opacity-90"
          />
        )}

        <div className="relative z-10 w-full px-5 sm:px-10 lg:px-16 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-[520px] rounded-[24px] overflow-hidden border border-[#DCE4DC] bg-white shadow-sm">
                <img
                  src={page.showcaseImage}
                  alt={page.showcaseAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-[4/3] object-cover block"
                />
                <div className="p-5 sm:p-6 bg-white flex items-center justify-between gap-4 border-t border-[#E6EBE6]">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#1F6A47]">
                      {page.guaranteeEyebrow}
                    </p>
                    <p className="font-display font-medium text-base sm:text-lg text-[#0B3B2B] mt-0.5">
                      {page.guaranteeSubheading}
                    </p>
                  </div>
                  {page.badgeImage ? (
                    <img
                      src={page.badgeImage}
                      alt={`Protected against ${page.breadcrumbName}`}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className="w-14 sm:w-16 h-auto shrink-0"
                    />
                  ) : (
                    <span className="w-14 h-14 rounded-full bg-[#C4F44E] text-[#05412D] flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-7 h-7" />
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#E5EAE5] shadow-xs text-xs font-medium text-[#14201A] mb-5">
                <span className="w-2 h-2 rounded-full bg-[#B4F042]" aria-hidden="true" />
                <span>{page.whyPill}</span>
              </div>

              <h2 className="font-display font-medium text-[clamp(1.75rem,3vw,2.55rem)] leading-[1.15] tracking-tight text-[#0B3B2B] mb-4 text-balance">
                {page.whyHeading}
              </h2>

              <p className="text-sm sm:text-[15.5px] text-[#4E5D55] leading-relaxed mb-6">
                {page.whyDescription}
              </p>

              <h3 className="font-display font-semibold text-lg sm:text-[20px] text-[#0B3B2B] mb-4">
                {page.highlightsHeading || `Why Choose ${page.breadcrumbName} Service:`}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
                {page.highlights.map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-3 p-4 rounded-xl bg-white border border-[#E4EAE4]"
                  >
                    <span className="w-6 h-6 rounded-full bg-[#C4F44E] text-[#05412D] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                    </span>
                    <span className="text-[13.5px] text-[#22322A] leading-snug">{point}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => onOpenQuote(page.bookingServiceTitle)}
                  className="inline-flex items-center gap-3.5 pl-6 pr-2 py-2 rounded-full bg-[#C4F44E] hover:bg-[#B4F042] text-[#05412D] text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>
                    {page.primaryCtaText || `Schedule Free ${page.breadcrumbName} Inspection`}
                  </span>
                  <span className="w-9 h-9 rounded-full bg-[#05412D] text-white flex items-center justify-center">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </button>

                <a
                  href="tel:+971557207420"
                  className="inline-flex items-center gap-3 text-left group"
                >
                  <span className="w-11 h-11 rounded-full bg-[#0B3B2B] text-white flex items-center justify-center shrink-0 group-hover:bg-[#14523E] transition-colors">
                    <PhoneCall className="w-4 h-4" />
                  </span>
                  <span>
                    <span className="text-xs text-[#5A6A62] block">24/7 Emergency Dispatch:</span>
                    <span className="font-display font-semibold text-base text-[#0B3B2B] tabular-nums group-hover:underline">
                      +971 55 720 7420
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 4-Step Targeted Treatment Methods */}
      <section id="pest-methods" className="w-full bg-white py-16 sm:py-22 border-b border-[#E6EBE6]">
        <div className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F5F7F4] border border-[#E5EAE5] text-xs font-medium text-[#14201A] mb-5">
              <span className="w-2 h-2 rounded-full bg-[#B4F042]" aria-hidden="true" />
              <span>{page.protocolPill}</span>
            </div>
            <h2 className="font-display font-medium text-[clamp(2rem,3.6vw,3rem)] leading-[1.14] tracking-tight text-[#0B3B2B]">
              {page.protocolHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {page.treatmentMethods.map((method) => (
              <div
                key={method.number}
                className="rounded-[20px] bg-[#F3F4F3] p-7 flex flex-col justify-between border border-[#E6EBE6]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-7">
                    <span className="w-12 h-12 rounded-full bg-[#093827] text-white font-display font-medium text-base flex items-center justify-center shrink-0">
                      {method.number}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white border border-[#DCE3DC] text-[11px] font-medium text-[#1F6A47]">
                      {method.tag}
                    </span>
                  </div>
                  <h3 className="font-display font-medium text-[20px] text-[#0B3B2B] mb-2.5">
                    {method.title}
                  </h3>
                  <p className="text-[13.5px] leading-[1.6] text-[#4E5D55]">{method.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Species / Infestation Variants We Eliminate */}
      <section className="w-full bg-[#F5F6F4] py-16 sm:py-22 border-b border-[#E5EAE5]">
        <div className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#E5EAE5] text-xs font-medium text-[#14201A] mb-4">
                <span className="w-2 h-2 rounded-full bg-[#B4F042]" aria-hidden="true" />
                <span>{page.speciesPill || 'Targeted Identification'}</span>
              </div>
              <h2 className="font-display font-medium text-[clamp(1.9rem,3.4vw,2.85rem)] leading-[1.14] tracking-tight text-[#0B3B2B]">
                {page.speciesHeading}
              </h2>
            </div>
            <p className="text-sm text-[#4E5D55] max-w-md">{page.speciesSubheading}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {page.species.map((species) => (
              <div
                key={species.name}
                className="rounded-[20px] bg-white border border-[#E3E9E3] p-6 flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-display font-medium text-xl text-[#0B3B2B]">
                    {species.name}
                  </h3>
                  <p className="text-xs italic text-[#1F6A47] mt-0.5 mb-4">{species.latin}</p>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5A6A62] mb-1">
                    {page.speciesRightLabel || 'Common Hiding Zones'}
                  </p>
                  <p className="text-[13px] text-[#3F4E46] leading-relaxed mb-3">
                    {species.habitat}
                  </p>
                  <p className="text-[13px] text-[#4E5D55] leading-relaxed">{species.risk}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#EBF0EB] flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#0B3B2B]">{species.protocol}</span>
                  <button
                    type="button"
                    onClick={() => onOpenQuote(page.bookingServiceTitle)}
                    aria-label={`Book service for ${species.name}`}
                    className="w-8 h-8 rounded-full bg-[#C4F44E] hover:bg-[#B4F042] text-[#05412D] flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. 6 Proven Tips to Keep Your Home Safe */}
      <section className="w-full bg-white py-16 sm:py-22 border-b border-[#E6EBE6]">
        <div className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F5F7F4] border border-[#E5EAE5] text-xs font-medium text-[#14201A] mb-5">
              <span className="w-2 h-2 rounded-full bg-[#B4F042]" aria-hidden="true" />
              <span>{page.tipsPill || 'Prevention Checklist'}</span>
            </div>
            <h2 className="font-display font-medium text-[clamp(1.9rem,3.5vw,2.9rem)] leading-[1.14] tracking-tight text-[#0B3B2B] mb-4">
              {page.tipsHeading}
            </h2>
            <p className="text-sm sm:text-[15px] text-[#4E5D55] leading-relaxed">
              {page.tipsSubheading}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {page.preventionTips.map((tip) => (
              <div
                key={tip.step}
                className="rounded-[18px] bg-[#F5F6F4] border border-[#E4EAE4] p-7 flex flex-col"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-full bg-white border border-[#DCE4DC] flex items-center justify-center text-[#0B3B2B]">
                    <TipIcon iconKey={tip.iconKey} />
                  </div>
                  <span className="font-display font-semibold text-sm text-[#1F6A47] tabular-nums">
                    Tip {tip.step}
                  </span>
                </div>
                <h3 className="font-display font-medium text-[19px] text-[#0B3B2B] mb-2">
                  {tip.title}
                </h3>
                <p className="text-[13.5px] leading-[1.6] text-[#4E5D55]">{tip.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Emergency Callout Banner, Quick Service Switcher & FAQs */}
      <section className="w-full bg-[#F5F6F4] py-16 sm:py-22">
        <div className="w-full max-w-[1200px] mx-auto px-6 sm:px-10">
          {/* Dark Emerald Emergency CTA Card */}
          <div className="rounded-[24px] bg-[#05412D] text-white p-8 sm:p-12 lg:p-14 mb-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 relative overflow-hidden">
            {!isCleaning && (
              <img
                src="/assets/corner-sprayer.webp"
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="hidden lg:block absolute right-6 bottom-0 w-24 h-auto opacity-25 pointer-events-none select-none"
              />
            )}
            <div className="max-w-2xl relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-white mb-4">
                <span className="w-2 h-2 rounded-full bg-[#C4F44E]" aria-hidden="true" />
                <span>{page.emergencyBadge}</span>
              </div>
              <h2 className="font-display font-medium text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] mb-3">
                {page.emergencyHeading}
              </h2>
              <p className="text-sm text-white/80 leading-relaxed">{page.emergencyDescription}</p>
            </div>

            <div className="flex flex-wrap items-center gap-4 relative z-10 shrink-0">
              <button
                type="button"
                onClick={() => onOpenQuote(page.bookingServiceTitle)}
                className="inline-flex items-center gap-3.5 pl-6 pr-2 py-2 rounded-full bg-[#C4F44E] hover:bg-[#B4F042] text-[#05412D] text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Get Free Quote</span>
                <span className="w-9 h-9 rounded-full bg-[#05412D] text-white flex items-center justify-center">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </button>
            </div>
          </div>

          {/* Interactive FAQ Accordion */}
          <div className="max-w-3xl mx-auto mb-16">
            <div className="text-center mb-10">
              <h2 className="font-display font-medium text-[clamp(1.75rem,3vw,2.4rem)] text-[#0B3B2B]">
                {page.faqHeading}
              </h2>
            </div>

            <div className="space-y-3.5">
              {page.faqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="rounded-2xl bg-white border border-[#E2E8E2] overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-display font-medium text-base sm:text-[17px] text-[#0B3B2B]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#1F6A47] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 pt-0 text-sm text-[#4E5D55] leading-relaxed border-t border-[#F0F4F0]">
                        <p className="pt-4">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* All Services Directory Strip */}
          <div className="rounded-2xl bg-white border border-[#E2E8E2] p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div>
                <h3 className="font-display font-medium text-xl text-[#0B3B2B]">
                  {isCleaning ? 'All Cleaning Services' : 'All Pest Control Services'}
                </h3>
                <p className="text-xs text-[#5A6A62] mt-0.5">
                  {isCleaning
                    ? 'Explore dedicated cleaning & hygiene service pages across the UAE'
                    : 'Explore dedicated treatment pages for every pest we handle across the UAE'}
                </p>
              </div>
              <div className="flex items-center gap-5 self-start sm:self-center">
                <button
                  type="button"
                  onClick={() =>
                    onSelectPestPage(isCleaning ? 'cockroach-pest-control' : 'cleaning')
                  }
                  className="text-xs font-semibold text-[#0B3B2B] hover:underline cursor-pointer"
                >
                  {isCleaning ? 'View Pest Control Pages →' : 'View Cleaning Pages →'}
                </button>
                <button
                  type="button"
                  onClick={onBackHome}
                  className="text-xs font-semibold text-[#1F6A47] hover:underline cursor-pointer"
                >
                  Return to Home Page &rarr;
                </button>
              </div>
            </div>

            <div className="flex sm:flex-wrap overflow-x-auto no-scrollbar gap-2.5 pb-1 sm:pb-0 -mx-1 px-1 sm:mx-0 sm:px-0">
              {relatedPages.map((item) => {
                const isCurrent = item.id === page.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectPestPage(item.id as ServicePageId)}
                    className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 active:scale-95 cursor-pointer ${
                      isCurrent
                        ? 'bg-[#05412D] text-[#C4F44E]'
                        : 'bg-[#F5F6F4] hover:bg-[#C4F44E] text-[#0B3B2B]'
                    }`}
                  >
                    {item.navLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
