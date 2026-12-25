import type { PestPageId } from './pestPagesData';
import type { CleaningPageId } from './cleaningPagesData';

export type ServicePageId = PestPageId | CleaningPageId;

export type ServiceCategory = 'all' | 'residential' | 'commercial';

export interface PestService {
  id: string;
  title: string;
  category: 'residential' | 'commercial';
  categoryLabel: string;
  summary: string;
  duration: string;
  warranty: string;
  startingPrice: number;
  imageSrc: string;
  visualKey: 'termite' | 'bedbug' | 'mosquito' | 'cockroach' | 'rodent' | 'fumigation';
  steps: string[];
  prepChecklist: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  sector: string;
  location: string;
  outcomeMetric: string;
  timeframe: string;
  visualKey: 'hospitality' | 'warehouse' | 'heritage';
  challenge: string;
  solution: string;
  results: string[];
}

export interface PricingPlan {
  id: string;
  name: string;
  audience: string;
  monthlyPrice: number;
  annualMonthlyPrice: number;
  recommended?: boolean;
  features: string[];
}

export interface ShopProduct {
  id: string;
  name: string;
  subtitle: string;
  volumeOrCount: string;
  price: number;
  visualKey: 'spray' | 'mesh' | 'bait' | 'stakes';
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  organization: string;
  serviceUsed: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  category: string;
  publishedDate: string;
  readTime: string;
  author: string;
  excerpt: string;
  visualKey: 'termite' | 'mosquito' | 'rodent';
  paragraphs: string[];
}

export interface HeroSlide {
  id: string;
  kicker: string;
  headline: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  visualVariant: 'residential' | 'termite' | 'botanical';
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  experience: string;
  licenseId: string;
  specialty: string;
  bio: string;
  certifications: string[];
  accentColor: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-residential',
    kicker: 'Licensed, Bonded & Insured · EPA Eco-Safe Formulas',
    headline: 'Complete Pest Control for Homes & Businesses',
    description:
      'Targeted extermination and structural exclusion for termites, bed bugs, rodents, mosquitoes, and cockroaches—delivered by certified technicians with a 100% pest-free re-service guarantee.',
    ctaLabel: 'Schedule Free Inspection',
    ctaHref: '#contact',
    visualVariant: 'residential',
  },
  {
    id: 'slide-termite',
    kicker: 'Structural Timber Protection · 5-Year Warranty',
    headline: 'Stop Subterranean Termites Before Damage Spreads',
    description:
      'Non-repellent soil perimeter barriers and recessed monitoring stations protect foundation sills and hardwood framing without tearing up your landscaping.',
    ctaLabel: 'Book Termite Scan',
    ctaHref: '#services',
    visualVariant: 'termite',
  },
  {
    id: 'slide-botanical',
    kicker: 'Pet & Family Safe · 24/7 Emergency Dispatch',
    headline: 'Eco-Safe Mosquito, Bed Bug & Rodent Extermination',
    description:
      'Odorless botanical barrier misting, thermal convection bed bug treatments, and copper-mesh rodent exclusion tailored for year-round indoor peace of mind.',
    ctaLabel: 'Explore Protection Plans',
    ctaHref: '#pricing',
    visualVariant: 'botanical',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'daniel-park',
    name: 'Daniel Park',
    role: 'Lead Entomologist & Founder',
    experience: '18 Years Experience',
    licenseId: 'OR-PMP #44192',
    specialty: 'Subterranean Termites & Structural Inspection',
    bio: 'Board-certified urban entomologist specializing in non-repellent soil barrier chemistry, acoustic timber diagnostics, and moisture-driven colony elimination.',
    certifications: [
      'Board Certified Entomologist (BCE)',
      'QualityPro Green Accredited',
      'Structural Wood-Destroying Organism Inspector',
    ],
    accentColor: '#2E7D32',
  },
  {
    id: 'elena-gomez',
    name: 'Elena Gomez',
    role: 'Botanical & Yard Protection Lead',
    experience: '11 Years Experience',
    licenseId: 'OR-PMP #58204',
    specialty: 'Mosquito Misting & Pollinator-Safe Barriers',
    bio: 'Leads Insectra residential outdoor barrier programs using cold-pressed cedarwood and biological larvicides engineered to eliminate biting pests while protecting honeybees.',
    certifications: [
      'EPA Eco-Safe Applicator Lead',
      'Pollinator Stewardship Certified',
      'Residential Perimeter Specialist',
    ],
    accentColor: '#1B4332',
  },
  {
    id: 'marcus-vance',
    name: 'Marcus Vance',
    role: 'Structural Exclusion Specialist',
    experience: '14 Years Experience',
    licenseId: 'WA-PMP #39017',
    specialty: 'Rodent Proofing & Thermal Bed Bug Heat',
    bio: 'Former residential framing contractor who directs copper-mesh envelope sealing, attic sanitization, and calibrated 135°F thermal convection bed bug remediation.',
    certifications: [
      'NWCOA Wildlife & Rodent Control',
      'Thermal Remediation Systems Certified',
      'HEPA Attic Bio-Sanitation Specialist',
    ],
    accentColor: '#D97706',
  },
  {
    id: 'hannah-brooks',
    name: 'Hannah Brooks',
    role: 'Commercial HACCP Director',
    experience: '9 Years Experience',
    licenseId: 'OR-PMP #61845',
    specialty: 'Food Safety Audits & Hospitality Care',
    bio: 'Manages after-hours commercial pest programs for bakeries, cold-storage warehouses, and boutique hotels, maintaining 100% first-pass health inspection readiness.',
    certifications: [
      'AIB & HACCP Audit Compliance Lead',
      'FDA Food Defense Pest Specialist',
      'Digital Barcoded Telemetry Auditor',
    ],
    accentColor: '#2E7D32',
  },
];

