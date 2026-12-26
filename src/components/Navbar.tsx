import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, PhoneCall, Search, X } from 'lucide-react';
import {
  CLEANING_MENU_ITEMS,
  CleaningMenuItem,
  PEST_MENU_ITEMS,
  PestMenuItem,
  ServicePageId,
} from '../data/insectraData';
import { SECTOR_LINKS } from '../data/sectors';

interface NavbarProps {
  /** true only on the real home page (area and info pages also have activePage 'home') */
  isHome: boolean;
  activePage: 'home' | ServicePageId;
  onNavigatePage: (page: 'home' | ServicePageId, anchorId?: string) => void;
  onOpenQuote: (serviceTitle?: string) => void;
}

const NAV_LINKS: { label: string; anchor: string; href?: string }[] = [
  { label: 'HOME', anchor: 'home' },
  { label: 'ABOUT', anchor: 'about', href: '/about/' },
  { label: 'BLOG', anchor: 'news', href: '/blog/' },
  { label: 'CONTACT', anchor: 'quote', href: '/contact/' },
];

// Same URLs as the original aljazeerahpestcontrol.ae menus
const LOCATION_LINKS = [
  { label: 'Pest Control Sharjah', href: '/pest-control-sharjah/' },
  { label: 'Pest Control Ajman', href: '/pest-control-ajman/' },
  { label: 'Pest Control Abu Dhabi', href: '/pest-control-abu-dhabi/' },
];

