import React, { useEffect, useRef, useState } from 'react';
import { WhatsAppLink } from './ContactButtons';
import { ArrowUpRight, ClipboardCheck, Clock, Leaf, Play, ShieldCheck, Star, Target, Users, X } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { SITE_STATS } from '../content/siteStats';
import { ALL_VIDEOS } from '../content/videos';


// Why Choose Us: six reasons, built only from facts stated on the live site
const WHY_REASONS: { title: string; text: string; Icon: LucideIcon }[] = [
  {
    title: 'Municipality-Approved Treatments',
    text: 'Approved by Dubai Municipality and Sharjah City Municipality. Every product and method we use meets local health and safety rules, so your home or business stays fully compliant.',
    Icon: ShieldCheck,
  },
  {
    title: 'Root-Cause Elimination',
    text: 'We don’t just spray what you can see. We find the nests, entry points and breeding spots, destroy them and seal hiding places, so pests don’t come back next month.',
    Icon: Target,
  },
  {
    title: 'In-House Experts, No Middleman',
    text: `A team of ${SITE_STATS[2]?.n ?? '35'} trained, certified technicians, employed directly by us. You talk to the people who do the job, not a call centre or a subcontractor.`,
    Icon: Users,
  },
  {
    title: 'Free Site Inspection',
    text: 'Before any treatment, a technician inspects your property for free, identifies the pest and the source, and explains the right plan for it. No guesswork, no hidden extras.',
    Icon: ClipboardCheck,
  },
  {
    title: 'Safe for Family, Pets & Staff',
    text: 'Eco-friendly, approved products applied with care around children, pets, kitchens and workplaces, with clear advice on when it’s safe to use each room again.',
    Icon: Leaf,
  },
  {
    title: 'Clear Prices, Available 24/7',
    text: 'Clear pricing with easy, flexible payment plans, and a team that answers day and night. Urgent infestation, snake or wasp nest? Call us any time.',
    Icon: Clock,
  },
];

// Cleaning boxes from the live home page (same titles, text and links)
const HOME_CLEANING = [
  {
    title: 'Water Tank Cleaning',
    text: 'We provide thorough cleaning for domestic, commercial, and industrial water tanks, ensuring your water systems remain safe and hygienic. Our services are aligned with local water safety standards.',
    href: '/cleaning/general-cleaning/water-tank-cleaning/',
    img: '/assets/cleaning/water-tank-hero-480.webp',
  },
  {
    title: 'Window Glass Cleaning',
    text: 'Using advanced window cleaning systems and equipment, we deliver efficient and streak-free cleaning solutions for all types of windows, including high-rise structures.',
    href: '/cleaning/general-cleaning/glass-cleaning/',
    img: '/assets/cleaning/glass-cleaning-hero-480.webp',
  },
  {
    title: 'Residential Cleaning',
    text: 'Our Residential Cleaning service is available Saturday through Thursday with flexible hours. Whether you choose an individual or a team, we provide all important equipment and supplies for a spotless, hassle-free clean every time.',
    href: '/residential-pest-control/',
    img: '/assets/cleaning/villa-cleaning-hero-480.webp',
  },
  {
    title: 'Commercial Cleaning',
    text: 'We offer professional commercial cleaning with flexible scheduling to suit your business needs. Our trained pest control staff comes fully equipped, ensuring your workspace stays clean, hygienic, and welcoming—Monday through Saturday',
    href: '/commercial-pest-control/',
    img: '/assets/cleaning/general-cleaning-hero-480.webp',
  },
];

// FAQs from the live home page (answers split into paragraphs for readability)
const HOME_FAQS: { q: string; a: string[] }[] = [
  {
    q: 'Is pest control worth it?',
    a: [
      'Pest control can be worth it, depending on your individual circumstances. Here are some factors to consider:',
      'The size and severity of the infestation. If you have a small infestation of ants or cockroaches, you may be able to get rid of it yourself with DIY methods. However, if you have a large or severe infestation, you will likely need to hire a professional pest control company.',
      'The cost of pest control. Pest control can be expensive, but it is often less expensive than the damage that pests can cause. For example, termites can cause thousands of dollars in damage to a home.',
      'The risk of health problems. Some pests, such as rodents and cockroaches, can carry diseases that can be harmful to humans. Pest control can help to reduce the risk of these diseases.',
      'The peace of mind. Hiring a professional pest control company can give you peace of mind knowing that your home is protected from pests.',
    ],
  },
  {
    q: 'How often should I pest control my house?',
    a: [
      'The frequency of pest control dubai depends on a number of factors, including the type of pests you are having problems with, the severity of the infestation, and the location of your home. However, as a general rule, you should get your house pest controlled every 2-3 months.',
    ],
  },
  {
    q: 'What are the most common pests in UAE?',
    a: [
      'Here are the most common pests in UAE:',
      'Cockroaches: Cockroaches are one of the most common pests in Dubai. They are attracted to food and moisture, and they can be found in kitchens, bathrooms, and other areas of the home. Cockroaches can carry diseases, and they can also be a nuisance.',
      'Ants: Ants are another common pest in Dubai. They are attracted to food, and they can be found in kitchens, pantries, and other areas of the home. Ants can also be a nuisance, and they can contaminate food.',
      'Termites: Termites are a serious pest that can cause extensive damage to homes and businesses. They are attracted to wood, and they can burrow into the walls and foundations of buildings. Termites can be very expensive to treat, and they can also pose a health risk.',
      'Rodents: Rodents, such as rats and mice, are also common pests in Dubai. They are attracted to food and shelter, and they can be found in homes, businesses, and even in the streets. Rodents can carry diseases, and they can also damage property.',
      'Bed bugs: Bed bugs are a small, parasitic insect that feeds on human blood. They are often found in mattresses, bed frames, and other furniture. Bed bugs can cause bites that are itchy and uncomfortable, and they can also transmit diseases.',
    ],
  },
  {
    q: 'What are the signs of a pest infestation in UAE?',
    a: [
      'Here are some of the signs of a pest infestation in UAE:',
      'Seeing pests · Hearing noises · Finding droppings · Finding nests · Finding damage · Spotting allergic reactions',
    ],
  },
  {
    q: 'What time of year is best for pest control?',
    a: [
      'The best time of year for pest control dubai depends on the type of pest you are trying to control. However, in general, the spring and fall are the best times of year for dubai pest control.',
      'Spring: Spring is a good time to control pests because they are more active during this time of year. Pests are looking for food and shelter after a long winter, and they are more likely to be attracted to your home.',
      'Fall: Fall is also a good time to control pests because they are preparing for winter. Pests will be looking for food and shelter before the cold weather sets in, and they are more likely to be attracted to your home.',
    ],
  },
];

