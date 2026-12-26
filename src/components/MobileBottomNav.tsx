import React, { useEffect, useState } from 'react';
import { WhatsAppLink } from './ContactButtons';
import {
  ArrowRight,
  CalendarCheck,
  Home,
  PhoneCall,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import {
  CLEANING_MENU_ITEMS,
  PEST_MENU_ITEMS,
  ServicePageId,
} from '../data/insectraData';

interface MobileBottomNavProps {
  isHome: boolean;
  activePage: 'home' | ServicePageId;
  activeBookingTitle?: string;
  onNavigatePage: (page: 'home' | ServicePageId, anchorId?: string) => void;
  onOpenQuote: (serviceTitle?: string) => void;
}

const isCleaningRoute = (page: 'home' | ServicePageId): boolean =>
  page !== 'home' && CLEANING_MENU_ITEMS.some((item) => item.id === page);

const isPestRoute = (page: 'home' | ServicePageId): boolean =>
  page !== 'home' && PEST_MENU_ITEMS.some((item) => item.id === page);

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  isHome,
  activePage,
  activeBookingTitle,
  onNavigatePage,
  onOpenQuote,
}) => {
  const [sheetTab, setSheetTab] = useState<'pest' | 'cleaning' | null>(null);

  useEffect(() => {
    if (!sheetTab) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSheetTab(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [sheetTab]);

  const pestActive = isPestRoute(activePage);
  const cleaningActive = isCleaningRoute(activePage);

  const handleSelectService = (pageId: ServicePageId) => {
    setSheetTab(null);
    onNavigatePage(pageId);
  };

  return (
    <>
      {/* Fixed Bottom Mobile App Navigation Bar (compact 56px + safe area) */}
      <nav
        aria-label="Mobile quick navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#DCE4DC] shadow-[0_-6px_24px_rgba(7,37,27,0.08)] pb-safe"
      >
        <div className="grid grid-cols-4 items-center h-14 max-w-lg mx-auto px-2">
          <button
            type="button"
            onClick={() => {
              setSheetTab(null);
              onNavigatePage('home', 'home');
            }}
            className={`h-full min-w-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors active:scale-95 cursor-pointer ${
              isHome && !sheetTab ? 'text-[#05412D]' : 'text-[#5A6B62]'
            }`}
          >
            <Home className="w-5 h-5" strokeWidth={isHome ? 2.4 : 1.9} />
            <span className="text-[11px] font-semibold tracking-tight">Home</span>
          </button>

          <button
            type="button"
            onClick={() => setSheetTab((prev) => (prev === 'pest' ? null : 'pest'))}
            aria-expanded={sheetTab === 'pest'}
            className={`h-full min-w-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors active:scale-95 cursor-pointer ${
              pestActive || sheetTab === 'pest' ? 'text-[#05412D]' : 'text-[#5A6B62]'
            }`}
          >
            <ShieldAlert
              className="w-5 h-5"
              strokeWidth={pestActive || sheetTab === 'pest' ? 2.4 : 1.9}
            />
            <span className="text-[11px] font-semibold tracking-tight">Pest</span>
          </button>

          <button
            type="button"
            onClick={() => setSheetTab((prev) => (prev === 'cleaning' ? null : 'cleaning'))}
            aria-expanded={sheetTab === 'cleaning'}
            className={`h-full min-w-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors active:scale-95 cursor-pointer ${
              cleaningActive || sheetTab === 'cleaning' ? 'text-[#05412D]' : 'text-[#5A6B62]'
            }`}
          >
            <Sparkles
              className="w-5 h-5"
              strokeWidth={cleaningActive || sheetTab === 'cleaning' ? 2.4 : 1.9}
            />
            <span className="text-[11px] font-semibold tracking-tight">Cleaning</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSheetTab(null);
              onOpenQuote(activeBookingTitle);
            }}
            className="h-full min-w-[44px] flex flex-col items-center justify-center gap-0.5 cursor-pointer active:scale-95"
          >
            <span className="inline-flex items-center justify-center w-9 h-7 rounded-full bg-[#B4F042] text-[#05412D]">
              <CalendarCheck className="w-4 h-4" strokeWidth={2.3} />
            </span>
            <span className="text-[11px] font-bold text-[#05412D] tracking-tight">Book</span>
          </button>
        </div>
      </nav>

      {/* Slide-Up Mobile Service Picker Sheet (Pest or Cleaning) */}
      {sheetTab && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={sheetTab === 'pest' ? 'Pest Control Services' : 'Cleaning Services'}
          className="lg:hidden fixed inset-0 z-50 flex items-end bg-[#041A11]/65 backdrop-blur-xs"
          onClick={(e) => {
            // no stopPropagation on the sheet: GTM must see its Call / WhatsApp clicks
            if (e.target === e.currentTarget) setSheetTab(null);
          }}
        >
          <div
            className="w-full max-h-[82vh] bg-white rounded-t-3xl border-t border-[#DCE4DD] shadow-2xl flex flex-col overflow-hidden pb-safe animate-sheet-up"
          >
            <div className="w-10 h-1.5 bg-[#CFD9D1] rounded-full mx-auto mt-3 mb-1 shrink-0" />

            <div className="px-5 py-3 border-b border-[#E8EEE8] flex items-center justify-between gap-3 shrink-0">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2E7D32]">
                  {sheetTab === 'pest' ? '13 Pest Treatments' : '8 UAE Cleaning Services'}
                </p>
                <h2 className="font-display font-bold text-lg text-[#0B3B2B]">
                  {sheetTab === 'pest' ? 'Pest Control Directory' : 'Cleaning Services Division'}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSheetTab(null)}
                aria-label="Close service picker"
                className="w-11 h-11 rounded-full bg-[#F3F6F3] flex items-center justify-center text-[#0B3B2B] active:scale-95 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-1.5">
              {sheetTab === 'pest' ? (
                PEST_MENU_ITEMS.map((item) => {
                  const isCurrent = activePage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectService(item.id)}
                      className={`w-full min-h-[54px] px-4 py-2.5 rounded-2xl flex items-center justify-between gap-3 text-left transition-colors active:scale-[0.99] cursor-pointer ${
                        isCurrent
                          ? 'bg-[#05412D] text-[#C4F44E]'
                          : 'bg-[#F6F8F6] hover:bg-[#ECF2EC] text-[#0B3B2B]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="font-display font-semibold text-sm truncate">
                          {item.label}
                        </div>
                        <p
                          className={`text-xs truncate mt-0.5 ${
                            isCurrent ? 'text-white/80' : 'text-[#5A6B62]'
                          }`}
                        >
                          {item.tagline}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 shrink-0 opacity-80" />
                    </button>
                  );
                })
              ) : (
                <>
                  {(['General Cleaning', 'Elevator Care'] as const).map((group) => (
                    <div key={group} className="pt-2 first:pt-0 space-y-1.5">
                      <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-[#5A6B62]">
                        {group}
                      </p>
                      {CLEANING_MENU_ITEMS.filter((c) => c.group === group).map((item) => {
                        const isCurrent = activePage === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => handleSelectService(item.id)}
                            className={`w-full min-h-[54px] px-4 py-2.5 rounded-2xl flex items-center justify-between gap-3 text-left transition-colors active:scale-[0.99] cursor-pointer ${
                              isCurrent
                                ? 'bg-[#05412D] text-[#C4F44E]'
                                : 'bg-[#F6F8F6] hover:bg-[#ECF2EC] text-[#0B3B2B]'
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="font-display font-semibold text-sm truncate">
                                {item.label}
                              </div>
                              <p
                                className={`text-xs truncate mt-0.5 ${
                                  isCurrent ? 'text-white/80' : 'text-[#5A6B62]'
                                }`}
                              >
                                {item.tagline}
                              </p>
                            </div>
                            <ArrowRight className="w-4 h-4 shrink-0 opacity-80" />
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </>
              )}
            </div>

            <div className="p-4 border-t border-[#E8EEE8] bg-[#F8FAF8] flex items-center gap-3 shrink-0">
              <a
                href="tel:+971557207420"
                className="flex-1 h-12 rounded-xl border border-[#CFD9D1] bg-white text-[#0B3B2B] text-xs font-semibold flex items-center justify-center gap-2 active:scale-[0.98]"
              >
                <PhoneCall className="w-4 h-4 text-[#2E7D32]" />
                <span>Call</span>
              </a>
              <WhatsAppLink topic={activeBookingTitle} className="flex-1 h-12 rounded-xl! text-xs" />
              <button
                type="button"
                onClick={() => {
                  setSheetTab(null);
                  onOpenQuote(activeBookingTitle);
                }}
                className="flex-[1.5] h-12 rounded-xl bg-[#B4F042] text-[#05412D] text-xs font-bold flex items-center justify-center gap-2 active:scale-[0.98] cursor-pointer"
              >
                <span>Free Assessment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
