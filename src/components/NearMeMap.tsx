import { WhatsAppLink } from './ContactButtons';
import { Clock, MapPin, Navigation, Phone, Star } from 'lucide-react';
import { OFFICES, mapEmbedUrl } from '../content/offices';
import { GOOGLE_RATING, GOOGLE_REVIEWS_URL } from '../content/siteStats';

const office = OFFICES.dubai;

/** Home: "Pest control company near me" copy + the Dubai office on Google Maps */
export default function NearMeMap() {
  return (
    <section
      aria-labelledby="near-me"
      className="w-full bg-[#F5F6F4] py-16 sm:py-22 border-t border-[#E6EBE6] [content-visibility:auto] [contain-intrinsic-size:auto_760px]"
    >
      <div className="w-full max-w-[1200px] mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        <div className="lg:col-span-5 flex flex-col">
          <div className="inline-flex self-start items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#E2E8E2] text-xs font-medium text-[#1F6A47] mb-4">
            <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Find us in Dubai</span>
          </div>
          <h2
            id="near-me"
            className="font-display font-medium text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] text-[#0B3B2B] text-balance"
          >
            Pest Control Company Near Me in Dubai
          </h2>
          <div className="mt-4 space-y-3.5 text-[15px] leading-relaxed text-[#4E5D55]">
            <p>
              Searching for a pest control company near you? Al Jazeerah Pest Control has its Dubai office in
              Warsan First, so our technicians reach International City, Al Warqa, Mirdif, Silicon Oasis, Nad Al
              Sheba and the rest of Dubai quickly, often on the same day you call.
            </p>
            <p>
              Because our 35 technicians work across the city every day, there is almost always a team close to
              you. Call us for a free site inspection, or visit the office for advice on any pest problem.
            </p>
          </div>

          <ul className="mt-6 space-y-3 text-[14.5px] text-[#14201A]">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#2E7D32] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong className="font-semibold">{office.name}</strong>
                <br />
                {office.area}
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-[#2E7D32] shrink-0" aria-hidden="true" />
              <a href="tel:+971557207420" className="font-semibold hover:text-[#2E7D32]">
                055 720 7420
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-[#2E7D32] shrink-0" aria-hidden="true" />
              <span>Available 24/7 for emergencies</span>
            </li>
            <li className="flex items-center gap-3">
              <Star className="w-5 h-5 text-[#2E7D32] shrink-0" aria-hidden="true" />
              <a
                href={GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-dotted underline-offset-4 hover:text-[#2E7D32]"
              >
                {GOOGLE_RATING}★ rating on Google
              </a>
            </li>
          </ul>

          <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap gap-3">
            <a
              href={office.directions}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full bg-[#0B3B2B] hover:bg-[#0F4A36] text-white text-sm font-semibold"
            >
              <Navigation className="w-4 h-4" aria-hidden="true" />
              Get Directions
            </a>
            <button
              type="button"
              data-quote
              className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-full bg-[#B4F042] hover:bg-[#A3E130] text-[#07251B] text-sm font-bold cursor-pointer"
            >
              Book Free Inspection
            </button>
            <WhatsAppLink topic="Pest control near me in Dubai" />
          </div>
        </div>

        <div className="lg:col-span-7 min-h-[340px] sm:min-h-[420px] rounded-3xl overflow-hidden border border-[#E2E8E2] bg-[#E9EEE9] shadow-[0_24px_50px_-30px_rgba(11,59,43,0.45)]">
          <iframe
            title={`${office.name} on Google Maps`}
            src={mapEmbedUrl(office)}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="w-full h-full min-h-[340px] sm:min-h-[420px] border-0 block"
          />
        </div>
      </div>
    </section>
  );
}