interface ProcessAndProjectsProps {
  onGetInTouch: () => void;
}

const FaintRoachWatermark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 180 180"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <ellipse cx="90" cy="102" rx="22" ry="38" stroke="#CFD7CF" strokeWidth="1.2" />
    <path d="M90 64V140" stroke="#CFD7CF" strokeWidth="1.1" />
    <path d="M76 68C76 56 104 56 104 68" stroke="#CFD7CF" strokeWidth="1.2" />
    <path d="M84 56C72 34 52 24 38 18" stroke="#CFD7CF" strokeWidth="1.1" strokeLinecap="round" />
    <path d="M96 56C108 34 128 24 142 18" stroke="#CFD7CF" strokeWidth="1.1" strokeLinecap="round" />
    <path d="M70 82L46 72L36 82" stroke="#CFD7CF" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M110 82L134 72L144 82" stroke="#CFD7CF" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M68 102L40 104L32 118" stroke="#CFD7CF" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M112 102L140 104L148 118" stroke="#CFD7CF" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M72 124L48 138L42 154" stroke="#CFD7CF" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M108 124L132 138L138 154" stroke="#CFD7CF" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const FaintBeeWatermark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 180 160"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <ellipse cx="90" cy="84" rx="16" ry="26" stroke="#D3DBD3" strokeWidth="1.2" />
    <circle cx="90" cy="48" r="10" stroke="#D3DBD3" strokeWidth="1.2" />
    <ellipse cx="90" cy="116" rx="13" ry="18" stroke="#D3DBD3" strokeWidth="1.2" />
    <path d="M76 66C52 44 18 46 16 66C14 84 48 88 74 78" stroke="#D3DBD3" strokeWidth="1.1" />
    <path d="M104 66C128 44 162 46 164 66C166 84 132 88 106 78" stroke="#D3DBD3" strokeWidth="1.1" />
    <path d="M78 78C56 76 34 86 36 98C38 108 60 104 76 92" stroke="#D3DBD3" strokeWidth="1" />
    <path d="M102 78C124 76 146 86 144 98C142 108 120 104 104 92" stroke="#D3DBD3" strokeWidth="1" />
    <path d="M84 40L72 24M96 40L108 24" stroke="#D3DBD3" strokeWidth="1.1" strokeLinecap="round" />
    <path d="M77 108H103M79 118H101" stroke="#D3DBD3" strokeWidth="1" />
  </svg>
);

const PROTECTED_PESTS = [
  {
    id: 'cockroaches',
    title: 'Cockroaches',
    description: 'Cockroaches are common, resilient pests that can spread.',
    image: '/assets/pest-cockroach.webp',
    alt: 'Prohibition circle over cockroach pest',
  },
  {
    id: 'scarab-beetle',
    title: 'scarab beetle',
    description: 'Cockroaches are common, resilient pests that can spread.',
    image: '/assets/pest-scarab.webp',
    alt: 'Prohibition circle over scarab beetle pest',
  },
  {
    id: 'bed-bugs',
    title: 'Bed Bugs',
    description: 'Cockroaches are common, resilient pests that can spread.',
    image: '/assets/pest-bedbug.webp',
    alt: 'Prohibition circle over bed bug pest',
  },
  {
    id: 'spiders',
    title: 'Spiders',
    description: 'Cockroaches are common, resilient pests that can spread.',
    image: '/assets/pest-spider.webp',
    alt: 'Prohibition circle over spider pest',
  },
];

const FaintCrossedBugWatermark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 96 96"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <ellipse cx="48" cy="52" rx="13" ry="18" fill="#E3E7E3" />
    <circle cx="48" cy="31" r="7" fill="#E3E7E3" />
    <path d="M43 26L36 16M53 26L60 16" stroke="#E3E7E3" strokeWidth="3.2" strokeLinecap="round" />
    <path d="M36 42L22 36M35 52L20 53M37 62L24 72" stroke="#E3E7E3" strokeWidth="3.2" strokeLinecap="round" />
    <path d="M60 42L74 36M61 52L76 53M59 62L72 72" stroke="#E3E7E3" strokeWidth="3.2" strokeLinecap="round" />
    <path d="M74 22L22 74" stroke="#E3E7E3" strokeWidth="6" strokeLinecap="round" />
  </svg>
);

const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Free Site Inspection',
    description:
      'We visit your home or business to find which pests you have, where they hide and how they are getting in.',
  },
  {
    number: '02',
    title: 'Targeted Treatment',
    description:
      'Our in-house technicians apply safe, approved treatments chosen for your pest problem and your property.',
  },
  {
    number: '03',
    title: 'Prevention & Follow-up',
    description:
      'We advise on prevention and follow up, so pests stay away from your property all year round.',
  },
];

// Testimonial shown on the live home page
const CLIENT_TESTIMONIALS = [
  {
    id: 'client-1',
    name: 'Harrison Clark',
    role: 'Sharjah',
    quote:
      'I have been a happy customer since 5 years, the chemicals they use are mild in smell but very effective, their people are very nice too.',
  },
];

interface BlogGuideItem {
  id: string;
  category: string;
  titleLine1: string;
  titleLine2: string;
  excerpt: string;
  image: string;
  alt: string;
  body: string[];
}