export const PEST_SERVICES: PestService[] = [
  {
    id: 'general-pest-control',
    title: 'General Pest Control',
    category: 'residential',
    categoryLabel: 'Residential · Comprehensive Shield',
    summary:
      'Pest Control service provide comprehensive protection against common household and commercial pests. From ants.',
    duration: '60–90 Minutes',
    warranty: '90-Day Pest-Free Promise',
    startingPrice: 129,
    imageSrc: '/assets/service-01.webp',
    visualKey: 'cockroach',
    steps: [
      'Full interior and exterior perimeter inspection targeting baseboards, kitchen harborage, and entry points.',
      'Targeted botanical micro-encapsulation and slow-acting gel bait placement away from living surfaces.',
      'Exterior threshold sealing and seasonal follow-up monitoring for complete year-round defense.',
    ],
    prepChecklist: [
      'Clear kitchen counters and store open dry pantry items in sealed containers.',
      'Provide access beneath kitchen and bathroom sinks for pipe-entry inspection.',
      'Keep pets clear of treated perimeter zones for 30 minutes until dry.',
    ],
  },
  {
    id: 'termite-control',
    title: 'Termite Control',
    category: 'residential',
    categoryLabel: 'Residential · Structural',
    summary:
      'Non-repellent soil barrier injections and perimeter baiting stations that eliminate active colonies before timber damage spreads.',
    duration: '2–4 Hours',
    warranty: '5-Year Structural Warranty',
    startingPrice: 289,
    imageSrc: '/assets/service-02.webp',
    visualKey: 'termite',
    steps: [
      'Infrared moisture and acoustic timber scan across sill plates, joists, and foundation piers.',
      'Precision trenching and low-pressure non-repellent termiticide application along exterior footings.',
      'Installation of recessed perimeter monitoring stations checked quarterly for colony interception.',
    ],
    prepChecklist: [
      'Clear stored boxes at least 18 inches away from interior basement or crawlspace walls.',
      'Trim dense shrubs or mulch layers touching exterior foundation siding.',
      'Ensure access to crawlspace hatches and garage perimeter panels.',
    ],
  },
  {
    id: 'bed-bug-treatment',
    title: 'Bed Bug Treatment',
    category: 'residential',
    categoryLabel: 'Residential · Thermal & Botanical',
    summary:
      'Targeted thermal convection heat paired with EPA-approved residual desiccants to eradicate adults, nymphs, and hidden eggs in one visit.',
    duration: '4–6 Hours',
    warranty: '90-Day Clearance Guarantee',
    startingPrice: 349,
    imageSrc: '/assets/service-03.webp',
    visualKey: 'bedbug',
    steps: [
      'Detailed seam, headboard, and baseboard crevice inspection using UV and optical probes.',
      'Controlled convective heating calibrated to 135°F to reach deep mattress and framing voids.',
      'Application of silica-based botanical residual along electrical outlets and bed frames.',
    ],
    prepChecklist: [
      'Launder all bedding, drapes, and washable textiles on hot cycle and seal in clean bags.',
      'Remove heat-sensitive aerosols, wax candles, and framed oil artwork from bedrooms.',
      'Vacuum carpets thoroughly prior to technician arrival and discard the vacuum bag outside.',
    ],
  },
  {
    id: 'mosquito-fly-control',
    title: 'Mosquito & Fly Control',
    category: 'residential',
    categoryLabel: 'Residential · Outdoor Perimeter',
    summary:
      'Botanical cedar-oil misting and standing-water larvicide treatments that cut biting populations across lawns, patios, and gardens.',
    duration: '45–60 Minutes',
    warranty: '30-Day Yard Protection',
    startingPrice: 119,
    imageSrc: '/assets/service-04.webp',
    visualKey: 'mosquito',
    steps: [
      'Yard audit identifying damp leaf litter, clogged gutters, and shaded breeding basins.',
      'Fine-particle foliage barrier misting under deck eaves, hedges, and ornamental shrubs.',
      'Placement of biological larvicide dunks in permanent water features safe for fish and birds.',
    ],
    prepChecklist: [
      'Mow lawn and clear toys or pet bowls from shaded patio edges before treatment.',
      'Keep pets indoors during application and for 30 minutes while mist dries completely.',
      'Close ground-level windows facing perimeter hedges during outdoor spraying.',
    ],
  },
  {
    id: 'rodent-wildlife-management',
    title: 'Rodent & Wildlife Management',
    category: 'commercial',
    categoryLabel: 'Residential & Commercial · Exclusion',
    summary:
      'Humane trapping, copper-mesh structural entry sealing, and attic sanitization to permanently keep mice, rats, and squirrels out.',
    duration: '2–3 Hours',
    warranty: '2-Year Exclusion Seal Guarantee',
    startingPrice: 249,
    imageSrc: '/assets/service-05.webp',
    visualKey: 'rodent',
    steps: [
      'Full exterior envelope inspection from roofline soffits down to utility conduit penetrations.',
      'Sealing of gaps larger than 1/4 inch using stainless steel wool, copper mesh, and silicone mortar.',
      'Tamper-resistant bait and snap-trap placement in attic runways plus HEPA odor sanitization.',
    ],
    prepChecklist: [
      'Relocate bird feeders and pet food bins at least 15 feet away from exterior walls.',
      'Provide access to attic pull-down stairs, utility closets, and detached garage rafters.',
      'Note any specific scratching sounds or droppings locations for the lead technician.',
    ],
  },
  {
    id: 'commercial-fumigation',
    title: 'Commercial Fumigation',
    category: 'commercial',
    categoryLabel: 'Commercial · HACCP Compliant',
    summary:
      'Discreet after-hours pest management, digital trap logs, and health-inspection compliance for restaurants, bakeries, and warehouses.',
    duration: 'Custom Schedule',
    warranty: 'Audit-Ready Compliance Guarantee',
    startingPrice: 295,
    imageSrc: '/assets/service-06.webp',
    visualKey: 'fumigation',
    steps: [
      'Digital facility risk assessment mapped to FDA, HACCP, and local health department codes.',
      'Installation of barcoded pheromone monitors, UV fly-light units, and exterior tamper stations.',
      'Automated monthly service binder updates with trend analytics and corrective action logs.',
    ],
    prepChecklist: [
      'Schedule service window outside active food-prep or customer service hours.',
      'Cover stainless prep tables and store utensils inside enclosed commercial racks.',
      'Designate a facility manager contact for digital inspection sign-off.',
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Thoro-Scan Inspection',
    description:
      'We inspect foundations, moisture pockets, utility lines, and harborage zones using thermal and optical diagnostics before quoting.',
  },
  {
    number: '02',
    title: 'Targeted Eco-Treatment',
    description:
      'Precision botanical extracts, gel baits, and low-impact barrier applications eliminate active infestations with minimal disruption.',
  },
  {
    number: '03',
    title: 'Entry Point Exclusion',
    description:
      'We seal structural gaps, door sweeps, and pipe penetrations with weatherproof copper mesh and sealant to block future entry.',
  },
  {
    number: '04',
    title: 'Year-Round Monitoring',
    description:
      'Seasonal perimeter checks and digital station logs verify ongoing protection, backed by free emergency callbacks between visits.',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'oakridge-hospitality',
    title: 'Oakridge Boutique Hotel',
    sector: 'Hospitality · 48 Guest Suites',
    location: 'Portland, OR',
    outcomeMetric: '48-Hour Full Wing Clearance',
    timeframe: 'Completed in 2 Days',
    visualKey: 'hospitality',
    challenge:
      'Early bed bug activity detected across three adjacent third-floor guest rooms threatened peak-season occupancy and online guest ratings.',
    solution:
      'Executed overnight thermal convection remediation paired with preventive botanical seam dusting across 12 buffer suites with zero chemical odor.',
    results: [
      '100% egg and adult eradication verified by canine and optical follow-up.',
      'Rooms cleared for safe guest re-occupancy within 48 hours of initial dispatch.',
      'Zero subsequent incidents logged across 18 months of quarterly monitoring.',
    ],
  },
  {
    id: 'harborview-storage',
    title: 'Harborview Artisan Bakery & Storage',
    sector: 'Food Production · 18,000 sq ft',
    location: 'Tacoma, WA',
    outcomeMetric: '0 Audit Violations in 24 Months',
    timeframe: 'Ongoing HACCP Partnership',
    visualKey: 'warehouse',
    challenge:
      'Loading dock door gaps and stored grain pallets created recurring rodent pressure prior to an annual state food-safety audit.',
    solution:
      'Installed heavy-duty brush dock sweeps, sealed 19 exterior conduit voids, and deployed 28 barcoded interior mechanical traps.',
    results: [
      'Passed state and third-party AIB inspection with a 99/100 sanitation score.',
      'Reduced seasonal rodent sightings to zero within 21 days of exclusion work.',
      'Automated digital compliance binders reduced manager audit prep by 6 hours monthly.',
    ],
  },
  {
    id: 'maplewood-heritage',
    title: 'Maplewood Craftsman Residence',
    sector: 'Historic Residential · 1924 Timber',
    location: 'Eugene, OR',
    outcomeMetric: '100% Colony Interception',
    timeframe: '5-Year Structural Warranty',
    visualKey: 'heritage',
    challenge:
      'Subterranean termite mud tubes discovered along original Douglas fir basement sill beams during a home renovation.',
    solution:
      'Applied non-repellent perimeter liquid trenching around the stone foundation and placed 16 recessed cellulose monitoring stations.',
    results: [
      'Eliminated active foraging workers within 14 days without disturbing interior plaster.',
      'Preserved original century-old framing timber with zero additional structural replacement.',
      'Annual moisture and station readings remain completely clear.',
    ],
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'basic-shield',
    name: 'Basic Home Shield',
    audience: 'Apartments & compact homes up to 1,800 sq ft',
    monthlyPrice: 49,
    annualMonthlyPrice: 39,
    features: [
      'Quarterly exterior perimeter barrier spray',
      'Coverage for ants, spiders, earwigs & silverfish',
      'Web & wasp nest removal up to second-story eaves',
      'Free re-service guarantee between scheduled visits',
    ],
  },
  {
    id: 'complete-defense',
    name: 'Complete Pest Defense',
    audience: 'Full residential protection up to 3,500 sq ft',
    monthlyPrice: 79,
    annualMonthlyPrice: 63,
    recommended: true,
    features: [
      'Everything in Basic Home Shield plus interior service',
      'Cockroach, rodent & seasonal mosquito yard misting',
      'Annual subterranean termite moisture & wood check',
      'Priority 24-hour emergency dispatch with zero callout fee',
    ],
  },
  {
    id: 'commercial-pro',
    name: 'Commercial Pro Care',
    audience: 'Offices, retail, restaurants & warehouses',
    monthlyPrice: 149,
    annualMonthlyPrice: 119,
    features: [
      'Monthly after-hours service & digital HACCP audit log',
      'Barcoded exterior rodent stations & UV fly-light care',
      'Entry-point copper mesh exclusion maintenance',
      'Dedicated account specialist & health-inspector support',
    ],
  },
];

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: 'cedar-spray',
    name: 'Cedarwood Perimeter Spray',
    subtitle: 'Botanical Yard & Window Barrier',
    volumeOrCount: '32 fl oz Concentrator',
    price: 28,
    visualKey: 'spray',
    description:
      'Cold-pressed cedarwood and peppermint oil formula safe around kids and pets once dry. Repels ants, mosquitoes, and ticks for up to 30 days.',
  },
  {
    id: 'copper-exclusion',
    name: 'Pro-Seal Copper Mesh Kit',
    subtitle: 'Rodent & Bat Gap Exclusion',
    volumeOrCount: '25 ft Roll + Sealant',
    price: 34,
    visualKey: 'mesh',
    description:
      'Rust-proof woven copper mesh paired with weatherproof elastomeric caulk for sealing pipe openings, weep holes, and siding gaps.',
  },
  {
    id: 'gel-bait-stations',
    name: 'Ant & Roach Gel Bait Stations',
    subtitle: 'Child-Safe Enclosed Matrix',
    volumeOrCount: '12 Pre-Filled Stations',
    price: 24,
    visualKey: 'bait',
    description:
      'Low-profile adhesive stations containing slow-acting transfer bait that targets foraging workers and collapses hidden kitchen nests.',
  },
  {
    id: 'termite-stakes',
    name: 'Termite Monitor Yard Stakes',
    subtitle: 'Early Soil Detection Kit',
    volumeOrCount: '10 Stakes + Extractor',
    price: 46,
    visualKey: 'stakes',
    description:
      'Recessed soil stakes loaded with untreated hardwood cellulose indicators to alert homeowners to foraging termite activity early.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'claire Henderson',
    role: 'Homeowner',
    organization: 'Laurelhurst Residence',
    serviceUsed: 'Termite Control',
    quote:
      'We discovered mud tubes along our garage sill during spring cleaning. Insectra inspected the crawlspace the very next morning, installed perimeter baiting without tearing up our garden beds, and gave us a clean 5-year warranty.',
  },
  {
    id: 't2',
    name: 'Marcus Delgado',
    role: 'Operations Director',
    organization: 'Pacific Hearth Bakery',
    serviceUsed: 'Commercial Fumigation',
    quote:
      'Before switching to Insectra, we spent hours chasing paperwork before every health inspection. Their digital station logs and loading-dock exclusion cut our pest incidents to zero and helped us pass our AIB audit on the first try.',
  },
  {
    id: 't3',
    name: 'Priya Nair',
    role: 'Property Manager',
    organization: 'Alderwood Townhomes',
    serviceUsed: 'Rodent & Wildlife Management',
    quote:
      'Other companies only dropped bait boxes outside. Insectra actually sealed 14 roofline and utility pipe gaps across four buildings with copper mesh and sanitized the attic spaces—no scratching sounds since.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Are your pest control treatments safe for children and household pets?',
    answer:
      'Yes. We prioritize EPA-registered botanical formulations, enclosed tamper-resistant bait stations, and targeted crack-and-crevice applications rather than broad indoor fogging. For liquid exterior or lawn misting, keeping pets inside for 30–45 minutes until surfaces dry is all that is required.',
  },
  {
    id: 'faq-2',
    question: 'How quickly can a licensed technician arrive for an inspection?',
    answer:
      'Standard inspections are scheduled within 24–48 hours. Complete Pest Defense members and commercial accounts receive same-day priority dispatch for urgent infestations such as wasps, bed bugs, or active indoor rodents.',
  },
  {
    id: 'faq-3',
    question: 'Do I have to sign a long-term lock-in contract?',
    answer:
      'No. One-time targeted treatments for bed bugs, termites, or wasps are available with standalone warranties, and our ongoing quarterly protection plans can be paused or canceled anytime with zero early-termination penalties.',
  },
  {
    id: 'faq-4',
    question: 'What happens if pests return between scheduled quarterly visits?',
    answer:
      'Every residential and commercial plan includes our Pest-Free Re-Service Guarantee. If covered pests appear between scheduled visits, call or submit a request and a technician will return and retreat at zero additional cost.',
  },
  {
    id: 'faq-5',
    question: 'Do you provide documentation for restaurants and commercial audits?',
    answer:
      'Yes. Commercial Pro Care accounts receive barcoded trap schematics, Material Safety Data Sheets (MSDS), technician license credentials, and timestamped inspection reports formatted for HACCP, FDA, and municipal health auditors.',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'spring-termite-swarmers',
    title: 'How to Spot Spring Termite Swarmers Before Structural Damage Begins',
    category: 'Termite Prevention',
    publishedDate: 'May 12, 2026',
    readTime: '4 min read',
    author: 'Daniel Park, Lead Entomologist',
    excerpt:
      'Learn how to distinguish winged reproductive termites from flying ants around windowsills, and the four moisture habits that attract colonies.',
    visualKey: 'termite',
    paragraphs: [
      'Every spring after warm rain, homeowners often notice small clusters of translucent wings near sunny windowsills or basement bulkheads. Knowing the physical differences between flying ants and subterranean termite swarmers saves thousands in structural framing repairs.',
      'Termite swarmers feature straight, beaded antennae, a thick uniform waist, and four wings of equal length that shed easily after mating flight. Flying ants, by contrast, display elbowed antennae, a pinched narrow waist, and front wings noticeably longer than their hind wings.',
      'Prevention starts outside the foundation. Keep wood mulch at least 6 inches below siding edges, extend downspout splash blocks four feet away from footings, and stack firewood on elevated metal racks away from exterior walls.',
    ],
  },
  {
    id: 'backyard-mosquito-zones',
    title: '7 Hidden Standing-Water Spots Breeding Mosquitoes in Your Yard',
    category: 'Outdoor Protection',
    publishedDate: 'June 04, 2026',
    readTime: '3 min read',
    author: 'Elena Gomez, Field Specialist',
    excerpt:
      'Mosquito larvae need less than a bottle cap of stagnant water to mature. Audit these overlooked patio spots once a week.',
    visualKey: 'mosquito',
    paragraphs: [
      'Most homeowners empty buckets and birdbaths after rainstorms, yet backyard mosquito bites persist because females lay hundreds of eggs in micro-basins hidden beneath foliage and deck furniture.',
      'Check corrugated downspout extension ridges, terracotta plant saucers, tarps covering patio grills, hollow fence post caps, and clogged roof gutter corners where damp leaves trap stagnant rainwater for five or more days.',
      'Pairing weekly drainage checks with a monthly cedar-oil foliage barrier along shaded shrubs breaks the breeding cycle without harming honeybees or backyard songbirds.',
    ],
  },
  {
    id: 'autumn-rodent-exclusion',
    title: 'Autumn Rodent Proofing: Sealing the Quarter-Inch Gaps Mice Use',
    category: 'Rodent Exclusion',
    publishedDate: 'September 19, 2026',
    readTime: '5 min read',
    author: 'Marcus Vance, Structural Inspector',
    excerpt:
      'As night temperatures dip below 50°F, mice follow warm air drafts around AC refrigerant lines and garage door seals.',
    visualKey: 'rodent',
    paragraphs: [
      'A house mouse needs an opening no wider than a standard pencil eraser—roughly one-quarter inch—to squeeze inside a warm wall void. Relying solely on outdoor bait stations leaves exterior doorways wide open for new intruders.',
      'Begin a perimeter walk at dusk with a bright flashlight shining from inside garage and crawlspace corners. Any daylight visible beneath vinyl door sweeps or around electrical conduit sleeves marks an active highway.',
      'Never pack exterior gaps with standard foam alone, as rodents chew straight through polyurethane within hours. Instead, pack cavities tightly with rust-proof copper mesh before sealing over with weatherproof elastomeric caulk.',
    ],
  },
];

