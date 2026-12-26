/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PendingWhatsApp, savePendingWhatsApp } from './components/PendingWhatsApp';
import { AMC_SERVICE } from './content/amc';
import React, { Suspense, lazy, useEffect, useState } from 'react';
import { ChevronUp, X } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutAndServices } from './components/AboutAndServices';
const ProcessAndProjects = lazy(() =>
  import('./components/ProcessAndProjects').then((m) => ({ default: m.ProcessAndProjects }))
);
import AreasWeServe from './components/AreasWeServe';
import TeamAtWork from './components/TeamAtWork';
import NearMeMap from './components/NearMeMap';
const Footer = lazy(() => import('./components/Footer').then((m) => ({ default: m.Footer })));
import { MobileBottomNav } from './components/MobileBottomNav';
import { FloatingContact } from './components/ContactButtons';
import { WHATSAPP_NUMBER } from './content/contact';
import {
  CLEANING_MENU_ITEMS,
  PEST_MENU_ITEMS,
  PEST_SERVICES,
  ServicePageId,
} from './data/insectraData';
import { pageForPath, pathForPage } from './data/routes';
import { ContentPage } from './components/ContentPage';
import SEO_META from './data/seoMeta.json';

export const SITE_URL = 'https://aljazeerahpestcontrol.ae';

const normalizePath = (p: string) => {
  let x = p.split('?')[0].split('#')[0].toLowerCase();
  if (!x.startsWith('/')) x = '/' + x;
  if (!x.endsWith('/')) x += '/';
  return x;
};

/** Every path except home renders migrated live content (service pages included). */
const contentPathFor = (pathname: string): string | null => {
  const p = normalizePath(pathname);
  return p === '/' ? null : p;
};


const ALL_SERVICE_PAGE_IDS = new Set<ServicePageId>([
  ...PEST_MENU_ITEMS.map((item) => item.id),
  ...CLEANING_MENU_ITEMS.map((item) => item.id),
]);

const ALL_MENU_ITEMS = [...PEST_MENU_ITEMS, ...CLEANING_MENU_ITEMS];

const OTHER_SERVICE = 'Other Service';

const QUOTE_SERVICE_OPTIONS = Array.from(
  new Set([
    'Cockroach Pest Control',
    AMC_SERVICE,
    ...PEST_SERVICES.map((s) => s.title),
    ...PEST_MENU_ITEMS.map((m) => m.bookingService),
    ...CLEANING_MENU_ITEMS.map((c) => c.bookingService),
  ])
).concat(OTHER_SERVICE);

const isServicePageId = (value: string): value is ServicePageId =>
  ALL_SERVICE_PAGE_IDS.has(value as ServicePageId);

