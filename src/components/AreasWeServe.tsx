import { useState } from 'react';
import { MapPin, ArrowUpRight } from 'lucide-react';
import AREAS from '../data/areas.json';

type CityAreas = { city: string; hub: string | null; areas: [string, string][] };
// Home is the Dubai page: list Dubai communities only
const CITIES = (AREAS as CityAreas[]).filter((c) => c.city === 'Dubai');

/**
 * "Areas we serve" directory: every location landing page, grouped by emirate.
 * All panels stay in the DOM (inactive ones are `hidden`) so every link is crawlable.
 */
export default function AreasWeServe() {
  const [active, setActive] = useState(CITIES[0]?.city ?? '');
  const [showAll, setShowAll] = useState(false);
  const VISIBLE = 20;
  const total = CITIES.reduce((n, c) => n + c.areas.length, 0);

  return (
    <section
      aria-labelledby="areas-we-serve"
      className="w-full bg-white py-16 sm:py-22 border-t border-[#E6EBE6] [content-visibility:auto] [contain-intrinsic-size:auto_900px]"
    >
      <div className="w-full max-w-[1200px] mx-auto px-6 sm:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F5F6F4] border border-[#E2E8E2] text-xs font-medium text-[#1F6A47] mb-4">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{total}+ areas covered across Dubai</span>
            </div>
            <h2
              id="areas-we-serve"
              className="font-display font-medium text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] text-[#0B3B2B]"
            >
              Pest Control Areas We Serve
            </h2>
            <p className="text-sm text-[#5A6A62] mt-2">
              Same-day pest control in every community of Dubai. Pick your area for local service
              details.
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Choose emirate"
          className={`${CITIES.length < 2 ? 'hidden' : 'flex'} overflow-x-auto no-scrollbar gap-2.5 pb-1 mb-6 -mx-1 px-1`}
        >
          {CITIES.map((c) => {
            const on = c.city === active;
            return (
              <button
                key={c.city}
                type="button"
                role="tab"
                id={`tab-${slug(c.city)}`}
                aria-selected={on}
                aria-controls={`panel-${slug(c.city)}`}
                onClick={() => setActive(c.city)}
                className={`min-h-[42px] px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  on ? 'bg-[#05412D] text-[#C4F44E]' : 'bg-[#F5F6F4] hover:bg-[#C4F44E] text-[#0B3B2B]'
                }`}
              >
                {c.city} <span className={on ? 'text-white/70' : 'text-[#6B7A72]'}>({c.areas.length})</span>
              </button>
            );
          })}
        </div>

        {CITIES.map((c) => (
          <div
            key={c.city}
            role="tabpanel"
            id={`panel-${slug(c.city)}`}
            aria-labelledby={`tab-${slug(c.city)}`}
            hidden={c.city !== active}
          >
            {c.hub && (
              <a
                href={c.hub}
                className="inline-flex items-center gap-2 mb-4 text-sm font-semibold text-[#1F6A47] hover:underline"
              >
                Pest Control {c.city} — main page <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
            <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
              {c.areas.map(([href, name], i) => (
                <li key={href} className={!showAll && i >= VISIBLE ? 'hidden' : undefined}>
                  <a
                    href={href}
                    className="flex h-full items-center gap-2 rounded-xl border border-[#E3EAE4] bg-white px-3 sm:px-3.5 py-2.5 sm:py-3 text-[13px] sm:text-[13.5px] leading-snug font-medium text-[#14201A] hover:border-[#9BD43A] hover:text-[#2E7D32] transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5 shrink-0 text-[#9BD43A]" aria-hidden="true" />
                    <span className="min-w-0 break-words">
                      <span className="max-sm:sr-only">Pest Control </span>
                      {name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            {c.areas.length > VISIBLE && (
              <button
                type="button"
                onClick={() => setShowAll((v) => !v)}
                aria-expanded={showAll}
                className="mt-4 inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full border border-[#0B3B2B]/20 bg-white text-sm font-semibold text-[#0B3B2B] hover:border-[#9BD43A] cursor-pointer"
              >
                {showAll ? 'Show fewer areas ↑' : `Show all ${c.areas.length} areas ↓`}
              </button>
            )}
          </div>
        ))}

        <p className="mt-8 text-[15px] leading-[1.8] text-[#3F4D46]">
          Outside Dubai? See our local pages for{' '}
          <a href="/pest-control-sharjah/" className="font-semibold text-[#1F6A47] underline underline-offset-4 decoration-[#9BD43A] hover:text-[#0B3B2B]">pest control in Sharjah</a>,{' '}
          <a href="/pest-control-ajman/" className="font-semibold text-[#1F6A47] underline underline-offset-4 decoration-[#9BD43A] hover:text-[#0B3B2B]">pest control in Ajman</a> and{' '}
          <a href="/pest-control-abu-dhabi/" className="font-semibold text-[#1F6A47] underline underline-offset-4 decoration-[#9BD43A] hover:text-[#0B3B2B]">pest control in Abu Dhabi</a>.
        </p>
      </div>
    </section>
  );
}

const slug = (s: string) => s.toLowerCase().replace(/\s+/g, '-');