const BLOG_GUIDES: BlogGuideItem[] = [
  {
    id: 'rodents-homes-businesses',
    category: 'Pest Identification',
    titleLine1: 'Preventing Rodents in',
    titleLine2: 'Homesand Businesses',
    excerpt: 'We Ensure Best Quality Bugs Pest Control',
    image: '/assets/blog-01.webp',
    alt: 'Technician in protective respirator spraying interior window perimeter',
    body: [
      'A single quarter-inch structural gap around window flashing, utility conduits, or garage door sweeps allows mice and rats to enter residential kitchens and commercial storage bays.',
      'Our specialists inspect foundation perimeters with optical scopes, install rust-proof copper mesh barriers, and pair sealed exclusion with eco-safe perimeter monitoring.',
    ],
  },
  {
    id: 'bed-bug-guide',
    category: 'Bed Bug Treatment',
    titleLine1: 'Bed Bug Identification And',
    titleLine2: 'Treatment Guide',
    excerpt: 'We Ensure Best Quality Bugs Pest Control',
    image: '/assets/blog-02.webp',
    alt: 'Certified specialist wearing goggles examining an insect specimen',
    body: [
      'Early detection along mattress piping, upholstered seams, and wooden headboard joints prevents rapid spread across adjacent rooms and suites.',
      'Combining calibrated thermal convection heat with precision silica-botanical crevice treatments eliminates eggs, nymphs, and adults safely in a single visit.',
    ],
  },
  {
    id: 'mosquito-control-home',
    category: 'Ant Infestation',
    titleLine1: 'Effective Mosquito Control',
    titleLine2: 'forYour Home',
    excerpt: 'We Ensure Best Quality Bugs Pest Control',
    image: '/assets/blog-03.webp',
    alt: 'Pest specialist inspecting interior floor tiles for crawling insects',
    body: [
      'Standing water pockets in plant saucers, clogged roof gutters, and damp foundation drains accelerate breeding cycles across lawns and entry thresholds.',
      'Targeted botanical misting paired with crevice bait placement breaks nesting trails quickly while keeping indoor living areas safe for children and pets.',
    ],
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    id: 'techs',
    title: 'Experienced Technicians',
    description:
      'Our team consists of highly experienced and certified technicians who specialize.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7 text-[#0B3B2B]" aria-hidden="true">
        <circle cx="16" cy="10" r="4.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M13 10L11 8.5M19 10L21 8.5M13 12L11 13.5M19 12L21 13.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        <circle cx="9.5" cy="18.5" r="2.2" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="16" cy="18" r="2.5" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="22.5" cy="18.5" r="2.2" stroke="currentColor" strokeWidth="1.4" />
        <path d="M6.5 25C6.5 22.8 8 21.5 9.5 21.5C11 21.5 12.2 22.5 12.5 24" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M12.5 25.5C12.5 23 14 21.5 16 21.5C18 21.5 19.5 23 19.5 25.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M19.5 24C19.8 22.5 21 21.5 22.5 21.5C24 21.5 25.5 22.8 25.5 25" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'safe',
    title: 'Safe & Eco-Friendly',
    description:
      'Our team consists of highly experienced and certified technicians who specialize.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7 text-[#0B3B2B]" aria-hidden="true">
        <path d="M6 15L16 7L26 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 13.5V24H23V13.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="16" cy="18" r="3" stroke="currentColor" strokeWidth="1.4" />
        <path d="M13 17L11 16M19 17L21 16M13 19.5L11 20.5M19 19.5L21 20.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'solutions',
    title: 'Comprehensive Solutions',
    description:
      'Our team consists of highly experienced and certified technicians who specialize.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7 text-[#0B3B2B]" aria-hidden="true">
        <rect x="10" y="10" width="10" height="15" rx="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12.5 10V7.5H17.5V10M20 13H23.5V21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="15" cy="17.5" r="2.5" stroke="currentColor" strokeWidth="1.4" />
        <path d="M12.5 16.5L11 15.5M17.5 16.5L19 15.5M12.5 19L11 20M17.5 19L19 20" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'res-comm',
    title: 'Residential & Commercial',
    description:
      'Our team consists of highly experienced and certified technicians who specialize.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7 text-[#0B3B2B]" aria-hidden="true">
        <circle cx="13" cy="9" r="2.2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 13.5C10 12.1 11.2 11.5 13 11.5C14.8 11.5 16 12.1 16 13.5V18.5H10V13.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M11 18.5V24M14.5 18.5V24M16 15.5L21 17.5L23.5 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M7.5 13H10V17.5H7.5V13Z" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="23.5" cy="23.5" r="1.5" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    ),
  },
];

