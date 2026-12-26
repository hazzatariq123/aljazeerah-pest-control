import React from 'react';
import { WhatsAppLink } from './ContactButtons';
import { ArrowRight, Check, PhoneCall } from 'lucide-react';
import { PHONE_TEL } from '../content/contact';
import { GALLERY_PATH, GOOGLE_RATING, GOOGLE_REVIEWS_URL, SITE_STATS } from '../content/siteStats';

// Same H1 and key points as the live aljazeerahpestcontrol.ae home page
const HOME_H1 = 'Say Goodbye to Pests – Hire the Best Pest Control Service in Dubai';
const HOME_POINTS = [
  'Certified pest control experts in Dubai',
  'Free site inspection & latest equipment',
  'Affordable, reliable, and registered pest control company',
  'Clear pricing with easy, flexible payment plans',
  'Thousands of satisfied customers across the UAE',
  'No middleman – Talk directly with In-house professionals',
];

interface HeroSectionProps {
  onQuickQuoteSubmit?: (pestName: string, zip: string, date: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = () => {
  return (
    <section
      id="home"
      className="relative w-full min-h-[max(600px,100svh)] sm:min-h-[600px] lg:min-h-[680px] flex flex-col justify-end overflow-hidden bg-[#07251B] pt-24 pb-24 sm:pt-20 sm:pb-12 lg:pb-14"
    >
      {/* Background Photo Layer */}
      <img
        src="/assets/hero-technicians.webp"
        srcSet="/assets/hero-technicians-480.webp 480w, /assets/hero-technicians-800.webp 800w, /assets/hero-technicians-1280.webp 1280w, /assets/hero-technicians.webp 1920w"
        sizes="(max-width: 767px) 170vw, 100vw"
        width={1920}
        height={800}
        alt="Al Jazeerah pest control specialists inspecting a residential property in Dubai"
        referrerPolicy="no-referrer"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-[78%_50%] sm:object-center select-none pointer-events-none"
      />

      {/* Subtle Top & Bottom Atmospheric Scrims for Contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#062118] via-[#062118]/70 via-45% to-[#062118]/50 sm:from-[#062118]/90 sm:via-transparent sm:via-50% sm:to-[#062118]/55 pointer-events-none"
      />

      {/* Foreground Content */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-10 lg:px-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-10">
          {/* Bottom-Left: live H1 (sized to stay on 2 lines on desktop) + live key points */}
          <div className="flex-1 min-w-0">
            <h1 className="font-display font-bold text-white tracking-[-0.015em] leading-[1.08] text-[clamp(1.85rem,7.6vw,2.4rem)] sm:text-[clamp(1.6rem,calc((min(100vw,1440px)-128px)*0.0528),3.6rem)] lg:text-[clamp(1.6rem,calc((min(100vw,1440px)-420px)*0.0528),3.6rem)] mb-5 sm:mb-6 text-balance [text-shadow:0_2px_24px_rgba(0,0,0,0.45)]">
              {HOME_H1}
            </h1>
            {/* Each point stays on ONE line: font scales with the space available */}
            <ul className="grid grid-cols-1 gap-x-6 gap-y-2 sm:gap-y-2.5">
              {HOME_POINTS.map((p) => (
                <li key={p} className="flex items-center gap-2.5 sm:whitespace-nowrap text-white/95 leading-snug text-[length:clamp(12px,calc((100vw-66px)/27.5),15px)] sm:text-[15px]">
                  <span className="w-[18px] h-[18px] rounded-full bg-[#B4F042] text-[#07251B] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" strokeWidth={3} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-5 sm:mt-6 grid grid-cols-2 sm:flex gap-3">
              <a
                href={`tel:${PHONE_TEL}`}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 sm:px-6 rounded-full bg-white hover:bg-[#EAF3EC] text-[#07251B] text-sm font-bold whitespace-nowrap transition-colors active:scale-95"
              >
                <PhoneCall className="w-4 h-4" aria-hidden="true" />
                Call Now
              </a>
              <WhatsAppLink topic="Pest control in Dubai" className="min-h-[48px] px-4 sm:px-6 text-sm" />
            </div>
          </div>

          {/* Bottom-Right proof block (figures from content/siteStats) & Action */}
          <div className="flex flex-col items-stretch sm:items-start gap-3.5 shrink-0 lg:min-w-[260px] sm:w-fit sm:rounded-2xl sm:bg-[#062118]/80 sm:p-5">
            <div>
            <div className="flex items-center gap-4">
            <div className="font-display font-bold text-[clamp(2.5rem,4.5vw,4rem)] leading-none text-[#B4F042] tabular-nums">
              {SITE_STATS[0].n}
            </div>

              {/* Technicians -> gallery of real jobs */}
              <a
                href={GALLERY_PATH}
                aria-label="Our technicians at work: photo and video gallery"
                className="shrink-0 rounded-full transition-transform hover:scale-105"
              >
                <img
                  src="/assets/cta-avatars-440.webp"
                  width={440}
                  height={149}
                  alt=""
                  aria-hidden="true"
                  decoding="async"
                  className="h-9 w-auto select-none"
                />
              </a>
            </div>
              {/* Full-width lines under the number, so they never wrap beside the photos */}
              <span className="mt-3 flex flex-col gap-1 text-[13px] font-medium text-white/90 leading-snug whitespace-nowrap">
                <span>
                  Projects Completed ·{' '}
                  <a
                    href={GOOGLE_REVIEWS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-dotted underline-offset-4 hover:text-[#B4F042]"
                  >
                    {GOOGLE_RATING}★ Google
                  </a>
                </span>
                <a href={GALLERY_PATH} className="text-[#B4F042] hover:underline underline-offset-4">
                  {SITE_STATS[2].n} Technicians · See our work →
                </a>
              </span>
            </div>

            <a
              href="#services"
              className="mt-1 inline-flex w-full sm:w-auto items-center justify-center gap-2.5 min-h-[52px] sm:min-h-[44px] px-6 py-3 sm:px-5 sm:py-2.5 rounded-full bg-[#B4F042] hover:bg-[#A3E130] text-[#07251B] text-xs font-bold tracking-wide transition-colors active:scale-95 whitespace-nowrap shrink-0"
            >
              Explore Services
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