export interface PestMenuItem {
  id: PestPageId;
  label: string;
  tagline: string;
  bookingService: string;
}

export const PEST_MENU_ITEMS: PestMenuItem[] = [
  {
    id: 'cockroach-pest-control',
    label: 'Cockroach Pest Control',
    tagline: '24-hour gel bait & drain barrier elimination',
    bookingService: 'Cockroach Pest Control',
  },
  {
    id: 'ant-pest-control',
    label: 'Ant Pest Control',
    tagline: 'Colony-eliminating perimeter & kitchen baits',
    bookingService: 'Ant Pest Control',
  },
  {
    id: 'bed-bug-pest-control',
    label: 'Bed Bug Pest Control',
    tagline: 'Thermal dry steam & deep mattress clearance',
    bookingService: 'Bed Bug Treatment',
  },
  {
    id: 'termite-control',
    label: 'Termite Control',
    tagline: '5-year soil barrier & structural defense',
    bookingService: 'Termite Control',
  },
  {
    id: 'rat-control',
    label: 'Rat Control',
    tagline: 'Humane trapping & copper-mesh exclusion',
    bookingService: 'Rodent & Wildlife Management',
  },
  {
    id: 'pest-mosquito-control',
    label: 'Mosquito Control',
    tagline: 'Garden misting & standing-water larvicides',
    bookingService: 'Mosquito & Fly Control',
  },
  {
    id: 'flies-control',
    label: 'Flies Control',
    tagline: 'Commercial UV traps & drain bio-gels',
    bookingService: 'Mosquito & Fly Control',
  },
  {
    id: 'bird-pest-control',
    label: 'Bird Pest Control',
    tagline: 'Humane stainless spikes & balcony netting',
    bookingService: 'Bird Pest Control',
  },
  {
    id: 'honey-bee-control',
    label: 'Honey Bee Control',
    tagline: 'Safe swarm relocation & honeycomb removal',
    bookingService: 'Honey Bee Control',
  },
  {
    id: 'lizards-pest-control',
    label: 'Lizards Pest Control',
    tagline: 'Non-toxic exterior repellents & entry sealing',
    bookingService: 'Lizards Pest Control',
  },
  {
    id: 'wasp-control',
    label: 'Wasp Control',
    tagline: 'Protected eave nest removal & deterrence',
    bookingService: 'Wasp Control',
  },
  {
    id: 'snake-control',
    label: 'Snake Control',
    tagline: '24/7 emergency capture & yard exclusion',
    bookingService: 'Snake Control',
  },
  {
    id: 'general-pest-control',
    label: 'General Pest Control',
    tagline: 'Complete municipality-approved home defense',
    bookingService: 'General Pest Control',
  },
];

