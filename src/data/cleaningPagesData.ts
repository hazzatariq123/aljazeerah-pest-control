import type { PestLandingConfig } from './pestPagesData';

export type CleaningPageId =
  | 'cleaning'
  | 'general-cleaning'
  | 'villa-cleaning'
  | 'glass-cleaning'
  | 'water-tank-cleaning'
  | 'elevator-cleaning'
  | 'elevator-polishing'
  | 'paper-removal';

export const CLEANING_LANDING_PAGES: Record<CleaningPageId, PestLandingConfig> = {
  cleaning: {
    id: 'cleaning',
    categoryGroup: 'cleaning',
    breadcrumbName: 'Cleaning Services',
    navLabel: 'All Cleaning Services',
    heroTopWord: 'CLEANING',
    heroBottomWord: 'SERVICES',
    heroBadge: 'Indoor & Outdoor Deep Cleaning · Dubai, Sharjah & Ajman',
    heroDescription:
      'Optimum-quality indoor and outdoor cleaning services for houses, luxury villas, high-rise buildings, offices, shops, and hotels across the UAE—delivered by trained specialists using modern steam, tank disinfection, and glass restoration equipment.',
    heroImage: '/assets/cleaning/cleaning-hub-hero.webp',
    heroAlt: 'Trained commercial cleaning crew operating floor scrubber and squeegee in sunlit glass lobby',
    heroPrimaryCta: 'Book Cleaning Inspection',
    heroSecondaryCta: 'View Cleaning Process',
    statValue: '10K+',
    statLabel: 'Spaces Cleaned in UAE',
    statNote: 'Villa deep cleaning · Municipality tank disinfection · Elevator & glass care',
    showcaseImage: '/assets/cleaning/cleaning-hub-section2.webp',
    showcaseAlt: 'Uniformed cleaning specialist operating commercial floor washer in bright modern office interior',
    guaranteeEyebrow: '100% Spotless Satisfaction',
    guaranteeSubheading: 'Residential & Commercial Hygiene',
    whyPill: 'Complete UAE Cleaning Division',
    whyHeading:
      'Optimum Indoor & Outdoor Cleaning for Villas, High-Rise Buildings, Shops & Hotels!',
    whyDescription:
      'We facilitate top-tier indoor and outdoor cleaning across Dubai, Sharjah, and Ajman with a highly trained workforce and specialized modern equipment—covering villa deep cleaning, crystal-clear facade glass washing, certified water tank disinfection, and elevator cab restoration.',
    highlightsHeading: 'Why Choose Our Cleaning Services:',
    highlights: [
      'Trained indoor & outdoor cleaning specialists across Dubai, Sharjah & Ajman',
      'Full coverage: villas, apartments, high-rise facades, shops & hotels',
      'Dubai Municipality-compliant water tank disinfection & sanitization',
      'Modern streak-free window equipment & HEPA deep-extraction tools',
      'Specialized elevator cab sanitization, metal polishing & shaft cleanup',
      'Transparent upfront quotes with free on-site cleaning assessments',
    ],
    primaryCtaText: 'Book Free Cleaning Assessment',
    bookingServiceTitle: 'General Cleaning Service',
    protocolPill: 'Our Cleaning Workflow',
    protocolHeading: '4-Step Deep Cleaning & Sanitization Standard',
    treatmentMethods: [
      {
        number: '01',
        title: 'Site Walkthrough & Surface Audit',
        tag: 'Tailored Plan',
        description:
          'We evaluate marble flooring, glass buildup, tank sediment, or elevator finishes so the exact safe chemistry and tools are assigned.',
      },
      {
        number: '02',
        title: 'HEPA Extraction & Wash',
        tag: 'Allergen & Dust Removal',
        description:
          'Industrial dry vacuums, pressure washers, and microfiber mops lift deeply embedded desert dust from ledges, grout, and sills.',
      },
      {
        number: '03',
        title: 'Hospital-Grade Disinfection',
        tag: 'Eco-Safe Chemistry',
        description:
          'Non-toxic municipality-approved sanitizers eliminate odors, germs, and algae residue across kitchens, bathrooms, and water tanks.',
      },
      {
        number: '04',
        title: 'Polish & Final Quality Check',
        tag: 'Zero-Streak Finish',
        description:
          'Supervisors inspect chrome fixtures, glass clarity, stainless lift doors, and corners before client sign-off.',
      },
    ],
    speciesPill: 'Core Cleaning Divisions',
    speciesRightLabel: 'Included Coverage',
    speciesHeading: 'Specialized Cleaning Services We Deliver',
    speciesSubheading:
      'From residential move-in deep cleans to specialized municipal water tank disinfection and commercial elevator polishing.',
    species: [
      {
        name: 'General & Villa Cleaning',
        latin: 'Deep Residential Sanitization',
        habitat: 'Marble floors, bedrooms, kitchens, high ceilings & chandeliers',
        risk: 'Removes desert dust, post-renovation residue, and move-out grime.',
        protocol: 'Full-Team Deep Clean',
      },
      {
        name: 'High-Rise & Home Glass',
        latin: 'Streak-Free Restoration',
        habitat: 'Villa windows, glass railings, storefronts & skylight facades',
        risk: 'Strips hard-water stains, sand film, and haze before glass etches.',
        protocol: 'Deionized Pure-Water Wash',
      },
      {
        name: 'Water Tank Disinfection',
        latin: 'Municipality Compliant',
        habitat: 'Underground & rooftop GRP/concrete potable water tanks',
        risk: 'Eliminates silt sediment, algae biofilms, and Legionella risks.',
        protocol: 'Drain + Scrub + Chlorine Flush',
      },
      {
        name: 'Elevator Care & Polishing',
        latin: 'Commercial Building Hygiene',
        habitat: 'Lift cabs, stainless steel doors, call panels & shaft gaps',
        risk: 'Removes fingerprints, tarnish scratches, odor, and jammed paper debris.',
        protocol: 'Sanitize + Stainless Buff',
      },
    ],
    tipsPill: 'Cleaning Best Practices',
    tipsHeading: '6 Tips to Keep UAE Homes & Buildings Spotless Longer',
    tipsSubheading:
      'Practical maintenance habits between professional deep-cleaning visits to protect finishes in Dubai’s sandy, humid climate.',
    preventionTips: [
      {
        step: '01',
        title: 'Service Water Tanks Twice Yearly',
        description:
          'Schedule tank draining and chlorination every 6 months to meet Dubai Municipality hygiene standards.',
        iconKey: 'droplets',
      },
      {
        step: '02',
        title: 'Clear Desert Dust Off Window Tracks',
        description:
          'Vacuum sliding door grooves monthly before fine sand scratches frames or clogs weep drains.',
        iconKey: 'wind',
      },
      {
        step: '03',
        title: 'Avoid Acidic Cleaners on Marble',
        description:
          'Use neutral-pH stone soaps on villa marble floors rather than vinegar or bleach that dulls gloss.',
        iconKey: 'sparkles',
      },
      {
        step: '04',
        title: 'Sanitize Lift Buttons Daily',
        description:
          'High-touch elevator call panels benefit from alcohol-free safe wipes that never fog brass or steel.',
        iconKey: 'shield',
      },
      {
        step: '05',
        title: 'Wash Hard-Water Spot Marks Early',
        description:
          'Wipe sprinkler overspray and shower glass weekly so mineral deposits never etch permanently.',
        iconKey: 'eye',
      },
      {
        step: '06',
        title: 'Keep Service Shafts Debris-Free',
        description:
          'Prevent loose flyers and packaging from slipping down elevator door sills into mechanical pits.',
        iconKey: 'layers',
      },
    ],
    emergencyBadge: 'Same-Day Cleaning Crew Dispatch',
    emergencyHeading:
      'Need Spotless Villa, Glass, Tank, or Elevator Cleaning Today in Dubai & Sharjah?',
    emergencyDescription:
      'Book an instant on-site assessment for one-time deep cleaning or discounted monthly building maintenance contracts.',
    faqHeading: 'Cleaning Services Questions & Answers',
    faqs: [
      {
        id: 'clean-hub-faq-1',
        question: 'Do your cleaning teams bring all detergents, ladders, and machinery?',
        answer:
          'Yes. Every crew arrives fully equipped with HEPA vacuums, floor scrubbers, pure-water glass poles, steam units, and eco-safe municipality-approved detergents.',
      },
      {
        id: 'clean-hub-faq-2',
        question: 'Can we book pest control and deep cleaning together before moving in?',
        answer:
          'Yes! Scheduling deep villa cleaning right ahead of or coordinated with move-in pest protection saves time and delivers a spotless, protected home before furniture arrives.',
      },
      {
        id: 'clean-hub-faq-3',
        question: 'Are your cleaning solutions safe for infants, pets, and marble stone?',
        answer:
          'Yes. We select stone-safe neutral-pH solutions and low-toxicity sanitizers tailored to each surface.',
      },
      {
        id: 'clean-hub-faq-4',
        question: 'Do you provide weekly or monthly contracts for offices and residential towers?',
        answer:
          'Yes. Facility managers and property owners across Dubai, Sharjah, and Ajman use our flexible weekly, bi-weekly, and monthly care plans.',
      },
    ],
  },

  'general-cleaning': {
    id: 'general-cleaning',
    categoryGroup: 'cleaning',
    breadcrumbName: 'General Cleaning',
    navLabel: 'General Cleaning',
    heroTopWord: 'GENERAL',
    heroBottomWord: 'CLEANING',
    heroBadge: 'Flat-Rate Home & Office Deep Cleaning · Dubai, Sharjah & Ajman',
    heroDescription:
      'Transform dirty homes, apartments, and workspaces into pristine, allergen-free living environments. Flat-rate weekly, biweekly, or one-time general cleaning with hospital-grade sanitization across Dubai & Sharjah.',
    heroImage: '/assets/cleaning/general-cleaning-hero.webp',
    heroAlt: 'Cleaning specialist vacuuming spotless modern apartment living room carpet',
    heroPrimaryCta: 'Schedule Home Cleaning',
    heroSecondaryCta: 'View Cleaning Checklist',
    statValue: '100%',
    statLabel: 'Allergen Removal',
    statNote: 'Weekly, biweekly & monthly plans · Eco-safe detergents · Move-in ready',
    showcaseImage: '/assets/cleaning/general-cleaning-section2.webp',
    showcaseAlt: 'Uniformed technician microfiber mopping hardwood living room floor cleanly',
    guaranteeEyebrow: 'Sparkling Home Guarantee',
    guaranteeSubheading: 'Flat-Rate Weekly & Deep Cleaning',
    whyPill: 'Why Risk Your Family’s Health?',
    whyHeading:
      'Get Your Home Sparkling Clean Today — Hire General Cleaning Service in Dubai Before It’s Too Late!',
    whyDescription:
      'Don’t wait until allergens, bacteria, dust mites, and hidden grime impact your family’s comfort. Our trained general cleaning service transforms apartments, villas, and offices into pristine, healthy spaces with flat-rate pricing for one-time, weekly, biweekly, or monthly visits.',
    highlightsHeading: 'Why Choose Our General Cleaning Service:',
    highlights: [
      'Trained full-time cleaning teams – never random unvetted subcontractors',
      'Removes fine desert dust, allergens, grease buildup & bathroom bacteria',
      'Flat-rate transparent pricing with weekly, biweekly or monthly schedules',
      'Safe eco-friendly sprays gentle on infants, pets & delicate cabinetry',
      'Complete equipment included: steam, HEPA vacuuming & microfiber care',
      '100% satisfaction re-clean promise before our team leaves your door',
    ],
    primaryCtaText: 'Book General Cleaning Today',
    bookingServiceTitle: 'General Cleaning Service',
    protocolPill: 'Our General Cleaning Steps',
    protocolHeading: '4-Stage Whole-Home Sanitization System',
    treatmentMethods: [
      {
        number: '01',
        title: 'Ceiling-to-Floor Dry Dusting',
        tag: 'AC Vents & Fans',
        description:
          'Microfiber extension wands clear AC diffusers, crown moldings, light fixtures, and curtain pelmets before floor washing.',
      },
      {
        number: '02',
        title: 'Kitchen Degrease & Descale',
        tag: 'Appliances & Backsplashes',
        description:
          'Scrub stove hoods, sink faucets, tile grout, and cabinet faces with food-safe degreasing agents.',
      },
      {
        number: '03',
        title: 'Bathroom Disinfection',
        tag: 'Tiles, Glass & Fixtures',
        description:
          'Steam-clean shower enclosures, chrome hardware, vanities, and floor drains for hygienic brilliance.',
      },
      {
        number: '04',
        title: 'HEPA Vacuum & Damp Polish',
        tag: 'Zero Residue',
        description:
          'Deep vacuum sofa crevices, baseboards, and floor corners followed by streak-free neutral mopping.',
      },
    ],
    speciesPill: 'Rooms Covered',
    speciesRightLabel: 'Included Checklist',
    speciesHeading: 'Every Zone Included in General Cleaning',
    speciesSubheading:
      'Structured room-by-room attention ensures forgotten corners behind appliances and closets stay consistently fresh.',
    species: [
      {
        name: 'Living Rooms & Lounges',
        latin: 'High-Traffic Comfort',
        habitat: 'Sofa cushions, TV consoles, baseboards, sliding tracks & lights',
        risk: 'Traps tracked sand, pet hair, and AC duct particulates quickly.',
        protocol: 'HEPA Vacuum + Microfiber Wipe',
      },
      {
        name: 'Kitchens & Pantries',
        latin: 'Food-Prep Hygiene',
        habitat: 'Range hoods, backsplash grout, cabinet handles & stainless sinks',
        risk: 'Accumulates aerosolized cooking grease that attracts pantry pests.',
        protocol: 'Food-Safe Degrease + Sanitize',
      },
      {
        name: 'Bedrooms & Wardrobes',
        latin: 'Dust-Free Sleep',
        habitat: 'Under-bed clearance, closet mirrors, sills & headboard ledges',
        risk: 'Harbors dust mites and dry skin lint impacting respiratory wellness.',
        protocol: 'Allergen Vacuum + Mirror Buff',
      },
      {
        name: 'Bathrooms & Laundry',
        latin: 'Limescale & Odor Free',
        habitat: 'Shower glass, vanity stone, exhaust grilles & tile corners',
        risk: 'Humid moisture breeds hard-water film and musty soap scum.',
        protocol: 'Steam Descale + Disinfect',
      },
    ],
    tipsPill: 'Home Care Routine',
    tipsHeading: '6 Everyday Tips to Maintain a Fresh, Hygienic Apartment',
    tipsSubheading:
      'Simple habits shared by our Dubai general cleaning supervisors to keep dust and humidity under control.',
    preventionTips: [
      {
        step: '01',
        title: 'Clean AC Return Grilles Bi-Weekly',
        description:
          'Wiping dusty AC filter grates improves indoor air quality and slows dust fallout on furniture.',
        iconKey: 'wind',
      },
      {
        step: '02',
        title: 'Use Doormats at Balcony Sliders',
        description:
          'Double-trap dust mats catch fine desert grit before it scratches wood or porcelain tile.',
        iconKey: 'home',
      },
      {
        step: '03',
        title: 'Squeegee Glass After Hot Showers',
        description:
          'A 20-second wipe prevents stubborn calcium rings from bonding to frameless shower doors.',
        iconKey: 'droplets',
      },
      {
        step: '04',
        title: 'Degrease Extractor Filters Monthly',
        description:
          'Soak range-hood aluminum mesh filters in warm dish soap to stop sticky grease drips.',
        iconKey: 'utensils',
      },
      {
        step: '05',
        title: 'Color-Code Kitchen & Bath Cloths',
        description:
          'Keep separate microfiber cloths for kitchen counters, glass mirrors, and bathroom fixtures.',
        iconKey: 'sparkles',
      },
      {
        step: '06',
        title: 'Schedule Quarterly Deep Scrubs',
        description:
          'Move refrigerators, sofas, and beds seasonally to clear hidden lint traps underneath.',
        iconKey: 'shield',
      },
    ],
    emergencyBadge: 'Same-Day & Weekend Slots Open',
    emergencyHeading:
      'Breathe Easier Tonight — Book Trusted General Cleaning in Dubai & Sharjah',
    emergencyDescription:
      'Flat-rate pricing for studio apartments, family homes, and corporate offices with zero hidden add-ons.',
    faqHeading: 'General Cleaning Questions & Answers',
    faqs: [
      {
        id: 'gen-clean-faq-1',
        question: 'What is the difference between general cleaning and deep cleaning?',
        answer:
          'General cleaning maintains clean kitchens, baths, dusting, vacuuming, and floors weekly or biweekly, while deep cleaning tackles built-up cabinet grime, grout scrubbing, behind appliances, and window tracks.',
      },
      {
        id: 'gen-clean-faq-2',
        question: 'Do I need to supply mops, vacuums, or cleaning liquids?',
        answer:
          'No. Our teams arrive with commercial HEPA vacuums, steam tools, buckets, ladders, and municipality-approved eco-safe cleaners.',
      },
      {
        id: 'gen-clean-faq-3',
        question: 'Can I book a recurring weekly or biweekly cleaning schedule?',
        answer:
          'Yes! We offer discounted flat-rate weekly, biweekly, and monthly maintenance visits tailored to your preferred day and time window.',
      },
      {
        id: 'gen-clean-faq-4',
        question: 'Is move-in / move-out cleaning available before landlord handover?',
        answer:
          'Yes. We perform thorough empty-unit cleaning including interior wardrobes, kitchen drawers, balcony drains, and glass tracks so you pass inspection smoothly.',
      },
    ],
  },

  'villa-cleaning': {
    id: 'villa-cleaning',
    categoryGroup: 'cleaning',
    breadcrumbName: 'Villa Cleaning',
    navLabel: 'Villa Cleaning',
    heroTopWord: 'VILLA',
    heroBottomWord: 'CLEANING',
    heroBadge: 'Luxury Villa Restoration & Deep Clean · Dubai, Sharjah & Ajman',
    heroDescription:
      'Comprehensive top-to-bottom villa cleaning tackling marble floors, high chandelier ceilings, staircases, kitchens, and outdoor courtyards. Free on-site villa inspection with exact upfront quotations.',
    heroImage: '/assets/cleaning/villa-cleaning-hero.webp',
    heroAlt: 'Spotless luxury Dubai villa grand living hall with mirror-polished marble floor and chandelier',
    heroPrimaryCta: 'Schedule Villa Inspection',
    heroSecondaryCta: 'Explore Villa Scope',
    statValue: '5,000+',
    statLabel: 'Villas Restored',
    statNote: 'Free site inspection · Marble-safe polish · Post-renovation & move-in ready',
    showcaseImage: '/assets/cleaning/villa-cleaning-section2.webp',
    showcaseAlt: 'Gleaming modern villa marble staircase and foyer detailing after deep restoration',
    guaranteeEyebrow: 'Landlord-Deposit Ready',
    guaranteeSubheading: 'Full Interior & Courtyard Care',
    whyPill: 'Transform Your Villa Into Dubai’s Cleanest Home',
    whyHeading:
      'Transform Villa Into Dubai’s Cleanest Home — Hire Professional Villa Cleaning Service Today!',
    whyDescription:
      'Don’t let dust, grime, marble dullness, or construction residue ruin your luxury villa impression. Our uniformed team deep-cleans every corner from high ceilings and chandeliers down to grout joints and outdoor pergolas—starting with a free site inspection and exact no-surprise pricing.',
    highlightsHeading: 'Why Choose Our Villa Cleaning Service:',
    highlights: [
      'Full multi-technician crew tackling 3-to-7+ bedroom UAE villas in one day',
      'Free on-site villa walkthrough & exact quote with zero hidden surcharges',
      'Stone-safe neutral marble, granite & travertine scrubbing and buffing',
      'High-reach dusting for stairwells, chandeliers, AC vents & gypsum ceilings',
      'Outdoor patio paver pressure washing, pergola wash & garage sweep',
      'Ideal for pre-party refresh, post-renovation cleanup & deposit handovers',
    ],
    primaryCtaText: 'Schedule Free Villa Inspection',
    bookingServiceTitle: 'Villa Cleaning Service',
    protocolPill: 'Our Villa Cleaning Method',
    protocolHeading: '4-Phase Luxury Villa Restoration Plan',
    treatmentMethods: [
      {
        number: '01',
        title: 'Free Room-by-Room Assessment',
        tag: 'Exact Quote First',
        description:
          'We inspect stone floor types, paint finishes, kitchen grease load, and exterior patio size to deploy the right crew and machines.',
      },
      {
        number: '02',
        title: 'High Ceiling & Carpentry Scrub',
        tag: 'Built-In Wardrobes',
        description:
          'Deep wipe chandeliers, stair balustrades, closet interiors, and sliding patio aluminum frames across all floors.',
      },
      {
        number: '03',
        title: 'Mechanical Floor Scrubbing',
        tag: 'Marble & Porcelain Safe',
        description:
          'Low-moisture rotary pads lift ingrained dirt from tile grout and restore uniform luster to marble halls without etching.',
      },
      {
        number: '04',
        title: 'Courtyard & Garage Power Wash',
        tag: 'Curb-to-Patio Shine',
        description:
          'Pressure-wash interlock driveways, pool deck tiles, exterior glass doors, and boundary ledges.',
      },
    ],
    speciesPill: 'Villa Zones Treated',
    speciesRightLabel: 'Included Scope',
    speciesHeading: 'Every Villa Space Covered Inside & Out',
    speciesSubheading:
      'Tailored for communities across Palm Jumeirah, Arabian Ranches, Mirdif, Jumeirah, Al Zahia, and Sharjah villas.',
    species: [
      {
        name: 'Grand Majlis & Living Halls',
        latin: 'Marble & High Ceilings',
        habitat: 'Chandeliers, double-height glass, marble floors & recessed lighting',
        risk: 'Shows footprints, construction dust haze, and cloudy floor streaks.',
        protocol: 'Rotary Stone Buff + High Dusting',
      },
      {
        name: 'Show & Grease Kitchens',
        latin: 'Commercial-Grade Clean',
        habitat: 'Exhaust canopies, granite islands, inside pantries & floor drains',
        risk: 'Hidden grease film settles onto tall cabinet crowns and appliances.',
        protocol: 'Steam Degrease + Cabinet Polish',
      },
      {
        name: 'Master Suites & Maid Rooms',
        latin: 'Every Bedroom Wing',
        habitat: 'Built-in wardrobes, balcony doors, en-suite marble & vanity glass',
        risk: 'Desert sand builds up silently inside window channels and closets.',
        protocol: 'Track Vacuum + Full Sanitization',
      },
      {
        name: 'Patios, Garages & Pool Decks',
        latin: 'Outdoor Exterior Zones',
        habitat: 'Interlock pavers, pergolas, outdoor kitchens & boundary walls',
        risk: 'Sandstorms coat outdoor furniture and block terrace drain grates.',
        protocol: 'Pressure Wash + Deck Scrub',
      },
    ],
    tipsPill: 'Villa Owner Checklist',
    tipsHeading: '6 Tips to Keep Luxury Villas Spotless Through UAE Sandstorms',
    tipsSubheading:
      'Protect expensive villa marble, woodwork, and outdoor terraces year-round.',
    preventionTips: [
      {
        step: '01',
        title: 'Clean Post-Sandstorm Window Sills Fast',
        description:
          'Clear fine grit off stone window ledges and door tracks promptly so wind-blown sand won’t scratch tracks.',
        iconKey: 'wind',
      },
      {
        step: '02',
        title: 'Felt-Pad All Heavy Dining Chairs',
        description:
          'Prevent abrasive sand grains under chair legs from etching polished marble villa halls.',
        iconKey: 'layers',
      },
      {
        step: '03',
        title: 'Service AC Ducts & Diffusers Annually',
        description:
          'Stops grey soot rings from forming around white gypsum ceiling vents in living rooms.',
        iconKey: 'sparkles',
      },
      {
        step: '04',
        title: 'Flush Patio & Roof Drains Before Rain',
        description:
          'Clear windblown leaves and sediment from courtyard drains to prevent murky terrace pooling.',
        iconKey: 'droplets',
      },
      {
        step: '05',
        title: 'Book Move-In Scrub Before Unpacking',
        description:
          'Empty villas allow deep access behind appliances, inside cupboards, and onto floor grout seams.',
        iconKey: 'home',
      },
      {
        step: '06',
        title: 'Protect Grout Lines With Neutral Wash',
        description:
          'Skip harsh acidic descalers on natural travertine and limestone bathrooms.',
        iconKey: 'shield',
      },
    ],
    emergencyBadge: 'Same-Day Free Villa Estimate',
    emergencyHeading:
      'Moving Into a New Villa or Preparing for Guests? Book Complete Villa Cleaning',
    emergencyDescription:
      'Full uniformed crew, rotary floor machines, pressure washers, and exact upfront quotations across UAE.',
    faqHeading: 'Villa Cleaning Questions & Answers',
    faqs: [
      {
        id: 'villa-faq-1',
        question: 'How long does it take to deep-clean a 4- or 5-bedroom villa?',
        answer:
          'Depending on whether the villa is furnished or empty/post-renovation, a dedicated team of 4 to 6 cleaners typically completes everything thoroughly in 5 to 8 hours.',
      },
      {
        id: 'villa-faq-2',
        question: 'Do you handle post-construction paint spots and cement haze on tiles?',
        answer:
          'Yes! We use safe non-scratch scrapers and specialty post-builder removers calibrated not to scratch porcelain or glass.',
      },
      {
        id: 'villa-faq-3',
        question: 'Are outdoor patios, pergolas, and driveways included?',
        answer:
          'Yes—we include courtyard sweeping and can add pressure washing for interlock pavers, perimeter walls, and pool surrounds.',
      },
      {
        id: 'villa-faq-4',
        question: 'Can I request a free site inspection before locking in the price?',
        answer:
          'Always. We inspect your villa in person at zero charge and provide a fixed final quotation with no surprise add-ons.',
      },
    ],
  },

  'glass-cleaning': {
    id: 'glass-cleaning',
    categoryGroup: 'cleaning',
    breadcrumbName: 'Glass Cleaning',
    navLabel: 'Glass Cleaning',
    heroTopWord: 'GLASS',
    heroBottomWord: 'CLEANING',
    heroBadge: 'Villa Windows, Storefronts & High-Rise Glass · Dubai & UAE',
    heroDescription:
      'Restore crystal-clear views before mineral haze becomes permanent. Specialized streak-free cleaning for luxury villa windows, glass facades, storefronts, railings, and hard-water shower enclosures.',
    heroImage: '/assets/cleaning/glass-cleaning-hero.webp',
    heroAlt: 'Commercial rope-access window cleaning specialists washing high-rise glass curtain wall facade',
    heroPrimaryCta: 'Book Glass Restoration',
    heroSecondaryCta: 'See Glass Method',
    statValue: '100%',
    statLabel: 'Streak-Free Finish',
    statNote: 'Hard-water scale removal · Pure-water telescopic poles · Interior & exterior',
    showcaseImage: '/assets/cleaning/glass-cleaning-section2.webp',
    showcaseAlt: 'Close-up of precision window squeegee restoring crystal transparency across sunlit glass',
    guaranteeEyebrow: 'Zero-Scratch Crystal Clarity',
    guaranteeSubheading: 'Hard-Water & Sand Haze Removal',
    whyPill: 'Restore Crystal-Clear Views Safely',
    whyHeading:
      'Call Expert Glass Cleaning Service in Dubai Before Haziness Becomes Permanent!',
    whyDescription:
      'Desert dust, sprinkler hard-water deposits, and urban pollution permanently etch costly glass if left untreated or scrubbed with abrasive DIY pads. Our specialists protect surrounding marble and furniture with drop cloths and restore streak-free transparency across villa windows, storefronts, railings, and shower doors.',
    highlightsHeading: 'Why Choose Our Glass Cleaning Service:',
    highlights: [
      'Removes stubborn hard-water mineral scale, sand haze & construction specks',
      'Pure deionized water-fed poles leave zero soap film or sun streaks',
      'Full interior floor, hardwood & furniture protection with clean drop cloths',
      'Covers double-height villa windows, glass balustrades, skylights & offices',
      'Commercial storefront & lobby glass maintenance plans at flexible hours',
      'Scratch-free optical blades and final sunlight-angle inspection guarantee',
    ],
    primaryCtaText: 'Schedule Free Glass Cleaning Quote',
    bookingServiceTitle: 'Glass Cleaning Service',
    protocolPill: 'Our Glass Cleaning Steps',
    protocolHeading: '4-Step Zero-Streak Glass Restoration Process',
    treatmentMethods: [
      {
        number: '01',
        title: 'Glass Surface & Seal Audit',
        tag: 'Tinted & Coated Safe',
        description:
          'Identify UV window film, low-E architectural coatings, or hard-water stains so non-abrasive safe formulas are selected.',
      },
      {
        number: '02',
        title: 'Surrounding Zone Protection',
        tag: 'Clean Drop Cloths',
        description:
          'Mask adjacent wood flooring, travertine sills, and sofa upholstery carefully before wet washing begins.',
      },
      {
        number: '03',
        title: 'Mineral Descale & Deionized Wash',
        tag: 'No Hard-Water Spots',
        description:
          'Dissolve baked desert grit and sprinkler deposits from frames, tracks, and panes using pure streak-free wash solutions.',
      },
      {
        number: '04',
        title: 'Optical Squeegee & Track Detail',
        tag: 'Crystal Transparency',
        description:
          'Edge-detail silicone seals, corners, and sliding channels followed by an angled sunlight quality verification.',
      },
    ],
    speciesPill: 'Glass Surfaces Treated',
    speciesRightLabel: 'Typical Buildup',
    speciesHeading: 'All Residential & Commercial Glass Restored',
    speciesSubheading:
      'Tailored chemistry and reach gear for delicate tinted villa panes, frameless showers, and multi-story storefronts.',
    species: [
      {
        name: 'Villa Windows & Sliders',
        latin: 'Floor-to-Ceiling Panes',
        habitat: 'Patio sliding doors, upper landing panes & dusty aluminum tracks',
        risk: 'Wind-blown sand scratches seal gaskets and obscures garden views.',
        protocol: 'Track Vacuum + Pure-Water Squeegee',
      },
      {
        name: 'Balcony Glass Railings',
        latin: 'Handrails & Pool Fences',
        habitat: 'Terrace windbreaks, stainless glass clamps & saltwater/chlorine spray',
        risk: 'Pool splashes and humidity bake thick chalky spots onto tempered panels.',
        protocol: 'Mineral Descale + Hydrophobic Buff',
      },
      {
        name: 'Commercial Storefronts',
        latin: 'Showrooms & Offices',
        habitat: 'Street-level display glass, revolving doors & office glass partitions',
        risk: 'Smudged entry doors and haze dim retail displays and natural light.',
        protocol: 'Zero-Glare Polish + Frame Wipe',
      },
      {
        name: 'Shower Glass & Skylights',
        latin: 'Calcified Enclosures',
        habitat: 'Frameless marble bath panels, overhead atrium glass & mirrors',
        risk: 'Soap scum and calcium mist turn clear spa enclosures foggy.',
        protocol: 'Non-Acid Scale Lift + Spot Guard',
      },
    ],
    tipsPill: 'Glass Care Tips',
    tipsHeading: '6 Tips to Prevent Permanent Glass Haze in Dubai',
    tipsSubheading:
      'Simple preventive tweaks that keep windows sparkling longer without risking scratched coatings.',
    preventionTips: [
      {
        step: '01',
        title: 'Aim Lawn Sprinklers Off Windows',
        description:
          'Turn irrigation spray heads slightly inward so mineral-rich garden water stops baking onto lower glass panes.',
        iconKey: 'droplets',
      },
      {
        step: '02',
        title: 'Never Dry-Wipe Sandy Windows',
        description:
          'Rinse loose desert grit with water first before wiping with microfiber so sand particles don’t swirl-scratch glass.',
        iconKey: 'wind',
      },
      {
        step: '03',
        title: 'Skip Razor Blades on Tinted Film',
        description:
          'Most UAE villas feature heat-rejecting UV tint that metal scrapers slice instantly.',
        iconKey: 'shield',
      },
      {
        step: '04',
        title: 'Wipe Sliding Tracks Before Rain',
        description:
          'Clean clogged track corners so mud never dries over stainless roller bearings.',
        iconKey: 'layers',
      },
      {
        step: '05',
        title: 'Clean Exterior Glass in Early Shade',
        description:
          'Washing cool morning glass prevents detergent from flashing dry on hot midday sun.',
        iconKey: 'sun',
      },
      {
        step: '06',
        title: 'Polish Chrome & Frame Edges Too',
        description:
          'Wiping oxidized dust off mullions keeps fresh rainwater from streaking straight back across clean glass.',
        iconKey: 'sparkles',
      },
    ],
    emergencyBadge: 'Villa & Commercial Glass Experts',
    emergencyHeading:
      'Bring Back Your Crystal-Clear Dubai Skyline View — Book Streak-Free Glass Cleaning',
    emergencyDescription:
      'Telescopic pure-water equipment, interior furniture protection, and hard-water scale removal across UAE.',
    faqHeading: 'Glass Cleaning Questions & Answers',
    faqs: [
      {
        id: 'glass-faq-1',
        question: 'Can you remove cloudy white hard-water sprinkler stains from villa windows?',
        answer:
          'Yes! We use dedicated glass-safe mineral scale treatments that dissolve baked calcium and magnesium rings without scratching tempered glass.',
      },
      {
        id: 'glass-faq-2',
        question: 'Are window frames, screens, and sliding tracks cleaned too?',
        answer:
          'Yes. Every complete glass service includes wiping exterior aluminum frames, brushing fly mesh screens, and vacuuming dirt out of sliding door grooves.',
      },
      {
        id: 'glass-faq-3',
        question: 'Is your cleaning safe for heat-tinted solar control glass?',
        answer:
          'Yes—we inspect for aftermarket UV tint or low-E reflective coatings beforehand and use ammonia-free, scraper-free neutral solutions.',
      },
      {
        id: 'glass-faq-4',
        question: 'Do you handle high two-story villa atrium windows and balconies?',
        answer:
          'Yes, our teams carry carbon-fiber pure-water extension poles and stabilized safety ladders rated for double-height residential windows and skylights.',
      },
    ],
  },

  'water-tank-cleaning': {
    id: 'water-tank-cleaning',
    categoryGroup: 'cleaning',
    breadcrumbName: 'Water Tank Cleaning',
    navLabel: 'Water Tank Cleaning',
    heroTopWord: 'WATER TANK',
    heroBottomWord: 'CLEANING',
    heroBadge: 'Dubai Municipality Guidelines · Residential & Commercial Tanks',
    heroDescription:
      'Protect your family and tenants from sediment, algae biofilms, and waterborne bacteria like Legionella. Complete draining, high-pressure scrubbing, food-safe disinfection, and optional water quality testing.',
    heroImage: '/assets/cleaning/water-tank-hero.webp',
    heroAlt: 'Trained water tank technician inspecting clean rooftop potable tank overlooking Dubai skyline',
    heroPrimaryCta: 'Book Tank Disinfection',
    heroSecondaryCta: 'View 4-Step Protocol',
    statValue: '100%',
    statLabel: 'Municipality Compliant',
    statNote: 'GRP & concrete tanks · Sediment vacuum · Chlorine flush & water sampling',
    showcaseImage: '/assets/cleaning/water-tank-section2.webp',
    showcaseAlt: 'Sanitized sectional commercial stainless steel rooftop potable water storage tank',
    guaranteeEyebrow: 'Safe Potable Water Guarantee',
    guaranteeSubheading: 'Complete Drain, Scrub & Sanitize',
    whyPill: 'Trusted Water Tank Hygiene Experts',
    whyHeading:
      'Professional Water Tank Cleaning Services in Dubai for Residential & Commercial Properties!',
    whyDescription:
      'Unmaintained water tanks quickly accumulate mud sediment, rust scale, algae, and bacteria like Legionella that threaten health, skin wellness, and building compliance. We deliver fast, strictly hygienic draining, scrubbing, sludge extraction, and municipality-approved disinfection across Dubai, Sharjah & Ajman.',
    highlightsHeading: 'Why Choose Us as Your Water Tank Cleaning Company:',
    highlights: [
      'Fully compliant with Dubai Municipality potable water hygiene standards',
      'Removes bottom sludge, sand sediment, algae slime & rust scale cleanly',
      'Eliminates Legionella & bacterial biofilm risks with certified chlorination',
      'Services rooftop GRP panel tanks, underground villa tanks & commercial towers',
      'Trained confined-space crew wearing sanitized protective coveralls & boots',
      'Fast turnaround minimizing building water shutdown + before/after photo proof',
    ],
    primaryCtaText: 'Schedule Water Tank Cleaning',
    bookingServiceTitle: 'Water Tank Cleaning Service',
    protocolPill: 'Our Tank Disinfection Method',
    protocolHeading: '4-Step Certified Water Tank Cleaning Protocol',
    treatmentMethods: [
      {
        number: '01',
        title: 'Dewatering & Sludge Extraction',
        tag: 'Zero Mess Removal',
        description:
          'Submersible pumps drain standing water cleanly while wet-sludge vacuums remove heavy bottom silt and rust deposits.',
      },
      {
        number: '02',
        title: 'High-Pressure Wall Scrubbing',
        tag: 'Algae & Scale Blast',
        description:
          'Pressurized water jets and soft food-grade brushes scrub ceilings, baffled panel walls, ladders, and float valves.',
      },
      {
        number: '03',
        title: 'Approved Chlorine Disinfection',
        tag: 'Bacteria & Biofilm Kill',
        description:
          'Apply precise municipal-grade sodium hypochlorite solution across all interior tank surfaces to neutralize bacteria safely.',
      },
      {
        number: '04',
        title: 'Fresh Rinse & TDS/Chlorine Check',
        tag: 'Ready for Use',
        description:
          'Flush residual disinfectant thoroughly, refill tank with clean supply water, verify pH/chlorine balance, and issue service report.',
      },
    ],
    speciesPill: 'Tank Systems Serviced',
    speciesRightLabel: 'Common Hazards Found',
    speciesHeading: 'All Tank Types Cleaned & Disinfected',
    speciesSubheading:
      'Every residential villa reservoir and commercial tower tank receives confined-space safety gear and photo documentation.',
    species: [
      {
        name: 'Underground Villa Tanks',
        latin: 'Concrete & Polyethylene',
        habitat: 'Garden courtyard hatches, basement cisterns & pump suction lines',
        risk: 'Seepage sand, stray garden insects, and humid algal growth enter hatches.',
        protocol: 'Sludge Vacuum + Chlorine Flush',
      },
      {
        name: 'Rooftop GRP Panel Tanks',
        latin: 'Sectional Fiber Tanks',
        habitat: 'Villa rooftops, apartment towers & commercial HVAC makeup tanks',
        risk: 'Hot desert sun accelerates warm bacterial incubation if lid gaskets degrade.',
        protocol: 'Panel Joint Scrub + Lid Seal Check',
      },
      {
        name: 'Commercial & Tower Cisterns',
        latin: 'High-Capacity Storage',
        habitat: 'Residential towers, hotels, schools, clinics & warehouses',
        risk: 'Fails municipal audits or spreads cloudy discolored tap water across floors.',
        protocol: 'Staged Dual-Tank Cleaning (Zero Downtime)',
      },
      {
        name: 'Pipeline & Hatch Inspection',
        latin: 'Preventive Integrity',
        habitat: 'Manhole rubber gaskets, overflow mesh & float valves',
        risk: 'Broken vent screens allow dust, pigeons, or lizards into stored water.',
        protocol: 'Mesh Check + Before/After Report',
      },
    ],
    tipsPill: 'Safe Water Maintenance',
    tipsHeading: '6 Essential Water Tank Hygiene Tips for Property Owners',
    tipsSubheading:
      'Keep household shower, cooking, and drinking water crystal clean between scheduled cleanings.',
    preventionTips: [
      {
        step: '01',
        title: 'Clean Every 6 Months Strictly',
        description:
          'UAE municipalities recommend tank disinfection twice annually due to warm ambient storage temperatures.',
        iconKey: 'thermometer',
      },
      {
        step: '02',
        title: 'Inspect Manhole Gaskets & Locks',
        description:
          'Ensure rooftop hatches seal tightly with intact rubber weatherstrips and rusted bolts replaced.',
        iconKey: 'lock',
      },
      {
        step: '03',
        title: 'Keep Fine Mesh on Overflow Pipes',
        description:
          'Intact stainless vent mesh blocks mosquitoes, geckos, and dust from entering tank breathers.',
        iconKey: 'shield',
      },
      {
        step: '04',
        title: 'Flush Stagnant Vacation Lines',
        description:
          'Run taps for several minutes if a villa has been unoccupied during peak summer travel.',
        iconKey: 'droplets',
      },
      {
        step: '05',
        title: 'Watch for Hair-Loss or Cloudy Tap Water',
        description:
          'Unusual odor, brownish tint after supply shutoffs, or skin dryness signals tank sediment accumulation.',
        iconKey: 'eye',
      },
      {
        step: '06',
        title: 'Verify Before & After Photos',
        description:
          'Always demand clear digital photos of your empty scrubbed tank floor before refilling.',
        iconKey: 'sparkles',
      },
    ],
    emergencyBadge: 'Same-Day Tank Sanitization Dispatch',
    emergencyHeading:
      'Protect Your Tap Water Quality — Book Municipality-Safe Tank Cleaning Today',
    emergencyDescription:
      'Fast draining, high-pressure scrubbing, safe chlorination, and before/after photo reporting across Dubai & Sharjah.',
    faqHeading: 'Water Tank Cleaning Questions & Answers',
    faqs: [
      {
        id: 'tank-faq-1',
        question: 'How long will my villa water supply be turned off during tank cleaning?',
        answer:
          'Most standard villa tanks take approximately 90 minutes to 2 hours from draining to refill start, keeping household disruption minimal.',
      },
      {
        id: 'tank-faq-2',
        question: 'Do we get before-and-after photos or inspection proof?',
        answer:
          'Yes! We document tank sediment before draining and share clear photos of the scrubbed walls and sanitized floor prior to refilling, along with completion certificates for commercial buildings.',
      },
      {
        id: 'tank-faq-3',
        question: 'Is the disinfectant safe for bathing and brushing teeth afterward?',
        answer:
          'Yes. After sanitizing, we flush away strong chlorine solution cleanly and verify safe municipal chlorine balance before turning pumps back on.',
      },
      {
        id: 'tank-faq-4',
        question: 'Can you clean dual commercial tanks without shutting down the building?',
        answer:
          'Yes—we isolate and clean one tank chamber at a time while the second chamber keeps water flowing uninterrupted to tenants.',
      },
    ],
  },

  'elevator-cleaning': {
    id: 'elevator-cleaning',
    categoryGroup: 'cleaning',
    breadcrumbName: 'Elevator Cleaning',
    navLabel: 'Elevator Cleaning',
    heroTopWord: 'ELEVATOR',
    heroBottomWord: 'CLEANING',
    heroBadge: 'Lift Cab Sanitization, Tracks & Hygiene · Dubai & UAE',
    heroDescription:
      'Keep your residential tower, mall, hotel, or office lifts spotless, odor-free, and germ-safe. Thorough deep cleaning of cab walls, ceilings, buttons, door tracks, and shafts with flexible daily, weekly, or monthly contracts.',
    heroImage: '/assets/cleaning/elevator-cleaning-hero.webp',
    heroAlt: 'Technician wearing gloves spraying and wiping brushed stainless steel elevator door and button panel',
    heroPrimaryCta: 'Schedule Lift Cleaning',
    heroSecondaryCta: 'View Cleaning Scope',
    statValue: '24/7',
    statLabel: 'Building Care',
    statNote: 'Same-day emergency lift clean · Door tracks & buttons · Odor elimination',
    showcaseImage: '/assets/cleaning/elevator-cleaning-section2.webp',
    showcaseAlt: 'Spotless modern commercial tower triple-elevator marble and brushed steel lobby',
    guaranteeEyebrow: 'Hygienic Ride Experience',
    guaranteeSubheading: 'Cabs, Door Tracks & High-Touch Panels',
    whyPill: 'Commercial & Residential Lift Experts',
    whyHeading:
      'Elevator Cleaning Services in Dubai — Keep Your Building’s Elevators Hygienic & Safe!',
    whyDescription:
      'High-traffic elevators trap lingering odors, fingerprints, spilled beverages, and bacteria on call buttons and handrails. At Al Jazeerah, we don’t just wipe visible glass—we disinfect, deodorize, and deep-clean cab ceilings, stainless walls, buttons, door tracks, and vents with flexible daily, weekly, or monthly maintenance.',
    highlightsHeading: 'Our Elevator Cleaning Services Include:',
    highlights: [
      'Detailed deep cleaning of elevator cabs, mirrors, ceilings & floor mats',
      'Precision vacuuming and scrubbing of recessed aluminum door tracks',
      'Hospital-grade sanitization of high-touch call buttons, panels & handrails',
      'Dusting and cleaning of lift ventilation grilles and ceiling light covers',
      'Available for scheduled night or off-peak commercial service hours',
      'Emergency same-day odor & spill cleanup across Dubai, Sharjah & Ajman',
    ],
    primaryCtaText: 'Book Elevator Cleaning Inspection',
    bookingServiceTitle: 'Elevator Cleaning Service',
    protocolPill: 'Our Elevator Care Steps',
    protocolHeading: '4-Stage Elevator Cab & Track Sanitization',
    treatmentMethods: [
      {
        number: '01',
        title: 'Safety Lockout & Dry Debris Prep',
        tag: 'Zero Trip Risk',
        description:
          'Place clean lobby safety cones, park the car safely on maintenance hold, and extract grit from sill tracks so doors glide quietly.',
      },
      {
        number: '02',
        title: 'Button Panel & Handrail Disinfection',
        tag: 'Alcohol-Safe Touch Care',
        description:
          'Sanitize floor selectors, Braille plates, intercom grilles, and stainless handrails using electronics-safe hospital disinfectants.',
      },
      {
        number: '03',
        title: 'Wall, Mirror & Ceiling Wash',
        tag: 'Streak-Free Gloss',
        description:
          'Clean wood veneer panels, frosted glass, mirrored backs, and LED light diffusers without dripping water into electrical seams.',
      },
      {
        number: '04',
        title: 'Floor Scrub & Air Deodorizing',
        tag: 'Fresh Cabin Finish',
        description:
          'Deep-scrub stone, marble, or rubberized cabin flooring and mist subtle odor-neutralizing fragrance inside ventilation channels.',
      },
    ],
    speciesPill: 'Elevator Zones Treated',
    speciesRightLabel: 'Why Regular Care Matters',
    speciesHeading: 'Every Part of Your Building Lifts Covered',
    speciesSubheading:
      'Designed for office towers, shopping malls, residential buildings, clinics, and service freight lifts.',
    species: [
      {
        name: 'Cab Walls & Mirrors',
        latin: 'Passenger Impression',
        habitat: 'Brushed stainless panels, laminate glass, mirrors & protective pads',
        risk: 'Fingerprints, trolley scuffs, and greasy smudges age lobbies visibly.',
        protocol: 'Non-Abrasive Microfiber Buff',
      },
      {
        name: 'Door Tracks & Sills',
        latin: 'Smooth Mechanical Travel',
        habitat: 'Extruded aluminum sill grooves, bottom door guides & landing seams',
        risk: 'Packed dust, pebbles, and wrappers cause rattling doors and sensor faults.',
        protocol: 'Crevice Brush + HEPA Vacuum',
      },
      {
        name: 'Panels & Handrails',
        latin: 'High-Touch Hygiene',
        habitat: 'Interior COP buttons, hall call plates, stainless rails & key switches',
        risk: 'Touched by hundreds of hands daily, transferring germs quickly.',
        protocol: 'Electronics-Safe Disinfectant',
      },
      {
        name: 'Service & Cargo Lifts',
        latin: 'Heavy-Duty Sanitization',
        habitat: 'Trash-chute delivery cars, diamond-plate floors & kick plates',
        risk: 'Spilled garbage liquids generate foul odors throughout hallways.',
        protocol: 'Enzymatic Deodorizer + Scrub',
      },
    ],
    tipsPill: 'Facility Manager Guide',
    tipsHeading: '6 Tips to Keep Building Elevators Spotless & Jam-Free',
    tipsSubheading:
      'Smart daily building rules that extend lift finish lifespan and reduce emergency service calls.',
    preventionTips: [
      {
        step: '01',
        title: 'Keep Door Tracks Vacuumed Weekly',
        description:
          'Tiny stones and cardboard bits wedged in aluminum grooves cause annoying door bounce-backs.',
        iconKey: 'wind',
      },
      {
        step: '02',
        title: 'Never Spray Liquids Straight Into Buttons',
        description:
          'Always apply sanitizer onto microfiber cloths first to protect behind-panel electronics.',
        iconKey: 'shield',
      },
      {
        step: '03',
        title: 'Use Protective Cab Blankets for Moves',
        description:
          'Hang padded quilts whenever tenants move sofas or contractors haul tools.',
        iconKey: 'layers',
      },
      {
        step: '04',
        title: 'Sanitize Service Lifts After Trash Runs',
        description:
          'Immediate odor enzymatic wiping stops leaked food liquids from smelling inside closed shafts.',
        iconKey: 'trash',
      },
      {
        step: '05',
        title: 'Wipe Stainless Panels With the Grain',
        description:
          'Side-to-side circular scrubbing scratches brushed steel permanently; follow metal grain direction.',
        iconKey: 'sparkles',
      },
      {
        step: '06',
        title: 'Schedule Monthly Ventilation Dusting',
        description:
          'Clearing cabin exhaust blowers eliminates musty stale elevator air.',
        iconKey: 'eye',
      },
    ],
    emergencyBadge: 'Off-Peak & Same-Day Lift Cleaning',
    emergencyHeading:
      'Impress Tenants & Visitors — Schedule Professional Elevator Cleaning Across UAE',
    emergencyDescription:
      'Daily, weekly, or monthly tower maintenance contracts plus emergency odor and spill remediation.',
    faqHeading: 'Elevator Cleaning Questions & Answers',
    faqs: [
      {
        id: 'elev-faq-1',
        question: 'Will cleaning water or spray damage sensitive elevator button electronics?',
        answer:
          'Never. Our trained technicians use dampened microfiber cloths and zero-runoff cleaners applied indirectly, keeping PCB displays and switches 100% dry and protected.',
      },
      {
        id: 'elev-faq-2',
        question: 'Can you schedule elevator cleaning overnight so tenants are not delayed?',
        answer:
          'Yes! Most towers and offices book overnight or low-traffic morning windows, cleaning one lift cab at a time while adjacent lifts stay running.',
      },
      {
        id: 'elev-faq-3',
        question: 'Do you clean cargo/service lifts used for garbage transport?',
        answer:
          'Yes. We perform enzymatic degreasing and deep deodorizing specifically tailored for high-odor freight and waste elevators.',
      },
      {
        id: 'elev-faq-4',
        question: 'Can we bundle elevator polishing and paper removal with cab cleaning?',
        answer:
          'Yes—facility managers frequently combine cab sanitization, brushed stainless polishing, and pit/sill paper extraction under one streamlined monthly contract.',
      },
    ],
  },

  'elevator-polishing': {
    id: 'elevator-polishing',
    categoryGroup: 'cleaning',
    breadcrumbName: 'Elevator Polishing',
    navLabel: 'Elevator Polishing',
    heroTopWord: 'ELEVATOR',
    heroBottomWord: 'POLISHING',
    heroBadge: 'Stainless Steel, Brass & Mirror Shine · Dubai & UAE',
    heroDescription:
      'Restore factory luster and elegance to dull, scratched, and oxidized building elevators. Specialized metal polishing, scratch blending, glass brightening, and fingerprint-shield coating for residential towers & hotels.',
    heroImage: '/assets/cleaning/elevator-polishing-hero.webp',
    heroAlt: 'Mirror-polished luxury building elevator corridor with gleaming metallic lift doors and chandelier',
    heroPrimaryCta: 'Book Elevator Polishing',
    heroSecondaryCta: 'See Polishing Process',
    statValue: '100%',
    statLabel: 'Mirror & Satin Restoration',
    statNote: 'Removes hairline scratches · Oxidation lift · Fingerprint-resistant coat',
    showcaseImage: '/assets/cleaning/elevator-polishing-section2.webp',
    showcaseAlt: 'Mechanical orbital buffer polishing brushed stainless steel metal surface to mirror sheen',
    guaranteeEyebrow: 'Architectural Metal Restoration',
    guaranteeSubheading: 'Scratch Blending & Protect Coat',
    whyPill: 'Restore Luxury Building Prestige',
    whyHeading:
      'Elevator Polishing Service in Dubai — Restore Shine & Elegance to Your Building’s Lifts Today!',
    whyDescription:
      'Dull, oxidized, or trolley-scratched elevator doors immediately age an entire building lobby. Our expert polishing team removes oxidation, blends light scratches along the brushed grain, brightens glass and wood accents, and applies a protective anti-fingerprint coat—in a few off-peak hours.',
    highlightsHeading: 'Our Elevator Polishing Services Include:',
    highlights: [
      'Comprehensive polishing of brushed stainless, mirror steel & brass panels',
      'Grain-matched scratch blending & light scuff removal from doors and frames',
      'Oxidation and harsh-chemical stain restoration from lobby landing frames',
      'Protective dry-touch barrier coating that resists daily handprints',
      'Glass mirror, wood trim & marble lift-floor bright polishing included',
      'One-time restoration or monthly fleet packages for single lifts to towers',
    ],
    primaryCtaText: 'Schedule Free Lift Inspection',
    bookingServiceTitle: 'Elevator Polishing Service',
    protocolPill: 'Our Polishing Workflow',
    protocolHeading: '4-Step Metal & Cabin Luster Restoration',
    treatmentMethods: [
      {
        number: '01',
        title: 'Finish & Grain Diagnostics',
        tag: 'Brushed vs Mirror',
        description:
          'Assess #4 brushed stainless, champagne titanium coating, brass trim, or mirror cladding so the exact non-damaging compound is matched.',
      },
      {
        number: '02',
        title: 'Solvent Residue Strip',
        tag: 'Clears Old Haze',
        description:
          'Remove cloudy built-up wax, silicone sprays, and alkaline cleaner streaks that make elevator steel look blotchy.',
      },
      {
        number: '03',
        title: 'Grain-Aligned Metal Buff',
        tag: 'Restores Factory Glow',
        description:
          'Rotary and linear buffing pads restore uniform satin gleam across outer landing doors, jambs, kick plates, and inside panels.',
      },
      {
        number: '04',
        title: 'Anti-Fingerprint Sealant',
        tag: 'Longer-Lasting Shine',
        description:
          'Apply an ultra-thin dry protective seal that repels oily smudges and keeps doors cleaner three times longer.',
      },
    ],
    speciesPill: 'Finishes Restored',
    speciesRightLabel: 'Wear Challenges',
    speciesHeading: 'Elevator Materials & Finishes We Polish',
    speciesSubheading:
      'Specialized techniques prevent permanent swirl marks on brushed steel, gold PVD titanium, and architectural bronze.',
    species: [
      {
        name: 'Brushed Stainless Doors',
        latin: '#4 Satin Steel',
        habitat: 'Lobby landing frames, outer doors, kick plates & cab walls',
        risk: 'Turns dull and streaky from wrong household sprays or moving-cart scrapes.',
        protocol: 'Linear Grain Buff + Dry Protectant',
      },
      {
        name: 'Mirror & Etched Steel',
        latin: 'Reflective Panels',
        habitat: 'Hotel back walls, luxury mall doors & ornate control plates',
        risk: 'Shows every micro-swirl, foggy film, and handprint under spotlights.',
        protocol: 'Optical Jeweler’s Polish',
      },
      {
        name: 'Brass, Bronze & PVD Trim',
        latin: 'Luxury Lobby Accents',
        habitat: 'Champagne gold jambs, handrails & decorative cab medallions',
        risk: 'Oxidizes unevenly in humid lobbies if harsh ammonia cleaners are used.',
        protocol: 'pH-Neutral Tarnish Lift + Wax Seal',
      },
      {
        name: 'Cab Stone & Hardwood',
        latin: 'Floors & Veneer Trim',
        habitat: 'Granite lift floors, glass mirrors & lacquered timber rails',
        risk: 'Heavy lobby grit dulls polished stone centers faster than outer lobbies.',
        protocol: 'Diamond Pad Gloss + Wood Cream',
      },
    ],
    tipsPill: 'Metal Finish Protection',
    tipsHeading: '6 Tips to Preserve Polished Steel & Brass Elevators',
    tipsSubheading:
      'Prevent costly door replacement by avoiding common janitor-closet mistakes on elevator metalwork.',
    preventionTips: [
      {
        step: '01',
        title: 'Always Wipe Strictly With the Metal Grain',
        description:
          'Never wipe brushed stainless doors in circles—straight grain-aligned strokes prevent swirl scratches.',
        iconKey: 'layers',
      },
      {
        step: '02',
        title: 'Ban Chlorine & Bleach Around Steel',
        description:
          'Bleach mist pits and browns stainless steel frames silently within days.',
        iconKey: 'shield',
      },
      {
        step: '03',
        title: 'Avoid Heavy Oily Silicone Polishes',
        description:
          'Cheap oil sprays leave greasy dust-magnet streaks that grab more fingerprints instantly.',
        iconKey: 'sparkles',
      },
      {
        step: '04',
        title: 'Use Clean Plush Microfiber Only',
        description:
          'One trapped sand grain inside a reused towel drags deep scratches across mirror steel.',
        iconKey: 'eye',
      },
      {
        step: '05',
        title: 'Buff Kick Plates Monthly',
        description:
          'Lower door sills take constant shoe-scuff impact; regular protective coating guards the bottom 30cm.',
        iconKey: 'home',
      },
      {
        step: '06',
        title: 'Rinse Lobby Floor Acids Off Jambs',
        description:
          'Keep floor-stripper mops away from bottom stainless elevator architraves to stop base rusting.',
        iconKey: 'droplets',
      },
    ],
    emergencyBadge: 'Off-Peak Building Polishing Teams',
    emergencyHeading:
      'Make Your Lifts Look Brand New in Hours — Book Elevator Polishing in Dubai',
    emergencyDescription:
      'Safe off-peak scheduling, grain-matched metal care, and monthly tower fleet maintenance.',
    faqHeading: 'Elevator Polishing Questions & Answers',
    faqs: [
      {
        id: 'polish-faq-1',
        question: 'Can you remove light scratches and haze from brushed stainless steel lift doors?',
        answer:
          'Yes! Light scuffs, trolley rub marks, and alkaline streaks blend cleanly along the original directional stainless grain without replacing expensive panels.',
      },
      {
        id: 'polish-faq-2',
        question: 'Does your polishing coat leave a greasy oily residue?',
        answer:
          'No. We buff to a clean dry-touch finish that resists fingerprints rather than smearing when passengers touch the door edges.',
      },
      {
        id: 'polish-faq-3',
        question: 'Can you polish gold-toned PVD steel or brass handrails safely?',
        answer:
          'Yes—we test finishes carefully and use zero-abrasive pH-neutral polishes specifically safe for thin PVD and plated trims.',
      },
      {
        id: 'polish-faq-4',
        question: 'How long does it take to polish a tower lobby bank of elevators?',
        answer:
          'Typically 1.5 to 3 hours per cab interior and lobby architraves, performed off-peak or overnight so tenants face zero interruption.',
      },
    ],
  },

  'paper-removal': {
    id: 'paper-removal',
    categoryGroup: 'cleaning',
    breadcrumbName: 'Paper Removal Services',
    navLabel: 'Paper Removal Services',
    heroTopWord: 'PAPER',
    heroBottomWord: 'REMOVAL',
    heroBadge: '24/7 Confined Gaps, Lift Shafts & Archives · Dubai & UAE',
    heroDescription:
      'Stubborn paper waste stuck in elevator door gaps, ducts, false ceilings, stairwells, or dusty storage rooms? Our specialized 24/7 retrieval and clearance team removes every trapped shred cleanly—eliminating fire and pest risks.',
    heroImage: '/assets/cleaning/paper-removal-hero.webp',
    heroAlt: 'Commercial paper removal and secure document shredding equipment clearing office waste',
    heroPrimaryCta: 'Schedule Paper Clearance',
    heroSecondaryCta: 'See Extraction Process',
    statValue: '24/7',
    statLabel: 'Rapid Clearance',
    statNote: 'Elevator gap retrieval · Confined corner extraction · Eco-safe disposal',
    showcaseImage: '/assets/cleaning/paper-removal-section2.webp',
    showcaseAlt: 'Clean organized commercial archive shelving after paper clearance and sorting',
    guaranteeEyebrow: 'Zero Debris Left Behind',
    guaranteeSubheading: 'Lift Gaps, Shafts & Storage Clearance',
    whyPill: 'Fire-Safe & Pest-Safe Property Care',
    whyHeading:
      'Stubborn Paper Waste Stuck in Every Corner? We Remove It All — Safely & Completely!',
    whyDescription:
      'Flyers stuffed into elevator gaps, torn labels wedged behind panels, old files jammed in storage ducts, or scattered paper littering hidden corners quickly become fire hazards and silverfish/cockroach nests. Available 24/7, our trained team extracts trapped paper cleanly and disposes or recycles it responsibly.',
    highlightsHeading: 'Why Choose Our Paper Removal Service:',
    highlights: [
      'Extracts paper jams from narrow elevator cracks, ducts & sill clearances',
      'Safely clears confidential or forgotten archive stacks in odd corners',
      'Eliminates combustible clutter reducing building fire-safety inspection risks',
      'Removes damp cardboard & paper attractants that harbor silverfish & roaches',
      '24/7/365 rapid emergency response minimizing elevator or office downtime',
      'Responsible recycling or verified destruction — never dumped carelessly',
    ],
    primaryCtaText: 'Book Paper Removal Service',
    bookingServiceTitle: 'Paper Removal Service',
    protocolPill: 'Our Extraction Protocol',
    protocolHeading: '4-Step Confined Gap & Paper Clearance',
    treatmentMethods: [
      {
        number: '01',
        title: 'Jam & Hidden Void Inspection',
        tag: 'Optical Gap Check',
        description:
          'Locate compressed flyers, folded stickers, or shredded packing stuck deep inside door jambs, ceiling coves, or machine corners.',
      },
      {
        number: '02',
        title: 'Precision Retrieval & Extraction',
        tag: 'Non-Scratch Tools',
        description:
          'Long-reach flexible grippers and narrow suction nozzles extract jammed paper cleanly without scratching lift doors or sensors.',
      },
      {
        number: '03',
        title: 'Residue Scrape & Lint Vacuum',
        tag: 'Zero Sticky Glue',
        description:
          'Dissolve baked tape adhesive from posters and HEPA vacuum fine paper fiber dust left inside corners and tracks.',
      },
      {
        number: '04',
        title: 'Sorted Disposal or Shredding',
        tag: 'Verified Cleanup',
        description:
          'Bag cleared debris cleanly for secure shredding or municipal recycling, leaving corridors and shafts compliant.',
      },
    ],
    speciesPill: 'Clearance Zones',
    speciesRightLabel: 'Associated Hazards',
    speciesHeading: 'Where Stubborn Paper Traps & Clutter Build Up',
    speciesSubheading:
      'Specialized tools reach narrow mechanical slots and overhead service spaces safely without disrupting building operations.',
    species: [
      {
        name: 'Elevator Gaps & Door Sills',
        latin: 'Lift Operation Risk',
        habitat: 'Landing sill slots, mirror seams, door jambs & pit rims',
        risk: 'Jammed flyers obstruct optical door sensors and trigger lift shutdowns.',
        protocol: 'Non-Conductive Hook + Narrow Vacuum',
      },
      {
        name: 'Stairwells & Mailrooms',
        latin: 'Flyer & Catalog Piling',
        habitat: 'Lobby notice boards, mail cubbies, riser shafts & fire exits',
        risk: 'Unattended paper stacks violate Civil Defense fire corridor rules.',
        protocol: 'Bulk Sweep + Adhesive Scrape',
      },
      {
        name: 'Archive & Backroom Storage',
        latin: 'Pest & Moisture Harborage',
        habitat: 'Old boxed ledgers, utility closets, duct ledges & basement shelves',
        risk: 'Damp paper binds harbor silverfish, booklice, cockroaches & mice.',
        protocol: 'Full Room Purge + Clean Wipe',
      },
      {
        name: 'Renovation Masking & Stickers',
        latin: 'Stubborn Baked Paper',
        habitat: 'Window glass stickers, dried protective kraft paper & lift wraps',
        risk: 'Sun-baked masking paper welds onto aluminum frames and glass panes.',
        protocol: 'Steam Soften + Safe Solvent Lift',
      },
    ],
    tipsPill: 'Building Safety Habits',
    tipsHeading: '6 Tips to Prevent Paper Jams & Fire-Risk Clutter in Buildings',
    tipsSubheading:
      'Simple property management practices that keep lobbies neat, elevators jam-free, and pests away.',
    preventionTips: [
      {
        step: '01',
        title: 'Install Dedicated Flyer Recycling Bins',
        description:
          'Placing sleek bins beside lobby mailboxes stops unwanted pamphlets from ending up in elevators.',
        iconKey: 'trash',
      },
      {
        step: '02',
        title: 'Peel Temporary Lift Protection Early',
        description:
          'Remove contractor kraft paper and masking tape promptly before indoor heat bakes glue onto steel.',
        iconKey: 'sun',
      },
      {
        step: '03',
        title: 'Inspect Elevator Thresholds Weekly',
        description:
          'Catch stray paper scraps along door jamb slots before they drop into pit switches.',
        iconKey: 'eye',
      },
      {
        step: '04',
        title: 'Keep Fire Exits & Risers Clear',
        description:
          'Zero cardboard boxes or stored paper archives inside electrical or staircase landings.',
        iconKey: 'shield',
      },
      {
        step: '05',
        title: 'Switch Damp Cartons to Plastic Bins',
        description:
          'Eliminates damp cellulose food sources inside storage rooms that attract roaches and silverfish.',
        iconKey: 'layers',
      },
      {
        step: '06',
        title: 'Avoid Tape Posters on Elevator Walls',
        description:
          'Use enclosed magnetic notice frames inside lobby elevators instead of adhesive flyers.',
        iconKey: 'lock',
      },
    ],
    emergencyBadge: '24/7 Emergency Retrieval Dispatch',
    emergencyHeading:
      'Paper Jammed in Lifts or Clutter Piling in Corners? Call Our 24/7 Removal Team',
    emergencyDescription:
      'Fast non-destructive paper extraction, adhesive cleanup, and eco-safe disposal across Dubai & Sharjah.',
    faqHeading: 'Paper Removal Services Questions & Answers',
    faqs: [
      {
        id: 'paper-faq-1',
        question: 'Can you clear paper wedged in elevator gaps without damaging doors?',
        answer:
          'Yes. We use slender non-marring extraction hooks and high-suction narrow crevice tools designed specifically to clear trapped paper cleanly around lift frames and sills.',
      },
      {
        id: 'paper-faq-2',
        question: 'Do you handle stuck protective wrap and adhesive paper after renovations?',
        answer:
          'Yes—using gentle heat steam and safe citrus-based adhesive removers, we strip baked contractor paper and tape residues off glass, marble, and steel panels.',
      },
      {
        id: 'paper-faq-3',
        question: 'Are removed office documents disposed of safely?',
        answer:
          'Yes. All extracted papers and old files are responsibly shredded or recycled through certified channels rather than carelessly dumped.',
      },
      {
        id: 'paper-faq-4',
        question: 'How fast can your crew arrive for an urgent building blockage?',
        answer:
          'Our paper removal service operates 24/7 across Dubai, Sharjah, and Ajman with rapid same-day or overnight dispatch.',
      },
    ],
  },
};
