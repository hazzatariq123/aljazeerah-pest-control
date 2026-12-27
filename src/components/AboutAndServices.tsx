import React, { useEffect, useRef, useState } from 'react';
import { WhatsAppLink } from './ContactButtons';
import { ArrowRight, ArrowUpRight, Bird, Bug, Check, Clock, PhoneCall, Rat, Shield, Worm, X } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { CARD_IMAGES } from '../content/cardImages';
import { PEST_SERVICES, PestService } from '../data/insectraData';
import { ServiceGlyph } from './PestVisuals';

interface AboutAndServicesProps {
  onSelectServiceForBooking: (serviceTitle: string) => void;
}

const FaintBeeWatermark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 180 160"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <ellipse cx="90" cy="84" rx="16" ry="26" stroke="#C7D1C7" strokeWidth="1.2" />
    <circle cx="90" cy="48" r="10" stroke="#C7D1C7" strokeWidth="1.2" />
    <ellipse cx="90" cy="116" rx="13" ry="18" stroke="#C7D1C7" strokeWidth="1.2" />
    <path d="M76 66C52 44 18 46 16 66C14 84 48 88 74 78" stroke="#C7D1C7" strokeWidth="1.1" />
    <path d="M104 66C128 44 162 46 164 66C166 84 132 88 106 78" stroke="#C7D1C7" strokeWidth="1.1" />
    <path d="M78 78C56 76 34 86 36 98C38 108 60 104 76 92" stroke="#C7D1C7" strokeWidth="1" />
    <path d="M102 78C124 76 146 86 144 98C142 108 120 104 104 92" stroke="#C7D1C7" strokeWidth="1" />
    <path d="M84 40L72 24M96 40L108 24" stroke="#C7D1C7" strokeWidth="1.1" strokeLinecap="round" />
    <path d="M77 108H103M79 118H101" stroke="#C7D1C7" strokeWidth="1" />
  </svg>
);


// Every pest type we treat (live page names + live page descriptions), each with a real close-up photo
const HOME_SERVICES: { id: string; title: string; summary: string; href: string; topic: string; pick: number; Icon: LucideIcon }[] = [
  { id: 'cockroach', title: 'Cockroach Control', summary: "Get rid of cockroaches with our professional cockroach pest control services. Our experts use effective methods to ensure a cockroach-free environment.", href: '/cockroach-pest-control/', topic: 'cockroach', pick: 2, Icon: Bug },
  { id: 'ant', title: 'Ant Pest Control', summary: "Say goodbye to ant infestations with Expert Ant Pest Control. Our certified professionals offer tailored ant control solutions for homes and businesses.", href: '/ant-pest-control/', topic: 'ant', pick: 3, Icon: Bug },
  { id: 'bedbug', title: 'Bed Bug Control', summary: "Fast & eco-friendly Bed Bug Control Service in Dubai. Homes & businesses, call for a free quote. Affordable, quick and complete eradication", href: '/bed-bug-pest-control/', topic: 'bedbug', pick: 5, Icon: Bug },
  { id: 'termite', title: 'Termite Control', summary: "Don't let termites destroy your investment. Get reliable termite control services in Dubai with a 100% satisfaction guarantee. Contact us Now!", href: '/termite-control/', topic: 'termite', pick: 3, Icon: Bug },
  { id: 'rat', title: 'Rat & Rodent Control', summary: "Eliminate rat infestations and protect your property with our professional rat pest control services. Our team provides customized solutions for you.", href: '/rat-pest-control-service/', topic: 'rodent', pick: 3, Icon: Rat },
  { id: 'mosquito', title: 'Mosquito Control', summary: "Protect your home and family from the dangers of mosquito-borne illnesses with our professional pest mosquito control services.", href: '/pest-mosquito-control/', topic: 'mosquito', pick: 1, Icon: Bug },
  { id: 'flies', title: 'Flies Pest Control', summary: "Get rid of flies with our flies pest control services. Our experts use safe and effective methods to ensure a fly-free environment for your home or business.", href: '/flies-pest-control/', topic: 'fly', pick: 2, Icon: Bug },
  { id: 'bird', title: 'Bird Pest Control', summary: "Get rid of bird pests with our professional Bird Pest Control Dubai services. Our team provides safe and effective solutions for homes and businesses.", href: '/bird-pest-control-dubai/', topic: 'bird', pick: 4, Icon: Bird },
  { id: 'honeybee', title: 'Honey Bee Control', summary: "Protect your property from honey bee nests with our expert honey bee control services in Dubai. Call Us Now", href: '/honey-bee-control-services/', topic: 'bee', pick: 2, Icon: Bug },
  { id: 'lizard', title: 'Lizard Pest Control', summary: "Get rid of Lizards with Lizard Pest Control Dubai Services offered by Al Jazeerah Pest Control. Contact us Today!", href: '/lizard-pest-control-dubai/', topic: 'lizard', pick: 4, Icon: Bug },
  { id: 'wasp', title: 'Wasp Control', summary: "Stay safe from painful wasp stings with professional Wasp Control Service Dubai. We provide quick and effective removal, preventive measures", href: '/wasp-control-services/', topic: 'wasp', pick: 3, Icon: Bug },
  { id: 'snake', title: 'Snake Control', summary: "No.1 snake control company in Dubai offering 24/7 emergency snake removal, safe capture & prevention. Call Al Jazeerah Pest Control for expert help today.", href: '/snake-control/', topic: 'snake', pick: 2, Icon: Worm },
];
const pestPhoto = (topic: string, pick: number) => {
  const list = CARD_IMAGES[topic] || [];
  return list[pick] || list[0];
};