export const Navbar: React.FC<NavbarProps> = ({
  isHome,
  activePage,
  onNavigatePage,
  onOpenQuote,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [pestMenuOpen, setPestMenuOpen] = useState(false);
  const [cleaningMenuOpen, setCleaningMenuOpen] = useState(false);
  // Mobile drawer: which submenu is open. All start closed, and only one is open at a time.
  const [mobileMenu, setMobileMenu] = useState<'pest' | 'cleaning' | 'locations' | 'sectors' | null>(null);
  useEffect(() => {
    if (!drawerOpen) setMobileMenu(null);
  }, [drawerOpen]);
  const [locationsMenuOpen, setLocationsMenuOpen] = useState(false);
  const [sectorsMenuOpen, setSectorsMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [areaLinks, setAreaLinks] = useState<{ href: string; name: string; city: string }[]>([]);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const cleaningDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPestMenuOpen(false);
        setCleaningMenuOpen(false);
        setLocationsMenuOpen(false);
        setSectorsMenuOpen(false);
        setSearchOpen(false);
        setDrawerOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (dropdownRef.current && !dropdownRef.current.contains(target)) {
        setPestMenuOpen(false);
      }
      if (cleaningDropdownRef.current && !cleaningDropdownRef.current.contains(target)) {
        setCleaningMenuOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  // Every search starts empty
  useEffect(() => {
    if (!searchOpen) setSearchQuery('');
  }, [searchOpen]);

  // The area list is only loaded when somebody opens the search
  useEffect(() => {
    if (!searchOpen || areaLinks.length) return;
    import('../data/areas.json')
      .then(({ default: cities }) => {
        const seen = new Set<string>();
        const links: { href: string; name: string; city: string }[] = [];
        const add = (href: string, name: string, city: string) => {
          if (seen.has(href)) return;
          seen.add(href);
          links.push({ href, name, city });
        };
        for (const c of cities) {
          if (c.hub) add(c.hub, c.city, 'All areas');
          for (const [href, name] of c.areas) add(href, name, c.city);
        }
        setAreaLinks(links);
      })
      .catch(() => undefined);
  }, [searchOpen, areaLinks.length]);

  const handleServiceItemClick = (item: PestMenuItem | CleaningMenuItem) => {
    setPestMenuOpen(false);
    setCleaningMenuOpen(false);
    setDrawerOpen(false);
    setSearchOpen(false);
    onNavigatePage(item.id);
  };

  const allSearchableServices = [...PEST_MENU_ITEMS, ...CLEANING_MENU_ITEMS];
  const query = searchQuery.trim().toLowerCase();
  const filteredResults = allSearchableServices.filter(
    (s) => s.label.toLowerCase().includes(query) || s.tagline.toLowerCase().includes(query)
  );
  const filteredAreas = query
    ? areaLinks
        .filter((a) => `pest control in ${a.name} ${a.city}`.toLowerCase().includes(query))
        .slice(0, 12)
    : [];

  const isPestActive =
    activePage !== 'home' && PEST_MENU_ITEMS.some((item) => item.id === activePage);
  const isCleaningActive =
    activePage !== 'home' && CLEANING_MENU_ITEMS.some((item) => item.id === activePage);

  const activeBookingTitle =
    isHome
      ? undefined
      : allSearchableServices.find((item) => item.id === activePage)?.bookingService;

  return (
    <>
      <header
        className="fixed top-0 inset-x-0 z-40 bg-white border-b border-[#E4E9E4] shadow-[0_2px_12px_rgba(7,37,27,0.06)]"




      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-10 lg:px-16 h-16 lg:h-24 flex items-center justify-between gap-4 sm:gap-6">
          {/* Left: Al Jazeerah Pest Control Services brand logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onNavigatePage('home', 'home');
            }}
            className="inline-flex items-center shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F042]"
          >
            <img
              src="/assets/aistudio/logo-1-2__1__44df3417-448.webp" width={448} height={127}
              alt="Al Jazeerah Pest Control Services"
              referrerPolicy="no-referrer"
              decoding="async"
              className="h-10 sm:h-12 lg:h-14 w-auto object-contain select-none"
            />
          </a>

          {/* Center: Frosted glass pill navigation with Pest Control & Cleaning dropdowns */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-6 px-2 py-2.5"
          >
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePage('home', 'home');
              }}
              className={`text-[12px] font-medium tracking-wider transition-colors whitespace-nowrap shrink-0 ${
                isHome ? 'text-[#2E7D32]' : 'text-[#14201A] hover:text-[#2E7D32]'
              }`}
            >
              HOME
            </a>

            <a
              href="/about/"
              className="text-[12px] font-medium tracking-wider text-[#14201A] hover:text-[#2E7D32] transition-colors whitespace-nowrap shrink-0"
            >
              ABOUT
            </a>

            {/* Pest Control Menu Tab */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => {
                setPestMenuOpen(true);
                setCleaningMenuOpen(false);
              }}
              onMouseLeave={() => setPestMenuOpen(false)}
            >
              <button
                type="button"
                aria-expanded={pestMenuOpen}
                aria-haspopup="menu"
                onClick={() => {
                  setPestMenuOpen((prev) => !prev);
                  setCleaningMenuOpen(false);
                }}
                className={`inline-flex items-center gap-1 text-[12px] font-medium tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isPestActive || pestMenuOpen
                    ? 'text-[#2E7D32]'
                    : 'text-[#14201A] hover:text-[#2E7D32]'
                }`}
              >
                <span>PEST CONTROL</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    pestMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {pestMenuOpen && (
                <div
                  role="menu"
                  aria-label="Pest control services"
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50"
                >
                  <div className="w-[580px] rounded-2xl bg-[#07251B]/98 backdrop-blur-xl border border-white/15 shadow-2xl p-4">
                    <div className="flex items-center justify-between px-2 pb-3 mb-3 border-b border-white/10">
                      <span className="text-[11px] font-semibold uppercase tracking-widest text-[#B4F042]">
                        All Pest Control Pages
                      </span>
                      <span className="text-[11px] text-white/65">
                        Dubai, UAE
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5">
                      {PEST_MENU_ITEMS.map((item) => {
                        const isActive = activePage === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            role="menuitem"
                            onClick={() => handleServiceItemClick(item)}
                            className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                              isActive
                                ? 'bg-[#C4F44E] text-[#05412D]'
                                : 'hover:bg-white/10 text-white/90 hover:text-[#B4F042]'
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 text-[13px] font-medium truncate">
                                <span
                                  className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                    isActive ? 'bg-[#05412D]' : 'bg-[#B4F042]'
                                  }`}
                                  aria-hidden="true"
                                />
                                <span className="truncate">{item.label}</span>
                              </div>
                              <p
                                className={`text-[11px] truncate pl-3.5 mt-0.5 ${
                                  isActive ? 'text-[#05412D]/80' : 'text-white/60'
                                }`}
                              >
                                {item.tagline}
                              </p>
                            </div>
                            <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-75" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Cleaning Menu Tab (General Cleaning + Elevator Care) */}
            <div
              ref={cleaningDropdownRef}
              className="relative"
              onMouseEnter={() => {
                setCleaningMenuOpen(true);
                setPestMenuOpen(false);
              }}
              onMouseLeave={() => setCleaningMenuOpen(false)}
            >
              <button
                type="button"
                aria-expanded={cleaningMenuOpen}
                aria-haspopup="menu"
                onClick={() => {
                  setCleaningMenuOpen((prev) => !prev);
                  setPestMenuOpen(false);
                }}
                className={`inline-flex items-center gap-1 text-[12px] font-medium tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isCleaningActive || cleaningMenuOpen
                    ? 'text-[#2E7D32]'
                    : 'text-[#14201A] hover:text-[#2E7D32]'
                }`}
              >
                <span>CLEANING</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    cleaningMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {cleaningMenuOpen && (
                <div
                  role="menu"
                  aria-label="Cleaning services"
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50"
                >
                  <div className="w-[580px] rounded-2xl bg-[#07251B]/98 backdrop-blur-xl border border-white/15 shadow-2xl p-4">
                    <div className="flex items-center justify-between px-2 pb-3 mb-3 border-b border-white/10">
                      <span className="text-[11px] font-semibold uppercase tracking-widest text-[#B4F042]">
                        Cleaning Services Division
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setCleaningMenuOpen(false);
                          onNavigatePage('cleaning');
                        }}
                        className="text-[11px] font-medium text-white/80 hover:text-[#B4F042] cursor-pointer"
                      >
                        View All Cleaning &rarr;
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      {(['General Cleaning', 'Elevator Care'] as const).map((groupName) => (
                        <div key={groupName} className="space-y-1.5">
                          <div className="px-2 text-[10.5px] font-semibold uppercase tracking-widest text-white/55">
                            {groupName}
                          </div>
                          {CLEANING_MENU_ITEMS.filter(
                            (item) => item.group === groupName && item.id !== 'cleaning'
                          ).map((item) => {
                            const isActive = activePage === item.id;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                role="menuitem"
                                onClick={() => handleServiceItemClick(item)}
                                className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                                  isActive
                                    ? 'bg-[#C4F44E] text-[#05412D]'
                                    : 'hover:bg-white/10 text-white/90 hover:text-[#B4F042]'
                                }`}
                              >
                                <div className="min-w-0">
                                  <div className="flex items-center gap-2 text-[13px] font-medium truncate">
                                    <span
                                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                        isActive ? 'bg-[#05412D]' : 'bg-[#B4F042]'
                                      }`}
                                      aria-hidden="true"
                                    />
                                    <span className="truncate">{item.label}</span>
                                  </div>
                                  <p
                                    className={`text-[11px] truncate pl-3.5 mt-0.5 ${
                                      isActive ? 'text-[#05412D]/80' : 'text-white/60'
                                    }`}
                                  >
                                    {item.tagline}
                                  </p>
                                </div>
                                <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-75" />
                              </button>
                            );
                          })}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Locations menu (links stay in the HTML so crawlers see them) */}
            <div
              className="relative"
              onMouseEnter={() => {
                setLocationsMenuOpen(true);
                setSectorsMenuOpen(false);
                setPestMenuOpen(false);
                setCleaningMenuOpen(false);
              }}
              onMouseLeave={() => setLocationsMenuOpen(false)}
            >
              <button
                type="button"
                aria-expanded={locationsMenuOpen}
                aria-haspopup="menu"
                onClick={() => setLocationsMenuOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 text-[12px] font-medium tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  locationsMenuOpen ? 'text-[#2E7D32]' : 'text-[#14201A] hover:text-[#2E7D32]'
                }`}
              >
                <span>LOCATIONS</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    locationsMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div role="menu" aria-label="Locations" className={`${locationsMenuOpen ? '' : 'hidden'} absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50`}>
                <div className="w-[270px] rounded-2xl bg-[#07251B]/98 backdrop-blur-xl border border-white/15 shadow-2xl p-4 grid grid-cols-1 gap-1">
                  {LOCATION_LINKS.map((l) => (
                    <a
                      key={l.href}
                      role="menuitem"
                      href={l.href}
                      onClick={() => setLocationsMenuOpen(false)}
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-[#B4F042] transition-colors"
                    >
                      <span className="truncate">{l.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-75" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Sectors menu (links stay in the HTML so crawlers see them) */}
            <div
              className="relative"
              onMouseEnter={() => {
                setSectorsMenuOpen(true);
                setLocationsMenuOpen(false);
                setPestMenuOpen(false);
                setCleaningMenuOpen(false);
              }}
              onMouseLeave={() => setSectorsMenuOpen(false)}
            >
              <button
                type="button"
                aria-expanded={sectorsMenuOpen}
                aria-haspopup="menu"
                onClick={() => setSectorsMenuOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 text-[12px] font-medium tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  sectorsMenuOpen ? 'text-[#2E7D32]' : 'text-[#14201A] hover:text-[#2E7D32]'
                }`}
              >
                <span>SECTORS</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    sectorsMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div role="menu" aria-label="Sectors" className={`${sectorsMenuOpen ? '' : 'hidden'} absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50`}>
                <div className="w-[540px] rounded-2xl bg-[#07251B]/98 backdrop-blur-xl border border-white/15 shadow-2xl p-4 grid grid-cols-3 gap-1">
                  {SECTOR_LINKS.map((l) => (
                    <a
                      key={l.href}
                      role="menuitem"
                      href={l.href}
                      onClick={() => setSectorsMenuOpen(false)}
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-[#B4F042] transition-colors"
                    >
                      <span className="truncate">{l.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-75" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {NAV_LINKS.slice(2).map((link) => (
              <a
                key={link.label}
                href={link.href ?? `#${link.anchor}`}
                onClick={(e) => {
                  if (link.href) return; // real page: handled by the app-wide link router
                  e.preventDefault();
                  if (link.anchor === 'quote') {
                    onOpenQuote(activeBookingTitle);
                  } else {
                    onNavigatePage('home', link.anchor);
                  }
                }}
                className="text-[12px] font-medium tracking-wider text-[#14201A] hover:text-[#2E7D32] transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Lime pill CTA + Search icon + 2-line Menu button */}
          <div className="flex items-center gap-1.5 sm:gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onOpenQuote(activeBookingTitle)}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold text-[#07251B] bg-[#B4F042] hover:bg-[#A3E130] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer active:scale-95"
            >
              Get A Quote
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search pest and cleaning services"
              className="min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-[#14201A] hover:text-[#2E7D32] transition-colors cursor-pointer active:scale-95"
            >
              <Search className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="min-w-[44px] min-h-[44px] rounded-lg flex flex-col items-center justify-center gap-1.5 text-[#14201A] hover:text-[#2E7D32] transition-colors cursor-pointer active:scale-95"
            >
              <span className="w-5 h-0.5 bg-current rounded-full block" />
              <span className="w-5 h-0.5 bg-current rounded-full block" />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-Over Navigation & Pest Control Menu Drawer */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation and pest control services"
          className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <div
            className="bg-[#09241A] text-white w-full max-w-sm h-full p-7 flex flex-col justify-between border-l border-white/15 overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-white/10 mb-6">
                <span className="inline-flex items-center px-3 py-1.5 rounded-xl bg-white shadow-xs">
                  <img
                    src="/assets/aistudio/logo-1-2__1__44df3417-448.webp" width={448} height={127}
                    alt="Al Jazeerah Pest Control Services"
                    referrerPolicy="no-referrer"
                    className="h-8 w-auto object-contain select-none"
                  />
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close drawer"
                  className="w-10 h-10 rounded-lg border border-white/15 flex items-center justify-center hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex flex-col gap-1.5 mb-6">
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onNavigatePage('home', 'home');
                  }}
                  className="py-2.5 px-3 rounded-lg text-left text-sm font-medium tracking-wider text-white/90 hover:bg-white/10 hover:text-[#B4F042] transition-colors cursor-pointer"
                >
                  HOME
                </button>

                <button
                  type="button"
                  aria-expanded={mobileMenu === 'pest'}
                  onClick={() => setMobileMenu((m) => (m === 'pest' ? null : 'pest'))}
                  className="py-2.5 px-3 rounded-lg flex items-center justify-between text-sm font-medium tracking-wider text-[#B4F042] bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <span>PEST CONTROL</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileMenu === 'pest' ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {mobileMenu === 'pest' && (
                  <div className="pl-3 pr-1 py-1.5 space-y-1 border-l border-white/15 ml-3">
                    {PEST_MENU_ITEMS.map((item) => {
                      const isActive = activePage === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleServiceItemClick(item)}
                          className={`w-full py-2 px-3 rounded-lg text-left text-xs font-medium flex items-center justify-between transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-[#C4F44E] text-[#05412D]'
                              : 'text-white/80 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          <span>{item.label}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      );
                    })}
                  </div>
                )}

                <button
                  type="button"
                  aria-expanded={mobileMenu === 'cleaning'}
                  onClick={() => setMobileMenu((m) => (m === 'cleaning' ? null : 'cleaning'))}
                  className="py-2.5 px-3 rounded-lg flex items-center justify-between text-sm font-medium tracking-wider text-[#B4F042] bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <span>CLEANING</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileMenu === 'cleaning' ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {mobileMenu === 'cleaning' && (
                  <div className="pl-3 pr-1 py-1.5 space-y-1 border-l border-white/15 ml-3">
                    {CLEANING_MENU_ITEMS.map((item) => {
                      const isActive = activePage === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleServiceItemClick(item)}
                          className={`w-full py-2 px-3 rounded-lg text-left text-xs font-medium flex items-center justify-between transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-[#C4F44E] text-[#05412D]'
                              : 'text-white/80 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          <span>{item.label}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      );
                    })}
                  </div>
                )}

                <button
                  type="button"
                  aria-expanded={mobileMenu === 'locations'}
                  onClick={() => setMobileMenu((m) => (m === 'locations' ? null : 'locations'))}
                  className="py-2.5 px-3 rounded-lg flex items-center justify-between text-sm font-medium tracking-wider text-[#B4F042] bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <span>LOCATIONS</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${mobileMenu === 'locations' ? 'rotate-180' : ''}`}
                  />
                </button>

                {mobileMenu === 'locations' && (
                  <div className="pl-3 pr-1 py-1.5 space-y-1 border-l border-white/15 ml-3">
                    {LOCATION_LINKS.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        onClick={() => setDrawerOpen(false)}
                        className="w-full py-2 px-3 rounded-lg text-left text-xs font-medium flex items-center justify-between text-white/80 hover:bg-white/10 hover:text-white transition-colors"
                      >
                        <span>{l.label}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  aria-expanded={mobileMenu === 'sectors'}
                  onClick={() => setMobileMenu((m) => (m === 'sectors' ? null : 'sectors'))}
                  className="py-2.5 px-3 rounded-lg flex items-center justify-between text-sm font-medium tracking-wider text-[#B4F042] bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <span>SECTORS</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${mobileMenu === 'sectors' ? 'rotate-180' : ''}`}
                  />
                </button>

                {mobileMenu === 'sectors' && (
                  <div className="pl-3 pr-1 py-1.5 space-y-1 border-l border-white/15 ml-3">
                    {SECTOR_LINKS.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        onClick={() => setDrawerOpen(false)}
                        className="w-full py-2 px-3 rounded-lg text-left text-xs font-medium flex items-center justify-between text-white/80 hover:bg-white/10 hover:text-white transition-colors"
                      >
                        <span>{l.label}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    ))}
                  </div>
                )}

                {NAV_LINKS.slice(1).map((link) =>
                  link.href ? (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={() => setDrawerOpen(false)}
                      className="py-2.5 px-3 rounded-lg text-left text-sm font-medium tracking-wider text-white/90 hover:bg-white/10 hover:text-[#B4F042] transition-colors"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <button
                      key={link.label}
                      type="button"
                      onClick={() => {
                        setDrawerOpen(false);
                        onNavigatePage('home', link.anchor);
                      }}
                      className="py-2.5 px-3 rounded-lg text-left text-sm font-medium tracking-wider text-white/90 hover:bg-white/10 hover:text-[#B4F042] transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  )
                )}
              </nav>

              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenQuote(activeBookingTitle);
                }}
                className="w-full py-3 px-5 rounded-full text-sm font-semibold text-[#07251B] bg-[#B4F042] hover:bg-[#A3E130] transition-colors cursor-pointer"
              >
                Get A Quote
              </button>
            </div>

            <div className="pt-6 mt-6 border-t border-white/10 text-sm text-[#B8C9C0] space-y-2">
              <a href="tel:+971557207420" className="flex items-center gap-2 min-h-[44px] text-white font-semibold tabular-nums">
                <PhoneCall className="w-4 h-4 text-[#B4F042]" aria-hidden="true" />
                +971 55 720 7420
              </a>
              <p className="text-xs">Dubai, UAE</p>
              <p className="text-xs">Open 24/7 Emergency Dispatch</p>
            </div>
          </div>
        </div>
      )}

      {/* Quick Search Modal (Bottom Sheet on Mobile, Centered on Desktop) */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search services and areas"
          className="fixed inset-0 z-50 flex items-end sm:items-start justify-center p-0 sm:pt-24 sm:px-4 bg-black/65 backdrop-blur-xs"
          onClick={(e) => {
            // no stopPropagation inside: GTM and in-app links need the click to reach document
            if (e.target === e.currentTarget) setSearchOpen(false);
          }}
        >
          <div
            className="bg-white rounded-t-3xl sm:rounded-2xl border border-[#DCE4DD] max-w-lg w-full max-h-[85vh] flex flex-col p-5 sm:p-6 shadow-2xl pb-safe animate-sheet-up"
          >
            <div className="sm:hidden w-10 h-1.5 bg-[#CFD9D1] rounded-full mx-auto mb-3 shrink-0" />
            <div className="flex items-center justify-between gap-3 mb-4 shrink-0">
              <h3 className="font-display font-bold text-lg text-[#14201A]">
                Search Services &amp; Areas
              </h3>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="w-11 h-11 rounded-xl border border-[#DCE4DD] flex items-center justify-center text-[#3F4E46] hover:bg-[#EFF4F0] cursor-pointer active:scale-95"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <input
              type="search"
              autoFocus
              aria-label="Search services and areas"
              placeholder="Try cockroach, villa cleaning, Marina…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-11 px-4 rounded-lg border border-[#CFD9D1] bg-[#F8FAF8] text-base sm:text-sm text-[#14201A] focus:outline-none focus:ring-2 focus:ring-[#2E7D32] mb-4 shrink-0"
            />

            <ul className="space-y-1.5 max-h-64 overflow-y-auto">
              {filteredResults.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleServiceItemClick(item)}
                    className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-[#EFF4F0] transition-colors text-left cursor-pointer"
                  >
                    <div>
                      <div className="font-display font-semibold text-sm text-[#14201A]">
                        {item.label}
                      </div>
                      <div className="text-xs text-[#5A6B62]">{item.tagline}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#2E7D32]" />
                  </button>
                </li>
              ))}
              {filteredAreas.map((a) => (
                <li key={a.href}>
                  <a
                    href={a.href}
                    onClick={() => setSearchOpen(false)}
                    className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-[#EFF4F0] transition-colors"
                  >
                    <div>
                      <div className="font-display font-semibold text-sm text-[#14201A]">
                        Pest Control in {a.name}
                      </div>
                      <div className="text-xs text-[#5A6B62]">{a.city}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#2E7D32]" />
                  </a>
                </li>
              ))}
              {filteredResults.length === 0 && filteredAreas.length === 0 && (
                <li className="py-6 text-center text-sm text-[#5A6B62]">
                  Nothing found. Try &ldquo;Termite&rdquo;, &ldquo;Villa Cleaning&rdquo; or an area like &ldquo;Al Barsha&rdquo;.
                </li>
              )}
            </ul>
          </div>
        </div>
      )}
    </>
  );
};