export interface CleaningMenuItem {
  id: CleaningPageId;
  group: 'General Cleaning' | 'Elevator Care';
  label: string;
  tagline: string;
  bookingService: string;
}

export const CLEANING_MENU_ITEMS: CleaningMenuItem[] = [
  {
    id: 'cleaning',
    group: 'General Cleaning',
    label: 'All Cleaning Services',
    tagline: 'Complete indoor & outdoor UAE cleaning division',
    bookingService: 'General Cleaning Service',
  },
  {
    id: 'general-cleaning',
    group: 'General Cleaning',
    label: 'General Cleaning',
    tagline: 'Weekly, biweekly & deep home sanitization',
    bookingService: 'General Cleaning Service',
  },
  {
    id: 'villa-cleaning',
    group: 'General Cleaning',
    label: 'Villa Cleaning',
    tagline: 'Luxury villa floors, chandeliers & courtyards',
    bookingService: 'Villa Cleaning Service',
  },
  {
    id: 'glass-cleaning',
    group: 'General Cleaning',
    label: 'Glass Cleaning',
    tagline: 'Streak-free windows, facades & hard-water scale',
    bookingService: 'Glass Cleaning Service',
  },
  {
    id: 'water-tank-cleaning',
    group: 'General Cleaning',
    label: 'Water Tank Cleaning',
    tagline: 'Municipality-safe draining & tank disinfection',
    bookingService: 'Water Tank Cleaning Service',
  },
  {
    id: 'elevator-cleaning',
    group: 'Elevator Care',
    label: 'Elevator Cleaning',
    tagline: 'Lift cab disinfection, buttons & door tracks',
    bookingService: 'Elevator Cleaning Service',
  },
  {
    id: 'elevator-polishing',
    group: 'Elevator Care',
    label: 'Elevator Polishing',
    tagline: 'Stainless steel, brass & scratch restoration',
    bookingService: 'Elevator Polishing Service',
  },
  {
    id: 'paper-removal',
    group: 'Elevator Care',
    label: 'Paper Removal Services',
    tagline: '24/7 confined lift gap & archive extraction',
    bookingService: 'Paper Removal Service',
  },
];

