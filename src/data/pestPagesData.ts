export type PestPageId =
  | 'cockroach-pest-control'
  | 'ant-pest-control'
  | 'bed-bug-pest-control'
  | 'termite-control'
  | 'rat-control'
  | 'pest-mosquito-control'
  | 'flies-control'
  | 'bird-pest-control'
  | 'honey-bee-control'
  | 'lizards-pest-control'
  | 'wasp-control'
  | 'snake-control'
  | 'general-pest-control';

export type TipIconKey =
  | 'utensils'
  | 'droplets'
  | 'shield'
  | 'sparkles'
  | 'trash'
  | 'home'
  | 'thermometer'
  | 'wind'
  | 'lock'
  | 'eye'
  | 'sun'
  | 'layers';

export interface PestLandingConfig {
  id: string;
  categoryGroup?: 'pest' | 'cleaning';
  breadcrumbName: string;
  navLabel: string;
  heroTopWord: string;
  heroBottomWord: string;
  heroBadge: string;
  heroDescription: string;
  heroImage: string;
  heroAlt: string;
  heroPrimaryCta?: string;
  heroSecondaryCta?: string;
  statValue: string;
  statLabel: string;
  statNote: string;
  showcaseImage: string;
  showcaseAlt: string;
  badgeImage?: string;
  guaranteeEyebrow: string;
  guaranteeSubheading: string;
  whyPill: string;
  whyHeading: string;
  whyDescription: string;
  highlightsHeading?: string;
  highlights: string[];
  primaryCtaText?: string;
  bookingServiceTitle: string;
  protocolPill: string;
  protocolHeading: string;
  treatmentMethods: {
    number: string;
    title: string;
    tag: string;
    description: string;
  }[];
  speciesPill?: string;
  speciesRightLabel?: string;
  speciesHeading: string;
  speciesSubheading: string;
  species: {
    name: string;
    latin: string;
    habitat: string;
    risk: string;
    protocol: string;
  }[];
  tipsPill?: string;
  tipsHeading: string;
  tipsSubheading: string;
  preventionTips: {
    step: string;
    title: string;
    description: string;
    iconKey: TipIconKey;
  }[];
  emergencyBadge: string;
  emergencyHeading: string;
  emergencyDescription: string;
  faqHeading: string;
  faqs: {
    id: string;
    question: string;
    answer: string;
  }[];
}

