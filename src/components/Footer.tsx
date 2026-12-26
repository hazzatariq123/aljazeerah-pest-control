import React from 'react';
import { SOCIAL_LINKS } from '../content/siteStats';
import { OFFICES } from '../content/offices';
import { waHref } from '../content/contact';
import { ArrowUpRight } from 'lucide-react';

import type { ServicePageId } from '../data/insectraData';

interface FooterProps {
  onOpenQuote: (serviceTitle?: string) => void;
  onNavigateHomeSection?: (anchorId: string) => void;
  onOpenPestPage?: (pageId: ServicePageId) => void;
}

const SOCIAL_ICONS: Record<string, string> = {
  Facebook: 'M13.5 9H16V6h-2.5C11.57 6 10 7.57 10 9.5V11H8v3h2v7h3v-7h2.5l.5-3H13v-1.5c0-.28.22-.5.5-.5Z',
  Instagram:
    'M12 7.3A4.7 4.7 0 1 0 16.7 12 4.7 4.7 0 0 0 12 7.3Zm0 7.75A3.05 3.05 0 1 1 15.05 12 3.05 3.05 0 0 1 12 15.05Zm4.9-8.9a1.1 1.1 0 1 0 1.1 1.1 1.1 1.1 0 0 0-1.1-1.1ZM21.94 7.1a5.4 5.4 0 0 0-1.48-3.56A5.43 5.43 0 0 0 16.9 2.06C15.5 2 8.5 2 7.1 2.06a5.42 5.42 0 0 0-3.56 1.47A5.42 5.42 0 0 0 2.06 7.1C2 8.5 2 15.5 2.06 16.9a5.4 5.4 0 0 0 1.48 3.56 5.44 5.44 0 0 0 3.56 1.48c1.4.08 8.4.08 9.8 0a5.4 5.4 0 0 0 3.56-1.48 5.42 5.42 0 0 0 1.48-3.56c.08-1.4.08-8.4 0-9.8Zm-1.9 11.3a3.3 3.3 0 0 1-1.87 1.86c-1.3.52-4.37.4-5.8.4s-4.5.11-5.8-.4a3.3 3.3 0 0 1-1.86-1.86c-.52-1.3-.4-4.38-.4-5.8s-.12-4.5.4-5.8A3.3 3.3 0 0 1 6.37 3.94c1.3-.52 4.38-.4 5.8-.4s4.5-.12 5.8.4a3.3 3.3 0 0 1 1.86 1.86c.52 1.3.4 4.38.4 5.8s.12 4.5-.4 5.8Z',
  TikTok:
    'M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-2.59-2.59c.27 0 .53.04.77.11V9.77a5.7 5.7 0 0 0-.77-.05 5.69 5.69 0 1 0 5.69 5.69V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.28 4.28 0 0 1-3.25-1.48Z',
};

const COMPANY_LINKS = [
  { label: 'About Us', href: '/about/', anchor: 'about' },
  { label: 'Our Blog', href: '/blog/', anchor: 'news' },
  { label: 'Gallery', href: '/gallery/', anchor: '' },
  { label: 'Residential', href: '/residential-pest-control/', anchor: '' },
  { label: 'Commercial', href: '/commercial-pest-control/', anchor: '' },
  { label: 'Contact Us', href: '/contact/', anchor: 'quote' },
];

const AREA_LINKS = [
  { label: 'Sharjah', href: '/pest-control-sharjah/' },
  { label: 'Ajman', href: '/pest-control-ajman/' },
  { label: 'Abu Dhabi', href: '/pest-control-abu-dhabi/' },
];

const SERVICE_LINKS: { label: string; pageId: ServicePageId; bookingTitle: string }[] = [
  { label: 'Cockroach Removal', pageId: 'cockroach-pest-control', bookingTitle: 'Cockroach Pest Control' },
  { label: 'Termite Control', pageId: 'termite-control', bookingTitle: 'Termite Control' },
  { label: 'Bed Bug Treatment', pageId: 'bed-bug-pest-control', bookingTitle: 'Bed Bug Treatment' },
  { label: 'Villa Cleaning', pageId: 'villa-cleaning', bookingTitle: 'Villa Cleaning Service' },
  { label: 'Water Tank Cleaning', pageId: 'water-tank-cleaning', bookingTitle: 'Water Tank Cleaning Service' },
  { label: 'Elevator Cleaning', pageId: 'elevator-cleaning', bookingTitle: 'Elevator Cleaning Service' },
];