const VIDEO_STATS = [
  {
    id: 'stat-1',
    value: '95%',
    label: 'pest Control Success Rate',
    icon: (
      <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6 text-[#0B3B2B]" aria-hidden="true">
        <rect x="9" y="9" width="8" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M11 9V6.5H15V9M17 11.5H20V18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="13" cy="15" r="2" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    ),
  },
  {
    id: 'stat-2',
    value: '4.3k',
    label: 'Cockroaches Exist World Wide',
    icon: (
      <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6 text-[#0B3B2B]" aria-hidden="true">
        <ellipse cx="14" cy="15" rx="3.5" ry="5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 10L10 7M16 10L18 7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M10.5 13L7 11.5M10.5 15.5L6.5 16M11 18L7.5 20.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M17.5 13L21 11.5M17.5 15.5L21.5 16M17 18L20.5 20.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'stat-3',
    value: '24/7',
    label: 'termites Work Nonstops',
    icon: (
      <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6 text-[#0B3B2B]" aria-hidden="true">
        <circle cx="11.5" cy="8" r="2" stroke="currentColor" strokeWidth="1.4" />
        <path d="M9 12C9 10.9 10 10.3 11.5 10.3C13 10.3 14 10.9 14 12V16.5H9V12Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M10 16.5V21M13 16.5V21M14 13.5L18.5 15.5L20.5 18.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6.8 11.5H9V15.5H6.8V11.5Z" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    ),
  },
  {
    id: 'stat-4',
    value: '400',
    label: 'termites Work Nonstops',
    icon: (
      <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6 text-[#0B3B2B]" aria-hidden="true">
        <circle cx="11.5" cy="8" r="2" stroke="currentColor" strokeWidth="1.4" />
        <path d="M9 12C9 10.9 10 10.3 11.5 10.3C13 10.3 14 10.9 14 12V16.5H9V12Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M10 16.5V21M13 16.5V21M14 13.5L18.5 15.5L20.5 18.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6.8 11.5H9V15.5H6.8V11.5Z" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    ),
  },
];


/** Muted background loop that only downloads once it is near the viewport (phones get the "-720" copy) */
const LazyLoopVideo: React.FC<{ src: string; poster: string; className: string }> = ({ src, poster, className }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  const pick = (file: string) =>
    window.matchMedia('(max-width: 767px)').matches ? file.replace(/(\.\w+)$/, '-720$1') : file;
  useEffect(() => {
    const el = ref.current;
    if (!el || on) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setOn(true);
          io.disconnect();
        }
      },
      { rootMargin: '200px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [on]);
  return (
    <video
      ref={ref}
      src={on ? pick(src) : undefined}
      poster={on ? pick(poster) : undefined}
      autoPlay
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      className={className}
    />
  );
};

export const ProcessAndProjects: React.FC<ProcessAndProjectsProps> = ({ onGetInTouch }) => {
  const [videoOpen, setVideoOpen] = useState(false);
  const [videoIdx, setVideoIdx] = useState(0);
  const activeVideo = ALL_VIDEOS[videoIdx] ?? ALL_VIDEOS[0];
  const [activeTestimonialIndex, setActiveTestimonialIndex] = useState(0);
  const [selectedArticle, setSelectedArticle] = useState<BlogGuideItem | null>(null);
  useEffect(() => {
    if (!videoOpen && !selectedArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setVideoOpen(false);
      setSelectedArticle(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [videoOpen, selectedArticle]);
  const activeTestimonial = CLIENT_TESTIMONIALS[activeTestimonialIndex];

  return (
    <>
      {/* Section 5: Why Choose Us */}
      <section
        id="why-choose"
        className="w-full bg-[#F5F6F4] py-14 sm:py-20 lg:py-24 relative overflow-x-clip border-b border-[#E6EBE5] app-cv-section"
      >
        <FaintRoachWatermark className="hidden md:block absolute top-28 left-8 w-44 h-44 opacity-60 -rotate-12 pointer-events-none" />

        {/* Subtle Ladybug Accent Peeking at Bottom-Right */}
        <svg
          viewBox="0 0 110 80"
          fill="none"
          className="hidden sm:block absolute bottom-0 right-10 w-24 h-16 pointer-events-none select-none"
          aria-hidden="true"
        >
          <path d="M22 72L14 60M30 56L16 42M38 46L26 30" stroke="#1E2923" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M88 72L96 60M80 56L94 42" stroke="#1E2923" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="56" cy="64" rx="26" ry="22" fill="#B91C1C" stroke="#14201A" strokeWidth="2" />
          <path d="M56 42V80" stroke="#14201A" strokeWidth="2.5" />
          <circle cx="56" cy="42" r="11" fill="#14201A" />
          <circle cx="44" cy="58" r="3.5" fill="#14201A" />
          <circle cx="68" cy="58" r="3.5" fill="#14201A" />
          <circle cx="41" cy="70" r="3" fill="#14201A" />
          <circle cx="71" cy="70" r="3" fill="#14201A" />
        </svg>

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-12 lg:mb-14">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#E5EAE5] shadow-xs text-xs font-medium text-[#14201A] mb-5">
                <span className="w-2 h-2 rounded-full bg-[#B4F042]" aria-hidden="true" />
                <span>Why Choose Us</span>
              </p>
              <h2 className="font-display font-medium text-[clamp(2rem,3.6vw,3rem)] leading-[1.12] tracking-tight text-[#0B3B2B] text-balance">
                No more hide &amp; Seek with Pests – Your Trusted Exterminator in Dubai, UAE
              </h2>
            </div>

            <div className="lg:col-span-6 lg:pt-10">
              <p className="text-sm sm:text-[15px] text-[#4E5D55] leading-relaxed max-w-xl">
                No more hiding pests, no more infestations! Our expert pest control team specializes in
                exterminating and preventing all kinds of pests, including cockroaches, ants, bed bugs, bees,
                lizards, wasps, mosquitoes, snakes, and termites. We don&rsquo;t just treat the surface—we go
                deep to eliminate the root cause, destroy their habitats, and remove all hiding spots. With us,
                it&rsquo;s not about playing hide and seek; it&rsquo;s about making your place 100% pest-free.
              </p>
            </div>
          </div>

          {/* Six reasons: 3 x 2 grid on desktop, swipeable cards on mobile */}
          <ul className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-px-6 sm:scroll-px-10 no-scrollbar -mx-6 px-6 sm:-mx-10 sm:px-10 md:mx-0 md:px-0 pb-2 md:pb-0">
            {WHY_REASONS.map(({ title, text, Icon }) => (
              <li
                key={title}
                className="snap-start shrink-0 w-[82%] sm:w-[60%] md:w-auto group relative rounded-2xl bg-white border border-[#E3E7E3] p-6 lg:p-7 hover:border-[#9BD43A] hover:shadow-[0_18px_40px_-24px_rgba(11,59,43,0.45)] transition-all"
              >
                <span className="w-12 h-12 rounded-xl bg-[#0B3B2B] text-[#B4F042] flex items-center justify-center mb-5" aria-hidden="true">
                  <Icon className="w-5 h-5" strokeWidth={2} />
                </span>
                <h3 className="font-display font-semibold text-[18px] leading-snug text-[#0B3B2B] mb-2.5">{title}</h3>
                <p className="text-sm sm:text-[15px] text-[#4E5D55] leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>
          <p className="md:hidden mt-2 text-xs text-[#5A6A62] text-center" aria-hidden="true">Swipe to see all 6 reasons →</p>
            <div className="mt-6 lg:mt-8 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 rounded-2xl bg-[#0B3B2B] px-5 py-4 sm:px-6">
              <p className="text-white text-sm sm:text-[15px] font-medium flex-1">
                Seen a pest today? Get a free inspection before it spreads.
              </p>
              <div className="grid grid-cols-2 sm:flex sm:items-center gap-3 shrink-0">
                <button
                  type="button"
                  data-quote
                  className="inline-flex items-center justify-center whitespace-nowrap min-h-[46px] px-4 sm:px-5 rounded-full bg-[#B4F042] hover:bg-[#A3E130] text-[#07251B] text-xs font-bold tracking-wide transition-colors"
                >
                  Book Free Inspection
                </button>
                <WhatsAppLink topic="Free pest inspection" className="min-h-[46px] px-4 sm:px-5 text-xs" />
              </div>
            </div>
        </div>
      </section>

      {/* Section 6: Video & Stats Banner */}
      <section id="video-stats" className="w-full bg-white py-8 sm:py-14 app-cv-section">
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16">
          <div className="relative rounded-[24px] sm:rounded-[32px] overflow-hidden bg-[#04281A] min-h-[620px] lg:min-h-[640px] flex flex-col justify-end shadow-[0_40px_80px_-45px_rgba(4,40,26,0.75)]">
            <LazyLoopVideo
              src="/assets/videos/loop-technician-spraying-garden.mp4"
              poster="/assets/videos/loop-technician-spraying-garden.webp"
              className="absolute inset-0 w-full h-full object-cover object-[62%_0%] md:object-top select-none pointer-events-none"
            />
            {/* Dark only where text sits, so the footage keeps its colour */}
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#031B11]/95 via-[#031B11]/75 via-60% to-transparent md:from-[#031B11]/80 md:via-transparent pointer-events-none" />
            <div aria-hidden="true" className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#031B11]/90 via-[#031B11]/65 via-50% to-transparent to-85% lg:from-[#031B11]/85 lg:via-[#031B11]/45 lg:via-40% lg:to-65% pointer-events-none" />

            <div className="relative z-10 px-5 sm:px-10 lg:px-14 pt-56 md:pt-14 pb-7 sm:pb-9 md:max-w-[560px] lg:max-w-[640px] md:my-auto">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B4F042] mb-3">Our job videos</p>
              <h2 className="font-display font-medium text-[clamp(1.9rem,3.8vw,3.25rem)] leading-[1.1] tracking-tight text-white text-balance">
                See how our technicians treat homes and businesses
              </h2>
              <p className="mt-4 text-sm sm:text-base text-white/90 leading-relaxed max-w-[460px]">
                Watch {ALL_VIDEOS.length} short videos from our own jobs in villas, offices, restaurants and gardens.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  className="group inline-flex items-center gap-3 min-h-[56px] pl-2 pr-6 rounded-full bg-[#B4F042] hover:bg-[#A3E130] text-[#07251B] text-sm font-bold transition-colors cursor-pointer active:scale-95"
                >
                  <span className="w-10 h-10 rounded-full bg-[#0B3B2B] flex items-center justify-center" aria-hidden="true">
                    <Play className="w-4 h-4 fill-[#B4F042] text-[#B4F042] ml-0.5" />
                  </span>
                  Watch job videos
                </button>
                <button
                  type="button"
                  data-quote
                  className="inline-flex items-center justify-center min-h-[56px] px-6 rounded-full border border-white/50 bg-[#031B11]/40 hover:bg-[#031B11]/70 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Book Free Inspection
                </button>
              </div>
            </div>

            {/* Stat strip */}
            <div className="relative z-10 mx-3 mb-3 sm:mx-6 sm:mb-6 rounded-2xl sm:rounded-3xl bg-[#031B11]/75 backdrop-blur-md border border-white/15 px-4 py-5 sm:px-8 sm:py-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8">
                {VIDEO_STATS.map((stat, i) => ({ ...stat, value: SITE_STATS[i].n, label: SITE_STATS[i].l, href: SITE_STATS[i].href })).map((stat) => {
                  const Tag = stat.href ? 'a' : 'div';
                  const ext = stat.href?.startsWith('http');
                  return (
                  <Tag
                    key={stat.id}
                    {...(stat.href ? { href: stat.href, ...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {}) } : {})}
                    className={`flex items-center gap-3 sm:gap-4${stat.href ? ' group' : ''}`}
                  >
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#C4F44E] flex items-center justify-center shrink-0">
                      {stat.icon}
                    </div>
                    <div className="min-w-0">
                      <div className="font-display font-medium text-2xl sm:text-[34px] leading-none text-white tabular-nums mb-1">
                        {stat.value}
                      </div>
                      <div className={`text-[11px] sm:text-xs text-white/85 leading-snug${stat.href ? ' underline decoration-dotted underline-offset-4 group-hover:text-[#C4F44E]' : ''}`}>
                        {stat.label}
                      </div>
                    </div>
                  </Tag>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Protected / Safety */}
      <section
        id="protected-safety"
        className="w-full bg-[#F3F3F3] pt-14 sm:pt-20 pb-18 sm:pb-28 relative overflow-x-clip app-cv-section"
      >
        <FaintBeeWatermark className="hidden md:block absolute top-2 right-10 w-44 h-44 opacity-60 rotate-18 pointer-events-none" />

        <img
          src="/assets/corner-bug.webp"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          className="hidden sm:block absolute bottom-2 left-6 sm:left-10 w-28 h-auto pointer-events-none select-none z-10"
        />

        <div className="relative z-10 w-full max-w-[1220px] mx-auto px-5 sm:px-10 lg:px-12">
          <div className="text-center max-w-[1040px] mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#E5EAE5] shadow-xs text-xs font-medium text-[#14201A] mb-5">
              <span className="w-2 h-2 rounded-full bg-[#B4F042]" aria-hidden="true" />
              <span>Cleaning Services</span>
            </div>
            <h2 className="font-display font-medium text-[clamp(1.85rem,3.6vw,3rem)] leading-[1.14] tracking-tight text-[#0B3B2B] text-balance">
              Keep your Family, Employees, and Customers safe with our Cleaning Service.
            </h2>
            <p className="mt-4 text-sm sm:text-[16px] text-[#4E5D55] leading-relaxed text-pretty">
              No more pests, no more worries! Protect your family, employees, and customers by getting your
              space cleaned and pest-free. Pest Prevention in Dubai is always better than dealing with deadly
              infections or diseases. Our reliable pest control services will keep your environment safe and
              healthy. Call today!
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8 lg:gap-10 mt-10 sm:mt-14">
            {HOME_CLEANING.map((c) => (
              <a
                key={c.title}
                href={c.href}
                className="group flex flex-col rounded-2xl bg-white overflow-hidden border border-[#E3E7E3] hover:border-[#9BD43A] hover:shadow-[0_14px_34px_-18px_rgba(11,59,43,0.35)] transition-[box-shadow,border-color]"
              >
                <span className="block relative aspect-[4/3] overflow-hidden bg-[#E7ECE7]">
                  <img
                    src={c.img}
                    alt={`${c.title} service in Dubai`}
                    width={480}
                    height={270}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                </span>
                <div className="p-4 sm:p-5 flex-1 flex flex-col">
                  <h3 className="font-display font-semibold text-base sm:text-[19px] text-[#0B3B2B] mb-1.5 sm:mb-2">
                    {c.title}
                  </h3>
                  <p className="text-xs sm:text-[13.5px] text-[#4E5D55] leading-relaxed">{c.text}</p>
                  <span className="mt-auto pt-3 text-[13px] font-semibold text-[#2E7D32]">Read more &rarr;</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: How It Works */}
      <div className="w-full bg-[#F3F3F3] app-cv-section">
        <section
          id="how-it-works"
          className="w-full bg-white rounded-t-[28px] pt-14 sm:pt-18 pb-14 sm:pb-20 lg:pb-24"
        >
          <div className="w-full max-w-[1180px] mx-auto px-5 sm:px-10">
            <div className="text-center max-w-[1040px] mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#E6EBE6] shadow-xs text-xs font-medium text-[#14201A] mb-5">
                <span className="w-2 h-2 rounded-full bg-[#B4F042]" aria-hidden="true" />
                <span>Our Experience</span>
              </div>
              <h2 className="font-display font-medium text-[clamp(1.85rem,3.6vw,3rem)] leading-[1.14] tracking-tight text-[#0B3B2B] text-balance">
                15 years of experience in pest control across UAE
              </h2>
              <p className="mt-4 text-sm sm:text-[16px] text-[#4E5D55] leading-relaxed text-pretty">
                Al Jazeerah is a professional and affordable pest control company in Dubai, trusted by a large
                network of satisfied clients. We deliver effective, safe, and timely pest control solutions for
                homes and businesses and up to Dubai municipality pest control standards.
              </p>
            </div>

            <div className="flex md:grid overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-px-5 sm:scroll-px-10 overscroll-x-contain gap-4 md:grid-cols-3 md:gap-6 no-scrollbar -mx-5 px-5 sm:-mx-10 sm:px-10 md:mx-0 md:px-0 mt-10 sm:mt-14 pb-2 md:pb-0">
              {HOW_IT_WORKS_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="w-[82%] sm:w-[46%] md:w-auto min-w-0 snap-start shrink-0 md:shrink relative rounded-[18px] border border-[#E3EAE4] bg-[#F3F4F3] px-7 sm:px-8 py-8 sm:py-9 overflow-hidden"
                >
                  <FaintCrossedBugWatermark className="w-22 h-22 absolute top-6 right-6 pointer-events-none select-none" />

                  <div className="relative z-10 w-13 h-13 rounded-full bg-[#093827] text-white font-display font-medium text-[17px] flex items-center justify-center mb-8 sm:mb-10">
                    {step.number}
                  </div>

                  <p className="relative z-10 font-display font-medium text-[20px] sm:text-[21px] text-[#0B3B2B] mb-2.5 sm:mb-3">
                    {step.title}
                  </p>

                  <p className="relative z-10 text-[13.5px] leading-[1.6] text-[#4E5D55]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Bottom Outdoor Care CTA Strip */}
            <div className="mt-8 sm:mt-10 rounded-[16px] border border-[#DCE3DC] bg-white px-5 sm:px-10 lg:px-6 py-5 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-4">
              <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-9 lg:gap-4">
                <img
                  src="/assets/cta-avatars-440.webp" width={440} height={149}
                  alt="Al Jazeerah certified specialists"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="h-12 w-auto object-contain shrink-0 select-none"
                />
                <div className="text-center sm:text-left">
                  <h2 className="font-display font-medium text-[18px] sm:text-[20px] leading-[1.3] text-[#0B3B2B]">
                    Let&apos;s start scheduling home visits.
                  </h2>
                  <p className="text-[13px] text-[#4E5D55] mt-0.5">Available 24/7 · WhatsApp 055 720 7420</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-8 lg:gap-4">
                <img
                  src="/assets/team/al-jazeerah-team-strip.webp"
                  width={1200}
                  height={400}
                  alt="Al Jazeerah Pest Control technicians in uniform"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="h-16 sm:h-[76px] lg:h-[52px] sm:hidden xl:block w-auto object-cover rounded-xl shrink-0 select-none"
                />
                <div className="flex gap-3">
                  <WhatsAppLink topic="Schedule a home visit" className="min-h-[44px] px-5 text-sm" />
                </div>
                <button
                  type="button"
                  onClick={onGetInTouch}
                  className="inline-flex items-center gap-4 min-h-[44px] pl-6 pr-2 py-2 rounded-full bg-[#C4F44E] hover:bg-[#B4F042] text-[#0B3B2B] text-sm font-medium transition-colors active:scale-95 cursor-pointer shrink-0"
                >
                  <span>Get In Touch</span>
                  <span className="w-9 h-9 rounded-full bg-[#093827] text-white flex items-center justify-center">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Section 9: Testimonial (Full Width) */}
      <section
        id="testimonials"
        className="w-full bg-[#05412D] py-14 sm:py-20 lg:py-22 relative overflow-hidden app-cv-section"
      >
        {/* Subtle Botanical Foliage Texture Layer */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none select-none opacity-45"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <pattern id="insectra-leaf-pattern" width="180" height="180" patternUnits="userSpaceOnUse">
              <path d="M18 42C36 16 68 12 82 28C64 52 36 58 18 42Z" fill="#084C35" />
              <path d="M108 18C128 6 154 16 160 38C140 50 116 42 108 18Z" fill="#084C35" />
              <path d="M56 106C78 82 112 84 126 104C102 128 72 126 56 106Z" fill="#084C35" />
              <path d="M10 132C24 106 44 98 54 114C42 138 22 146 10 132Z" fill="#084C35" />
              <path d="M132 128C152 104 172 106 178 126C160 148 140 146 132 128Z" fill="#084C35" />
              <path d="M74 48C86 38 102 42 106 56C92 66 78 60 74 48Z" fill="#043726" />
              <path d="M14 78C28 66 46 68 52 82C38 92 20 88 14 78Z" fill="#043726" />
              <path d="M128 68C146 58 164 64 168 80C150 90 134 82 128 68Z" fill="#043726" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#insectra-leaf-pattern)" />
        </svg>

        {/* Left Faint Honeycomb Hex Grid Watermark */}
        <svg
          viewBox="0 0 220 340"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="hidden lg:block absolute top-6 left-0 w-52 h-80 opacity-20 pointer-events-none select-none"
          aria-hidden="true"
        >
          <path d="M0 30L32 12L64 30V66L32 84L0 66V30Z" stroke="#539E7C" strokeWidth="1.2" />
          <path d="M64 30L96 12L128 30V66L96 84L64 66V30Z" stroke="#539E7C" strokeWidth="1.2" />
          <path d="M32 84L64 66L96 84V120L64 138L32 120V84Z" stroke="#539E7C" strokeWidth="1.2" />
          <path d="M96 84L128 66L160 84V120L128 138L96 120V84Z" stroke="#539E7C" strokeWidth="1.2" />
          <path d="M0 138L32 120L64 138V174L32 192L0 174V138Z" stroke="#539E7C" strokeWidth="1.2" />
          <path d="M64 138L96 120L128 138V174L96 192L64 174V138Z" stroke="#539E7C" strokeWidth="1.2" />
          <path d="M32 192L64 174L96 192V228L64 246L32 228V192Z" stroke="#539E7C" strokeWidth="1.2" />
        </svg>

        {/* Top-Right Faint Bee Sketch Watermark */}
        <svg
          viewBox="0 0 180 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="hidden md:block absolute top-2 right-4 w-48 h-44 opacity-20 rotate-12 pointer-events-none select-none"
          aria-hidden="true"
        >
          <ellipse cx="90" cy="84" rx="16" ry="26" stroke="#6BB795" strokeWidth="1.3" />
          <circle cx="90" cy="48" r="10" stroke="#6BB795" strokeWidth="1.3" />
          <ellipse cx="90" cy="116" rx="13" ry="18" stroke="#6BB795" strokeWidth="1.3" />
          <path d="M76 66C52 44 18 46 16 66C14 84 48 88 74 78" stroke="#6BB795" strokeWidth="1.2" />
          <path d="M104 66C128 44 162 46 164 66C166 84 132 88 106 78" stroke="#6BB795" strokeWidth="1.2" />
          <path d="M78 78C56 76 34 86 36 98C38 108 60 104 76 92" stroke="#6BB795" strokeWidth="1.1" />
          <path d="M102 78C124 76 146 86 144 98C142 108 120 104 104 92" stroke="#6BB795" strokeWidth="1.1" />
          <path d="M84 40L72 24M96 40L108 24" stroke="#6BB795" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M77 108H103M79 118H101" stroke="#6BB795" strokeWidth="1.1" />
        </svg>

        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: real technician photo + Google rating badge */}
            <div className="lg:col-span-5 flex justify-center lg:justify-start">
              <div className="relative w-full max-w-[460px]">
                <img
                  src="/assets/team/rodent-bait-station-placement-dubai.webp"
                  srcSet="/assets/team/rodent-bait-station-placement-dubai-400.webp 400w, /assets/team/rodent-bait-station-placement-dubai.webp 800w"
                  sizes="(min-width:1024px) 460px, 90vw"
                  alt="Al Jazeerah technician placing a rodent bait station"
                  width={800}
                  height={1067}
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-[4/5] object-cover rounded-3xl block select-none"
                />
                <a
                  href={SITE_STATS[1].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute -bottom-5 right-5 sm:-right-5 rounded-2xl bg-white px-5 py-3.5 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.6)] hover:ring-2 hover:ring-[#C4F44E] transition-shadow"
                >
                  <p className="font-display font-bold text-2xl leading-none text-[#0B3B2B] tabular-nums">{SITE_STATS[1].n}</p>
                  <p className="text-[12.5px] text-[#4E5D55] mt-1 underline decoration-dotted underline-offset-4">{SITE_STATS[1].l}</p>
                </a>
              </div>
            </div>

            {/* Right Testimonial Carousel */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-white mb-5">
                <span className="w-2 h-2 rounded-full bg-[#C4F44E]" aria-hidden="true" />
                <span>Testimonial</span>
              </div>

              <h2 className="font-display font-medium text-[clamp(2rem,3.5vw,3rem)] leading-[1.13] tracking-tight text-white max-w-2xl">
                Here&rsquo;s what our customers say
              </h2>

              <div className="border-t border-white/15 my-7 sm:my-8" />

              <div className="flex items-center gap-1.5 mb-5" role="img" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((starIndex) => (
                  <Star
                    key={starIndex}
                    className="w-4 h-4 fill-[#C4F44E] text-[#C4F44E]"
                    aria-hidden="true"
                  />
                ))}
              </div>

              <blockquote className="text-sm sm:text-[15.5px] leading-[1.72] text-white/90 max-w-2xl mb-7 min-h-[108px]">
                {activeTestimonial.quote}
              </blockquote>

              <div className="flex items-end justify-between gap-4">
                <div>
                  <div className="flex items-baseline gap-2 mb-5">
                    <span className="font-display font-medium text-[21px] sm:text-[23px] text-white">
                      {activeTestimonial.name} /
                    </span>
                    <span className="text-xs text-white/75">{activeTestimonial.role}</span>
                  </div>

                  <div className="flex items-center gap-1" role="tablist" aria-label="Client testimonials">
                    {CLIENT_TESTIMONIALS.map((item, index) => {
                      const isActive = index === activeTestimonialIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-label={`Show testimonial from ${item.name}`}
                          onClick={() => setActiveTestimonialIndex(index)}
                          className="w-9 h-9 flex items-center justify-center cursor-pointer active:scale-90"
                        >
                          <span
                            className={`w-2.5 h-2.5 rounded-full transition-colors ${
                              isActive ? 'bg-[#C4F44E]' : 'bg-white/75 hover:bg-white'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Large Lime Quote Mark */}
                <svg
                  viewBox="0 0 48 36"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-10 h-8 sm:w-11 sm:h-9 shrink-0 select-none"
                  aria-hidden="true"
                >
                  <path
                    d="M19.5 4.5C12.5 8.5 8.5 14.2 8.5 20.5C8.5 20.8 8.5 21.1 8.6 21.4C9.5 20.6 10.9 20.1 12.4 20.1C16.4 20.1 19.5 23.2 19.5 27.3C19.5 31.4 16.3 34.5 12.2 34.5C6.8 34.5 2.5 29.8 2.5 22.8C2.5 13.7 7.8 6.5 16.8 1.5L19.5 4.5ZM43.5 4.5C36.5 8.5 32.5 14.2 32.5 20.5C32.5 20.8 32.5 21.1 32.6 21.4C33.5 20.6 34.9 20.1 36.4 20.1C40.4 20.1 43.5 23.2 43.5 27.3C43.5 31.4 40.3 34.5 36.2 34.5C30.8 34.5 26.5 29.8 26.5 22.8C26.5 13.7 31.8 6.5 40.8 1.5L43.5 4.5Z"
                    fill="#C4F44E"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 10: News & Blog */}
      <section
        id="news"
        className="w-full bg-[#F5F6F4] pt-14 sm:pt-18 pb-14 sm:pb-20 relative overflow-x-clip app-cv-section"
      >
        <FaintRoachWatermark className="hidden md:block absolute -top-2 right-12 w-48 h-48 opacity-65 rotate-12 pointer-events-none select-none" />

        <img
          src="/assets/corner-sprayer.webp"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          className="hidden md:block absolute bottom-0 left-8 lg:left-14 w-24 lg:w-[104px] h-auto pointer-events-none select-none z-10"
        />

        <div className="relative z-10 w-full max-w-[1200px] mx-auto px-5 sm:px-10">
          <div className="text-center max-w-[1040px] mx-auto">
            <h2 className="font-display font-medium text-[clamp(1.85rem,3.6vw,3rem)] leading-[1.14] tracking-tight text-[#0B3B2B]">
              FAQs
            </h2>
          </div>

          <div className="mt-10 sm:mt-12 max-w-[880px] mx-auto divide-y divide-[#E3EAE4] rounded-2xl border border-[#E3EAE4] bg-white overflow-hidden">
            {HOME_FAQS.map((f, k) => (
              <details key={f.q} className="group" open={k === 0}>
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-5 sm:px-7 py-4 sm:py-5 font-display font-semibold text-[15.5px] sm:text-[17px] text-[#0B3B2B] hover:bg-[#F7FAF6] [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="w-7 h-7 rounded-full bg-[#F0F5EC] text-[#2E7D32] flex items-center justify-center shrink-0 transition-transform group-open:rotate-45 text-lg leading-none">
                    +
                  </span>
                </summary>
                <div className="px-5 sm:px-7 pb-5 text-[14.5px] leading-relaxed text-[#4E5D55] space-y-2">
                  {f.a.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </details>
            ))}
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <p className="text-[15px] font-medium text-[#0B3B2B]">Still have a question? Ask us directly.</p>
            <div className="flex gap-3">
              <WhatsAppLink topic="A question about pest control" />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Field Inspection Video Overview Modal (Bottom Sheet on Mobile) */}
      {videoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#041A11]/85 backdrop-blur-xs"
          onClick={(e) => {
            // no stopPropagation inside: GTM and in-app links need the click to reach document
            if (e.target === e.currentTarget) setVideoOpen(false);
          }}
        >
          <div
            className="bg-[#0B291E] text-white rounded-t-3xl sm:rounded-2xl border border-white/15 max-w-3xl w-full p-5 sm:p-8 shadow-2xl pb-safe animate-sheet-up"
          >
            <div className="sm:hidden w-10 h-1.5 bg-white/30 rounded-full mx-auto mb-3" />
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#B4F042] mb-1">
                  Real jobs · Dubai
                </p>
                <h3 id="video-modal-title" className="font-display font-semibold text-xl sm:text-2xl">
                  Our Technicians at Work
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setVideoOpen(false)}
                aria-label="Close inspection briefing"
                className="w-10 h-10 rounded-lg border border-white/20 flex items-center justify-center text-white hover:bg-white/10 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-xl overflow-hidden bg-black border border-white/10 mb-3">
              <video
                key={activeVideo.id}
                src={activeVideo.src}
                poster={activeVideo.poster}
                controls
                autoPlay
                muted
                playsInline
                className="block w-full max-h-[60vh] aspect-video object-contain bg-black"
              />
            </div>
            <p className="text-sm text-white/85 mb-4">
              <span className="font-semibold text-white">{activeVideo.title}.</span> {activeVideo.caption}
            </p>
            <ul className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1 mb-5">
              {ALL_VIDEOS.map((v, i) => (
                <li key={v.id} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setVideoIdx(i)}
                    aria-label={`Play: ${v.title}`}
                    aria-current={i === videoIdx}
                    className={`block w-24 h-16 rounded-lg overflow-hidden border-2 cursor-pointer transition-colors ${
                      i === videoIdx ? 'border-[#B4F042]' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={v.poster} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                  </button>
                </li>
              ))}
            </ul>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setVideoOpen(false)}
                className="px-5 py-2.5 rounded-full text-xs font-semibold text-[#0B3B2B] bg-[#C4F44E] hover:bg-[#B4F042] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Blog Guide Reader Modal (Bottom Sheet on Mobile) */}
      {selectedArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-modal-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#07251B]/75 backdrop-blur-xs"
          onClick={(e) => {
            // no stopPropagation inside: GTM and in-app links need the click to reach document
            if (e.target === e.currentTarget) setSelectedArticle(null);
          }}
        >
          <div
            className="bg-white rounded-t-3xl sm:rounded-2xl border border-[#DCE4DD] max-w-xl w-full max-h-[88vh] sm:max-h-[90vh] overflow-y-auto p-5 sm:p-8 shadow-2xl pb-safe animate-sheet-up"
          >
            <div className="sm:hidden w-10 h-1.5 bg-[#CFD9D1] rounded-full mx-auto mb-3" />
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#1F6A47] mb-1">
                  {selectedArticle.category}
                </p>
                <h3 id="blog-modal-title" className="font-display font-semibold text-xl sm:text-2xl text-[#0B3B2B]">
                  {selectedArticle.titleLine1} {selectedArticle.titleLine2}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Close article"
                className="w-11 h-11 rounded-xl border border-[#DCE4DD] flex items-center justify-center text-[#3F4E46] hover:bg-[#EFF4F0] cursor-pointer active:scale-95 shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-xl overflow-hidden aspect-[382/254] mb-5 bg-[#E7ECE7]">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover scale-[1.02]"
              />
            </div>

            <div className="space-y-3 text-sm text-[#4E5D55] leading-relaxed mb-6">
              {selectedArticle.body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="px-4 py-2.5 rounded-full text-xs font-medium text-[#3F4E46] border border-[#DCE4DD] hover:bg-[#F3F4F3] cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedArticle(null);
                  onGetInTouch();
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-[#0B3B2B] bg-[#C4F44E] hover:bg-[#B4F042] transition-colors cursor-pointer"
              >
                <span>Schedule Inspection</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