export default function App() {
  const [activePage, setActivePage] = useState<'home' | ServicePageId>(() => {
    if (typeof window !== 'undefined') {
      const fromPath = pageForPath(window.location.pathname);
      if (fromPath !== 'home') return fromPath;
      // Legacy hash links (/#cockroach-pest-control) -> real path
      const hashKey = window.location.hash.replace(/^#/, '');
      if (isServicePageId(hashKey)) {
        window.history.replaceState(null, '', pathForPage(hashKey));
        return hashKey;
      }
    }
    return 'home';
  });
  const [contentPath, setContentPath] = useState<string | null>(() =>
    typeof window !== 'undefined' ? contentPathFor(window.location.pathname) : null
  );
  const [showScrollTop, setShowScrollTop] = useState(false);
  // Below-the-fold sections mount after first paint to keep initial JS/main-thread work small.
  const [belowFoldReady, setBelowFoldReady] = useState(false);
  useEffect(() => {
    const go = () => setBelowFoldReady(true);
    const id = window.setTimeout(go, 1800);
    const onFirstInput = () => {
      window.clearTimeout(id);
      go();
    };
    window.addEventListener('scroll', onFirstInput, { once: true, passive: true });
    window.addEventListener('pointerdown', onFirstInput, { once: true, passive: true });
    return () => {
      window.clearTimeout(id);
      window.removeEventListener('scroll', onFirstInput);
      window.removeEventListener('pointerdown', onFirstInput);
    };
  }, []);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  // the page behind the popup must not scroll
  useEffect(() => {
    if (!quoteModalOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQuoteModalOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [quoteModalOpen]);
  const [selectedService, setSelectedService] = useState('Cockroach Pest Control');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [otherService, setOtherService] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    const onPopState = () => {
      setContentPath(contentPathFor(window.location.pathname));
      setActivePage(pageForPath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Canonical URL for the active page
  useEffect(() => {
    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    const path = contentPath ?? pathForPage(activePage);
    link.href = SITE_URL + path;
    if (!contentPath) {
      const meta = (SEO_META as Record<string, { title: string; description: string }>)[path];
      if (meta) {
        document.title = meta.title;
        const d = document.querySelector<HTMLMetaElement>('meta[name="description"]');
        if (d) d.content = meta.description;
      }
    }
  }, [activePage, contentPath]);


  const navigatePage = (page: 'home' | ServicePageId, anchorId?: string) => {
    setContentPath(page === 'home' ? null : pathForPage(page));
    setActivePage(page);
    if (page !== 'home') {
      window.history.pushState(null, '', pathForPage(page));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (anchorId && anchorId !== 'home') {
      window.history.pushState(null, '', `/#${anchorId}`);
      requestAnimationFrame(() => {
        setTimeout(() => {
          document.getElementById(anchorId)?.scrollIntoView({ behavior: 'smooth' });
        }, 40);
      });
    } else {
      window.history.pushState(null, '', '/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // In-app navigation for plain links (migrated content, menus) + quote buttons inside content HTML
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const quote = target?.closest<HTMLElement>('[data-quote]');
      if (quote) {
        e.preventDefault();
        openQuoteModal(quote.dataset.quote || undefined);
        return;
      }
      const a = target?.closest<HTMLAnchorElement>('a[href]');
      if (!a || a.target || a.hasAttribute('download')) return;
      const href = a.getAttribute('href') || '';
      if (!href.startsWith('/') || href.startsWith('//') || href.startsWith('/assets/') || href.includes('#')) return;
      e.preventDefault();
      const path = normalizePath(href);
      const page = pageForPath(path);
      if (path === '/') {
        navigatePage('home', 'home');
      } else if (page !== 'home') {
        navigatePage(page);
      } else {
        setActivePage('home');
        setContentPath(path);
        window.history.pushState(null, '', path);
        window.scrollTo({ top: 0 });
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openQuoteModal = (serviceTitle?: string) => {
    if (serviceTitle) {
      setSelectedService(serviceTitle);
    }
    setFormError('');
    setQuoteModalOpen(true);
  };

  const activeBookingTitle =
    activePage === 'home'
      ? undefined
      : ALL_MENU_ITEMS.find((item) => item.id === activePage)?.bookingService;

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (fullName.trim().length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (phone.trim().replace(/\D/g, '').length < 7) {
      setFormError('Please enter a valid contact phone number.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address, or leave it empty.');
      return;
    }
    if (selectedService === OTHER_SERVICE && otherService.trim().length < 2) {
      setFormError('Please tell us which service you need.');
      return;
    }

    // Send the request to our WhatsApp with every detail filled in
    const service = selectedService === OTHER_SERVICE ? `Other: ${otherService.trim()}` : selectedService;
    const lines = [
      'Hello Al Jazeerah, I would like a free inspection / quote.',
      '',
      `Name: ${fullName.trim()}`,
      `Phone: ${phone.trim()}`,
      email.trim() ? `Email: ${email.trim()}` : '',
      `Service: ${service}`,
      notes.trim() ? `Details: ${notes.trim()}` : '',
      `Page: ${window.location.href}`,
    ].filter(Boolean);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    // (no "noopener" feature here: it makes window.open return null even when the tab opened)
    const win = window.open(url, '_blank');
    if (win) win.opener = null;
    else savePendingWhatsApp(url); // pop-up blocked: the thank-you page opens WhatsApp instead
    // always a full page load: GTM's form conversion fires only on a real /thank-you/ page view
    window.location.assign('/thank-you/');
  };


  const isHome = activePage === 'home' && !contentPath;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#14201A]">
      <Navbar
        isHome={isHome}
        activePage={activePage}
        onNavigatePage={navigatePage}
        onOpenQuote={(serviceTitle) => openQuoteModal(serviceTitle)}
      />

      <main className="flex-1">
        {contentPath ? (
          <>
            {contentPath === '/thank-you/' && <PendingWhatsApp />}
            <ContentPage path={contentPath} />
          </>
        ) : (
          <>
            <HeroSection />

            <AboutAndServices
              onSelectServiceForBooking={(serviceTitle) => openQuoteModal(serviceTitle)}
            />

            {belowFoldReady ? (
              <Suspense fallback={<div className="min-h-[1200px] bg-[#F5F6F4]" aria-hidden="true" />}>
                <ProcessAndProjects onGetInTouch={() => openQuoteModal()} />
              </Suspense>
            ) : (
              <div className="min-h-[1200px] bg-[#F5F6F4]" aria-hidden="true" />
            )}

            {/* Real job photos from our technicians */}
            <Suspense fallback={<div className="min-h-[760px]" aria-hidden="true" />}>
              <TeamAtWork onOpenQuote={() => openQuoteModal()} />
            </Suspense>

            {/* "Pest control company near me" + Dubai office on Google Maps */}
            <Suspense fallback={<div className="min-h-[760px]" aria-hidden="true" />}>
              <NearMeMap />
            </Suspense>

            {/* Home = Pest Control Dubai: links to every area landing page (not gated, so crawlers see it) */}
            <Suspense fallback={<div className="min-h-[900px]" aria-hidden="true" />}>
              <AreasWeServe />
            </Suspense>
          </>
        )}
      </main>

      {belowFoldReady ? (
        <Suspense fallback={<div className="min-h-[600px] bg-[#04281A]" aria-hidden="true" />}>
          <Footer
            onOpenQuote={(serviceTitle) => openQuoteModal(serviceTitle)}
            onNavigateHomeSection={(anchorId) => navigatePage('home', anchorId)}
            onOpenPestPage={(pageId) => navigatePage(pageId)}
          />
        </Suspense>
      ) : activePage === 'home' && !contentPath ? (
        <div className="min-h-[600px] bg-[#04281A]" aria-hidden="true" />
      ) : null}

      {/* Native-Style Fixed Bottom App Bar on Mobile */}
      <MobileBottomNav
        isHome={isHome}
        activePage={activePage}
        activeBookingTitle={activeBookingTitle}
        onNavigatePage={navigatePage}
        onOpenQuote={(serviceTitle) => openQuoteModal(serviceTitle)}
      />

      <FloatingContact mobileHidden={(isHome || activePage !== 'home') && !showScrollTop} />

      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className="fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] left-4 lg:bottom-6 lg:left-6 z-40 w-11 h-11 rounded-full bg-[#C4F44E] hover:bg-[#B4F042] text-[#0B3B2B] shadow-lg flex items-center justify-center transition-colors active:scale-95 cursor-pointer"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}

      {/* Inspection & Quote Request Modal (Bottom Sheet on Mobile, Centered on Desktop) */}
      {quoteModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#07251B]/75 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setQuoteModalOpen(false);
          }}
        >
          {/* Title and send button stay in view; only the fields between them scroll */}
          <div className="bg-white rounded-t-3xl sm:rounded-2xl border border-[#DCE4DD] max-w-lg w-full max-h-[92vh] supports-[height:1dvh]:max-h-[92dvh] flex flex-col overflow-hidden shadow-2xl animate-sheet-up">
            <div className="sm:hidden shrink-0 w-10 h-1.5 bg-[#CFD9D1] rounded-full mx-auto mt-2.5" />
            <div className="shrink-0 flex items-center justify-between gap-4 px-5 pt-3 pb-3 sm:px-8 sm:pt-7 sm:pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#2E7D32] mb-1">
                  Free Property Inspection
                </p>
                <h3 id="quote-modal-title" className="font-display font-bold text-xl sm:text-2xl text-[#0B3B2B]">
                  Get A Quote
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setQuoteModalOpen(false)}
                aria-label="Close quote modal"
                className="w-11 h-11 rounded-xl border border-[#DCE4DD] flex items-center justify-center text-[#3F4E46] hover:bg-[#EFF4F0] cursor-pointer active:scale-95 shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleQuoteSubmit} className="flex flex-col min-h-0" noValidate>
              <div className="min-h-0 overflow-y-auto overscroll-contain space-y-3.5 px-5 pt-1 pb-4 sm:px-8 sm:space-y-4">
              <div>
                <label htmlFor="quote-name" className="block text-xs font-semibold text-[#3F4E46] mb-1.5">
                  Full Name
                </label>
                <input
                  id="quote-name"
                  type="text"
                  placeholder="Your name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg border border-[#CFD9D1] bg-[#F8FAF8] text-base sm:text-sm text-[#14201A] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="quote-phone" className="block text-xs font-semibold text-[#3F4E46] mb-1.5">
                    Phone Number
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    placeholder="+971 55 720 7420"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-lg border border-[#CFD9D1] bg-[#F8FAF8] text-base sm:text-sm text-[#14201A] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
                  />
                </div>
                <div>
                  <label htmlFor="quote-email" className="block text-xs font-semibold text-[#3F4E46] mb-1.5">
                    Email <span className="font-normal text-[#6B7A72]">(optional)</span>
                  </label>
                  <input
                    id="quote-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-lg border border-[#CFD9D1] bg-[#F8FAF8] text-base sm:text-sm text-[#14201A] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="quote-service" className="block text-xs font-semibold text-[#3F4E46] mb-1.5">
                  Service Required
                </label>
                <select
                  id="quote-service"
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg border border-[#CFD9D1] bg-[#F8FAF8] text-base sm:text-sm text-[#14201A] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
                >
                  {/* a page can pass its own title as the service: keep it selectable */}
                  {(QUOTE_SERVICE_OPTIONS.includes(selectedService)
                    ? QUOTE_SERVICE_OPTIONS
                    : [selectedService, ...QUOTE_SERVICE_OPTIONS]
                  ).map((serviceLabel) => (
                    <option key={serviceLabel} value={serviceLabel}>
                      {serviceLabel === OTHER_SERVICE ? 'Other Service (tell us below)' : serviceLabel}
                    </option>
                  ))}
                </select>
                {selectedService === OTHER_SERVICE && (
                  <input
                    type="text"
                    aria-label="Which service do you need?"
                    placeholder="Which service do you need? e.g. disinfection, flea control"
                    value={otherService}
                    onChange={(e) => setOtherService(e.target.value)}
                    autoFocus
                    className="mt-2.5 w-full h-11 px-3.5 rounded-lg border border-[#CFD9D1] bg-[#F8FAF8] text-base sm:text-sm text-[#14201A] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
                  />
                )}
              </div>

              <div>
                <label htmlFor="quote-notes" className="block text-xs font-semibold text-[#3F4E46] mb-1.5">
                  Property Details (Optional)
                </label>
                <textarea
                  id="quote-notes"
                  rows={2}
                  placeholder="Share pest signs or preferred inspection time..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full p-3.5 rounded-lg border border-[#CFD9D1] bg-[#F8FAF8] text-base sm:text-sm text-[#14201A] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
                />
              </div>

              </div>

              <div className="shrink-0 space-y-2.5 border-t border-[#E3EAE4] bg-white px-5 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:px-8 sm:pt-4 sm:pb-6">
              {formError && (
                <p role="alert" className="text-sm font-medium text-[#B91C1C]">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="w-full min-h-[52px] py-3.5 px-6 rounded-full text-sm font-semibold text-[#0B3B2B] bg-[#C4F44E] hover:bg-[#B4F042] transition-colors active:scale-[0.98] cursor-pointer inline-flex items-center justify-center gap-2.5"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
                  <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35ZM12.04 21.5a9.43 9.43 0 0 1-4.8-1.31l-.35-.2-3.57.93.95-3.48-.22-.36a9.42 9.42 0 0 1-1.45-5.03c0-5.21 4.25-9.45 9.47-9.45a9.4 9.4 0 0 1 6.69 2.78 9.39 9.39 0 0 1 2.77 6.68c0 5.22-4.25 9.45-9.46 9.45Zm8.05-17.5A11.3 11.3 0 0 0 12.04.67C5.77.67.66 5.77.66 12.04c0 2 .52 3.96 1.52 5.69L.57 23.33l5.73-1.5a11.33 11.33 0 0 0 5.73 1.46c6.27 0 11.37-5.1 11.37-11.37 0-3.04-1.18-5.9-3.33-8.04Z" />
                </svg>
                Send Request on WhatsApp
              </button>
              <p className="text-center text-xs text-[#6B7A72]">Opens WhatsApp with your details. Or call us on <a href="tel:+971557207420" className="font-semibold text-[#0B3B2B] whitespace-nowrap">055 720 7420</a>.</p>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