export const Footer: React.FC<FooterProps> = ({
  onOpenQuote,
  onNavigateHomeSection,
  onOpenPestPage,
}) => {

  return (
    <div className="w-full bg-[#F5F6F4] app-cv-section">
      <footer className="w-full bg-[#04402D] rounded-t-[28px] pt-14 sm:pt-20 pb-52 lg:pb-40 relative overflow-hidden text-white">
        {/* Subtle Botanical Foliage Texture Layer */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none select-none opacity-45"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <pattern id="insectra-footer-leaf-pattern" width="180" height="180" patternUnits="userSpaceOnUse">
              <path d="M18 42C36 16 68 12 82 28C64 52 36 58 18 42Z" fill="#074B34" />
              <path d="M108 18C128 6 154 16 160 38C140 50 116 42 108 18Z" fill="#074B34" />
              <path d="M56 106C78 82 112 84 126 104C102 128 72 126 56 106Z" fill="#074B34" />
              <path d="M10 132C24 106 44 98 54 114C42 138 22 146 10 132Z" fill="#074B34" />
              <path d="M132 128C152 104 172 106 178 126C160 148 140 146 132 128Z" fill="#074B34" />
              <path d="M74 48C86 38 102 42 106 56C92 66 78 60 74 48Z" fill="#033625" />
              <path d="M14 78C28 66 46 68 52 82C38 92 20 88 14 78Z" fill="#033625" />
              <path d="M128 68C146 58 164 64 168 80C150 90 134 82 128 68Z" fill="#033625" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#insectra-footer-leaf-pattern)" />
        </svg>

        {/* Top-Right Faint Bee Sketch Watermark */}
        <svg
          viewBox="0 0 180 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="hidden md:block absolute top-10 right-6 w-52 h-48 opacity-20 rotate-12 pointer-events-none select-none"
          aria-hidden="true"
        >
          <ellipse cx="90" cy="84" rx="16" ry="26" stroke="#6BB795" strokeWidth="1.3" />
          <circle cx="90" cy="48" r="10" stroke="#6BB795" strokeWidth="1.3" />
          <ellipse cx="90" cy="116" rx="13" ry="18" stroke="#6BB795" strokeWidth="1.3" />
          <path d="M76 66C52 44 18 46 16 66C14 84 48 88 74 78" stroke="#6BB795" strokeWidth="1.2" />
          <path d="M104 66C128 44 162 46 164 66C166 84 132 88 106 78" stroke="#6BB795" strokeWidth="1.2" />
          <path d="M78 78C56 76 34 86 36 98C38 108 60 104 76 92" stroke="#6BB795" strokeWidth="1.1" />
          <path d="M102 78C124 76 146 86 144 98C142 108 120 104 104 92" stroke="#6BB795" strokeWidth="1.1" />
          <path d="M84 40L72 24M96 40L108 24" stroke="#6BB795" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M77 108H103M79 118H101" stroke="#6BB795" strokeWidth="1.1" />
        </svg>

        <div className="relative z-10 w-full max-w-[1200px] mx-auto px-5 sm:px-10">
          {/* Top 4-Column Directory */}
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-0">
            {/* Col 1: About Company */}
            <div className="col-span-2 lg:col-span-4 lg:pr-10 lg:border-r lg:border-white/10">
              <h3 className="font-display font-medium text-[20px] text-white mb-4 sm:mb-5">
                About Company
              </h3>
              <p className="text-[13.5px] leading-[1.75] text-white/80 max-w-[260px] mb-7">
                Al Jazeerah Pest Control Services delivers licensed pest control and cleaning across
                every community in Dubai, with free site inspections and 24/7 support.
              </p>
              <button
                type="button"
                onClick={() => onOpenQuote()}
                className="inline-flex items-center gap-4 pl-6 pr-2 py-2 rounded-full bg-[#C4F44E] hover:bg-[#B4F042] text-[#05412D] text-[13px] font-medium transition-colors cursor-pointer"
              >
                <span>Get Appointment</span>
                <span className="w-9 h-9 rounded-full bg-[#04402D] text-white flex items-center justify-center">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </button>
            </div>

            {/* Col 2: Company */}
            <div className="col-span-1 lg:col-span-2 lg:pl-10 lg:pr-4">
              <h3 className="font-display font-medium text-[18px] sm:text-[20px] text-white mb-4 sm:mb-5">Company</h3>
              <ul className="-my-1.5">
                {COMPANY_LINKS.map((item) => (
                  <li key={item.label} className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C4F44E] shrink-0" aria-hidden="true" />
                    {item.href === '#quote' ? (
                      <button
                        type="button"
                        onClick={() => onOpenQuote()}
                        className="py-1.5 min-w-[44px] text-[13.5px] text-white/85 hover:text-[#C4F44E] transition-colors cursor-pointer text-left"
                      >
                        {item.label}
                      </button>
                    ) : (
                      <a
                        href={item.href}
                        onClick={(e) => {
                          if (!item.href.startsWith('/') && onNavigateHomeSection) {
                            e.preventDefault();
                            onNavigateHomeSection(item.anchor);
                          }
                        }}
                        className="block py-1.5 min-w-[44px] text-[13.5px] text-white/85 hover:text-[#C4F44E] transition-colors"
                      >
                        {item.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Services */}
            <div className="col-span-1 lg:col-span-3 lg:pl-8 lg:pr-8 lg:border-r lg:border-white/10">
              <h3 className="font-display font-medium text-[18px] sm:text-[20px] text-white mb-4 sm:mb-5">Services</h3>
              <ul className="-my-1.5">
                {SERVICE_LINKS.map((item) => (
                  <li key={item.label} className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C4F44E] shrink-0" aria-hidden="true" />
                    <button
                      type="button"
                      onClick={() => {
                        if (onOpenPestPage) {
                          onOpenPestPage(item.pageId);
                        } else {
                          onOpenQuote(item.bookingTitle);
                        }
                      }}
                      className="py-1.5 min-w-[44px] text-[13.5px] text-white/85 hover:text-[#C4F44E] transition-colors cursor-pointer text-left"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4: Address & Phone */}
            <div className="col-span-2 lg:col-span-3 lg:pl-10">
              <h3 className="font-display font-medium text-[20px] text-white mb-4">Address</h3>
              <p className="text-[13.5px] leading-[1.75] text-white/80">
                Industrial Area, Muweillah Commercial, Sharjah
                <br />
                International City, England Cluster, Dubai, UAE
              </p>

              <div className="border-t border-white/10 my-5" />

              <h3 className="font-display font-medium text-[20px] text-white mb-2">Phone</h3>
              <a
                href="tel:+971557207420"
                className="block py-1.5 text-[13.5px] text-white/80 hover:text-[#C4F44E] transition-colors tabular-nums"
              >
                Mobile: 055 720 7420
              </a>
              <a
                href={waHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="block py-1.5 text-[13.5px] text-white/80 hover:text-[#C4F44E] transition-colors tabular-nums"
              >
                WhatsApp: 055 720 7420
              </a>
              {Object.values(OFFICES).map((o) => (
                <a
                  key={o.tel}
                  href={`tel:${o.tel}`}
                  className="block py-1.5 text-[13.5px] text-white/80 hover:text-[#C4F44E] transition-colors tabular-nums"
                >
                  {o.city} Office: {o.phone}
                </a>
              ))}
              <a
                href="mailto:info@aljazeerahpestcontrol.ae"
                className="block py-1.5 text-[13.5px] text-white/80 hover:text-[#C4F44E] transition-colors"
              >
                info@aljazeerahpestcontrol.ae
              </a>
            </div>
          </div>

          {/* Middle Frosted Brand & Socials Bar */}
          <div className="mt-14 rounded-[16px] bg-white/[0.06] border border-white/10 px-6 sm:px-9 py-4 sm:py-5">
            <div className="flex flex-wrap items-center justify-center sm:justify-between gap-6 sm:gap-10">
              <a
                href="#home"
                onClick={(e) => {
                  if (onNavigateHomeSection) {
                    e.preventDefault();
                    onNavigateHomeSection('home');
                  }
                }}
                className="inline-flex items-center px-4 py-2 rounded-xl bg-white/95 hover:bg-white shadow-sm border border-white/80 shrink-0 transition-colors"
              >
                <img
                  src="/assets/aistudio/logo-1-2__1__44df3417-448.webp" width={448} height={127}
                  alt="Al Jazeerah Pest Control Services"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="h-9 sm:h-10 w-auto object-contain select-none"
                />
              </a>

              <div className="flex items-center gap-2.5">
                {SOCIAL_LINKS.map((l) => (
                  <a
                    key={l.name}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Al Jazeerah Pest Control on ${l.name}`}
                    className="w-10 h-10 rounded-full bg-white/[0.08] hover:bg-[#C4F44E] text-white hover:text-[#04402D] flex items-center justify-center transition-colors"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                      <path d={SOCIAL_ICONS[l.name]} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

          </div>

          {/* Bottom Legal & Copyright Row */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-white/85">
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
              <p>&copy; {new Date().getFullYear()} Al Jazeerah Pest Control Services</p>
              <nav aria-label="Service areas" className="flex flex-wrap justify-center items-center gap-x-4 text-white/70">
                {AREA_LINKS.map((a) => (
                  <a key={a.href} href={a.href} className="py-2 hover:text-[#C4F44E] transition-colors">
                    Pest Control {a.label}
                  </a>
                ))}
              </nav>
            </div>
            <nav aria-label="Legal" className="flex items-center gap-6">
              <a href="/terms-and-conditions/" className="py-2 hover:text-[#C4F44E] transition-colors">
                Terms &amp; Conditions
              </a>
              <a href="/privacy-policy/" className="py-2 hover:text-[#C4F44E] transition-colors">
                Privacy Policy
              </a>
              <a href="/contact/" className="py-2 hover:text-[#C4F44E] transition-colors">
                Contact Us
              </a>
            </nav>
          </div>
        </div>
      </footer>

    </div>
  );
};