export const AboutAndServices: React.FC<AboutAndServicesProps> = ({
  onSelectServiceForBooking,
}) => {
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  // Smooth stacking: as the next card slides over, the card beneath eases back (scale + dim).
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const cards = cardRefs.current.filter(Boolean) as HTMLElement[];
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        const stickyTop = parseFloat(getComputedStyle(card).top) || 0;
        const h = card.offsetHeight || 1;
        const progress = Math.min(1, Math.max(0, 1 - (next.getBoundingClientRect().top - stickyTop) / h));
        card.style.transform = `scale(${1 - progress * 0.05})`;
        card.style.setProperty('--dim', String(progress * 0.55));
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      {/* Section 2: Full-Width "Approved By" Trust Logos */}
      <section
        aria-label="Approved regulatory authorities"
        className="w-full py-8 sm:py-16 bg-[#F5F7F2] border-b border-[#E6EBE5]"
      >
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16">
          <h2 className="font-display font-semibold text-xl sm:text-[28px] text-[#222B26] text-center mb-6 sm:mb-10">
            Approved By
          </h2>

          <div className="grid grid-cols-3 items-center justify-items-center gap-4 sm:gap-10 lg:gap-16">
            <a href="https://www.dm.gov.ae/" target="_blank" rel="noopener noreferrer" title="Dubai Municipality (opens in a new tab)" className="flex items-center justify-center px-1 sm:px-4 py-1 sm:py-2 rounded-xl transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-[#2E7D32]">
              <img
                src="/assets/logo-dubai-municipality-official-600.webp"
                alt="Dubai Municipality Approved"
                width={600}
                height={106}
                loading="lazy"
                decoding="async"
                className="w-full max-w-[300px] h-auto object-contain"
              />
            </a>

            <a href="https://www.shjmun.gov.ae/" target="_blank" rel="noopener noreferrer" title="Sharjah Municipality (opens in a new tab)" className="flex items-center justify-center px-1 sm:px-4 py-1 sm:py-2 rounded-xl transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-[#2E7D32]">
              <img
                src="/assets/logo-sharjah-municipality-official-440.webp"
                alt="Sharjah Municipality Approved"
                width={440}
                height={155}
                loading="lazy"
                decoding="async"
                className="w-full max-w-[220px] h-auto object-contain"
              />
            </a>

            <a href="https://www.npmapestworld.org/" target="_blank" rel="noopener noreferrer" title="NPMA – National Pest Management Association (opens in a new tab)" className="flex items-center justify-center px-1 sm:px-4 py-1 sm:py-2 rounded-xl transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-[#2E7D32]">
              <img
                src="/assets/logo-npma-official-460.webp"
                alt="NPMA National Pest Management Association"
                width={460}
                height={142}
                loading="lazy"
                decoding="async"
                className="w-full max-w-[230px] h-auto object-contain"
              />
            </a>
          </div>
        </div>
      </section>

      {/* Section 3: Full-Width About Us */}
      <section
        id="about"
        className="relative w-full overflow-x-clip py-14 sm:py-20 lg:py-24 bg-[#F2F4F2] border-b border-[#E4E9E4] app-cv-section"
      >
        <FaintBeeWatermark className="hidden md:block absolute top-6 left-8 w-44 h-40 opacity-60 -rotate-12 pointer-events-none" />
        <FaintBeeWatermark className="hidden md:block absolute top-6 right-8 w-44 h-40 opacity-60 rotate-6 pointer-events-none" />

        <div className="relative z-10 w-full px-5 sm:px-10 lg:px-16 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 xl:gap-20 items-center">
            {/* Left Column: two photos + 15+ years badge */}
            <div className="lg:col-span-6 relative grid grid-cols-5 gap-3 sm:gap-4 max-w-[680px] w-full mx-auto lg:mx-0">
              <img
                src="/assets/team/office-pest-inspection-under-desks-dubai.webp"
                srcSet="/assets/team/office-pest-inspection-under-desks-dubai-400.webp 400w, /assets/team/office-pest-inspection-under-desks-dubai.webp 800w"
                sizes="(min-width:1024px) 400px, 60vw"
                alt="Al Jazeerah technician inspecting under office workstations in Dubai"
                loading="lazy"
                decoding="async"
                width={800}
                height={1067}
                className="col-span-3 w-full h-full min-h-[260px] sm:min-h-[380px] object-cover rounded-2xl"
              />
              <img
                src="/assets/team/pest-control-technician-floor-drain-treatment-dubai.webp"
                srcSet="/assets/team/pest-control-technician-floor-drain-treatment-dubai-400.webp 400w, /assets/team/pest-control-technician-floor-drain-treatment-dubai.webp 800w"
                sizes="(min-width:1024px) 270px, 40vw"
                alt="Al Jazeerah technician treating a floor drain and trap in Dubai"
                loading="lazy"
                decoding="async"
                width={800}
                height={1067}
                className="col-span-2 w-full h-full object-cover rounded-2xl"
              />
              <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 sm:left-6 sm:translate-x-0 w-max max-w-[94%] flex items-center gap-3 rounded-2xl bg-[#0B3B2B] text-white px-5 py-3.5 shadow-[0_18px_40px_-20px_rgba(11,59,43,0.7)]">
                <span className="font-display font-bold text-3xl leading-none text-[#B4F042] tabular-nums">15+</span>
                <span className="text-[13px] leading-tight text-white/85">Years of pest control
                  <br />experience across UAE</span>
              </div>
            </div>

            {/* Right Column: About Us Copy, Features & CTA */}
            <div className="lg:col-span-6 w-full">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#E5EAE5] shadow-xs text-xs font-medium text-[#14201A] mb-5">
                <span className="w-2 h-2 rounded-full bg-[#B4F042]" aria-hidden="true" />
                <span>About Us</span>
              </div>

              <h2 className="font-display font-medium text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.12] tracking-tight text-[#0B3B2B] mb-5 text-balance">
                Dubai&apos;s Most Trusted Pest Control Service is just a few clicks away!
              </h2>

              <p className="text-sm sm:text-[15.5px] text-[#4E5D55] leading-relaxed mb-7">
                Looking for reliable pest control service in Dubai? We offer affordable, high-quality pest
                control services in Dubai, backed by certified experts and the latest technology. Whether you
                need bed bug control service anywhere across Dubai or affordable pest control in Dubai,
                we&rsquo;ve got you covered. Feel free to book our site inspection service by filling this
                simple &amp; quick form.
              </p>

              {/* Live figures from the original home page */}
              <div className="border-y border-[#E1E6E1] py-6 mb-7 grid grid-cols-3 gap-4">
                {[
                  ['97%', 'Fast Response'],
                  ['100%', 'Satisfaction'],
                  ['95%', 'Eco-Friendly'],
                ].map(([n, l]) => (
                  <div key={l}>
                    <p className="font-display font-bold text-[clamp(1.6rem,3vw,2.2rem)] leading-none text-[#0B3B2B] tabular-nums">{n}</p>
                    <p className="mt-1.5 text-[13px] sm:text-sm text-[#4E5D55]">{l}</p>
                  </div>
                ))}
              </div>

              {/* Bottom CTA & Contact Us Phone Row */}
              <div className="flex flex-wrap items-center gap-6">
                <a
                  href="/about/"
                  className="inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-[#C4F44E] hover:bg-[#B4F042] text-xs font-semibold text-[#0B3B2B] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>About More</span>
                  <span className="w-8 h-8 rounded-full bg-[#0B3B2B] text-white flex items-center justify-center">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </a>

                <span className="hidden sm:block h-10 w-px bg-[#DCE2DC]" aria-hidden="true" />

                <a
                  href="tel:+971557207420"
                  className="inline-flex items-center gap-3.5 group cursor-pointer text-left"
                >
                  <span className="w-11 h-11 rounded-full bg-[#0B3B2B] text-white flex items-center justify-center shrink-0 group-hover:bg-[#14523E] transition-colors">
                    <PhoneCall className="w-4 h-4" />
                  </span>
                  <span>
                    <span className="text-xs text-[#5A6A62] block">Contact Us:</span>
                    <span className="font-display font-semibold text-base text-[#0B3B2B] tabular-nums group-hover:underline">
                      055 720 7420
                    </span>
                  </span>
                </a>

                <WhatsAppLink topic="Pest control in Dubai" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Service Area — Full-Width Smooth Sticky Stacking Cards */}
      <section id="services" className="w-full bg-white py-20 lg:py-24 border-b border-[#E6EBE6]">
        <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          {/* Centered Heading */}
          <div className="text-center mb-14 lg:mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F5F7F4] border border-[#EAEFEA] text-xs font-medium text-[#14201A] mb-5">
              <span className="w-2 h-2 rounded-full bg-[#B4F042]" aria-hidden="true" />
              <span>Service Area</span>
            </div>

            <h2 className="font-display font-medium text-[clamp(2rem,3.6vw,3rem)] leading-[1.15] tracking-tight text-[#0B3B2B] max-w-[1040px] mx-auto text-balance">
              Eco-Friendly Pest Control Company in Dubai for Sustainable Solutions
            </h2>
            <p className="mt-4 text-sm sm:text-[15.5px] text-[#4E5D55] leading-relaxed max-w-[1040px] mx-auto text-pretty">
              Protect your home and the environment with our eco-friendly pest control services in Dubai. We
              use safe, non-toxic methods to eliminate pests effectively.
            </p>
          </div>

          {/* Sticky Stacked Cards Container (no overflow-hidden so position: sticky glides smoothly) */}
          <div className="relative space-y-0 lg:space-y-12 pb-6">
            {HOME_SERVICES.map((service, index) => (
              <article
                key={service.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                style={{
                  transformOrigin: 'top center',
                  willChange: 'transform',
                  top: `calc(var(--stack-top, 72px) + ${Math.min(index, 5) * 6}px)`,
                  zIndex: 10 + index,
                }}
                className="sticky bg-white border-b border-[#D8EEAA] rounded-t-3xl lg:rounded-none px-5 sm:px-8 lg:px-12 xl:px-14 pt-6 pb-9 lg:py-11 transition-shadow duration-300 shadow-[0_-10px_28px_-14px_rgba(11,59,43,0.14)] [--stack-top:72px] lg:[--stack-top:88px]"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-[inherit] bg-[#0B3B2B] pointer-events-none z-20"
                  style={{ opacity: 'var(--dim, 0)' }}
                />
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 items-center">
                  {/* Left: Crisp Line Icon + Service Title */}
                  <div className="lg:col-span-4 flex flex-row lg:flex-col items-center lg:items-stretch justify-between gap-4">
                    <span className="w-12 h-12 rounded-full border border-[#0B3B2B]/15 bg-[#F2F8E6] flex items-center justify-center text-[#0B3B2B]" aria-hidden="true"><service.Icon className="w-6 h-6" strokeWidth={1.6} /></span>
                    <h3 className="font-display font-medium text-2xl sm:text-[28px] leading-[1.2] text-[#0B3B2B] text-right lg:text-left mt-0 lg:mt-7 lg:max-w-[260px]">
                      {service.title}
                    </h3>
                  </div>

                  {/* Center: Rounded Photo Card with Frosted "01." Number Overlay */}
                  <div className="lg:col-span-4">
                    <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-[#13251D]">
                      <img
                        src={pestPhoto(service.topic, service.pick)?.f}
                        srcSet={`${pestPhoto(service.topic, service.pick)?.f.replace('.webp', '-480.webp')} 480w, ${pestPhoto(service.topic, service.pick)?.f} 1280w`}
                        sizes="(min-width:1024px) 30vw, 90vw"
                        width={800}
                        height={500}
                        alt={`${service.title} in Dubai – ${pestPhoto(service.topic, service.pick)?.alt || ''}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-center"
                      />
                      <div className="absolute bottom-3.5 left-3.5 px-4 py-2 rounded-xl bg-[#14271C]/65 backdrop-blur-md border border-white/20">
                        <span className="font-display font-medium text-3xl sm:text-[34px] leading-none text-white tabular-nums">
                          {String(index + 1).padStart(2, '0')}
                          <span className="text-[#B4F042]">.</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Summary Text + Underlined "View Details ->" Button */}
                  <div className="lg:col-span-4 lg:pl-8">
                    <p className="text-sm sm:text-[15px] text-[#4E5D55] leading-relaxed mb-4 lg:mb-6 max-w-sm">
                      {service.summary}
                    </p>
                    <a
                      href={service.href}
                      className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#0B3B2B] py-2.5 underline decoration-1 underline-offset-8 hover:text-[#2E7D32] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-6 max-w-3xl mx-auto text-center text-[15px] sm:text-[16px] leading-[1.8] text-[#3F4D46]">
            Not sure which one you need? Start with our{' '}
            <a href="/pest-control/" className="font-semibold text-[#1F6A47] underline underline-offset-4 decoration-[#9BD43A] hover:text-[#0B3B2B]">general pest control service</a>, or choose{' '}
            <a href="/residential-pest-control/" className="font-semibold text-[#1F6A47] underline underline-offset-4 decoration-[#9BD43A] hover:text-[#0B3B2B]">residential pest control</a> for your home and{' '}
            <a href="/commercial-pest-control/" className="font-semibold text-[#1F6A47] underline underline-offset-4 decoration-[#9BD43A] hover:text-[#0B3B2B]">commercial pest control</a> for your business. We also offer{' '}
            <a href="/cleaning/" className="font-semibold text-[#1F6A47] underline underline-offset-4 decoration-[#9BD43A] hover:text-[#0B3B2B]">cleaning services in Dubai</a>.
          </p>
        </div>
      </section>

    </>
  );
};