export const PEST_LANDING_PAGES: Record<PestPageId, PestLandingConfig> = {
  'cockroach-pest-control': {
    id: 'cockroach-pest-control',
    breadcrumbName: 'Cockroach Control',
    navLabel: 'Cockroach Pest Control',
    heroTopWord: 'COCKROACH',
    heroBottomWord: 'CONTROL',
    heroBadge: 'Same-Day 24-Hour Elimination · Dubai, Sharjah & Ajman',
    heroDescription:
      'Specialists in cockroach termination with 15+ years of experience across Dubai, Sharjah & Ajman. Free site inspection, odorless German gel bait technology, and guaranteed 24-hour elimination for homes, kitchens & commercial spaces.',
    heroImage: '/assets/subpages/cockroach-hero.webp',
    heroAlt: 'Spotless modern kitchen countertop and stainless cabinetry protected by odorless cockroach gel treatment',
    statValue: '10K+',
    statLabel: 'UAE Clients Protected',
    statNote: 'Same-day dispatch · Dubai & Sharjah Municipality approved · Zero lingering odor',
    showcaseImage: '/assets/subpages/cockroach-section2.webp',
    showcaseAlt: 'Detailed specimen view of Periplaneta americana cockroach species eliminated by Insectra UAE',
    badgeImage: '/assets/pest-cockroach.webp',
    guaranteeEyebrow: '24-Hour Elimination Guarantee',
    guaranteeSubheading: 'Kitchen-Safe Odorless Gel Bait',
    whyPill: 'Award-Winning Dubai & Sharjah Experts',
    whyHeading:
      'Same Day Emergency Cockroach Removal Service in Dubai & Sharjah: Award winning company!',
    whyDescription:
      'We guarantee you won’t see a single cockroach crawling after our treatment. Over the years, we have protected families from disease-carrying roaches & that’s why, we are ranked as the leading cockroach control company in Dubai & Sharjah with immediate action, emergency services and same day elimination guarantee.',
    highlightsHeading: 'Why Choose Cockroach Removal Service:',
    highlights: [
      'Licensed cockroach control experts with 15+ years Dubai experience',
      'Free home inspection & latest gel bait technology',
      'Trusted, registered company with affordable service rates',
      'Clear pricing & flexible payment plans available',
      '10,000+ satisfied customers across Dubai & Sharjah',
      'Direct consultation with specialists – no third party involvement',
    ],
    bookingServiceTitle: 'Cockroach Pest Control',
    protocolPill: 'Our Cockroach Protocol',
    protocolHeading: '4-Layer Cockroach Termination System',
    treatmentMethods: [
      {
        number: '01',
        title: 'Odorless Gel Baiting',
        tag: 'Zero Kitchen Disruption',
        description:
          'Precision micro-droplets applied inside cabinet hinges, dishwasher seals, and warm appliance motors. Foraging roaches carry slow-transfer gel back to collapse hidden nests.',
      },
      {
        number: '02',
        title: 'Drain & Grease-Trap Flush',
        tag: 'Sewer & Floor Traps',
        description:
          'Targeted botanical and residual flushing across bathroom drains, kitchen sink traps, and service manholes where American and Oriental cockroaches breed.',
      },
      {
        number: '03',
        title: 'Non-Repellent Residual Barrier',
        tag: 'Long-Lasting Shield',
        description:
          'Low-impact, scent-free perimeter treatment along baseboards, refrigerator compressors, and utility chases that eliminates emerging nymphs safely.',
      },
      {
        number: '04',
        title: 'Egg Case & Crack Exclusion',
        tag: 'Prevents Re-Infestation',
        description:
          'Deep crevice dusting and structural sealing around plumbing sleeves, door sweeps, and tile grout gaps to stop egg capsules from hatching.',
      },
    ],
    speciesHeading: 'Cockroach Species We Eliminate',
    speciesSubheading:
      'Accurate species identification ensures the right bait matrix, vapor flush, and harborage barrier on the first visit.',
    species: [
      {
        name: 'German Cockroach',
        latin: 'Blattella germanica',
        habitat: 'Kitchen cabinets, coffee makers, stove hinges & warm appliances',
        risk: 'Reproduces rapidly inside indoor kitchens; triggers allergies and contaminates food prep counters.',
        protocol: 'Precision Gel Bait + Crevice Dusting',
      },
      {
        name: 'American Cockroach',
        latin: 'Periplaneta americana',
        habitat: 'Floor drains, grease traps, basements, damp utility shafts',
        risk: 'Largest common pest species; enters indoors from sewer lines and carries surface bacteria.',
        protocol: 'Drain Vapor Flush + Perimeter Barrier',
      },
      {
        name: 'Oriental Cockroach',
        latin: 'Blatta orientalis',
        habitat: 'Cool damp subfloors, laundry pipes, bathroom thresholds',
        risk: 'Thrives in high-moisture zones beneath sinks and outdoor AC condensate drains.',
        protocol: 'Moisture Zone Residual + Entry Seal',
      },
      {
        name: 'Brown-Banded Cockroach',
        latin: 'Supella longipalpa',
        habitat: 'Upper pantry shelves, closet ceilings, electronics & bedrooms',
        risk: 'Prefers warm elevated dry spaces away from water, spreading across apartments.',
        protocol: 'Targeted High-Shelf Gel Application',
      },
    ],
    tipsHeading: '6 Tips to Keep Your Home Safe from Cockroaches',
    tipsSubheading:
      'Proven daily habits shared by our Dubai & Sharjah cockroach removal team to stop re-infestation between seasonal checkups.',
    preventionTips: [
      {
        step: '01',
        title: 'Wipe Counters & Grease Daily',
        description:
          'Clean kitchen stovetops, sink rims, and dining surfaces every evening — cockroaches feed on microscopic crumbs and cooking oil residue.',
        iconKey: 'utensils',
      },
      {
        step: '02',
        title: 'Fix Leaky Pipes & Moisture',
        description:
          'Repair dripping under-sink traps and dry wet mops immediately; eliminating standing water cuts off a colony’s primary survival source.',
        iconKey: 'droplets',
      },
      {
        step: '03',
        title: 'Seal Door & Pipe Cracks',
        description:
          'Caulk baseboards, tile gaps, and plumbing penetrations around walls, windows, and electrical conduits to block exterior entry.',
        iconKey: 'shield',
      },
      {
        step: '04',
        title: 'Store Food in Airtight Jars',
        description:
          'Keep flour, rice, pet kibble, and dry snacks inside sealed glass or hard-plastic containers, and avoid leaving unwashed dishes overnight.',
        iconKey: 'sparkles',
      },
      {
        step: '05',
        title: 'Use Tight-Fitting Trash Bins',
        description:
          'Empty kitchen waste bags nightly and clean bin liners regularly so fermenting food odors never draw foraging insects indoors.',
        iconKey: 'trash',
      },
      {
        step: '06',
        title: 'Declutter Cardboard & Storage',
        description:
          'Replace damp cardboard shipping boxes with plastic totes and keep utility rooms dry and ventilated to remove hidden harborage zones.',
        iconKey: 'home',
      },
    ],
    emergencyBadge: 'Emergency Same-Day Dispatch',
    emergencyHeading:
      'Call Cockroach Control Service in Dubai & Sharjah — Eliminate Them Within 24 Hours',
    emergencyDescription:
      'Available 24/7 across Dubai, Sharjah, and Ajman with free on-site inspection and 90-day warranty coverage.',
    faqHeading: 'Cockroach Control Questions & Answers',
    faqs: [
      {
        id: 'roach-faq-1',
        question: 'Do I need to empty my entire kitchen cabinets before gel bait treatment?',
        answer:
          'In most residential cases using targeted gel bait, you do not need to vacate your home or unload every shelf. Our technician places micro-droplets inside cabinet hinges and appliance voids away from utensils and cookware. For severe infestations requiring residual spray, we guide you on brief counter clearance.',
      },
      {
        id: 'roach-faq-2',
        question: 'How fast will cockroaches stop appearing after treatment?',
        answer:
          'Visible cockroach activity drops sharply within the first 24 hours, with nested colonies collapsing over 3 to 7 days as foraging roaches share the slow-acting transfer gel throughout hidden harborages.',
      },
      {
        id: 'roach-faq-3',
        question: 'Is your cockroach removal treatment safe for children and household pets?',
        answer:
          'Yes. We apply Dubai and Sharjah Municipality-approved odorless gel baits and targeted crack-and-crevice barriers out of reach of children and pets, with zero harsh lingering chemical fumes.',
      },
      {
        id: 'roach-faq-4',
        question: 'What if cockroaches return after the initial service?',
        answer:
          'Every cockroach treatment includes our 90-day elimination warranty. If new hatchlings or trailing roaches appear between visits, contact our dispatch desk and a specialist will re-treat at zero extra cost.',
      },
    ],
  },

  'ant-pest-control': {
    id: 'ant-pest-control',
    breadcrumbName: 'Ant Control',
    navLabel: 'Ant Pest Control',
    heroTopWord: 'ANT',
    heroBottomWord: 'CONTROL',
    heroBadge: 'Queen & Nest Elimination · Dubai, Sharjah & Ajman',
    heroDescription:
      'Complete ant nest eradication for villas, apartments, and commercial kitchens across Dubai, Sharjah & Ajman. Slow-transfer protein and sugar baits reach deep underground queens without scattering trails.',
    heroImage: '/assets/subpages/ant-hero.webp',
    heroAlt: 'Shaded garden patio stone perimeter and landscaped border protected against foraging ant colonies',
    statValue: '99%',
    statLabel: 'Nest Collapse Rate',
    statNote: 'Odorless gel & exterior perimeter granules · Safe for gardens & kitchens',
    showcaseImage: '/assets/subpages/ant-section2.webp',
    showcaseAlt: 'Close-up of carpenter ant specimen targeted with delayed-action transfer bait',
    badgeImage: '/assets/pest-scarab.webp',
    guaranteeEyebrow: 'Complete Queen Elimination',
    guaranteeSubheading: 'Indoor Gel + Exterior Garden Barrier',
    whyPill: 'Dubai, Sharjah & Ajman Ant Experts',
    whyHeading:
      'Call Ant Pest Control Services in Dubai & Sharjah Without Any Delay!',
    whyDescription:
      'Tiny ants create big problems—contaminating food supplies, spreading harmful bacteria, and damaging woodwork while multiplying rapidly from a few scouts into an army. With 15+ years of experience across Dubai, Sharjah & Ajman, our licensed specialists guarantee an ant-free space with same-day service and free site inspections.',
    highlightsHeading: 'Why Choose Our Ant Control Service:',
    highlights: [
      'Licensed ant control experts with 15+ years Dubai & Sharjah experience',
      'Free site inspection & non-repellent queen elimination baiting',
      'Protects food supplies and prevents wood-burrowing structural damage',
      'Transparent pricing & same-day emergency dispatch available',
      'Safe & long-lasting indoor and villa garden barrier treatments',
      'Direct service from certified specialists – no third party involvement',
    ],
    bookingServiceTitle: 'Ant Pest Control',
    protocolPill: 'Our Ant Control Protocol',
    protocolHeading: '4-Step Ant Colony Eradication System',
    treatmentMethods: [
      {
        number: '01',
        title: 'Trail Mapping & Nest Tracking',
        tag: 'Visual & Moisture Audit',
        description:
          'Specialists trace active foraging highways back to drywall voids, electrical conduits, balcony planters, and interlocking garden pavers.',
      },
      {
        number: '02',
        title: 'Delayed-Action Transfer Gel',
        tag: 'Queen Elimination',
        description:
          'Foraging workers carry palatable carbohydrate and protein bait matrices back to feed the queen and brood inside unreachable wall nests.',
      },
      {
        number: '03',
        title: 'Non-Repellent Exterior Trench',
        tag: 'Villa & Patio Shield',
        description:
          'Micro-encapsulated exterior application along villa walls, AC drain lines, and patio flagstones intercepts incoming outdoor colonies silently.',
      },
      {
        number: '04',
        title: 'Threshold & Window Sealing',
        tag: 'Long-Term Prevention',
        description:
          'We identify hairline grout fractures, window tracks, and utility sleeve openings where scout ants regularly re-enter indoor pantries.',
      },
    ],
    speciesHeading: 'UAE Ant Species We Eliminate',
    speciesSubheading:
      'Different ant species require specific sugar or protein attractants so foraging workers never reject the bait.',
    species: [
      {
        name: 'Black Crazy Ant',
        latin: 'Paratrechina longicornis',
        habitat: 'Balcony planters, AC ducts, kitchen sinks & outdoor brickwork',
        risk: 'Moves rapidly in erratic trails across countertops and electrical outlets.',
        protocol: 'Non-Repellent Perimeter + Liquid Bait',
      },
      {
        name: 'Pharaoh Ant',
        latin: 'Monomorium pharaonis',
        habitat: 'Warm wall cavities, hospital/kitchen appliances, electrical sockets',
        risk: 'Splits into multiple satellite queens if sprayed with standard aerosols.',
        protocol: 'Growth-Regulator Transfer Gel Only',
      },
      {
        name: 'Fire Ant',
        latin: 'Solenopsis invicta',
        habitat: 'Lawn soil mounds, villa garden borders, pool deck cracks',
        risk: 'Delivers painful stings to children and pets playing on outdoor turf.',
        protocol: 'Targeted Mound Drench & Granular Bait',
      },
      {
        name: 'Carpenter Ant',
        latin: 'Camponotus spp.',
        habitat: 'Damp fascia boards, pergola timber, wooden door frames',
        risk: 'Excavates moist structural wood galleries near leaky exterior joints.',
        protocol: 'Void Foam Injection + Moisture Guidance',
      },
    ],
    tipsHeading: '6 Tips to Prevent Ants Inside Your Kitchen & Garden',
    tipsSubheading:
      'Simple daily practices recommended by our entomology team to stop foraging scouts from marking scent trails indoors.',
    preventionTips: [
      {
        step: '01',
        title: 'Erase Pheromone Trails Quickly',
        description:
          'Wipe active ant lines with mild vinegar or soapy water instead of dry sweeping to erase chemical scent highways.',
        iconKey: 'sparkles',
      },
      {
        step: '02',
        title: 'Seal Honey, Sugar & Jam Jars',
        description:
          'Rinse sticky lids and keep syrup bottles inside sealed refrigerator bins or gasketed pantry jars.',
        iconKey: 'utensils',
      },
      {
        step: '03',
        title: 'Lift Pet Bowls Into Water Moats',
        description:
          'Avoid leaving dry pet kibble sitting overnight; wipe spills immediately around feeding mats.',
        iconKey: 'droplets',
      },
      {
        step: '04',
        title: 'Trim Shrubs Off Villa Walls',
        description:
          'Cut back overhanging branches and climbing vines touching window frames so ants cannot bridge onto balconies.',
        iconKey: 'home',
      },
      {
        step: '05',
        title: 'Caulk Grout & Baseboard Cracks',
        description:
          'Seal tiny gaps behind kitchen backsplashes, sink faucets, and sliding patio door tracks.',
        iconKey: 'lock',
      },
      {
        step: '06',
        title: 'Empty Wet Sink Strainers Nightly',
        description:
          'Rinse food scraps out of kitchen drains and keep outdoor trash lids snapped tight.',
        iconKey: 'trash',
      },
    ],
    emergencyBadge: 'Same-Day Ant Nest Elimination',
    emergencyHeading:
      'Stop Ant Infestations in Dubai & Sharjah Without Harsh Aerosol Sprays',
    emergencyDescription:
      'Safe around infants, pets, and sensitive marble or wood finishes with free follow-up protection.',
    faqHeading: 'Ant Control Questions & Answers',
    faqs: [
      {
        id: 'ant-faq-1',
        question: 'Why did spraying store-bought aerosol make my ant problem worse?',
        answer:
          'Repellent aerosols kill only surface workers while alarming hidden queens, triggering a survival response called "budding" where the colony splits into multiple new nests across different rooms.',
      },
      {
        id: 'ant-faq-2',
        question: 'How long does transfer bait take to collapse the whole ant colony?',
        answer:
          'You will typically see a brief spike in feeding during the first 12 hours as ants harvest the gel, followed by complete disappearance within 3 to 5 days.',
      },
      {
        id: 'ant-faq-3',
        question: 'Do you treat villa gardens and interlock pavers too?',
        answer:
          'Yes. Treating exterior soil cracks, planter boxes, and boundary walls is critical in the UAE so outdoor colonies cannot continuously march indoors.',
      },
      {
        id: 'ant-faq-4',
        question: 'Is the treatment safe near food-prep counters and children?',
        answer:
          'Yes. Gel baits are placed in hairline pin-dots inside protected cabinet crevices, and our exterior barriers dry cleanly within 30 minutes.',
      },
    ],
  },

  'bed-bug-pest-control': {
    id: 'bed-bug-pest-control',
    breadcrumbName: 'Bed Bug Treatment',
    navLabel: 'Bed Bug Pest Control',
    heroTopWord: 'BED BUG',
    heroBottomWord: 'TREATMENT',
    heroBadge: 'Thermal Heat & Residual Clearance · Dubai, Sharjah & Ajman',
    heroDescription:
      'Discreet, high-precision bed bug eradication eliminating biting adults, hidden nymphs, and resilient eggs across mattresses, headboards, sofas, and hotel rooms.',
    heroImage: '/assets/subpages/bedbug-hero.webp',
    heroAlt: 'Luxury white hotel-style suite bed and timber headboard protected with dry-steam bed bug treatment',
    statValue: '100%',
    statLabel: 'Egg & Adult Removal',
    statNote: 'Discreet unmarked vehicles · Two-stage verification · 90-day clearance guarantee',
    showcaseImage: '/assets/subpages/bedbug-section2.webp',
    showcaseAlt: 'Macro photograph of Cimex lectularius adult bed bug targeted by thermal steam eradication',
    badgeImage: '/assets/pest-bedbug.webp',
    guaranteeEyebrow: 'Complete Life-Cycle Clearance',
    guaranteeSubheading: 'Steam Thermal + Residual Micro-Barrier',
    whyPill: 'Award-Winning Dubai & Sharjah Experts',
    whyHeading:
      'Same Day Emergency Bed Bug Removal Company in Dubai & Sharjah — Helped 10,000+ Families Across UAE!',
    whyDescription:
      'We guarantee you won’t find a single bed bug right after our visit. Over the years, we have saved 10,000+ families from bed bug bites & that’s why we are ranked as a leading bed bug removal company in Dubai & Sharjah with immediate action, emergency services and same day termination guarantee.',
    highlightsHeading: 'Why Choose Our Bed Bug Removal Service:',
    highlights: [
      'Licensed bed bug specialists with 15+ years Dubai experience',
      'Free home inspection & advanced heat treatment technology',
      'Trusted, registered company with budget-friendly rates',
      'Transparent pricing & convenient payment options available',
      '5,000+ happy families served across Dubai & Sharjah',
      'Direct contact with our experts – no outsourcing, no delays',
    ],
    bookingServiceTitle: 'Bed Bug Treatment',
    protocolPill: 'Our Bed Bug Protocol',
    protocolHeading: '4-Stage Bed Bug Eradication System',
    treatmentMethods: [
      {
        number: '01',
        title: 'Optical & UV Seam Inspection',
        tag: 'Pinpoint Detection',
        description:
          'We inspect mattress tufts, upholstered headboards, nightstand joints, and curtain hems to locate live clusters and shed skins.',
      },
      {
        number: '02',
        title: 'High-Temp Dry Steam Treatment',
        tag: 'Instant Egg Elimination',
        description:
          'Pressurized 160°C dry steam penetrates deep mattress piping, sofa cushions, and wooden slats to kill adults and unhatched eggs on contact.',
      },
      {
        number: '03',
        title: 'Precision Residual Barrier',
        tag: 'Break Hatching Cycles',
        description:
          'Targeted application inside bed joints, wardrobe seams, and baseboard gaps neutralizes any late-emerging nymphs.',
      },
      {
        number: '04',
        title: 'Follow-Up Verification Visit',
        tag: 'Zero Re-Emergence',
        description:
          'A scheduled 10-to-14-day follow-up check targets the biological hatching window to confirm 100% bedroom clearance.',
      },
    ],
    speciesHeading: 'Bed Bug Stages & Hotspots We Target',
    speciesSubheading:
      'Understanding where every life stage hides prevents missed clusters inside adjoining furniture.',
    species: [
      {
        name: 'Common Bed Bug',
        latin: 'Cimex lectularius',
        habitat: 'Mattress seams, box springs, tufted headboards & bed slats',
        risk: 'Leaves itchy clustered morning bite lines and blood spots on sheets.',
        protocol: 'Dry Steam + Crevice Residual',
      },
      {
        name: 'Tropical Bed Bug',
        latin: 'Cimex hemipterus',
        habitat: 'Warm bedroom frames, curtain folds & guest room seating in UAE',
        risk: 'Thrives year-round in air-conditioned apartments and hospitality suites.',
        protocol: 'Thermal Flush + Dual-Stage Residual',
      },
      {
        name: 'Translucent Egg Clusters',
        latin: '1mm Glue-Attached Eggs',
        habitat: 'Deep screw recesses, wooden corner braces & socket backplates',
        risk: 'Standard sprays cannot pierce egg shells without heat or follow-up.',
        protocol: '160°C Dry Steam + 14-Day Re-Check',
      },
      {
        name: 'Hidden Nymph Instars',
        latin: 'Early Feeding Stages',
        habitat: 'Carpet edges, wardrobe moldings & luggage rack seams',
        risk: 'Nearly invisible to the naked eye while dispersing along adjoining rooms.',
        protocol: 'Desiccant Dust + Baseboard Shield',
      },
    ],
    tipsHeading: '6 Tips to Protect Your Bedrooms & Luggage from Bed Bugs',
    tipsSubheading:
      'Essential travel and bedroom habits to keep bed bugs out after treatment or international trips.',
    preventionTips: [
      {
        step: '01',
        title: 'Inspect Hotel Beds When Traveling',
        description:
          'Check mattress corners and luggage racks before unpacking clothes in unfamiliar rooms.',
        iconKey: 'eye',
      },
      {
        step: '02',
        title: 'Hot-Wash Travel Laundry Immediately',
        description:
          'Wash trip garments at 60°C and tumble dry on high heat right after returning home.',
        iconKey: 'thermometer',
      },
      {
        step: '03',
        title: 'Use Zippered Mattress Encasements',
        description:
          'Install bite-proof allergen encasements around mattresses and box springs to eliminate hiding folds.',
        iconKey: 'layers',
      },
      {
        step: '04',
        title: 'Inspect Second-Hand Furniture',
        description:
          'Thoroughly examine pre-owned sofas, wooden frames, and rugs before bringing them indoors.',
        iconKey: 'home',
      },
      {
        step: '05',
        title: 'Avoid Moving Infested Bedding',
        description:
          'Keep linen inside sealed heavy-duty bags on the way to the washer so bugs do not drop into hallways.',
        iconKey: 'lock',
      },
      {
        step: '06',
        title: 'Vacuum Bed Frames Weekly',
        description:
          'Use a crevice nozzle along carpet edges and seal vacuum bags outdoors immediately after.',
        iconKey: 'sparkles',
      },
    ],
    emergencyBadge: 'Same-Day Discreet Bed Bug Team',
    emergencyHeading:
      'Wake Up Bite-Free — Book Certified Bed Bug Clearance in Dubai & Sharjah',
    emergencyDescription:
      'Unmarked service vehicles, safe non-staining bedroom protocol, and guaranteed second-visit clearance.',
    faqHeading: 'Bed Bug Treatment Questions & Answers',
    faqs: [
      {
        id: 'bedbug-faq-1',
        question: 'Do I have to throw away my mattress or wooden bed frame?',
        answer:
          'No. With high-temperature dry steam penetration and targeted seam treatment, mattresses and quality bed frames can almost always be saved cleanly without costly replacement.',
      },
      {
        id: 'bedbug-faq-2',
        question: 'How long after treatment can my family sleep in the bedroom?',
        answer:
          'Once treated fabric surfaces are dry and rooms are ventilated—typically within 3 to 4 hours—bedrooms are safe for normal sleep.',
      },
      {
        id: 'bedbug-faq-3',
        question: 'Why are two visits recommended for bed bugs?',
        answer:
          'While dry steam destroys exposed eggs on contact, a follow-up visit 10–14 days later catches any deeply recessed eggs that hatch afterward before they can mature.',
      },
      {
        id: 'bedbug-faq-4',
        question: 'Can you treat hotel rooms or furnished apartments discreetly?',
        answer:
          'Yes. Our teams operate discreetly for hospitality properties, staff accommodations, and private villas across Dubai, Sharjah, and Ajman.',
      },
    ],
  },

  'termite-control': {
    id: 'termite-control',
    breadcrumbName: 'Termite Control',
    navLabel: 'Termite Control',
    heroTopWord: 'TERMITE',
    heroBottomWord: 'CONTROL',
    heroBadge: '5-Year Structural Protection · Dubai, Sharjah & Ajman',
    heroDescription:
      'Stop silent timber destruction before structural damage spreads. Non-repellent soil barrier injections, recessed monitoring stations, and pre-/post-construction termite proofing approved by UAE Municipalities.',
    heroImage: '/assets/subpages/termite-hero.webp',
    heroAlt: 'Wooden garden pergola and timber architectural beams inspected for subterranean termite protection',
    statValue: '5 YR',
    statLabel: 'Structural Warranty',
    statNote: 'Pre- & post-construction barrier · Acoustic & moisture timber diagnostics',
    showcaseImage: '/assets/subpages/termite-section2.webp',
    showcaseAlt: 'Close-up of subterranean termite workers inside excavated wood framing gallery',
    badgeImage: '/assets/pest-scarab.webp',
    guaranteeEyebrow: '5-Year Termite Warranty',
    guaranteeSubheading: 'Non-Repellent Soil & Timber Shield',
    whyPill: 'Structural & Soil Barrier Specialists',
    whyHeading:
      'Best Termites Control Service in Dubai, Sharjah, and Ajman — Protect Your Property From Termites!',
    whyDescription:
      'Termites silently consume wood, wiring, and even foundations, causing costly hidden damage before being detected. With 15 years of experience across Dubai, Sharjah & Ajman, our certified termite control specialists deploy advanced baiting stations, wood injection, and chemical soil barriers to eliminate entire colonies permanently.',
    highlightsHeading: 'Why Choose Our Termite Control Service:',
    highlights: [
      'Licensed termite exterminators with 15+ years UAE property experience',
      'Bait stations that attract & destroy entire subterranean colonies',
      'Precision wood injection & non-repellent soil barrier protection',
      'Free site inspection, moisture analysis & transparent quotations',
      'Same-day termite control service for villas, apartments & buildings',
      'Backed by long-term structural warranty – zero third-party delays',
    ],
    bookingServiceTitle: 'Termite Control',
    protocolPill: 'Our Termite Protocol',
    protocolHeading: '4-Step Structural Termite Defense',
    treatmentMethods: [
      {
        number: '01',
        title: 'Moisture & Mud-Tube Diagnostics',
        tag: 'Hidden Colony Scan',
        description:
          'Inspect door jambs, kitchen cupboards, basement joints, and exterior wall footings for mud tubes and hollow timber chambers.',
      },
      {
        number: '02',
        title: 'Precision Perimeter Drilling',
        tag: 'Continuous Chemical Barrier',
        description:
          'Micro-drilling at discreet intervals along wall-floor junctions followed by pressure injection and color-matched tile sealing.',
      },
      {
        number: '03',
        title: 'Soil Trenching & Bait Stations',
        tag: 'Queen & Colony Eradication',
        description:
          'Exterior soil trenching and recessed cellulose baiting intercept subterranean workers before they reach villa foundations.',
      },
      {
        number: '04',
        title: 'Timber Injection & Annual Audit',
        tag: '5-Year Protection',
        description:
          'Direct wood-preservative application into affected frames plus scheduled annual moisture checks.',
      },
    ],
    speciesHeading: 'Termite Types & Damage Signs in UAE',
    speciesSubheading:
      'Identifying subterranean vs drywood activity determines whether soil barriers or localized timber injection is required.',
    species: [
      {
        name: 'Subterranean Termite',
        latin: 'Psammotermes / Heterotermes',
        habitat: 'Soil beneath slabs, bathroom pipe chases & wooden door frames',
        risk: 'Builds earthen mud tubes and hollows out cabinetry and door jambs rapidly.',
        protocol: 'Soil Trenching + Slab Injection',
      },
      {
        name: 'Drywood Termite',
        latin: 'Cryptotermes spp.',
        habitat: 'Solid wood furniture, attic beams, teak doors & pergolas',
        risk: 'Lives entirely inside seasoned timber without needing soil contact.',
        protocol: 'Targeted Timber Void Injection',
      },
      {
        name: 'Desert Harvester Termite',
        latin: 'Anacanthotermes spp.',
        habitat: 'Sandy villa yards, boundary walls & landscaping timber',
        risk: 'Forages in shaded garden soil and migrates toward damp foundation joints.',
        protocol: 'Exterior Baiting + Soil Barrier',
      },
      {
        name: 'Winged Swarmers',
        latin: 'Reproductive Alates',
        habitat: 'Window sills & outdoor lights after humid weather or rain',
        risk: 'Shed translucent wings signal a mature colony seeking new nesting sites.',
        protocol: 'Colony Trace + Full Structure Scan',
      },
    ],
    tipsHeading: '6 Tips to Prevent Termite Damage Around Your Property',
    tipsSubheading:
      'Moisture control and timber clearance steps every villa owner should monitor year-round.',
    preventionTips: [
      {
        step: '01',
        title: 'Fix Exterior AC & Tap Leaks',
        description:
          'Divert dripping AC condensate drains away from foundation walls so damp sand does not attract colonies.',
        iconKey: 'droplets',
      },
      {
        step: '02',
        title: 'Keep Wood Trim Off Damp Soil',
        description:
          'Maintain clearance between wooden garden trellises, pergolas, and irrigated flowerbeds.',
        iconKey: 'layers',
      },
      {
        step: '03',
        title: 'Watch for Pencil-Thin Mud Tubes',
        description:
          'Inspect garage corners and skirting boards quarterly for earthen mud tunnels climbing walls.',
        iconKey: 'eye',
      },
      {
        step: '04',
        title: 'Remove Scrap Cardboard & Timber',
        description:
          'Never store old wooden pallets or cardboard cartons directly against villa exterior walls.',
        iconKey: 'home',
      },
      {
        step: '05',
        title: 'Ventilate Under-Sink Cabinets',
        description:
          'Repair slow plumbing drips beneath kitchen and bathroom vanities where wood swells.',
        iconKey: 'wind',
      },
      {
        step: '06',
        title: 'Book Annual Moisture Inspections',
        description:
          'Catch hidden foraging years before structural doors or parquet floors warp.',
        iconKey: 'shield',
      },
    ],
    emergencyBadge: 'Certified Termite Protection Team',
    emergencyHeading:
      'Protect Your Villa From Silent Termite Damage — Free Timber Scan Today',
    emergencyDescription:
      'Dubai & Sharjah Municipality certified pre- and post-construction treatments backed by our 5-year warranty.',
    faqHeading: 'Termite Control Questions & Answers',
    faqs: [
      {
        id: 'termite-faq-1',
        question: 'Will slab drilling ruin my marble or porcelain floor tiles?',
        answer:
          'No. We use precision small-diameter bits along discrete grout joints or wall edges and seal every point flush with matching grout so tiles remain spotless.',
      },
      {
        id: 'termite-faq-2',
        question: 'How long does a post-construction termite treatment take?',
        answer:
          'Most standard villas are completed within 3 to 5 hours in a single day, with zero need for tenants to move out.',
      },
      {
        id: 'termite-faq-3',
        question: 'What is the difference between flying ants and termite swarmers?',
        answer:
          'Termite swarmers have thick uniform waists, straight beaded antennae, and four wings of equal length, whereas flying ants have pinched waists and uneven wings.',
      },
      {
        id: 'termite-faq-4',
        question: 'Do you provide termite certificates for new villa construction?',
        answer:
          'Yes. We deliver municipality-compliant pre-construction soil treatments and official clearance certificates.',
      },
    ],
  },

  'rat-control': {
    id: 'rat-control',
    breadcrumbName: 'Rat Control',
    navLabel: 'Rat Control',
    heroTopWord: 'RAT',
    heroBottomWord: 'CONTROL',
    heroBadge: 'Humane Trapping & Structural Sealing · Dubai, Sharjah & Ajman',
    heroDescription:
      'Fast rodent eradication, copper-mesh entry sealing, and tamper-resistant monitoring stations for villas, warehouses, restaurants, and false ceilings across the UAE.',
    heroImage: '/assets/subpages/rat-hero.webp',
    heroAlt: 'Urban building exterior and timber deck at dusk protected by locked rodent exclusion stations',
    statValue: '2 YR',
    statLabel: 'Exclusion Seal Care',
    statNote: 'Tamper-proof stations · False-ceiling & roof gap sealing · Odor removal',
    showcaseImage: '/assets/subpages/rat-section2.webp',
    showcaseAlt: 'Brown Norway rat (Rattus norvegicus) targeted with copper-mesh proofing and safe stations',
    badgeImage: '/assets/pest-spider.webp',
    guaranteeEyebrow: 'Complete Exclusion Guarantee',
    guaranteeSubheading: 'Trapping + Copper-Mesh Proofing',
    whyPill: 'Dubai & Sharjah Rodent Specialists',
    whyHeading:
      'No More Rodents Left at Your Space Right After Single Rodent Control Service in Dubai & Sharjah!',
    whyDescription:
      'We guarantee you won’t hear scratching sounds or find droppings after our professional rodent control service. Rodents chew wiring, contaminate food, and multiply quickly—time to kick them out permanently with our emergency rodent removal and structural exclusion service across Dubai and Sharjah.',
    highlightsHeading: 'Why Choose Our Rodent Removal Service:',
    highlights: [
      'Licensed rodent control specialists with 15+ years Dubai experience',
      'Free property inspection & modern trapping technology',
      'Trusted, registered company with budget-friendly rates',
      'Transparent pricing & easy payment options available',
      '10,000+ protected properties across Dubai & Sharjah',
      'Direct service from our professionals – no outsourcing risks',
    ],
    bookingServiceTitle: 'Rodent & Wildlife Management',
    protocolPill: 'Our Rodent Protocol',
    protocolHeading: '4-Step Rodent Removal & Proofing',
    treatmentMethods: [
      {
        number: '01',
        title: 'Runway & Entry-Point Audit',
        tag: 'Envelope Mapping',
        description:
          'Locate gnaw marks, grease rub trails, droppings, and daylight gaps around roller shutters, AC pipe sleeves, and ceiling tiles.',
      },
      {
        number: '02',
        title: 'Targeted Trapping & Baiting',
        tag: 'Immediate Knockdown',
        description:
          'Deploy locked exterior bait stations and high-sensitivity indoor mechanical traps along active runway walls.',
      },
      {
        number: '03',
        title: 'Copper-Mesh Gap Proofing',
        tag: 'Blocks Re-Entry',
        description:
          'Pack weep holes, conduit openings, and utility gaps with chew-proof woven copper mesh and heavy-duty weatherproof sealant.',
      },
      {
        number: '04',
        title: 'Sanitation & Telemetry Checks',
        tag: 'Audit-Ready Protection',
        description:
          'HEPA cleanup of contaminated insulation plus scheduled station servicing for commercial and residential clients.',
      },
    ],
    speciesHeading: 'Rodent Species Managed Across UAE',
    speciesSubheading:
      'Climbing roof rats require elevated ceiling attention, while Norway rats burrow along ground-level drains.',
    species: [
      {
        name: 'Roof Rat',
        latin: 'Rattus rattus',
        habitat: 'False ceilings, palm trees, roof eaves & overhead cable trays',
        risk: 'Agile climber that chews AC wiring, water lines, and attic ductwork.',
        protocol: 'Ceiling Traps + Tree/Eave Exclusion',
      },
      {
        name: 'Norway Rat',
        latin: 'Rattus norvegicus',
        habitat: 'Ground burrows, loading docks, trash rooms & exterior drains',
        risk: 'Heavy burrower capable of undermining pavers and spreading pathogens.',
        protocol: 'Exterior Locked Stations + Drain Caps',
      },
      {
        name: 'House Mouse',
        latin: 'Mus musculus',
        habitat: 'Behind stoves, pantry shelves, storage boxes & electrical cabinets',
        risk: 'Squeezes through pencil-width gaps and contaminates dry pantry stock.',
        protocol: 'Micro-Runway Traps + Door Sweeps',
      },
      {
        name: 'Commercial Warehouse Rats',
        latin: 'High-Pressure Dock Pests',
        habitat: 'Shipping pallets, cold-storage perimeters & grain bays',
        risk: 'Causes inventory loss and immediate municipal audit violations.',
        protocol: 'HACCP Barcoded Station Network',
      },
    ],
    tipsHeading: '6 Tips to Rodent-Proof Your Home & Storage Spaces',
    tipsSubheading:
      'Simple structural and storage steps to eliminate rodent food, shelter, and easy entry highways.',
    preventionTips: [
      {
        step: '01',
        title: 'Install Heavy Rubber Door Sweeps',
        description:
          'Close gaps beneath garage, kitchen back-door, and storage thresholds wider than 6mm.',
        iconKey: 'lock',
      },
      {
        step: '02',
        title: 'Prune Palm & Garden Branches',
        description:
          'Keep tree fronds at least 1.5 meters clear of villa roofs and second-floor balconies.',
        iconKey: 'home',
      },
      {
        step: '03',
        title: 'Cover Exterior Floor Drain Grates',
        description:
          'Fit screwed stainless mesh covers over garden gullies and utility trench drains.',
        iconKey: 'shield',
      },
      {
        step: '04',
        title: 'Elevate Stored Cartons Off Floors',
        description:
          'Use metal shelving at least 15cm off garage walls for clear inspection sightlines.',
        iconKey: 'layers',
      },
      {
        step: '05',
        title: 'Secure Outdoor Waste Bins',
        description:
          'Keep bin lids snapped closed and rinse grease spillages around dumpster pads.',
        iconKey: 'trash',
      },
      {
        step: '06',
        title: 'Seal AC Refrigerant Wall Holes',
        description:
          'Pack foam-and-copper sleeve collars around exterior split-unit pipe entries.',
        iconKey: 'sparkles',
      },
    ],
    emergencyBadge: '24/7 Rapid Rodent Dispatch',
    emergencyHeading:
      'Hear Scratching in the Ceiling? Call Our UAE Rodent Proofing Team Today',
    emergencyDescription:
      'Fast trapping, permanent entry sealing, and locked safety stations across Dubai, Sharjah & Ajman.',
    faqHeading: 'Rat & Mouse Control Questions & Answers',
    faqs: [
      {
        id: 'rat-faq-1',
        question: 'Will rodents die inside my walls or ceiling and cause odor?',
        answer:
          'Indoors, we prioritize high-capture snap/live traps and strategic runway placement rather than loose poisons in ceilings so trapped rodents can be physically removed with zero odor risk.',
      },
      {
        id: 'rat-faq-2',
        question: 'Are the black bait boxes safe around dogs and children?',
        answer:
          'Yes. Every outdoor box is key-locked, tamper-resistant, and anchored securely so pets and children cannot access the interior chambers.',
      },
      {
        id: 'rat-faq-3',
        question: 'Can you seal gaps where mice keep squeezing into my kitchen?',
        answer:
          'Yes. We inspect beneath sinks, behind dishwashers, and around utility conduits and pack chew-proof copper mesh and mortar seals.',
      },
      {
        id: 'rat-faq-4',
        question: 'Do you provide monthly rodent monitoring for restaurants and warehouses?',
        answer:
          'Yes. We supply numbered site maps, barcoded station logs, and trend reports aligned with Dubai Municipality and HACCP audits.',
      },
    ],
  },

  'pest-mosquito-control': {
    id: 'pest-mosquito-control',
    breadcrumbName: 'Mosquito Control',
    navLabel: 'Mosquito Control',
    heroTopWord: 'MOSQUITO',
    heroBottomWord: 'CONTROL',
    heroBadge: 'Outdoor Misting & Larvicide Barriers · Dubai, Sharjah & Ajman',
    heroDescription:
      'Reclaim your villa garden, pool deck, and patio. Fine-particle foliage misting, ULV fogging, and biological standing-water larvicides eliminate biting mosquitoes safely around families.',
    heroImage: '/assets/subpages/mosquito-hero.webp',
    heroAlt: 'Lush residential courtyard foliage and garden pathway treated with botanical mosquito misting barriers',
    statValue: '95%',
    statLabel: 'Bite Reduction',
    statNote: 'Botanical cedar & approved ULV misting · Poolside & turf safe',
    showcaseImage: '/assets/subpages/mosquito-section2.webp',
    showcaseAlt: 'Close-up of striped Aedes aegypti vector mosquito controlled by outdoor ULV fogging',
    badgeImage: '/assets/pest-scarab.webp',
    guaranteeEyebrow: 'Bite-Free Patio Guarantee',
    guaranteeSubheading: 'Foliage Barrier + Larval Control',
    whyPill: 'Same-Day Garden & Patio Relief',
    whyHeading:
      'Professional Mosquito Removal Company in Dubai & Sharjah with Same Day Emergency Service!',
    whyDescription:
      'We guarantee your outdoor spaces will be mosquito-free after our professional treatment. Over the years, we have protected families from dangerous mosquito-borne diseases—destroying breeding sites and resting adults with eco-safe fogging so you enjoy bite-free evenings across Dubai & Sharjah.',
    highlightsHeading: 'Why Choose Our Mosquito Removal Service:',
    highlights: [
      'Licensed mosquito control specialists with 15+ years Dubai experience',
      'Free property inspection & modern fogging equipment',
      'Registered, reliable company with competitive pricing',
      'Upfront costs & easy payment options available',
      '10,000+ protected families across Dubai & Sharjah',
      'Direct access to our professionals – no outsourcing delays',
    ],
    bookingServiceTitle: 'Mosquito & Fly Control',
    protocolPill: 'Our Mosquito Protocol',
    protocolHeading: '4-Step Yard & Perimeter Mosquito Defense',
    treatmentMethods: [
      {
        number: '01',
        title: 'Breeding Basin Audit',
        tag: 'Source Reduction',
        description:
          'Locate shaded standing water in gully traps, pot saucers, AC drip pans, and irrigation valve boxes.',
      },
      {
        number: '02',
        title: 'Biological Larvicide Treatment',
        tag: 'Stops Hatching Larvae',
        description:
          'Apply targeted larvicide briquets to damp sump pits and ornamental fountains so pupae never mature into biting adults.',
      },
      {
        number: '03',
        title: 'ULV & Foliage Barrier Misting',
        tag: 'Instant Adult Knockdown',
        description:
          'Fine micro-droplets coat the undersides of dense hedge leaves and boundary walls where mosquitoes rest during daylight heat.',
      },
      {
        number: '04',
        title: 'Scheduled Dusk Maintenance',
        tag: 'Continuous Relief',
        description:
          'Optional bi-weekly or monthly barrier top-ups keep biting pressure near zero through peak UAE humid months.',
      },
    ],
    speciesHeading: 'Mosquito Vectors Targeted in UAE',
    speciesSubheading:
      'Day-biting and dusk-biting mosquitoes occupy distinct breeding waters and resting foliage heights.',
    species: [
      {
        name: 'Asian Tiger Mosquito',
        latin: 'Aedes albopictus',
        habitat: 'Container saucers, shaded patio corners & garden buckets',
        risk: 'Aggressive daytime biter requiring only a bottle cap of water to breed.',
        protocol: 'Container Dump + Foliage Barrier',
      },
      {
        name: 'Southern House Mosquito',
        latin: 'Culex quinquefasciatus',
        habitat: 'Storm drains, irrigation pits, covered drains & damp hedges',
        risk: 'Bites actively at dusk and night around bedroom balconies and pools.',
        protocol: 'Drain Larvicide + ULV Mist',
      },
      {
        name: 'Aedes aegypti',
        latin: 'Yellow Fever Mosquito',
        habitat: 'Indoor flower vases, bathroom floor drains & patio planters',
        risk: 'Prefers human living spaces and bites ankles silently indoors.',
        protocol: 'Drain Flush + Threshold Barrier',
      },
      {
        name: 'Non-Biting Garden Midges',
        latin: 'Chironomidae spp.',
        habitat: 'Villa pool lights, wet turf edges & pond rims at sunset',
        risk: 'Forms dense evening clouds around outdoor patio lighting.',
        protocol: 'Eave Treatment + Pond Larvicide',
      },
    ],
    tipsHeading: '6 Tips to Eliminate Mosquito Breeding in Your Yard',
    tipsSubheading:
      'Five-minute weekly checks around garden planters and drains cut local mosquito populations dramatically.',
    preventionTips: [
      {
        step: '01',
        title: 'Empty Plant Pot Saucers Weekly',
        description:
          'Drain excess irrigation water trapped in ceramic saucers beneath patio pots.',
        iconKey: 'droplets',
      },
      {
        step: '02',
        title: 'Clear Garden Drain Grates',
        description:
          'Flush damp leaf silt out of courtyard floor traps so water never stagnates.',
        iconKey: 'wind',
      },
      {
        step: '03',
        title: 'Keep Pool Chlorine Balanced',
        description:
          'Circulate water features and maintain sanitizer levels across unused pools or fountains.',
        iconKey: 'sun',
      },
      {
        step: '04',
        title: 'Repair Torn Window Mesh',
        description:
          'Patch small holes in balcony fly screens and adjust sliding door weatherstripping.',
        iconKey: 'shield',
      },
      {
        step: '05',
        title: 'Use Outdoor Oscillating Fans',
        description:
          'Mosquitoes are weak fliers; steady terrace airflow keeps seating zones comfortable.',
        iconKey: 'home',
      },
      {
        step: '06',
        title: 'Thin Dense Shaded Hedges',
        description:
          'Prune thick low shrubs near doorways to reduce cool humid daytime resting pockets.',
        iconKey: 'sparkles',
      },
    ],
    emergencyBadge: 'Villa & Event Mosquito Spraying',
    emergencyHeading:
      'Reclaim Your Villa Garden Tonight — Book Same-Day Mosquito Control',
    emergencyDescription:
      'Safe poolside and lawn misting across Dubai, Sharjah & Ajman with rapid 30-minute dry time.',
    faqHeading: 'Mosquito Control Questions & Answers',
    faqs: [
      {
        id: 'mosquito-faq-1',
        question: 'How soon can children and pets go back into the garden after misting?',
        answer:
          'Keep people and pets indoors during application and for approximately 30 to 45 minutes until foliage droplets dry completely.',
      },
      {
        id: 'mosquito-faq-2',
        question: 'How long does one outdoor mosquito treatment last?',
        answer:
          'Depending on irrigation frequency and wind, a residual foliage barrier provides strong protection for 3 to 4 weeks, especially when paired with drain larvicides.',
      },
      {
        id: 'mosquito-faq-3',
        question: 'Can you spray our courtyard ahead of a weekend garden party?',
        answer:
          'Yes! Scheduling treatment 24 hours before your gathering gives maximum knockdown across hedges and patio lighting.',
      },
      {
        id: 'mosquito-faq-4',
        question: 'Will misting harm our garden plants or grass?',
        answer:
          'No. Our water-based formulations are calibrated cleanly for decorative hedges, lawns, and palm landscaping.',
      },
    ],
  },

  'flies-control': {
    id: 'flies-control',
    breadcrumbName: 'Flies Control',
    navLabel: 'Flies Control',
    heroTopWord: 'FLIES',
    heroBottomWord: 'CONTROL',
    heroBadge: 'Commercial & Kitchen Fly Elimination · Dubai, Sharjah & Ajman',
    heroDescription:
      'Rapid elimination of house flies, drain flies, and fruit flies for restaurants, bakeries, villas, and garbage rooms using granular baits, drain bio-gels, and discreet UV traps.',
    heroImage: '/assets/subpages/flies-hero.webp',
    heroAlt: 'Licensed technicians in full protective suits sanitizing indoor kitchen counters and drains for fly control',
    statValue: '24/7',
    statLabel: 'Commercial Support',
    statNote: 'HACCP UV fly units · Drain larvae scrub · Granular exterior baits',
    showcaseImage: '/assets/subpages/flies-section2.webp',
    showcaseAlt: 'Close-up of Musca domestica house fly managed via UV light traps and drain bio-foam',
    badgeImage: '/assets/pest-scarab.webp',
    guaranteeEyebrow: 'Hygiene & Audit Ready',
    guaranteeSubheading: 'Drain Scrub + UV Trap + Baiting',
    whyPill: 'Dubai & Sharjah Fly Elimination Experts',
    whyHeading:
      'Same Day Emergency Fly Removal Company in Dubai & Sharjah — Helped 10,000+ Families Across UAE!',
    whyDescription:
      'We guarantee your home and kitchen will be fly-free after our thorough treatment. Over the years, we have protected 10K families from disease-carrying flies & that’s why we are ranked as the premier fly control company in Dubai & Sharjah with rapid response, emergency services and same day elimination guarantee.',
    highlightsHeading: 'Why Choose Our Fly Removal Service:',
    highlights: [
      'Licensed fly control professionals with 15+ years Dubai experience',
      'Free site inspection & advanced elimination equipment',
      'Established, registered company with affordable pricing',
      'Clear cost breakdown & flexible payment plans available',
      '10,000+ satisfied customers across Dubai & Sharjah',
      'Direct contact with our experts – no subcontractor delays',
    ],
    bookingServiceTitle: 'Mosquito & Fly Control',
    protocolPill: 'Our Fly Control Protocol',
    protocolHeading: '4-Step Fly Breeding & Adult Elimination',
    treatmentMethods: [
      {
        number: '01',
        title: 'Breeding-Slime Inspection',
        tag: 'Drain & Waste Audit',
        description:
          'Check bar sinks, floor traps, espresso drips, mop closets, and exterior dumpster pads for hidden larvae.',
      },
      {
        number: '02',
        title: 'Bio-Enzymatic Drain Foam',
        tag: 'Clears Drain & Fruit Flies',
        description:
          'Thick enzymatic cleaner coats plumbing walls to break down fermented grease biofilm where larvae develop.',
      },
      {
        number: '03',
        title: 'Attractive Granular & Paint Bait',
        tag: 'Fast Adult Knockdown',
        description:
          'Non-volatile attractant formulations applied along exterior sunny ledges and bin room walls eliminate incoming house flies.',
      },
      {
        number: '04',
        title: 'UV Catch-Board & Air Barrier',
        tag: 'Indoor Hygiene Shield',
        description:
          'Strategic glue-board UV units capture stray indoor flies silently without noisy electric zapping or debris.',
      },
    ],
    speciesHeading: 'Fly Species Controlled Across UAE',
    speciesSubheading:
      'Tiny drain and fruit flies require plumbing sanitation, whereas larger house flies originate near outdoor waste.',
    species: [
      {
        name: 'House Fly',
        latin: 'Musca domestica',
        habitat: 'Trash rooms, loading doors, patio dining areas & kitchens',
        risk: 'Transfers pathogens rapidly across open surfaces and food counters.',
        protocol: 'Exterior Bait + Door Exclusion',
      },
      {
        name: 'Drain / Moth Fly',
        latin: 'Psychodidae spp.',
        habitat: 'Shower drains, kitchen grease traps & rarely flushed floor gullies',
        risk: 'Breeds continuously in damp organic sludge inside pipes.',
        protocol: 'Bio-Enzymatic Foam Scrub',
      },
      {
        name: 'Fruit / Vinegar Fly',
        latin: 'Drosophila melanogaster',
        habitat: 'Overripe fruit baskets, bar drains, bottle recycling & mop heads',
        risk: 'Multiplies in hundreds weekly near sweet liquids and cafe counters.',
        protocol: 'Source Removal + Drain Gel',
      },
      {
        name: 'Phorid / Humpback Fly',
        latin: 'Phoridae spp.',
        habitat: 'Sub-tile plumbing leaks, broken floor grout & grease traps',
        risk: 'Scuttles rapidly across counters and signals hidden subfloor moisture.',
        protocol: 'Slab Gap Seal + Larval Foam',
      },
    ],
    tipsHeading: '6 Tips to Stop Flies Indoors & Around Kitchens',
    tipsSubheading:
      'Daily sanitation checkpoints that starve fly larvae of organic grease and fermenting moisture.',
    preventionTips: [
      {
        step: '01',
        title: 'Scrub Floor Drain Strainers Weekly',
        description:
          'Brush out trapped hair and cooking grease film inside bathroom and kitchen floor gullies.',
        iconKey: 'droplets',
      },
      {
        step: '02',
        title: 'Refrigerate Ripening Produce',
        description:
          'Keep bananas, tomatoes, and cut citrus chilled rather than exposed on open counters.',
        iconKey: 'utensils',
      },
      {
        step: '03',
        title: 'Dry Mop Heads Elevated Nightly',
        description:
          'Never leave wet soiled mops inside warm buckets where phorid flies lay eggs.',
        iconKey: 'wind',
      },
      {
        step: '04',
        title: 'Wash Exterior Garbage Bins',
        description:
          'Hose and sanitize trash containers weekly to clear leaking bottom liquids.',
        iconKey: 'trash',
      },
      {
        step: '05',
        title: 'Check Air Curtains & Screen Doors',
        description:
          'Ensure self-closing kitchen and service doors seal cleanly after deliveries.',
        iconKey: 'lock',
      },
      {
        step: '06',
        title: 'Clean Beneath Espresso & Soda Units',
        description:
          'Flush sugary syrup drip trays every closing shift before overnight fermentation.',
        iconKey: 'sparkles',
      },
    ],
    emergencyBadge: 'Fast Commercial & Villa Fly Relief',
    emergencyHeading:
      'Keep Your Dining Area & Home Fly-Free — Schedule Rapid Fly Control',
    emergencyDescription:
      'Safe drainage bio-treatments, discreet glue-board UV traps, and bin-room barriers across Dubai & Sharjah.',
    faqHeading: 'Flies Control Questions & Answers',
    faqs: [
      {
        id: 'flies-faq-1',
        question: 'Why do tiny fuzzy flies keep coming out of my bathroom drain?',
        answer:
          'Those are drain flies breeding in microscopic organic slime inside the pipe wall. Boiling water alone rarely reaches all biofilm—enzymatic drain foam dissolves it cleanly.',
      },
      {
        id: 'flies-faq-2',
        question: 'Are UV glue-board fly traps allowed inside restaurant kitchens?',
        answer:
          'Yes! Shatterproof UV glue-board units are compliant with Dubai Municipality and HACCP guidelines because captured insects stay sealed cleanly on adhesive boards.',
      },
      {
        id: 'flies-faq-3',
        question: 'How fast can you clear a sudden fruit fly outbreak?',
        answer:
          'Combining source identification with targeted drain foaming and micro-baiting usually drops fly numbers drastically within 24 to 48 hours.',
      },
      {
        id: 'flies-faq-4',
        question: 'Do you service garbage chute rooms in apartment buildings?',
        answer:
          'Yes. We treat residential building waste chutes, bin rooms, and loading bays on scheduled monthly contracts.',
      },
    ],
  },

  'bird-pest-control': {
    id: 'bird-pest-control',
    breadcrumbName: 'Bird Pest Control',
    navLabel: 'Bird Pest Control',
    heroTopWord: 'BIRD',
    heroBottomWord: 'CONTROL',
    heroBadge: 'Humane Spikes, Netting & Balcony Proofing · Dubai & UAE',
    heroDescription:
      'Humane, weather-tested pigeon and bird deterrence across villa AC ledges, balconies, warehouse rafters, and solar panels using UV-stabilized netting and marine-grade stainless spikes.',
    heroImage: '/assets/subpages/bird-hero.webp',
    heroAlt: 'Feral pigeons perched along concrete parapet ledge before humane stainless spike installation',
    statValue: '100%',
    statLabel: 'Humane Deterrence',
    statNote: 'UV-grade netting · Stainless steel spikes · Dropping sanitization',
    showcaseImage: '/assets/subpages/bird-section2.webp',
    showcaseAlt: 'Dark feral pigeon roosting on stone balcony edge requiring humane netting and spike deterrence',
    badgeImage: '/assets/pest-scarab.webp',
    guaranteeEyebrow: 'Weatherproof Hardware',
    guaranteeSubheading: 'Stainless Spikes & UV Netting',
    whyPill: 'Humane Dubai & Sharjah Deterrence',
    whyHeading:
      'Best Bird Pest Control Company in Dubai — Humane Proofing & Lasting Protection!',
    whyDescription:
      'Pigeons and nuisance birds cause messy acidic droppings, noise, and damage to AC units, balconies, roofs, and cars. Unlike temporary fixes, our 15-year Dubai specialists thoroughly sanitize affected zones and install marine-grade spikes, UV nets, and deterrent systems backed by our service guarantee.',
    highlightsHeading: 'Why Pick Our Bird Control Company:',
    highlights: [
      '15+ years experience installing humane spikes, nets & deterrents in UAE',
      'Complete dropping cleanup, bio-sanitization & odor removal included',
      'Free balcony, facade & AC ledge site evaluation across Dubai',
      'Weather-tested hardware engineered for Dubai heat without harming birds',
      'Transparent cost breakdown with long-lasting return protection guarantee',
      'Direct installation by trained specialists – zero subcontractor hassles',
    ],
    bookingServiceTitle: 'Bird Pest Control',
    protocolPill: 'Our Bird Control Protocol',
    protocolHeading: '4-Step Humane Bird Proofing System',
    treatmentMethods: [
      {
        number: '01',
        title: 'Roosting & Nest Audit',
        tag: 'Facade & Roof Scan',
        description:
          'Measure balcony spans, AC ledges, sign letters, and cornice overhangs to choose discreet spikes, tension wire, or netting.',
      },
      {
        number: '02',
        title: 'Sanitization & Mite Treatment',
        tag: 'Bio-Hazard Cleanup',
        description:
          'Safely scrape, disinfect, and deodorize corrosive droppings and treat residual nesting mites before hardware installation.',
      },
      {
        number: '03',
        title: 'Spikes, Netting or Wire Install',
        tag: 'Custom Hardware Fit',
        description:
          'Anchor weatherproof stainless spikes along narrow ledges or tension near-invisible HDPE netting across open balcony bays.',
      },
      {
        number: '04',
        title: 'Perimeter Integrity Check',
        tag: 'Zero Gap Finish',
        description:
          'Verify corner clips and fastener seals so persistent pigeons relocate smoothly to natural outdoor habitats.',
      },
    ],
    speciesHeading: 'Urban Nuisance Birds Managed',
    speciesSubheading:
      'Roosting habits differ between heavy ledges favored by pigeons and smaller eaves used by sparrows and mynas.',
    species: [
      {
        name: 'Feral Pigeon',
        latin: 'Columba livia',
        habitat: 'Apartment balconies, split AC outdoor units & roof parapets',
        risk: 'Produces heavy acidic droppings that corrode metalwork and block drains.',
        protocol: 'Stainless Spikes + Balcony Netting',
      },
      {
        name: 'Common Myna',
        latin: 'Acridotheres tristis',
        habitat: 'Warehouse ceiling beams, pergolas & vented soffit gaps',
        risk: 'Noisy aggressive nester that blocks roof vents with dry twigs.',
        protocol: '19mm Heavy-Duty Netting',
      },
      {
        name: 'House Sparrow',
        latin: 'Passer domesticus',
        habitat: 'Mall food-court rafters, signage boxes & louver slats',
        risk: 'Enters tiny overhead gaps inside retail and dining venues.',
        protocol: 'Fine-Mesh Exclusion Netting',
      },
      {
        name: 'Rooftop Gulls & Crows',
        latin: 'Coastal & Villa Roosts',
        habitat: 'Solar arrays, skylight edges & waterfront marina ledges',
        risk: 'Scratches solar coatings and fouls outdoor pool decks.',
        protocol: 'Tensioned Post-and-Wire System',
      },
    ],
    tipsHeading: '6 Tips to Discourage Pigeons From Nesting on Balconies',
    tipsSubheading:
      'Simple habits that stop pigeons from claiming your AC platform or balcony corners.',
    preventionTips: [
      {
        step: '01',
        title: 'Never Leave Food or Grain Out',
        description:
          'Avoid placing bread crumbs or pet bowls on open terraces that draw flocks daily.',
        iconKey: 'utensils',
      },
      {
        step: '02',
        title: 'Clear Empty Boxes Behind AC Units',
        description:
          'Pigeons seek sheltered corners behind compressors and unused balcony furniture.',
        iconKey: 'home',
      },
      {
        step: '03',
        title: 'Wash Scent Markings Immediately',
        description:
          'Droppings act as homing beacons telling flocks a ledge is safe for nesting.',
        iconKey: 'droplets',
      },
      {
        step: '04',
        title: 'Screen Open Utility Shafts',
        description:
          'Cover pipe chases and exhaust louvers cleanly with breathable aluminum mesh.',
        iconKey: 'shield',
      },
      {
        step: '05',
        title: 'Protect Solar Panel Edges Early',
        description:
          'Install solar perimeter skirting mesh before pigeons nest beneath warm panels.',
        iconKey: 'sun',
      },
      {
        step: '06',
        title: 'Install Tensioned Spikes Properly',
        description:
          'Full-width edge placement prevents clever pigeons from squeezing beside short strips.',
        iconKey: 'layers',
      },
    ],
    emergencyBadge: 'Free Balcony & Roof Measurement',
    emergencyHeading:
      'End Balcony Mess & AC Damage — Schedule Humane Bird Proofing Today',
    emergencyDescription:
      'Custom stainless spikes, UV netting, and thorough balcony disinfection across Dubai, Sharjah & Ajman.',
    faqHeading: 'Bird Control Questions & Answers',
    faqs: [
      {
        id: 'bird-faq-1',
        question: 'Do stainless bird spikes hurt or injure pigeons?',
        answer:
          'No. Blunt-tipped stainless steel spikes create an uneven surface that birds cannot land on comfortably, encouraging them to fly elsewhere unharmed.',
      },
      {
        id: 'bird-faq-2',
        question: 'Will balcony netting ruin the view from my apartment?',
        answer:
          'We install thin, black or sand-toned UV-stabilized nylon/HDPE netting that blends cleanly with daylight skies from just a few meters away.',
      },
      {
        id: 'bird-faq-3',
        question: 'Do you clean up the existing pigeon droppings before installing spikes?',
        answer:
          'Yes! Full scraping, hospital-grade disinfection, odor neutralization, and bird-mite treatment are included before mounting hardware.',
      },
      {
        id: 'bird-faq-4',
        question: 'Can you protect villa solar panels from pigeons nesting underneath?',
        answer:
          'Yes. We fit non-invasive clip-on solar mesh skirting around panel frames without drilling into solar panels or voiding manufacturer warranties.',
      },
    ],
  },

  'honey-bee-control': {
    id: 'honey-bee-control',
    breadcrumbName: 'Honey Bee Control',
    navLabel: 'Honey Bee Control',
    heroTopWord: 'HONEY BEE',
    heroBottomWord: 'CONTROL',
    heroBadge: 'Safe Swarm Relocation & Hive Removal · Dubai & UAE',
    heroDescription:
      'Protected, eco-responsible honey bee swarm relocation and honeycomb removal from villa soffits, garden trees, shutters, and wall cavities across Dubai, Sharjah & Ajman.',
    heroImage: '/assets/subpages/honeybee-hero.webp',
    heroAlt: 'Protective beekeeping specialist gently caring for outdoor honey bee colony during live relocation',
    statValue: '100%',
    statLabel: 'Safe Removal',
    statNote: 'Live relocation priority · Full honeycomb extraction · Wall cavity sealing',
    showcaseImage: '/assets/subpages/honeybee-section2.webp',
    showcaseAlt: 'Honey bee workers tending golden honeycomb cells relocated safely away from residential homes',
    badgeImage: '/assets/pest-scarab.webp',
    guaranteeEyebrow: 'Pollinator-Conscious Care',
    guaranteeSubheading: 'Live Relocation & Comb Cleanup',
    whyPill: 'Humane Bee Relocation Experts',
    whyHeading:
      'Effective Honey Bee Control in Dubai & Sharjah — Safe Humane Relocation!',
    whyDescription:
      'While honey bees play a vital role in our ecosystem, hives inside wall cavities, gardens, roof spaces, or balconies pose real sting hazards—especially for children, pets, and allergy sufferers. Our trained specialists safely relocate colonies using protective equipment and eco-friendly methods within 90 minutes.',
    highlightsHeading: 'Why Choose Our Honey Bee Control Service:',
    highlights: [
      '15+ years of experience in safe, bee-friendly colony relocation in UAE',
      'Rapid emergency response within 90 minutes across Dubai, Sharjah & Ajman',
      'Free property assessment & full honeycomb extraction to stop wall leaks',
      'Specialized protective gear ensuring zero sting risk for your household',
      'Entry-point sealing & preventive scent-wash to discourage new swarms',
      'Straightforward pricing & direct service with no third-party delays',
    ],
    bookingServiceTitle: 'Honey Bee Control',
    protocolPill: 'Our Honey Bee Protocol',
    protocolHeading: '4-Step Safe Swarm & Hive Removal',
    treatmentMethods: [
      {
        number: '01',
        title: 'Safety Perimeter & Hive Scan',
        tag: 'Risk Assessment',
        description:
          'Assess hive age, entry holes behind AC boxes or soffits, and set a safe buffer zone away from children and pets.',
      },
      {
        number: '02',
        title: 'Live Bee Relocation Capture',
        tag: 'Pollinator Safe',
        description:
          'Using gentle smoker techniques and collection boxes, accessible swarms and queens are safely transferred to apiary hives.',
      },
      {
        number: '03',
        title: 'Full Comb & Wax Extraction',
        tag: 'Prevents Wall Leaks',
        description:
          'Remove wax comb completely from eaves or shutter boxes so summer heat never melts trapped honey into drywall.',
      },
      {
        number: '04',
        title: 'Scent Wash & Entry Exclusion',
        tag: 'Stops Future Swarms',
        description:
          'Neutralize lingering queen pheromones and seal entry openings with weatherproof caulk and mesh.',
      },
    ],
    speciesHeading: 'Bee Situations We Handle Safely',
    speciesSubheading:
      'Temporary resting swarms need gentle capture, while established combs require thorough wax removal.',
    species: [
      {
        name: 'Resting Transit Swarm',
        latin: 'Exposed Branch Cluster',
        habitat: 'Garden palms, patio umbrellas, fences & pergola beams',
        risk: 'Temporary ball of bees scouting a new cavity; usually gentle if undisturbed.',
        protocol: 'Clean Live Box Capture',
      },
      {
        name: 'Dwarf Honey Bee',
        latin: 'Apis florea (UAE Native)',
        habitat: 'Single open-air combs hanging in dense garden hedges & eaves',
        risk: 'Common across UAE villas; stings defensively if hedge trimmers bump comb.',
        protocol: 'Full Branch & Comb Relocation',
      },
      {
        name: 'Cavity Hive (Established)',
        latin: 'Apis mellifera',
        habitat: 'False ceilings, electrical meter boxes & wall soffit vents',
        risk: 'Large colony holding heavy honey stores near living areas.',
        protocol: 'Comb Extraction + Void Sealing',
      },
      {
        name: 'Carpenter Bee',
        latin: 'Xylocopa spp.',
        habitat: 'Untreated pergola rafters, wooden deck rails & fascia boards',
        risk: 'Drills neat half-inch round tunnels into exposed softwood.',
        protocol: 'Tunnel Treatment + Wood Plugging',
      },
    ],
    tipsHeading: '6 Tips When You Spot a Bee Hive Near Your Home',
    tipsSubheading:
      'Important safety precautions while waiting for our specialist bee relocation team to arrive.',
    preventionTips: [
      {
        step: '01',
        title: 'Keep Children & Pets Indoors',
        description:
          'Close nearby sliding doors and keep dogs inside until the swarm is safely cleared.',
        iconKey: 'home',
      },
      {
        step: '02',
        title: 'Never Spray Water or Smoke Yourself',
        description:
          'Disturbing a comb with hoses or aerosols triggers immediate defensive swarming.',
        iconKey: 'shield',
      },
      {
        step: '03',
        title: 'Seal Unused Wall Pipe Holes',
        description:
          'Scout bees inspect thumb-sized wall cavities during spring swarming months.',
        iconKey: 'lock',
      },
      {
        step: '04',
        title: 'Pause Hedge Trimming Nearby',
        description:
          'Check dense bougainvillea and ficus shrubs visually before running loud trimmers.',
        iconKey: 'eye',
      },
      {
        step: '05',
        title: 'Screen Villa Roof Eave Vents',
        description:
          'Use fine metal louver mesh over attic and false-ceiling exhaust outlets.',
        iconKey: 'wind',
      },
      {
        step: '06',
        title: 'Act Early on Resting Swarms',
        description:
          'Calling within hours makes live relocation effortless before comb wax is built.',
        iconKey: 'sparkles',
      },
    ],
    emergencyBadge: 'Same-Day Hive & Swarm Response',
    emergencyHeading:
      'Bee Hive on Your Villa Balcony or Garden? Call Our Safe Relocation Team',
    emergencyDescription:
      'Equipped protective specialists serving Dubai, Sharjah & Ajman with full comb removal and sealing.',
    faqHeading: 'Honey Bee Control Questions & Answers',
    faqs: [
      {
        id: 'bee-faq-1',
        question: 'Can you relocate honey bees alive instead of spraying them?',
        answer:
          'Yes! Whenever a swarm or single-comb dwarf bee nest is accessible, we safely capture and relocate the live bees to preserve beneficial pollinators.',
      },
      {
        id: 'bee-faq-2',
        question: 'Why must honeycomb inside walls or AC boxes always be removed?',
        answer:
          'Without bees regulating hive temperature, UAE summer heat melts leftover wax and honey—causing wall stains and attracting ants, roaches, and future swarms.',
      },
      {
        id: 'bee-faq-3',
        question: 'What is the difference between a bee nest and a wasp nest?',
        answer:
          'Honey bees build waxy golden combs and have fuzzy golden-brown bodies, whereas wasps build papery grey nests and have smooth, narrow-waisted yellow/red bodies.',
      },
      {
        id: 'bee-faq-4',
        question: 'How quickly can a specialist reach my villa?',
        answer:
          'We dispatch emergency bee removal teams the same day across Dubai, Sharjah, and Ajman.',
      },
    ],
  },

  'lizards-pest-control': {
    id: 'lizards-pest-control',
    breadcrumbName: 'Lizards Control',
    navLabel: 'Lizards Pest Control',
    heroTopWord: 'LIZARDS',
    heroBottomWord: 'CONTROL',
    heroBadge: 'Gecko & House Lizard Removal · Dubai, Sharjah & Ajman',
    heroDescription:
      'Effective house gecko and garden lizard control combining non-toxic exterior repellents, insect food-source reduction, and perimeter door-and-window sealing.',
    heroImage: '/assets/subpages/lizard-hero.webp',
    heroAlt: 'Residential garden threshold and window framing protected with non-toxic gecko and lizard barriers',
    statValue: '100%',
    statLabel: 'Non-Toxic Deterrent',
    statNote: 'Pet- & child-friendly repellents · Bug reduction · Door & vent proofing',
    showcaseImage: '/assets/subpages/lizard-section2.webp',
    showcaseAlt: 'Close-up of house gecko perched along wall surface targeted with botanical perimeter repellents',
    badgeImage: '/assets/pest-spider.webp',
    guaranteeEyebrow: 'Food-Source + Repellent Shield',
    guaranteeSubheading: 'Geckos & Garden Lizard Control',
    whyPill: 'Fast & Humane Dubai & Sharjah Team',
    whyHeading:
      'Lizard Removal Company in Dubai & Sharjah With the Most Dedicated & Professional Team!',
    whyDescription:
      'We guarantee your home will be completely lizard-free after our expert service. We are ranked as the leading lizard control company in Dubai & Sharjah with quick response, emergency services, insect food-source reduction, and same day removal guarantee.',
    highlightsHeading: 'Why Choose Our Lizard Removal Service:',
    highlights: [
      'Licensed lizard control experts with 15+ years Dubai experience',
      'Free home assessment & humane capture techniques',
      'Trusted, certified company with reasonable service rates',
      'Honest pricing & convenient payment methods available',
      '10,000+ happy homeowners across Dubai & Sharjah',
      'Direct communication with our team – no middleman hassles',
    ],
    bookingServiceTitle: 'Lizards Pest Control',
    protocolPill: 'Our Lizard Protocol',
    protocolHeading: '4-Step Gecko & Lizard Deterrence',
    treatmentMethods: [
      {
        number: '01',
        title: 'Capture & Entry-Gap Audit',
        tag: 'Harborage Mapping',
        description:
          'Inspect behind wall frames, curtain pelmets, outdoor spotlights, and sliding door channels for hiding geckos and eggs.',
      },
      {
        number: '02',
        title: 'Insect Food-Source Reduction',
        tag: 'Stops Attraction',
        description:
          'Treat exterior light fixtures and perimeter foliage to eliminate small gnats and moths that draw lizards onto windows.',
      },
      {
        number: '03',
        title: 'Botanical Repellent Barrier',
        tag: 'Odor-Safe Shield',
        description:
          'Apply botanical cinnamon, garlic-extract, and approved deterrent barriers along exterior sills, balcony ledges, and garage doors.',
      },
      {
        number: '04',
        title: 'Weatherstrip & Mesh Proofing',
        tag: 'Blocks Indoor Entry',
        description:
          'Recommend or fit brush sweeps and fine mesh seals over AC drain cutouts and exhaust vents.',
      },
    ],
    speciesHeading: 'Lizards Commonly Found Around UAE Homes',
    speciesSubheading:
      'Wall-climbing house geckos differ from sandy garden lizards in both entry paths and shelter habits.',
    species: [
      {
        name: 'Mediterranean House Gecko',
        latin: 'Hemidactylus turcicus',
        habitat: 'Behind paintings, ceiling corners, balcony lights & curtains',
        risk: 'Leaves messy wall droppings and tiny hard white eggs behind furniture.',
        protocol: 'Sill Repellent + Insect Reduction',
      },
      {
        name: 'Yellow-Bellied House Gecko',
        latin: 'Hemidactylus flaviviridis',
        habitat: 'Warm exterior porch lamps, kitchen window frames & soffits',
        risk: 'Darts inside rapidly when terrace doors open at night.',
        protocol: 'Porch Barrier + Door Sweep',
      },
      {
        name: 'Desert Fringe-Fingered Lizard',
        latin: 'Acanthodactylus spp.',
        habitat: 'Villa interlocking pavers, sand borders & garage entrances',
        risk: 'Scuttles into ground-floor hallways, laundries, and pool rooms.',
        protocol: 'Boundary Repellent Granules',
      },
      {
        name: 'Garden Skink',
        latin: 'Scincidae spp.',
        habitat: 'Mulched flowerbeds, damp potted plants & patio stone crevices',
        risk: 'Hides in shaded garden clutter adjacent to sliding doors.',
        protocol: 'Planter Trim + Perimeter Deterrent',
      },
    ],
    tipsHeading: '6 Tips to Keep Lizards Out of Your Villa or Apartment',
    tipsSubheading:
      'Quick lighting and sealing habits that stop geckos from congregating near windows every evening.',
    preventionTips: [
      {
        step: '01',
        title: 'Switch Outdoor Bulbs to Warm Yellow',
        description:
          'Cool white porch LEDs attract dense clouds of moths that geckos hunt nightly.',
        iconKey: 'sun',
      },
      {
        step: '02',
        title: 'Fit Tight Brush Sweeps on Patio Doors',
        description:
          'Flattened geckos squeeze effortlessly under 5mm door gaps at dusk.',
        iconKey: 'lock',
      },
      {
        step: '03',
        title: 'Fix Torn Window Fly Screens',
        description:
          'Keep balcony screens closed whenever terrace lights are turned on.',
        iconKey: 'shield',
      },
      {
        step: '04',
        title: 'Check Behind Wall Art & Mirrors',
        description:
          'Dust infrequently disturbed wall frames to remove stagnant gecko hiding nooks.',
        iconKey: 'eye',
      },
      {
        step: '05',
        title: 'Reduce Standing Garden Clutter',
        description:
          'Store stacked terracotta pots and garden hoses neatly off exterior villa walls.',
        iconKey: 'home',
      },
      {
        step: '06',
        title: 'Keep Kitchen Bugs Controlled',
        description:
          'Zero indoor ants or flies means geckos have no reason to stay indoors.',
        iconKey: 'sparkles',
      },
    ],
    emergencyBadge: 'Same-Day Gecko & Lizard Control',
    emergencyHeading:
      'Tired of Finding Geckos on Your Bedroom Walls? Book Safe Lizard Deterrence',
    emergencyDescription:
      'Non-toxic perimeter repellents, bug control, and sealing guidance across Dubai, Sharjah & Ajman.',
    faqHeading: 'Lizards Control Questions & Answers',
    faqs: [
      {
        id: 'lizard-faq-1',
        question: 'Are your lizard repellents safe for cats, dogs, and toddlers?',
        answer:
          'Yes. We use low-toxicity botanical deterrent barriers focused on exterior entry ledges and cracks rather than harsh broadcast indoor chemicals.',
      },
      {
        id: 'lizard-faq-2',
        question: 'Why do lizards keep showing up near my kitchen window?',
        answer:
          'Outdoor window lighting attracts moths and mosquitoes at night, turning the glass into an easy buffet for house geckos. Treating outdoor insects dramatically reduces lizard visits.',
      },
      {
        id: 'lizard-faq-3',
        question: 'How long does the exterior lizard barrier remain effective?',
        answer:
          'Typically 6 to 8 weeks on exterior masonry and frames, depending on window washing and weather.',
      },
      {
        id: 'lizard-faq-4',
        question: 'Can you remove a gecko currently trapped inside our bedroom?',
        answer:
          'Yes—during our visit our technician safely locates and removes active indoor geckos and inspects behind curtains and furniture for eggs.',
      },
    ],
  },

  'wasp-control': {
    id: 'wasp-control',
    breadcrumbName: 'Wasp Control',
    navLabel: 'Wasp Control',
    heroTopWord: 'WASP',
    heroBottomWord: 'CONTROL',
    heroBadge: 'Protected Nest Removal · Dubai, Sharjah & Ajman',
    heroDescription:
      'Fast, sting-free elimination of paper wasp and hornet nests hanging under villa eaves, pergolas, outdoor AC brackets, and garden sheds using precision high-reach equipment.',
    heroImage: '/assets/subpages/wasp-hero.webp',
    heroAlt: 'Close-up of aggressive paper wasp guarding papery outdoor nest beneath structural overhang',
    statValue: '100%',
    statLabel: 'Nest Knockdown',
    statNote: 'Same-day sting safety · High-reach poles · Comb removal included',
    showcaseImage: '/assets/subpages/wasp-section2.webp',
    showcaseAlt: 'Polistes paper wasp colony clinging to grey honeycomb nest targeted for safe protected removal',
    badgeImage: '/assets/pest-scarab.webp',
    guaranteeEyebrow: 'Zero-Risk Nest Removal',
    guaranteeSubheading: 'Protected High-Reach Elimination',
    whyPill: 'Sting-Safe Nest Removal Experts',
    whyHeading:
      'Advanced Wasp Control Services in Dubai & Sharjah — Your Safety Is Our Priority!',
    whyDescription:
      'Wasps are aggressive with stingers—their nests expand rapidly near roofs, gardens, and balconies, putting households at risk of painful stings and allergic reactions. Serving Dubai, Sharjah & Ajman for 15 years, our certified team uses full protective gear, targeted treatments, and preventive sprays for complete elimination.',
    highlightsHeading: 'Why Choose Our Wasp Control Company:',
    highlights: [
      '15+ years of safe wasp & hornet nest removal across Dubai, Sharjah & Ajman',
      'Full sting-proof protective gear & telescopic tools – zero risk to your family',
      'Same-day emergency nest clearance for roofs, gardens & balconies',
      'Preventive eave sprays included to stop surviving workers from rebuilding',
      'Complimentary inspection, upfront quotes & guaranteed follow-up visits',
      'Direct certified specialists handling every call without middlemen',
    ],
    bookingServiceTitle: 'Wasp Control',
    protocolPill: 'Our Wasp Protocol',
    protocolHeading: '4-Step Safe Wasp Nest Removal',
    treatmentMethods: [
      {
        number: '01',
        title: 'Nest Location & Flight Check',
        tag: 'Sting-Safe Perimeter',
        description:
          'Trace active flight paths into soffits, light canopies, or pergola slats to catch every hidden satellite nest.',
      },
      {
        number: '02',
        title: 'Direct Nest Void Treatment',
        tag: 'Instant Neutralization',
        description:
          'Apply fast-acting targeted insecticidal dust or foam directly into the nest opening so guarding wasps cannot swarm.',
      },
      {
        number: '03',
        title: 'Physical Comb Detachment',
        tag: 'Zero Re-Use',
        description:
          'Scrape away papery grey nests completely and bag them for safe off-site disposal.',
      },
      {
        number: '04',
        title: 'Eave Residual Deterrent',
        tag: 'Stops New Queens',
        description:
          'Coat the mounting surface lightly so returning stray wasps disperse permanently instead of rebuilding.',
      },
    ],
    speciesHeading: 'Wasp & Hornet Species Controlled',
    speciesSubheading:
      'Open-comb paper wasps hang beneath eaves, whereas yellow jackets and hornets often nest inside enclosed cavities.',
    species: [
      {
        name: 'Paper Wasp',
        latin: 'Polistes spp.',
        habitat: 'Umbrella-shaped grey nests under eaves, gazebos & AC brackets',
        risk: 'Defends open nests near patio doors and outdoor ceiling fans.',
        protocol: 'Direct Spray + Scrape Removal',
      },
      {
        name: 'Oriental Hornet',
        latin: 'Vespa orientalis',
        habitat: 'Villa roof voids, palm bases, wall cracks & garden masonry',
        risk: 'Large reddish-brown hornet delivering powerful painful stings.',
        protocol: 'Deep Void Dust Injection',
      },
      {
        name: 'Mud Dauber Wasp',
        latin: 'Sceliphron spp.',
        habitat: 'Hardened mud tubes cemented onto balcony ceilings & shutters',
        risk: 'Stains stucco walls with persistent mud nests packed with spiders.',
        protocol: 'Nest Scrape + Wall Surface Wash',
      },
      {
        name: 'Yellow Jacket',
        latin: 'Vespula spp.',
        habitat: 'Garden stone borders, meter cabinets & shaded ground holes',
        risk: 'Attracted to outdoor drinks and grills; swarms rapidly if stepped on.',
        protocol: 'Evening Cavity Knockdown',
      },
    ],
    tipsHeading: '6 Tips to Prevent Wasps From Nesting Near Doorways',
    tipsSubheading:
      'Early spring inspections stop solitary founding queens before nests grow to dozens of workers.',
    preventionTips: [
      {
        step: '01',
        title: 'Inspect Eaves Monthly in Spring',
        description:
          'Spot thumbnail-sized early starter stems before founding queens raise workers.',
        iconKey: 'eye',
      },
      {
        step: '02',
        title: 'Keep Outdoor Drinks Covered',
        description:
          'Cover sugary sodas and fruit platters during backyard BBQs to avoid attracting foragers.',
        iconKey: 'utensils',
      },
      {
        step: '03',
        title: 'Close Utility & Irrigation Boxes',
        description:
          'Check meter cabinet gaskets and pool pump lids regularly for tucked starter nests.',
        iconKey: 'lock',
      },
      {
        step: '04',
        title: 'Do Not Knock Nests Down Unprotected',
        description:
          'Swatting dry nests with brooms scatters angry workers straight toward doorways.',
        iconKey: 'shield',
      },
      {
        step: '05',
        title: 'Snap Outdoor Trash Lids Tight',
        description:
          'Eliminate sweet juice cans and meat scraps sitting in unsealed backyard bags.',
        iconKey: 'trash',
      },
      {
        step: '06',
        title: 'Seal Uncapped Metal Fence Posts',
        description:
          'Install plastic caps on hollow pergola tubes where small wasps shelter from heat.',
        iconKey: 'home',
      },
    ],
    emergencyBadge: 'Same-Day Sting Protection Dispatch',
    emergencyHeading:
      'Found an Active Wasp or Hornet Nest? Let Our Protected Team Clear It Safely',
    emergencyDescription:
      'Rapid safe removal from eaves, balconies, and garden structures across Dubai, Sharjah & Ajman.',
    faqHeading: 'Wasp Control Questions & Answers',
    faqs: [
      {
        id: 'wasp-faq-1',
        question: 'Should I wait until night or call immediately for a wasp nest?',
        answer:
          'Call right away and stay clear of the flight path. Our protective suits and targeted knockdowns allow safe daytime or evening removal without putting your family at risk.',
      },
      {
        id: 'wasp-faq-2',
        question: 'Will wasps rebuild in the same corner after removal?',
        answer:
          'We detach the entire nest and treat the attachment point with an odor-masking residual deterrent so returning stray workers abandon the site.',
      },
      {
        id: 'wasp-faq-3',
        question: 'Can you reach high second-story villa eaves or pergola roofs?',
        answer:
          'Yes. Our teams carry telescopic lances and safety ladders equipped for high eaves and stairwell overhangs.',
      },
      {
        id: 'wasp-faq-4',
        question: 'Do you also clean leftover mud dauber stains off walls?',
        answer:
          'Yes, our technicians scrape off hardened mud nests carefully to minimize marking exterior paint.',
      },
    ],
  },

  'snake-control': {
    id: 'snake-control',
    breadcrumbName: 'Snake Control',
    navLabel: 'Snake Control',
    heroTopWord: 'SNAKE',
    heroBottomWord: 'CONTROL',
    heroBadge: '24/7 Emergency Capture & Yard Exclusion · Dubai, Sharjah & Ajman',
    heroDescription:
      'Rapid emergency snake capture, safe relocation, botanical perimeter repellents, and desert-edge boundary proofing for villas, farms, and construction sites across the UAE.',
    heroImage: '/assets/subpages/snake-hero.webp',
    heroAlt: 'Sweeping Dubai desert dunes at sunset bordering residential compounds needing reptile exclusion barriers',
    statValue: '24/7',
    statLabel: 'Emergency Capture',
    statNote: 'Trained reptile handlers · Boundary gap proofing · Repellent barriers',
    showcaseImage: '/assets/subpages/snake-section2.webp',
    showcaseAlt: 'Desert horned viper camouflaged in fine sand handled exclusively by trained wildlife specialists',
    badgeImage: '/assets/pest-spider.webp',
    guaranteeEyebrow: 'Emergency Reptile Response',
    guaranteeSubheading: 'Safe Capture + Boundary Repellent',
    whyPill: '24/7 Emergency Reptile Handlers',
    whyHeading:
      'Dubai’s Best Snake Control Company — Trained Handlers Ready 24/7 To Help!',
    whyDescription:
      'A snake in your garden, garage, or home is an emergency—even non-venomous species can bite kids or pets and trigger panic. With 15+ years across Dubai, Sharjah & Ajman, our specially trained handlers distinguish venomous from harmless desert species for safe capture, release, and villa snake-proofing.',
    highlightsHeading: 'Why Choose Our Snake Control Service:',
    highlights: [
      '24/7 rapid emergency snake capture across Dubai, Sharjah & Ajman',
      'Trained reptile specialists able to identify venomous vs harmless species',
      'Safe professional tong capture & humane relocation away from homes',
      'Perimeter snake-proofing, gap sealing & repellent barriers for villas & farms',
      'Free property risk assessment & clear upfront service pricing',
      'Direct emergency dispatch team – zero third-party handoffs',
    ],
    bookingServiceTitle: 'Snake Control',
    protocolPill: 'Our Snake Control Protocol',
    protocolHeading: '4-Step Snake Capture & Yard Defense',
    treatmentMethods: [
      {
        number: '01',
        title: 'Immediate Search & Capture',
        tag: '24/7 Urgent Dispatch',
        description:
          'Equipped specialists inspect shaded bushes, pump rooms, stone borders, and garage clutter to capture sighted snakes safely.',
      },
      {
        number: '02',
        title: 'Prey-Source Elimination',
        tag: 'Removes Food Motive',
        description:
          'Target yard mice, rats, and insects so snakes have zero hunting reason to linger near your property.',
      },
      {
        number: '03',
        title: 'Perimeter Repellent Band',
        tag: 'Olfactory Barrier',
        description:
          'Lay continuous granular and liquid snake-deterrent bands along boundary wall bases, gates, and desert-facing sand edges.',
      },
      {
        number: '04',
        title: 'Gate & Drain Gap Sealing',
        tag: 'Blocks Yard Entry',
        description:
          'Advise and fit fine hardware-cloth screens on garden drain covers and bottom gate rubber aprons.',
      },
    ],
    speciesHeading: 'Desert & Garden Snakes Encountered in UAE',
    speciesSubheading:
      'Never approach an unidentified snake manually—treat every desert or garden sighting as potentially hazardous until inspected.',
    species: [
      {
        name: 'Sand Boa / Desert Sand Snake',
        latin: 'Eryx / Psammophis spp.',
        habitat: 'Loose perimeter sand beds, irrigated lawn edges & hedges',
        risk: 'Camouflages effortlessly in garden mulch; hunts small lizards and mice.',
        protocol: 'Safe Capture + Granular Border',
      },
      {
        name: 'Saw-Scaled Viper',
        latin: 'Echis spp.',
        habitat: 'Rocky desert fringes, stacked construction stone & firewood',
        risk: 'Medically significant venomous UAE species requiring expert handling.',
        protocol: 'Emergency Removal + Site Audit',
      },
      {
        name: 'Arabian Horned Viper',
        latin: 'Cerastes gasperettii',
        habitat: 'Outer desert boundary fences, sand dunes & remote compounds',
        risk: 'Burrows into cool shaded sand near exterior floodlights at night.',
        protocol: 'Desert Perimeter Barrier + Prey Control',
      },
      {
        name: 'Harmless Garden Racer',
        latin: 'Platyceps spp.',
        habitat: 'Greenhouses, potted palms & damp pump-room doorways',
        risk: 'Fast-moving climber chasing geckos near open ground-floor doors.',
        protocol: 'Live Relocation + Gecko Control',
      },
    ],
    tipsHeading: '6 Tips to Make Your Villa Yard Unattractive to Snakes',
    tipsSubheading:
      'Landscaping and storage rules recommended for villas bordering open desert, farms, or parks.',
    preventionTips: [
      {
        step: '01',
        title: 'Eliminate Yard Mice & Geckos',
        description:
          'Controlling rodents removes the primary scent trail drawing desert snakes toward homes.',
        iconKey: 'shield',
      },
      {
        step: '02',
        title: 'Remove Ground Rock Piles & Wood',
        description:
          'Clear unused paving stacks, scrap timber, and dense groundcover near walls.',
        iconKey: 'layers',
      },
      {
        step: '03',
        title: 'Trim Shrubs 20cm Off the Soil',
        description:
          'Visible airflow beneath lower hedges removes cool dark daytime hiding pockets.',
        iconKey: 'eye',
      },
      {
        step: '04',
        title: 'Fix Dripping Garden Irrigation',
        description:
          'Avoid pooled water on hot afternoons that attracts thirsty desert wildlife.',
        iconKey: 'droplets',
      },
      {
        step: '05',
        title: 'Screen Under-Gate & Drain Gaps',
        description:
          'Attach flexible rubber skirts along sliding driveway gates and drainage outlets.',
        iconKey: 'lock',
      },
      {
        step: '06',
        title: 'Keep Flashlight Handy After Dusk',
        description:
          'Never reach bare-handed into irrigation valve pits or dark garden hedges at night.',
        iconKey: 'sun',
      },
    ],
    emergencyBadge: 'Urgent 24/7 Snake Response',
    emergencyHeading:
      'Spotted a Snake in Your Garden or Garage? Call Our Emergency Team Now',
    emergencyDescription:
      'Stay inside, keep visual sight from a safe distance, and let our trained handlers clear it promptly.',
    faqHeading: 'Snake Control Questions & Answers',
    faqs: [
      {
        id: 'snake-faq-1',
        question: 'What should I do the moment I see a snake in my yard?',
        answer:
          'Keep children and pets indoors immediately, do not try to strike or trap it yourself, note its location from a safe distance, and call our 24/7 dispatch team.',
      },
      {
        id: 'snake-faq-2',
        question: 'Do commercial snake repellent granules actually work?',
        answer:
          'Botanical scent barriers irritate a snake’s Jacobson sensory organ cleanly when applied continuously around boundary perimeters—especially when paired with rodent and clutter removal.',
      },
      {
        id: 'snake-faq-3',
        question: 'Can snakes squeeze under garage doors or gate tracks?',
        answer:
          'Yes. Installing snug rubber bottom seals on garage and pedestrian gates is one of the highest-impact exclusion steps.',
      },
      {
        id: 'snake-faq-4',
        question: 'Do you handle desert campsites, equestrian stables, and farm plots?',
        answer:
          'Yes. We provide rapid emergency response and perimeter barrier contracts for villas, stables, warehouses, and agricultural plots across the UAE.',
      },
    ],
  },

  'general-pest-control': {
    id: 'general-pest-control',
    breadcrumbName: 'General Pest Control',
    navLabel: 'General Pest Control',
    heroTopWord: 'GENERAL PEST',
    heroBottomWord: 'CONTROL',
    heroBadge: 'All-In-One Home & Business Shield · Dubai, Sharjah & Ajman',
    heroDescription:
      'Complete municipality-approved defense covering cockroaches, ants, spiders, silverfish, and seasonal crawling insects—delivered in a single scheduled treatment with 90-day peace of mind.',
    heroImage: '/assets/subpages/general-hero.webp',
    heroAlt: 'Uniformed licensed pest control specialist applying precision barrier mist in a modern bright UAE living room',
    statValue: '95%',
    statLabel: 'First-Visit Success',
    statNote: 'Dubai & Sharjah Municipality approved · Safe for families & pets',
    showcaseImage: '/assets/subpages/general-section2.webp',
    showcaseAlt: 'Smiling certified pest control technician ready with precision sprayer for residential kitchen protection',
    badgeImage: '/assets/pest-cockroach.webp',
    guaranteeEyebrow: 'Complete Home Protection',
    guaranteeSubheading: 'Multi-Pest Year-Round Shield',
    whyPill: 'Complete Pest Solutions Under One Roof',
    whyHeading:
      'Are Pests Making Your Dubai Life Miserable? Al Jazeerah Pest Control Has The Solution!',
    whyDescription:
      'Pests in Dubai quickly turn from a minor annoyance into a major hygiene problem. Our expert team knows how to tackle pest issues unique to the UAE climate and buildings—we don’t just spray and leave, we locate hidden breeding zones and stop bed bugs, cockroaches, ants, flies, mosquitoes, rodents, and termites from coming back.',
    highlightsHeading: 'Why Choose Complete Pest Control Service:',
    highlights: [
      'Covers bed bugs, cockroaches, ants, flies, mosquitoes, rodents & termites',
      'Customized residential & commercial HACCP/municipality-compliant plans',
      'Targeted inspection & root-cause treatment tailored to UAE buildings',
      'Safe odorless gels and eco-friendly barriers for families & workspaces',
      'Clear, affordable inspection pricing with fast same-day scheduling',
      'Trusted by thousands of Dubai, Sharjah & Ajman homes and businesses',
    ],
    bookingServiceTitle: 'General Pest Control',
    protocolPill: 'Our General Protocol',
    protocolHeading: '4-Step Full-Property Pest Defense',
    treatmentMethods: [
      {
        number: '01',
        title: 'Room-by-Room Risk Audit',
        tag: '360° Check',
        description:
          'Examine kitchen plumbing, bathroom drains, laundry rooms, window sills, and garden thresholds.',
      },
      {
        number: '02',
        title: 'Targeted Gel & Crack Treatment',
        tag: 'Kitchen-Safe Application',
        description:
          'Place invisible gel dots in cabinet hinges and apply crevice residuals along moisture zones.',
      },
      {
        number: '03',
        title: 'Drain & Exterior Perimeter Shield',
        tag: 'Blocks Outdoor Intruders',
        description:
          'Flush floor traps and treat exterior wall footings and patio doors to intercept crawling insects before entry.',
      },
      {
        number: '04',
        title: 'Move-In & Seasonal Follow-Up',
        tag: '90-Day Guarantee',
        description:
          'Optional quarterly booster checks keep seasonal insect pressure permanently suppressed.',
      },
    ],
    speciesHeading: 'Common Household Pests Covered',
    speciesSubheading:
      'Every general protection visit covers the most frequent residential invaders found across Dubai, Sharjah & Ajman.',
    species: [
      {
        name: 'Kitchen Roaches & Ants',
        latin: 'Crawling Foragers',
        habitat: 'Under sinks, dishwashers, baseboards & pantry shelves',
        risk: 'Contaminates dry goods and reproduces quickly inside warm kitchens.',
        protocol: 'Precision Dual Gel Bait',
      },
      {
        name: 'Spiders & Silverfish',
        latin: 'Closet & Corner Pests',
        habitat: 'Ceiling corners, cardboard storage, bathrooms & damp closets',
        risk: 'Spins dusty webs and damages stored books, textiles, and wallpaper.',
        protocol: 'Crevice Barrier + Web Removal',
      },
      {
        name: 'Drain & Pantry Beetles',
        latin: 'Floor & Grain Pests',
        habitat: 'Tile floor traps, rice bins & pet food cabinets',
        risk: 'Infests stored kitchen staples and spreads across dry shelves.',
        protocol: 'Drain Flush + Shelf Treatment',
      },
      {
        name: 'Patio & Entry Crawlers',
        latin: 'Crickets & Earwigs',
        habitat: 'Garden thresholds, garage doors & exterior AC pads',
        risk: 'Migrates indoors after irrigation or cooler evening shifts.',
        protocol: 'Exterior Foundation Barrier',
      },
    ],
    tipsHeading: '6 Everyday Habits for a Pest-Free Villa or Apartment',
    tipsSubheading:
      'Simple preventive routines that maximize the longevity of every scheduled general pest visit.',
    preventionTips: [
      {
        step: '01',
        title: 'Book Move-In Treatment Before Unpacking',
        description:
          'Treating empty cabinets and closets reaches every hidden corner effortlessly.',
        iconKey: 'home',
      },
      {
        step: '02',
        title: 'Seal Kitchen Pantry Staples',
        description:
          'Keep flour, spices, and grains inside glass or tight-lid containers.',
        iconKey: 'utensils',
      },
      {
        step: '03',
        title: 'Dry Bathroom & Sink Moisture',
        description:
          'Fix weeping faucet washers and keep under-sink cabinets ventilated.',
        iconKey: 'droplets',
      },
      {
        step: '04',
        title: 'Inspect Cardboard Deliveries',
        description:
          'Break down grocery cartons promptly—pests often hitchhike inside corrugated seams.',
        iconKey: 'eye',
      },
      {
        step: '05',
        title: 'Maintain Door & Window Weatherstripping',
        description:
          'Replace worn rubber door bottoms to shut out crawling garden bugs.',
        iconKey: 'lock',
      },
      {
        step: '06',
        title: 'Schedule Quarterly Perimeter Checks',
        description:
          'Seasonal checkups maintain an unbroken shield as desert temperatures shift.',
        iconKey: 'shield',
      },
    ],
    emergencyBadge: 'Same-Day Full Home Protection',
    emergencyHeading:
      'Moving In or Ready for Year-Round Peace of Mind? Book General Pest Control',
    emergencyDescription:
      'Complete municipality-approved coverage across Dubai, Sharjah & Ajman with our 90-day pest-free promise.',
    faqHeading: 'General Pest Control Questions & Answers',
    faqs: [
      {
        id: 'gen-faq-1',
        question: 'How long does a general pest control visit take for a 2-bedroom apartment?',
        answer:
          'Typically 45 to 60 minutes, covering kitchen gel baiting, bathroom drain treatments, baseboard barriers, and balcony thresholds.',
      },
      {
        id: 'gen-faq-2',
        question: 'Do we need to leave the home during treatment?',
        answer:
          'For targeted gel and low-odor perimeter treatments, leaving isn’t necessary. If wet floor spraying is selected for a severe issue, stepping out for 1–2 hours until surfaces dry is ideal.',
      },
      {
        id: 'gen-faq-3',
        question: 'Does general pest control include bed bugs or termites?',
        answer:
          'Bed bugs and subterranean termites require specialized dedicated equipment (dry steam or soil injection), which are covered on our dedicated Bed Bug and Termite Control packages.',
      },
      {
        id: 'gen-faq-4',
        question: 'Do you offer annual pest control contracts for villas and offices?',
        answer:
          'Yes. Quarterly and monthly contracts include discounted scheduled visits plus free priority emergency callouts.',
      },
    ],
  },
};
