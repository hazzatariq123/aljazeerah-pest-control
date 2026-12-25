import React from 'react';
import { WhatsAppLink } from './ContactButtons';
import { ArrowUpRight, Check } from 'lucide-react';

// Real job photos from our own technicians (public/assets/team, 400w + 800w WebP)
const PHOTOS = [
  { f: 'office-ulv-fogging-pest-treatment-dubai', c: 'ULV fogging treatment in an office' },
  { f: 'office-pest-inspection-under-desks-dubai', c: 'Inspection under workstations' },
  { f: 'pest-control-technician-floor-drain-treatment-dubai', c: 'Floor drain & trap treatment' },
  { f: 'server-room-pest-monitoring-dubai', c: 'Server room pest monitoring' },
  { f: 'rodent-bait-station-placement-dubai', c: 'Rodent bait station placement' },
  { f: 'ulv-cold-fogging-office-disinfection-dubai', c: 'Cold fogging disinfection' },
];

const POINTS = [
  'In-house, uniformed and trained technicians',
  'Safe, approved products and professional equipment',
  'Homes, villas, offices, server rooms and kitchens',
];

interface TeamAtWorkProps {
  onOpenQuote: () => void;
}

const TeamAtWork: React.FC<TeamAtWorkProps> = ({ onOpenQuote }) => (
  <section
    id="team-at-work"
    className="w-full bg-white py-16 sm:py-24 border-t border-[#E6EBE6] overflow-x-clip"
  >
    <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
      <div className="lg:col-span-4">
        <p className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F2F7EC] border border-[#DDEBCB] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2E7D32] mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#9BD43A]" />
          Our Team at Work
        </p>
        <h2 className="font-display font-semibold text-[clamp(1.75rem,3vw,2.6rem)] leading-[1.15] tracking-tight text-[#0B3B2B] text-balance">
          Real Technicians, Real Jobs Across Dubai
        </h2>
        <p className="mt-4 text-[15.5px] leading-relaxed text-[#4E5D55]">
          Every photo here is from an actual job by our own pest control team. No stock images, just the
          inspections, treatments and follow-ups we carry out for homes and businesses every day.
        </p>
        <ul className="mt-6 space-y-3">
          {POINTS.map((p) => (
            <li key={p} className="flex items-start gap-3 text-[15px] text-[#14201A]">
              <span className="mt-0.5 w-5 h-5 rounded-full bg-[#C4F44E] text-[#05412D] flex items-center justify-center shrink-0">
                <Check className="w-3 h-3" strokeWidth={3} />
              </span>
              {p}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onOpenQuote}
            className="inline-flex items-center gap-3 min-h-[48px] pl-6 pr-2 py-2 rounded-full bg-[#C4F44E] hover:bg-[#B4F042] text-[#05412D] text-sm font-semibold transition-colors active:scale-95 cursor-pointer"
          >
            Book Free Inspection
            <span className="w-9 h-9 rounded-full bg-[#05412D] text-white flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </button>
          <WhatsAppLink topic="Pest control in Dubai" />
        </div>
      </div>

      <div className="lg:col-span-8">
        <ul className="flex sm:grid sm:grid-cols-3 gap-3 sm:gap-4 overflow-x-auto sm:overflow-visible snap-x snap-mandatory scroll-px-5 sm:scroll-px-0 no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0 lg:pb-8">
          {PHOTOS.map((p, i) => (
            <li
              key={p.f}
              className={`w-[64%] shrink-0 snap-start sm:w-auto ${i % 3 === 1 ? 'sm:translate-y-8' : ''}`}
            >
              <figure className="group relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#EEF2EE] shadow-[0_18px_40px_-24px_rgba(11,59,43,0.45)]">
                <img
                  src={`/assets/team/${p.f}.webp`}
                  srcSet={`/assets/team/${p.f}-400.webp 400w, /assets/team/${p.f}.webp 800w`}
                  sizes="(min-width:1024px) 260px, (min-width:640px) 31vw, 64vw"
                  width={800}
                  height={1067}
                  alt={`${p.c} by Al Jazeerah Pest Control technician in Dubai`}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#031F14]/85 via-[#031F14]/30 to-transparent"
                />
                <figcaption className="absolute left-3 right-3 bottom-3 flex items-center gap-2 text-white text-[13px] sm:text-[13.5px] font-medium leading-snug">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C4F44E] shrink-0" />
                  {p.c}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default TeamAtWork;
