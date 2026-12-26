import React from 'react';
import { PhoneCall } from 'lucide-react';
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_ICON_PATH, waHref } from '../content/contact';

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d={WHATSAPP_ICON_PATH} />
  </svg>
);

/** WhatsApp pill used next to the Call buttons */
export const WhatsAppLink: React.FC<{ topic?: string; className?: string; label?: string }> = ({
  topic,
  className = 'min-h-[48px] px-6 text-sm',
  label = 'WhatsApp',
}) => (
  <a
    href={waHref(topic)}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1EBE5A] text-[#062118] font-bold whitespace-nowrap transition-colors active:scale-95 ${className}`}
  >
    <WhatsAppIcon />
    {label}
  </a>
);

/** Sticky Call + WhatsApp buttons, bottom right on every page (icons on mobile, icon + label on desktop) */
/** `mobileHidden`: on phones, stay away while the banner's own Call / WhatsApp buttons are on screen (home and service pages) */
export const FloatingContact: React.FC<{ mobileHidden?: boolean }> = ({ mobileHidden = false }) => {
  const base =
    'h-14 min-w-14 rounded-full shadow-lg flex items-center justify-center gap-2.5 lg:h-12 lg:px-5 text-sm font-bold transition-colors active:scale-95';
  return (
    <div
      role="group"
      aria-label="Contact us"
      className={`fixed right-4 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] lg:right-6 lg:bottom-6 z-40 flex flex-col items-stretch gap-3 transition-opacity duration-200 ${
        mobileHidden ? 'max-lg:invisible max-lg:opacity-0' : ''
      }`}
    >
      <a
        href={`tel:${PHONE_TEL}`}
        aria-label={`Call us on ${PHONE_DISPLAY}`}
        className={`${base} bg-[#0B3B2B] hover:bg-[#14523E] text-white ring-2 ring-white/70`}
      >
        <PhoneCall className="w-6 h-6 lg:w-5 lg:h-5" aria-hidden="true" />
        <span className="hidden lg:inline">Call Now</span>
      </a>
      <a
        href={waHref()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className={`${base} bg-[#25D366] hover:bg-[#1EBE5A] text-[#062118]`}
      >
        <WhatsAppIcon className="w-7 h-7 lg:w-5 lg:h-5 text-white lg:text-[#062118]" />
        <span className="hidden lg:inline">WhatsApp</span>
      </a>
    </div>
  );
};
