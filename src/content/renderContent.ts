/**
 * Pure HTML renderer for migrated Al Jazeerah content pages (locations, sectors, blog posts, info pages).
 * Used both in the browser (ContentPage) and at build time (scripts/prerender.mjs), so the
 * prerendered HTML and the client render are identical. Only local, dependency-free imports.
 */
import { CARD_IMAGES } from './cardImages.ts';
import { SITE_STATS, statLinkAttrs, GOOGLE_REVIEWS_URL } from './siteStats.ts';
import { PEST_GUIDES, STARTING_PRICES } from './pestGuides.ts';
import { PHONE_DISPLAY, PHONE_TEL } from './contact.ts';
import { waBtn } from './waButton.ts';
import { AMC_PATH, amcSectionHtml } from './amc.ts';
import { OFFICES, mapEmbedUrl, type Office } from './offices.ts';
import { ALL_JOB_PHOTOS, ALL_VIDEOS, TEAM_PHOTOS, PAGE_PHOTOS, PAGE_SIDE_PHOTOS, PAGE_VIDEOS } from './videos.ts';

export type Block =
  | { t: 'h'; l: number; x: string }
  | { t: 'p'; x: string }
  | { t: 'ul'; items: string[] }
  | { t: 'img'; src: string; alt: string }
  | { t: 'card'; h: string; x: string; href?: string }
  | { t: 'faq'; items: { q: string; a: string }[] }
  | { t: 'table'; rows: string[][] }
  | { t: 'stat'; n: string; l: string }
  | { t: 'quote'; x: string; n?: string; r?: string }
  | { t: 'raw'; html: string };

export interface ContentData {
  path: string;
  title: string;
  description: string;
  h1: string;
  kind: 'location' | 'sector' | 'post' | 'page' | 'listing' | 'service';
  hero?: string;
  /** Full HD page banner; `hero` stays the page's own photo for schema and sitemap */
  banner?: string;
  date?: string;
  blocks: Block[];
}

export interface ManifestEntry {
  p: string; // path
  t: string; // <title>
  d: string; // meta description
  h: string; // h1
  k: 'location' | 'sector' | 'post' | 'page' | 'service';
  c?: string; // city (locations)
  a?: string; // area label (locations)
  hub?: number; // city hub page
  dt?: string; // post date
  cats?: string[];
  img?: string;
}


const SERVICE_LINKS: [string, string][] = [
  ['/pest-control/', 'General Pest Control'],
  ['/cockroach-pest-control/', 'Cockroach Control'],
  ['/ant-pest-control/', 'Ant Control'],
  ['/bed-bug-pest-control/', 'Bed Bug Treatment'],
  ['/termite-control/', 'Termite Control'],
  ['/rat-pest-control-service/', 'Rat & Rodent Control'],
  ['/pest-mosquito-control/', 'Mosquito Control'],
  ['/flies-pest-control/', 'Flies Control'],
  ['/bird-pest-control-dubai/', 'Bird Control'],
  ['/honey-bee-control-services/', 'Honey Bee Removal'],
  ['/lizard-pest-control-dubai/', 'Lizard Control'],
  ['/wasp-control-services/', 'Wasp Control'],
  ['/snake-control/', 'Snake Control'],
];

const esc = (s: string) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

// Inline HTML in p/li comes pre-sanitised from the migration (only a/strong/em/br). Re-check defensively.
const safeInline = (html: string) =>
  String(html ?? '')
    .replace(/<(?!\/?(a|strong|em|br)\b)[^>]*>/gi, '')
    .replace(/\son\w+="[^"]*"/gi, '')
    .replace(/href="(?!\/|https:\/\/|tel:|mailto:)[^"]*"/gi, 'href="#"')
    // live text often glues words to links ("call<a>055…</a>Now"): restore the spaces
    .replace(/([A-Za-z0-9.,!?:;])(<a\s)/g, '$1 $2')
    .replace(/(<\/a>)([A-Za-z0-9])/g, '$1 $2');

const CHECK =
  '<svg viewBox="0 0 20 20" fill="currentColor" class="w-4 h-4 mt-[3px] shrink-0 text-[#2E7D32]" aria-hidden="true"><path fill-rule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.8 3.8 6.8-6.8a1 1 0 0 1 1.4 0Z" clip-rule="evenodd"/></svg>';

const PHONE_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z"/></svg>';

const CLEANING_LINKS: [string, string][] = [
  ['/cleaning/', 'Cleaning Services'],
  ['/cleaning/general-cleaning/', 'General Cleaning'],
  ['/cleaning/general-cleaning/villa-cleaning/', 'Villa Cleaning'],
  ['/cleaning/general-cleaning/glass-cleaning/', 'Glass Cleaning'],
  ['/cleaning/general-cleaning/water-tank-cleaning/', 'Water Tank Cleaning'],
  ['/cleaning/elevator-cleaning/', 'Elevator Cleaning'],
  ['/cleaning/elevator-cleaning/elevator-polishing/', 'Elevator Polishing'],
  ['/cleaning/elevator-cleaning/paper-removal/', 'Paper Removal'],
];

const isCleaningPath = (p: string) => p.startsWith('/cleaning/');


const isPhoneCard = (b: Block) =>
  b.t === 'card' && (b.x || '').length < 30 && /(\d[\d\s]{7,}\d)|call directly|whatsapp/i.test(`${b.h} ${b.x}`);

// live heading level for small label headings (the page keeps one H1, in the hero)
const hl = (b: Block) => Math.min(Math.max((b as { l?: number }).l || 2, 2), 6);

// form placeholders / leftovers from the old theme that are not real headings
const JUNK_HEADING = /^(or|send us an email|add your heading text here)$/i;

const isEyebrow = (b: Block, next?: Block) =>
  b.t === 'h' && b.x.split(/\s+/).length <= 3 && next?.t === 'h';

// card heading/text keyword -> photo topic (first match wins; heading is checked before text)
/** 2025-12-15 -> 15 December 2025 */
const MONTHS = 'January February March April May June July August September October November December'.split(' ');
const niceDate = (d: string) => d.replace(/^(\d{4})-(\d{2})-(\d{2})$/, (_, y, m, day) => `${Number(day)} ${MONTHS[Number(m) - 1]} ${y}`);

/** cleaning cards show the job itself, not a general cleaning photo */
const CLEANING_CARD: [RegExp, string][] = [
  [/water tank/i, 'water-tank'],
  [/glass|window|facade/i, 'glass-cleaning'],
  [/elevator.*polish|polish.*elevator/i, 'elevator-polishing'],
  [/elevator|\blift\b/i, 'elevator-cleaning'],
  [/villa clean/i, 'villa-cleaning'],
  [/paper removal/i, 'paper-removal'],
  [/general cleaning/i, 'general-cleaning'],
];

const CARD_TOPICS: [RegExp, string][] = [
  [/cockroach|roach/i, 'cockroach'],
  [/bed ?bugs?/i, 'bedbug'],
  [/termite/i, 'termite'],
  [/\bants?\b/i, 'ant'],
  [/rodent|\brats?\b|\bmice\b|\bmouse\b/i, 'rodent'],
  [/mosquito/i, 'mosquito'],
  [/\bfl(y|ies)\b/i, 'fly'],
  [/\bbirds?\b|pigeon/i, 'bird'],
  [/wasp|hornet/i, 'wasp'],
  [/honey ?bee|\bbees?\b|\bhive/i, 'bee'],
  [/lizard|gecko/i, 'lizard'],
  [/snake/i, 'snake'],
  [/spider/i, 'spider'],
  [/flea|\bticks?\b/i, 'flea'],
  [/\bcats?\b/i, 'cat'],
  [/inspect|monitor|signs/i, 'inspect'],
  [/standing water|stagnant/i, 'water'],
  [/moisture|leak|humid|\bdry\b|damp/i, 'moisture'],
  [/seal|gap|crack|entry point|access point/i, 'seal'],
  [/waste|garbage|trash|\bbins?\b/i, 'waste'],
  [/food|stor(e|age)|pantry/i, 'food'],
  [/landscap|garden|outdoor|\byard/i, 'garden'],
  [/clean|declutter|hygien|sanit/i, 'clean'],
  [/restaurant|commercial|office|hotel|warehouse|business|kitchen/i, 'commercial'],
  [/spray|fumigat|treatment|general pest|pest control|extermin|eliminat/i, 'spray'],
  [/home|villa|residential|apartment|house/i, 'home'],
];

const hash = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
};

/** Pick a relevant photo for a card; varies per page so neighbouring area pages don't all look identical */
function cardPhoto(h: string, x: string, seed: string, used: Set<string>) {
  const job = CLEANING_CARD.find(([re]) => re.test(h));
  if (job) return { f: `/assets/cleaning/${job[1]}-hero.webp`, alt: h };
  const topic =
    CARD_TOPICS.find(([re]) => re.test(h))?.[1] ?? CARD_TOPICS.find(([re]) => re.test(x))?.[1] ?? 'spray';
  const pool = CARD_IMAGES[topic] || CARD_IMAGES.spray;
  let k = hash(seed + topic) % pool.length;
  for (let n = 0; n < pool.length && used.has(pool[k].f); n++) k = (k + 1) % pool.length;
  used.add(pool[k].f);
  return pool[k];
}

/** Render the body blocks (everything after the hero) */
function renderBody(input: Block[], seed = ''): string {
  const usedPhotos = new Set<string>();
  let statsShown = false;
  const blocks = input.filter((b) => !(b.t === 'h' && JUNK_HEADING.test(b.x.trim())));
  const out: string[] = [];
  let i = 0;
  while (i < blocks.length) {
    const b = blocks[i];
    const next = blocks[i + 1];

    if (b.t === 'raw') {
      out.push(b.html);
      i++;
      continue;
    }

    // eyebrow label (e.g. "Services", "FAQ's") directly before a real heading
    if (isEyebrow(b, next)) {
      out.push(
        `<p class="mt-14 first:mt-0 mb-3 inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F2F7EC] border border-[#DDEBCB] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2E7D32]"><span class="w-1.5 h-1.5 rounded-full bg-[#9BD43A]"></span>${esc((b as { x: string }).x)}</p>`
      );
      i++;
      continue;
    }

    // card runs (optionally each preceded by its icon image)
    if (b.t === 'card' || (b.t === 'img' && next?.t === 'card')) {
      const cards: { h: string; x: string; href?: string; alt?: string }[] = [];
      const phones: Block[] = [];
      while (i < blocks.length) {
        const c = blocks[i];
        const n = blocks[i + 1];
        if (c.t === 'img' && n?.t === 'card') {
          if (isPhoneCard(n)) phones.push(n);
          else cards.push({ h: n.h, x: n.x, href: n.href, alt: (c as { alt?: string }).alt });
          i += 2;
        } else if (c.t === 'card') {
          if (isPhoneCard(c)) phones.push(c);
          else cards.push({ h: c.h, x: c.x, href: c.href });
          i++;
        } else break;
      }
      // name-only linked boxes ("Other services") -> compact photo tiles
      const tiles = cards.length > 2 && cards.every((c) => c.href && !c.x);
      if (tiles) {
        out.push(
          `<ul class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 my-8">${cards
            .map((c) => {
              const ph = cardPhoto(c.h, '', seed, usedPhotos);
              return `<li><a href="${esc(c.href!)}" class="group block rounded-xl overflow-hidden border border-[#E3EAE4] bg-white hover:border-[#9BD43A] transition-colors"><span class="block relative aspect-[4/3] overflow-hidden bg-[#EEF2EE]"><img src="${esc(ph.f.replace('.webp', '-480.webp'))}" alt="${esc(c.h)}" width="480" height="300" loading="lazy" decoding="async" class="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"></span><div class="flex items-center justify-between gap-2 px-3.5 py-2.5"><h3 class="font-display font-semibold text-[14.5px] text-[#0B3B2B] group-hover:text-[#2E7D32]">${esc(c.h)}</h3><span aria-hidden="true" class="text-[#9BD43A]">&rarr;</span></div></a></li>`;
            })
            .join('')}</ul>`
        );
      } else if (cards.length) {
        const cols = cards.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : cards.length % 3 === 0 || cards.length > 4 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2';
        out.push(
          `<div class="grid grid-cols-1 ${cols} gap-5 sm:gap-6 my-10">${cards
            .map((c) => {
              const ph = cardPhoto(c.h, c.x, seed, usedPhotos);
              // old content often repeats the title at the start of the text
              const rest = c.h && c.x.toLowerCase().startsWith(c.h.toLowerCase()) ? c.x.slice(c.h.length).replace(/^[\s:.\-–—]+/, '') : '';
              const x = rest && /^[A-Z]/.test(rest) ? rest : c.x;
              const tag = c.href ? 'a' : 'div';
              const more = c.href ? `<span class="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#2E7D32]">Read more <span aria-hidden="true">&rarr;</span></span>` : '';
              return `<${tag}${c.href ? ` href="${esc(c.href)}"` : ''} class="group flex flex-col rounded-2xl border border-[#E3EAE4] bg-white overflow-hidden shadow-[0_1px_0_rgba(11,59,43,0.04)] hover:shadow-[0_14px_34px_-18px_rgba(11,59,43,0.35)] hover:border-[#CFE3B8] transition-[box-shadow,border-color] duration-300"><div class="relative aspect-[16/9] sm:aspect-[16/10] overflow-hidden bg-[#EEF2EE]"><img src="${esc(ph.f)}" srcset="${esc(ph.f.replace('.webp', '-480.webp'))} 480w, ${esc(ph.f.replace('.webp', '-800.webp'))} 800w, ${esc(ph.f)} 1280w" sizes="(min-width:1024px) 360px, (min-width:640px) 45vw, 92vw" alt="${esc(c.alt && /[a-z]{3}/i.test(c.alt) ? c.alt : c.h || ph.alt)}" width="800" height="500" loading="lazy" decoding="async" class="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"><span class="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/25 to-transparent"></span></div><div class="flex-1 p-5 sm:p-6">${
                c.h ? `<h3 class="font-display font-semibold text-[18px] leading-snug text-[#0B3B2B] mb-2">${esc(c.h)}</h3>` : ''
              }${x ? `<p class="text-[14.5px] leading-relaxed text-[#4E5D55]">${esc(x)}</p>` : ''}${more}</div></${tag}>`;
            })
            .join('')}</div>`
        );
      }
      if (phones.length) out.push(callStrip());
      continue;
    }

    // galleries: 2+ consecutive standalone images
    if (b.t === 'img') {
      const imgs: { src: string; alt: string }[] = [];
      while (i < blocks.length && blocks[i].t === 'img' && blocks[i + 1]?.t !== 'card') {
        const im = blocks[i] as { src: string; alt: string };
        imgs.push(im);
        i++;
      }
      if (imgs.length === 1) {
        out.push(
          `<figure class="my-8${/\/aj\/(2023-|2025-04-|2025-11-frame-50)/.test(imgs[0].src) ? ' max-w-[740px] mx-auto' : ''}"><img src="${esc(imgs[0].src)}" alt="${esc(imgs[0].alt)}" loading="lazy" decoding="async" class="w-full max-h-[460px] object-cover rounded-2xl bg-[#EEF2EE]"></figure>`
        );
      } else if (imgs.length > 1) {
        const shown = imgs;
        out.push(
          `<div class="flex sm:grid sm:grid-flow-col sm:auto-cols-fr gap-3 sm:gap-4 my-8 overflow-x-auto sm:overflow-visible snap-x snap-mandatory scroll-px-5 sm:scroll-px-0 no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0">${shown
            .map(
              (im) =>
                `<img src="${esc(im.src)}" alt="${esc(im.alt)}" loading="lazy" decoding="async" class="w-[44%] shrink-0 snap-start sm:w-full aspect-[4/3] object-cover rounded-xl bg-[#EEF2EE]">`
            )
            .join('')}</div>`
        );
      }
      continue;
    }

    // run of counters / progress bars -> stats band
    if (b.t === 'stat') {
      // old pages carried theme demo counters; show the real company figures instead (once per page)
      while (i < blocks.length && blocks[i].t === 'stat') i++;
      if (statsShown) continue;
      statsShown = true;
      const stats = SITE_STATS;
      out.push(
        `<div class="my-10 grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-2xl bg-[#DCE6DD] border border-[#DCE6DD]">${stats
          .map(
            (st) =>
              `<${st.href ? `a${statLinkAttrs(st.href)}` : 'div'} class="block bg-white px-5 py-6 sm:py-7 text-center${st.href ? ' hover:bg-[#F4F9EC] transition-colors' : ''}"><p class="font-display font-bold text-[clamp(1.8rem,4vw,2.5rem)] leading-none text-[#0B3B2B] tabular-nums">${esc(st.n)}</p><p class="mt-2 text-[13px] sm:text-[14px] text-[#4E5D55]${st.href ? ' underline decoration-dotted underline-offset-4' : ''}">${esc(st.l)}</p></${st.href ? 'a' : 'div'}>`
          )
          .join('')}</div>`
      );
      continue;
    }

    switch (b.t) {
      case 'quote':
        out.push(
          `<figure class="my-10 relative rounded-2xl bg-[#0B3B2B] text-white px-6 sm:px-10 py-8 sm:py-10 overflow-hidden"><span aria-hidden="true" class="absolute -top-4 left-5 font-display text-[120px] leading-none text-[#B4F042]/25">&ldquo;</span><blockquote class="relative text-[16px] sm:text-[18px] leading-relaxed text-white/90">${esc(b.x)}</blockquote>${
            b.n || b.r
              ? `<figcaption class="relative mt-5 flex items-center gap-3 text-sm"><span class="w-8 h-px bg-[#B4F042]"></span><span class="font-semibold text-white">${esc(b.n || '')}</span>${b.r ? `<span class="text-white/60">${esc(b.r)}</span>` : ''}</figcaption>`
              : ''
          }</figure>`
        );
        break;
      case 'h': {
        // old theme titles that have nothing of their own under them
        if (/^(pest control services|other services)$/i.test(b.x.trim()) && (!next || next.t === 'quote' || next.t === 'raw' || next.t === 'h')) break;
        // a label or heading right above belongs to this one: keep them close together
        const close = blocks[i - 1]?.t === 'h';
        const lvl = Math.min(Math.max(b.l, 2), 4); // page keeps a single H1 (in the hero)
        const cls =
          lvl === 2
            ? 'font-display font-semibold text-[clamp(1.5rem,3.2vw,2.1rem)] leading-[1.2] tracking-tight text-[#0B3B2B] ' + (close ? 'mt-3' : 'mt-12') + ' mb-4 first:mt-0 text-balance'
            : lvl === 3
              ? 'font-display font-semibold text-[19px] sm:text-[21px] leading-snug text-[#0B3B2B] mt-9 mb-3'
              : 'font-display font-semibold text-[17px] text-[#0B3B2B] mt-7 mb-2';
        out.push(`<h${lvl} class="${cls}">${esc(b.x)}</h${lvl}>`);
        break;
      }
      case 'p':
        out.push(
          `<p class="text-[15.5px] sm:text-[16px] leading-[1.8] text-[#3F4E46] mb-4 [&_a]:text-[#2E7D32] [&_a]:font-medium [&_a]:underline [&_a]:underline-offset-2 [&_strong]:text-[#14201A]">${safeInline(b.x)}</p>`
        );
        break;
      case 'ul':
        out.push(
          `<ul class="my-5 space-y-2.5">${b.items
            .map(
              (it) =>
                `<li class="flex items-start gap-2.5 text-[15px] leading-relaxed text-[#3F4E46] [&_a]:text-[#2E7D32] [&_a]:underline [&_strong]:text-[#14201A]">${CHECK}<span>${safeInline(it)}</span></li>`
            )
            .join('')}</ul>`
        );
        break;
      case 'faq':
        out.push(
          `<div class="my-8 divide-y divide-[#E3EAE4] rounded-2xl border border-[#E3EAE4] bg-white overflow-hidden">${b.items
            .map(
              (f, k) =>
                `<details class="group"${k === 0 ? ' open' : ''}><summary class="flex items-center justify-between gap-4 cursor-pointer list-none px-5 sm:px-6 py-4 font-display font-semibold text-[15.5px] text-[#0B3B2B] hover:bg-[#F7FAF6] [&::-webkit-details-marker]:hidden">${esc(
                  f.q
                )}<span class="w-7 h-7 rounded-full bg-[#F0F5EC] text-[#2E7D32] flex items-center justify-center shrink-0 transition-transform group-open:rotate-45 text-lg leading-none">+</span></summary><p class="px-5 sm:px-6 pb-5 text-[14.5px] leading-relaxed text-[#4E5D55] whitespace-pre-line">${esc(
                  f.a
                )}</p></details>`
            )
            .join('')}</div>`
        );
        break;
      case 'table':
        out.push(
          `<div class="my-8 overflow-x-auto rounded-2xl border border-[#E3EAE4]"><table class="w-full text-left text-[14px]">${b.rows
            .map(
              (r, k) =>
                `<tr class="${k === 0 ? 'bg-[#0B3B2B] text-white font-semibold' : 'odd:bg-white even:bg-[#F7FAF6] text-[#3F4E46]'}">${r
                  .map((c) => `<td class="px-4 py-3 border-b border-[#E3EAE4]">${esc(c)}</td>`)
                  .join('')}</tr>`
            )
            .join('')}</table></div>`
        );
        break;
    }
    i++;
  }
  return out.join('');
}

/** Expertise + process + pricing guide for pest pages (replaces the "other services" link blocks) */
function pestGuideHtml(path: string, part: 'top' | 'bottom' | 'all' = 'all') {
  const g = PEST_GUIDES[path];
  if (!g) return '';
  const price = STARTING_PRICES[path];
  const noun = g.noun;
  const priceLead = price
    ? `${esc(g.name)} in Dubai starts from <strong class="text-[#0B3B2B]">AED ${price}</strong>. This is our minimum starting quote; the final price depends on ${esc(g.priceFactors)}.`
    : `Every ${esc(noun)} job in Dubai gets a minimum starting quote over the phone and a final, fixed price after a free site inspection. The final price depends on ${esc(g.priceFactors)}.`;
  const steps = g.process
    .map(
      (s, i) =>
        `<li class="relative flex gap-4 sm:gap-5 rounded-2xl bg-white border border-[#E3EAE4] p-5 sm:p-6"><span aria-hidden="true" class="shrink-0 w-10 h-10 rounded-full bg-[#0B3B2B] text-[#B4F042] font-display font-semibold flex items-center justify-center tabular-nums">${i + 1}</span><div><h3 class="font-display font-semibold text-[17px] sm:text-[18px] text-[#0B3B2B] mb-1.5">${esc(s.step)}</h3><p class="text-[14.5px] sm:text-[15px] leading-relaxed text-[#4E5D55]">${esc(s.text)}</p></div></li>`
    )
    .join('');
  const top = `<section class="mt-16" aria-labelledby="why-experts"><h2 id="why-experts" class="font-display font-semibold text-[24px] sm:text-[30px] leading-tight text-[#0B3B2B] mb-5 text-balance">Why Dubai Trusts Our ${esc(g.name)} Experts</h2><div class="space-y-4 text-[15px] sm:text-[16px] leading-[1.75] text-[#3F4D46]">${g.expertise
    .map((x) => `<p>${esc(x)}</p>`)
    .join('')}</div></section>
${jobVideosHtml(path, g.name)}
<section class="mt-16" aria-labelledby="our-process"><h2 id="our-process" class="font-display font-semibold text-[24px] sm:text-[30px] leading-tight text-[#0B3B2B] mb-5 text-balance">Our ${esc(g.name)} Process, Step by Step</h2><ol class="grid grid-cols-1 md:grid-cols-2 gap-4">${steps}</ol></section>`;
  const bottom = `${jobPhotosHtml(path)}
<section class="mt-16" aria-labelledby="pricing"><h2 id="pricing" class="font-display font-semibold text-[24px] sm:text-[30px] leading-tight text-[#0B3B2B] mb-5 text-balance">How Much Does ${esc(g.name)} Cost in Dubai?</h2><div class="rounded-2xl bg-white border border-[#D8EEAA] p-6 sm:p-8 space-y-4 text-[15px] sm:text-[16px] leading-[1.75] text-[#3F4D46]"><p>${priceLead}</p><p>${esc(g.priceNote)} You approve the written quote before any work begins, there are no hidden fees, and easy, flexible payment plans are available.</p><p class="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-1">${waBtn(g.name, 'Get your quote on WhatsApp')}<button type="button" data-quote="${esc(g.name)}" class="inline-flex items-center justify-center min-h-[48px] px-6 rounded-full border border-[#0B3B2B]/25 text-[#0B3B2B] text-sm font-semibold hover:bg-[#0B3B2B]/5 cursor-pointer">Book a Free Inspection</button></p></div></section>`;
  return part === 'top' ? top : part === 'bottom' ? bottom : top + '\n' + bottom;
}

/** Office location on Google Maps (city hub pages that have a real office) */
const OFFICE_FOR_PATH: Record<string, Office> = { '/pest-control-sharjah/': OFFICES.sharjah };
function officeMapHtml(path: string) {
  const o = OFFICE_FOR_PATH[path];
  if (!o) return '';
  return `<section class="mt-16" aria-labelledby="office-map"><div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch"><div class="lg:col-span-5"><h2 id="office-map" class="font-display font-semibold text-[24px] sm:text-[30px] leading-tight text-[#0B3B2B] mb-4 text-balance">Pest Control Company Near Me in ${esc(o.city)}</h2><p class="text-[15px] sm:text-[16px] leading-[1.75] text-[#3F4D46] mb-5">Our ${esc(o.city)} office is in ${esc(o.area)}, so our technicians reach homes and businesses across ${esc(o.city)} quickly, often on the same day you call. Visit us, call for a free site inspection, or get directions below.</p><p class="text-[15px] text-[#14201A] mb-1"><strong class="font-semibold">${esc(o.name)}</strong></p><p class="text-[14.5px] text-[#4E5D55] mb-1">${esc(o.area)}</p><p class="text-[14.5px] text-[#4E5D55] mb-6">Phone: <a href="tel:${o.tel}" class="font-semibold text-[#0B3B2B] hover:text-[#2E7D32]">${o.phone}</a> or <a href="tel:${PHONE_TEL}" class="font-semibold text-[#0B3B2B] hover:text-[#2E7D32]">${PHONE_DISPLAY}</a> · Available 24/7</p><p class="flex flex-col sm:flex-row sm:flex-wrap gap-3"><a href="${esc(o.directions)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center min-h-[48px] px-6 rounded-full bg-[#0B3B2B] hover:bg-[#0F4A36] text-white text-sm font-semibold">Get Directions</a><button type="button" data-quote="Pest Control ${esc(o.city)}" class="inline-flex items-center justify-center min-h-[48px] px-6 rounded-full bg-[#B4F042] hover:bg-[#A3E130] text-[#07251B] text-sm font-bold cursor-pointer">Book Free Inspection</button>${waBtn(`Pest control in ${o.city}`)}</p></div><div class="lg:col-span-7 min-h-[340px] sm:min-h-[400px] rounded-3xl overflow-hidden border border-[#E2E8E2] bg-[#E9EEE9]"><iframe title="${esc(o.name)} on Google Maps" src="${esc(mapEmbedUrl(o))}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen class="w-full h-full min-h-[340px] sm:min-h-[400px] border-0 block"></iframe></div></div></section>`;
}

/** Contact page: every phone number, email and both office addresses */
function contactDetailsHtml() {
  const link = 'font-semibold text-[#0B3B2B] hover:text-[#2E7D32] tabular-nums';
  const card = (h: string, rows: string) =>
    `<div class="rounded-2xl border border-[#E3EAE4] bg-white p-5 sm:p-7"><h3 class="font-display font-semibold text-[19px] text-[#0B3B2B] mb-3">${h}</h3><div class="space-y-2 text-[15px] leading-relaxed text-[#4E5D55]">${rows}</div></div>`;
  const offices = Object.values(OFFICES).map((o) =>
    card(
      `${esc(o.city)} Office`,
      `<p>${esc(o.area)}</p><p>Phone: <a href="tel:${o.tel}" class="${link}">${o.phone}</a></p><p><a href="${esc(o.directions)}" target="_blank" rel="noopener noreferrer" class="${link} underline underline-offset-4">Get directions</a></p>`
    )
  );
  const mobile = card(
    'Mobile &amp; WhatsApp',
    `<p>Phone: <a href="tel:${PHONE_TEL}" class="${link}">${PHONE_DISPLAY}</a></p><p><a href="https://wa.me/${PHONE_TEL.slice(1)}" target="_blank" rel="noopener noreferrer" class="${link} underline underline-offset-4">Chat on WhatsApp</a></p><p><a href="mailto:info@aljazeerahpestcontrol.ae" class="${link} text-[14px] [overflow-wrap:anywhere]">info@aljazeerahpestcontrol.ae</a></p>`
  );
  return `<div class="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 my-8">${offices.join('')}${mobile}</div>`;
}

/** 404 page body (prerendered into 404.html and used in-app for unknown paths) */
export function notFoundHtml() {
  const links: [string, string][] = [
    ['/', 'Home'],
    ['/pest-control/', 'Pest Control Services'],
    ['/cleaning/', 'Cleaning Services'],
    ['/blog/', 'Blog'],
    ['/about/', 'About Us'],
    ['/contact/', 'Contact Us'],
  ];
  return `<section class="min-h-[80svh] bg-[#04281A] pt-28 pb-20 px-5 flex flex-col items-center justify-center text-center"><p class="text-[#B4F042] text-sm font-semibold tracking-[0.14em] uppercase mb-3">Error 404</p><h1 class="font-display font-bold text-white text-4xl sm:text-5xl mb-4 text-balance">This page could not be found</h1><p class="text-white/75 max-w-md mb-8">The page may have moved or no longer exists. Pick a page below, or call us and we will help you straight away.</p><div class="flex flex-col sm:flex-row gap-3 mb-10"><a href="/" class="inline-flex items-center justify-center min-h-[48px] px-6 rounded-full bg-[#B4F042] text-[#07251B] font-semibold text-sm">Back to Home</a><a href="tel:${PHONE_TEL}" class="inline-flex items-center justify-center min-h-[48px] px-6 rounded-full border border-white/30 text-white font-semibold text-sm">Call ${PHONE_DISPLAY}</a>${waBtn()}</div><nav aria-label="Popular pages" class="grid grid-cols-2 sm:grid-cols-3 gap-2.5 w-full max-w-xl">${links
    .map(([h, l]) => `<a href="${h}" class="flex items-center justify-center min-h-[44px] px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-medium">${l}</a>`)
    .join('')}</nav></section>`;
}

/** Real job videos (click to play, nothing downloads until then) */
/** Video = lazy poster + play button; the real <video> is swapped in on tap (ContentPage), so nothing loads up front */
const PLAY_ICON = '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.52.85l10.4-6.5a1 1 0 0 0 0-1.7L9.52 4.65A1 1 0 0 0 8 5.5Z"/></svg>';
function videoFacade(v: { src: string; poster: string; title: string }) {
  return `<button type="button" data-play-video="${esc(v.src)}" aria-label="Play video: ${esc(v.title)}" class="group relative block w-full aspect-[4/5] bg-[#0B2A1E] overflow-hidden cursor-pointer"><img src="${esc(v.poster)}" alt="" width="400" height="500" loading="lazy" decoding="async" class="absolute inset-0 w-full h-full object-cover"><span class="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/25 transition-colors"><span class="w-14 h-14 rounded-full bg-[#B4F042] text-[#07251B] flex items-center justify-center pl-0.5 shadow-lg">${PLAY_ICON}</span></span></button>`;
}

function jobVideosHtml(path: string, name: string) {
  const vids = PAGE_VIDEOS[path];
  if (!vids?.length) return '';
  return `<section class="mt-16" aria-labelledby="job-videos"><h2 id="job-videos" class="font-display font-semibold text-[24px] sm:text-[30px] leading-tight text-[#0B3B2B] mb-3 text-balance">Watch Our Technicians at Work in Dubai</h2><p class="text-[15px] sm:text-[16px] leading-[1.75] text-[#3F4D46] mb-6">Real videos filmed by our own team on recent jobs across Dubai: the same protective equipment, approved products and care you get when you book ${esc(name.toLowerCase())} with Al Jazeerah.</p><ul class="flex sm:grid sm:grid-cols-3 gap-4 overflow-x-auto sm:overflow-visible snap-x snap-mandatory scroll-px-5 no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0 pb-2 sm:pb-0">${vids
    .map(
      (v) =>
        `<li class="snap-start shrink-0 w-[78%] sm:w-auto rounded-2xl overflow-hidden bg-white border border-[#E3EAE4] shadow-[0_14px_30px_-22px_rgba(11,59,43,0.5)]">${videoFacade(v)}<div class="px-4 py-3"><h3 class="font-display font-semibold text-[15.5px] text-[#0B3B2B]">${esc(v.title)}</h3><p class="text-[13px] leading-snug text-[#5A6A62] mt-1">${esc(v.caption)}</p></div></li>`
    )
    .join('')}</ul><p class="sm:hidden mt-2 text-xs text-[#5A6A62] text-center" aria-hidden="true">Swipe for more videos →</p><p class="mt-6 flex flex-col sm:flex-row sm:flex-wrap gap-3">${waBtn(name)}<button type="button" data-quote="${esc(name)}" class="inline-flex items-center justify-center min-h-[48px] px-6 rounded-full border border-[#0B3B2B]/25 text-[#0B3B2B] text-sm font-semibold hover:bg-[#0B3B2B]/5 cursor-pointer">Book a Free Inspection</button></p></section>`;
}

function jobPhotosHtml(path: string) {
  const photos = PAGE_PHOTOS[path];
  if (!photos?.length) return '';
  return `<section class="mt-16" aria-labelledby="job-photos"><h2 id="job-photos" class="font-display font-semibold text-[24px] sm:text-[30px] leading-tight text-[#0B3B2B] mb-5">Photos from Recent Jobs</h2><ul class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">${photos
    .map(
      (ph) =>
        `<li><figure class="rounded-2xl overflow-hidden bg-white border border-[#E3EAE4]"><img src="${esc(ph.small)}" srcset="${esc(ph.small)} 450w, ${esc(ph.src)} 900w" sizes="(min-width:1024px) 280px, 50vw" alt="${esc(ph.alt)} – ${esc(PEST_GUIDES[path]?.name || 'pest control')} in Dubai" width="450" height="600" loading="lazy" decoding="async" class="block w-full aspect-[3/4] object-cover"><figcaption class="px-3 py-2.5 text-[12.5px] leading-snug text-[#4E5D55]">${esc(ph.alt)}</figcaption></figure></li>`
    )
    .join('')}</ul></section>`;
}

/**
 * Pest pages: the first text-only sections (heading + paragraphs/lists) become two columns,
 * text on one side and a real job photo on the other (alternating sides).
 */
function withSidePhotos(blocks: Block[], path: string): string {
  const photos = PAGE_SIDE_PHOTOS[path];
  if (!photos?.length) return renderBody(blocks, path);
  const isH2 = (b: Block) => b.t === 'h' && b.l <= 2;
  const out: string[] = [];
  let pending: Block[] = [];
  let used = 0;
  let i = 0;
  const flush = () => {
    if (pending.length) out.push(renderBody(pending, path));
    pending = [];
  };
  let guideDone = false;
  let sections = 0;
  const guideTop = () => {
    if (guideDone) return;
    flush();
    out.push(pestGuideHtml(path, 'top'));
    guideDone = true;
  };
  while (i < blocks.length) {
    const b = blocks[i];
    if (b.t === 'h' && isH2(b)) {
      let e = i + 1;
      while (e < blocks.length && !isH2(blocks[e])) e++;
      const rest = blocks.slice(i + 1, e);
      const textOnly =
        rest.length > 0 && rest.every((x) => x.t === 'p' || x.t === 'ul') && !/^(faqs?|other services)$/i.test(b.x.trim());
      // expertise + process come right after the opening text sections, before accordions/tips/FAQs
      if (sections > 0 && (!textOnly || sections >= 2)) guideTop();
      sections++;
      if (textOnly && used < photos.length) {
        flush();
        const ph = photos[used];
        const flip = used % 2 === 1;
        out.push(
          `<div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center my-10 lg:my-14"><div class="lg:col-span-7 ${flip ? 'lg:order-2' : ''} [&>*:first-child]:mt-0">${renderBody(blocks.slice(i, e), path)}</div><figure class="lg:col-span-5 ${flip ? 'lg:order-1' : ''} m-0"><img src="${esc(ph.photo.src)}" srcset="${esc(ph.photo.small)} 450w, ${esc(ph.photo.src)} 900w" sizes="(min-width:1024px) 700px, 100vw" alt="${esc(ph.alt)}" width="675" height="900" loading="lazy" decoding="async" class="block w-full aspect-[4/3] lg:aspect-[4/5] max-h-[560px] object-cover rounded-3xl shadow-[0_24px_50px_-30px_rgba(11,59,43,0.55)]"><figcaption class="mt-3 text-[13px] leading-snug text-[#5A6A62] flex gap-2"><span aria-hidden="true" class="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#9BD43A] shrink-0"></span>${esc(ph.caption)}</figcaption></figure></div>`
        );
        used++;
        i = e;
        continue;
      }
    }
    pending.push(b);
    i++;
  }
  flush();
  if (!guideDone) out.push(pestGuideHtml(path, 'top'));
  return out.join('');
}

function callStrip(city = 'Dubai') {
  return `<div class="my-10 rounded-2xl bg-[#0B3B2B] px-6 sm:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"><div><p class="text-[#B4F042] text-xs font-semibold uppercase tracking-[0.14em] mb-1">WhatsApp us 24/7</p><p class="font-display text-white text-xl sm:text-2xl font-semibold">Free site inspection across ${esc(city)}</p></div><div class="flex flex-wrap gap-3">${waBtn(`Free site inspection in ${city}`, 'WhatsApp Us Now')}<button type="button" data-quote class="inline-flex items-center justify-center min-h-[48px] px-6 rounded-full border border-white/30 text-white text-sm font-semibold hover:bg-white/10 cursor-pointer whitespace-nowrap">Book Free Inspection</button></div></div>`;
}

/** Lighter WhatsApp strip placed inside the article */
function inlineContact(topic: string) {
  return `<div class="my-10 rounded-2xl border border-[#CFE3B8] bg-[#F1F8E8] px-5 sm:px-7 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"><p class="font-display font-semibold text-[17px] sm:text-[19px] leading-snug text-[#0B3B2B]">Need help now? Message our team on WhatsApp, 24/7.</p><div class="flex flex-wrap gap-3">${waBtn(topic, 'WhatsApp Us Now')}</div></div>`;
}
const NO_INLINE_CONTACT = new Set(['/contact/', '/thank-you/', '/privacy-policy/', '/terms-and-conditions/', '/gallery/']);
/** put the strip before the heading nearest the middle of the article (never between a small label and its heading) */
function addInlineContact(blocks: Block[], topic: string) {
  const mid = blocks.length / 2;
  let at = -1;
  blocks.forEach((b, i) => {
    if (i < 3 || b.t !== 'h' || b.l > 2 || blocks[i - 1].t === 'h') return;
    if (at < 0 || Math.abs(i - mid) < Math.abs(at - mid)) at = i;
  });
  if (at < 0) return false;
  blocks.splice(at, 0, { t: 'raw', html: inlineContact(topic) });
  return true;
}

function linkGrid(title: string, links: [string, string][]) {
  if (!links.length) return '';
  const VISIBLE = 20;
  // two pages for one area: give the second link its own wording
  const seen = new Set<string>();
  links = links.map(([href, label]) => {
    const l = seen.has(label) ? label.replace(/^Pest Control /, 'Pest Control in ') : label;
    seen.add(l);
    return [href, l];
  });
  const item = ([href, label]: [string, string]) =>
    `<li><a href="${esc(href)}" class="flex h-full items-center justify-between gap-2 rounded-xl border border-[#E3EAE4] bg-white px-3 sm:px-4 py-2.5 sm:py-3 text-[13px] sm:text-[13.5px] leading-snug font-medium text-[#14201A] hover:border-[#9BD43A] hover:text-[#2E7D32] transition-colors"><span class="min-w-0 break-words">${esc(label)}</span><span aria-hidden="true" class="text-[#9BD43A]">&rarr;</span></a></li>`;
  const grid = 'grid grid-cols-2 lg:grid-cols-3 gap-2.5';
  const first = links.slice(0, VISIBLE).map(item).join('');
  const rest = links.slice(VISIBLE);
  const more = rest.length
    ? `<details class="group mt-2.5"><summary class="list-none [&::-webkit-details-marker]:hidden cursor-pointer select-none inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full border border-[#0B3B2B]/20 bg-white text-sm font-semibold text-[#0B3B2B] hover:border-[#9BD43A] group-open:hidden">Show all ${links.length} areas <span aria-hidden="true">&darr;</span></summary><ul class="${grid}">${rest.map(item).join('')}</ul></details>`
    : '';
  return `<section class="mt-16"><h2 class="font-display font-semibold text-[22px] sm:text-[26px] text-[#0B3B2B] mb-5">${esc(title)}</h2><ul class="${grid}">${first}</ul>${more}</section>`;
}

/** Links shown under a page: services + nearby areas / related posts */
export function relatedLinks(data: ContentData, manifest: ManifestEntry[]) {
  const me = manifest.find((m) => m.p === data.path);
  const html: string[] = [];
  // emirates without a city page of their own have only a few areas, so they are linked together
  const hubCities = new Set(['Dubai', ...manifest.filter((m) => m.hub).map((m) => m.c)]);
  const groupOf = (m: ManifestEntry) => (hubCities.has(m.c) ? m.c : 'the UAE');
  if (data.kind === 'location' && me) {
    const same = manifest
      .filter((m) => m.k === 'location' && groupOf(m) === groupOf(me) && m.p !== me.p && !m.hub)
      .sort((a, b) => (a.a || '').localeCompare(b.a || ''));
    const hub = manifest.find((m) => m.hub && m.c === me.c && m.p !== me.p);
    if (me.hub) {
      // city hub: list every area in the city
      const areas = same
        .map((m) => [m.p, `Pest Control ${m.a || m.h}`] as [string, string])
        .sort((a, b) => a[1].localeCompare(b[1]));
      html.push(linkGrid(`Pest Control Areas We Serve in ${me.c} (${areas.length})`, areas));
      const otherHubs = manifest
        .filter((m) => m.hub && m.p !== me.p)
        .map((m) => [m.p, `Pest Control ${m.c}`] as [string, string]);
      html.push(linkGrid('Other emirates we cover', [['/', 'Pest Control Dubai'], ...otherHubs]));
    } else {
      // the neighbours in the A-Z list, going round at the ends, so every area page is linked from about 11 others
      const idx = same.findIndex((m) => (m.a || '').localeCompare(me.a || '') > 0);
      const start = (idx < 0 ? same.length : idx) - 5;
      const near = Array.from({ length: Math.min(11, same.length) }, (_, n) => same[(start + n + 5 * same.length) % same.length]).map((m) => [m.p, `Pest Control ${m.a}`] as [string, string]);
      if (hub) near.unshift([hub.p, `Pest Control ${hub.c}`]);
      else if (me.c === 'Dubai') near.unshift(['/', 'Pest Control Dubai']);
      html.push(linkGrid(`More areas we cover in ${groupOf(me)}`, near));
    }
  }
  if (data.kind === 'post') {
    const others = manifest.filter((m) => m.k === 'post' && m.p !== data.path && m.p !== '/blog/');
    const i = others.findIndex((m) => (m.dt || '') < (me?.dt || ''));
    const pick = others.slice(Math.max(0, i), Math.max(0, i) + 6).map((m) => [m.p, m.h || m.t] as [string, string]);
    html.push(linkGrid('More from our blog', pick));
  }
  if (data.kind === 'service' && isCleaningPath(data.path)) {
    html.push(linkGrid('More cleaning services', CLEANING_LINKS.filter(([h]) => h !== data.path)));
  } else if (!PEST_GUIDES[data.path] && !me?.hub) {
    // city hubs already show the pest cards with images
    html.push(linkGrid('Our pest control services', SERVICE_LINKS.filter(([h]) => h !== data.path)));
  }
  if (data.kind === 'service') {
    // Dubai focus: link the Dubai communities, not the other emirates
    const dubai = manifest
      .filter((m) => !m.hub && m.c === 'Dubai' && m.a)
      .slice(0, 11)
      .map((m) => [m.p, `Pest Control ${m.a}`] as [string, string]);
    html.push(linkGrid('Areas we serve in Dubai', [['/', 'Pest Control Dubai'], ...dubai]));
  }
  return html.join('');
}

function blogListing(entries: ManifestEntry[]) {
  return `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">${entries
    .map(
      (m) =>
        `<a href="${esc(m.p)}" class="group flex flex-col rounded-2xl border border-[#E3EAE4] bg-white overflow-hidden hover:border-[#9BD43A] transition-colors">${
          m.img
            ? `<img src="${esc(m.img)}" alt="" loading="lazy" decoding="async" class="w-full aspect-[16/9] object-cover bg-[#EEF2EE]">`
            : '<div class="w-full aspect-[16/9] bg-[#0B3B2B]"></div>'
        }<div class="p-5 flex-1 flex flex-col">${
          m.dt ? `<p class="text-[11.5px] text-[#6B7A72] mb-1.5 ">${esc(niceDate(m.dt))}</p>` : ''
        }<h2 class="font-display font-semibold text-[16.5px] leading-snug text-[#0B3B2B] group-hover:text-[#2E7D32] mb-2">${esc(
          m.h || m.t
        )}</h2><p class="text-[13.5px] leading-relaxed text-[#4E5D55] line-clamp-3">${esc(m.d)}</p></div></a>`
    )
    .join('')}</div>`;
}

/**
 * Font size that keeps a heading on 2 lines at the hero's text width (1120px max, viewport minus padding below that).
 * Outfit bold averages ~0.54em per character; never below a readable size on phones.
 */
export function twoLineSize(text: string) {
  const n = Math.max(text.length, 12);
  return `calc((min(100vw, 1200px) - 80px) * ${(2 / (n * 0.56)).toFixed(4)})`;
}

function serviceHero(data: ContentData, h1: string, intro: string) {
  const src = data.banner || data.hero || '/assets/hero-technicians.webp';
  const cleaning = isCleaningPath(data.path);
  const hub: [string, string] = cleaning ? ['Cleaning', '/cleaning/'] : ['Pest Control', '/pest-control/'];
  const isHub = data.path === hub[1];
  const srcset = src.endsWith('.webp')
    ? ` srcset="${esc(src.replace('.webp', '-480.webp'))} 480w, ${esc(src.replace('.webp', '-800.webp'))} 800w, ${esc(src.replace('.webp', '-1280.webp'))} 1280w, ${esc(src)} ${heroFullWidth(src)}w" sizes="${HERO_SIZES}"`
    : '';
  return `<section class="relative w-full overflow-hidden bg-[#04281A] pt-16 lg:pt-24">
<img src="${esc(src)}"${srcset} alt="" width="1920" height="1080" fetchpriority="high" decoding="async" class="absolute inset-0 w-full h-full object-cover select-none pointer-events-none">
<div aria-hidden="true" class="absolute inset-0 bg-gradient-to-t from-[#031F14]/90 via-[#04281A]/55 to-[#04281A]/45"></div>
<div aria-hidden="true" class="absolute inset-0 bg-[#04281A]/45 md:bg-transparent md:bg-gradient-to-r md:from-[#031F14]/75 md:via-[#031F14]/45 md:to-transparent"></div>
<div class="relative z-10 w-full max-w-[1200px] mx-auto px-5 sm:px-10 pt-10 pb-12 sm:pt-16 sm:pb-16 lg:pt-20 lg:pb-20">
<h1 class="font-display font-bold text-white leading-[1.12] tracking-[-0.01em] text-balance text-[length:clamp(1.6rem,var(--h1fs),3.6rem)] sm:text-[length:clamp(1.25rem,var(--h1fs),3.6rem)]" style="--h1fs:${twoLineSize(h1)}">${esc(h1)}</h1>
${intro ? `<p class="mt-5 text-[15.5px] sm:text-[17px] leading-relaxed text-white/85 [&_a]:text-[#B4F042] [&_a]:underline">${safeInline(intro)}</p>` : ''}
<div class="mt-7 flex flex-col sm:flex-row sm:flex-wrap gap-3">
<a href="tel:${PHONE_TEL}" class="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-6 rounded-full bg-[#B4F042] hover:bg-[#A3E130] text-[#07251B] text-sm font-bold">${PHONE_ICON}Call ${PHONE_DISPLAY}</a>
${waBtn(h1)}
<button type="button" data-quote="${esc(h1)}" class="inline-flex items-center justify-center min-h-[50px] px-6 rounded-full border border-white/30 text-white text-sm font-semibold hover:bg-white/10 cursor-pointer">Get a Free Inspection</button>
</div>
<ul class="mt-8 sm:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/15">${SITE_STATS.map(
    (st) =>
      `<li class="bg-[#04281A]/70 backdrop-blur-sm${st.href ? ' hover:bg-[#0B3B2B]/80 transition-colors' : ''}"><${st.href ? `a${statLinkAttrs(st.href)}` : 'div'} class="block px-4 py-3.5 sm:py-4"><span class="block font-display font-bold text-[22px] sm:text-[26px] leading-none text-[#B4F042] tabular-nums">${esc(st.n)}</span><span class="block mt-1.5 text-[12.5px] sm:text-[13px] text-white/80${st.href ? ' underline decoration-dotted underline-offset-4' : ''}">${esc(st.l)}${st.href ? ' <span aria-hidden="true">&rarr;</span>' : ''}</span></${st.href ? 'a' : 'div'}></li>`
  ).join('')}</ul>
</div>
</section>`;
}

// ---- Heading + intro keyword rules (pest pages and location pages) ----
/** exact keyword each pest page must carry in its hero heading/intro */
const PEST_KEYWORD: Record<string, string> = {
  '/pest-control/': 'pest control in Dubai',
  '/cockroach-pest-control/': 'cockroach pest control in Dubai',
  '/ant-pest-control/': 'ant pest control in Dubai',
  '/bed-bug-pest-control/': 'bed bug pest control in Dubai',
  '/termite-control/': 'termite control in Dubai',
  '/rat-pest-control-service/': 'rat pest control in Dubai',
  '/pest-mosquito-control/': 'mosquito control in Dubai',
  '/flies-pest-control/': 'flies pest control in Dubai',
  '/bird-pest-control-dubai/': 'bird pest control in Dubai',
  '/honey-bee-control-services/': 'honey bee control in Dubai',
  '/lizard-pest-control-dubai/': 'lizard pest control in Dubai',
  '/wasp-control-services/': 'wasp control in Dubai',
  '/snake-control/': 'snake control in Dubai',
};
/** pest pages whose live H1 lacked the service or "Dubai" */
const PEST_H1: Record<string, string> = {
  '/pest-control/': 'Expert Pest Control Service in Dubai – Are Pests Making Your Life Miserable?',
  '/bird-pest-control-dubai/': 'Bird Pest Control in Dubai – Reclaim Your Space From Pest Birds',
  '/honey-bee-control-services/': 'Safe Honey Bee Removal in Dubai – Humane Solutions Just A Call Away!',
  '/snake-control/': 'Emergency Snake Control in Dubai – Trained Handlers Ready To Help!',
};
const reEsc = (x: string) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** location heading must name the service and the city: "… Service in Al Khan, Sharjah" */
function locationH1(h1: string, me?: ManifestEntry) {
  const city = me?.c;
  if (city && !/pest|control|removal|exterminat/i.test(h1)) {
    const kw = locationKeyword(me).replace(/^pest control in /, '');
    return `Pest Control Service in ${kw}`;
  }
  const area = me?.a;
  if (!city) return h1;
  // "… Service Al Khan Sharjah" -> "… Service in Al Khan, Sharjah"
  if (area) h1 = h1.replace(new RegExp(`\\b(services?|control) (${reEsc(area)}),? (${reEsc(city)})$`, 'i'), '$1 in $2, $3');
  if (new RegExp(`\\b${reEsc(city)}\\b`, 'i').test(h1)) return h1;
  if (area) {
    const m = new RegExp(`(\\b(?:in|for|on|at)\\s+)?(${reEsc(area)})`, 'i').exec(h1);
    if (m) {
      const at = m.index + (m[1] ? m[1].length : 0);
      const found = m[2];
      let rest = h1.slice(at + found.length);
      // "for Al Safa Residences" stays together: "for Al Safa Residences, Dubai"
      if (/^ (residen|home|villa|communit)/i.test(rest)) return `${h1}, ${city}`;
      if (/^\s+[A-Za-z0-9&]/.test(rest)) rest = ` –${rest}`;
      return `${h1.slice(0, at)}${m[1] ? '' : 'in '}${found}, ${city}${rest}`;
    }
  }
  return `${h1} in ${city}`;
}

function locationKeyword(me?: ManifestEntry) {
  if (!me?.c) return '';
  const area = !me.hub && me.a ? me.a : '';
  if (!area) return `pest control in ${me.c}`;
  return new RegExp(`\\b${reEsc(me.c)}\\b`, 'i').test(area) ? `pest control in ${area}` : `pest control in ${area}, ${me.c}`;
}

/** make sure the hero paragraph carries the exact keyword (adds a short lead-in if it doesn't) */
function keywordIntro(intro: string, kw: string, lead: string) {
  if (!kw) return intro;
  const plain = intro.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').toLowerCase();
  if (plain.includes(kw.toLowerCase())) return intro;
  const kwHtml = `<strong>${esc(kw)}</strong>`;
  return intro ? `${lead.replace('{kw}', kwHtml)} ${intro}` : `${lead.replace('{kw}', kwHtml)} Free site inspection, Dubai Municipality-approved treatments and a team available 24/7.`;
}

// ---- /gallery/ : every real job photo and video ----
function galleryHtml() {
  const photos = [...TEAM_PHOTOS, ...ALL_JOB_PHOTOS];
  const vids = ALL_VIDEOS;
  const tile = (ph: { src: string; small: string; alt: string }) =>
    `<li><a href="${esc(ph.src)}" data-lightbox="gallery" data-caption="${esc(ph.alt)}" class="group block rounded-2xl overflow-hidden bg-white border border-[#E3EAE4] hover:border-[#9BD43A] transition-colors"><span class="block overflow-hidden"><img src="${esc(ph.small)}" alt="${esc(ph.alt)} – Al Jazeerah pest control in Dubai" width="450" height="450" loading="lazy" decoding="async" class="block w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-[1.04]"></span><span class="block px-3 py-2.5 text-[12.5px] leading-snug text-[#4E5D55]">${esc(ph.alt)}</span></a></li>`;
  const jump = `<p class="mt-2 mb-10 flex flex-wrap gap-2.5"><a href="#gallery-videos" class="inline-flex items-center min-h-[44px] px-5 rounded-full bg-[#0B3B2B] text-white text-sm font-semibold">Videos (${vids.length})</a><a href="#gallery-photos" class="inline-flex items-center min-h-[44px] px-5 rounded-full border border-[#0B3B2B]/20 bg-white text-[#0B3B2B] text-sm font-semibold hover:border-[#9BD43A]">Photos (${photos.length})</a><a href="${GOOGLE_REVIEWS_URL}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center min-h-[44px] px-5 rounded-full border border-[#0B3B2B]/20 bg-white text-[#0B3B2B] text-sm font-semibold hover:border-[#9BD43A]">Google reviews ↗</a></p>`;
  const videos = `<section class="scroll-mt-28" id="gallery-videos" aria-labelledby="gallery-videos-h"><h2 id="gallery-videos-h" class="font-display font-semibold text-[24px] sm:text-[30px] leading-tight text-[#0B3B2B] mb-3">Videos of Our Technicians at Work</h2><p class="text-[15px] sm:text-[16px] leading-[1.75] text-[#3F4D46] mb-6">Filmed by our own team on real jobs in Dubai offices, restaurants, building corridors, villas and gardens. Tap a video to play it.</p><ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">${vids
    .map(
      (v) =>
        `<li class="rounded-2xl overflow-hidden bg-white border border-[#E3EAE4] shadow-[0_14px_30px_-22px_rgba(11,59,43,0.5)]">${videoFacade(v)}<div class="px-4 py-3"><h3 class="font-display font-semibold text-[15.5px] text-[#0B3B2B]">${esc(v.title)}</h3><p class="text-[13px] leading-snug text-[#5A6A62] mt-1">${esc(v.caption)}</p></div></li>`
    )
    .join('')}</ul></section>`;
  const pics = `<section class="mt-16 scroll-mt-28" id="gallery-photos" aria-labelledby="gallery-photos-h"><h2 id="gallery-photos-h" class="font-display font-semibold text-[24px] sm:text-[30px] leading-tight text-[#0B3B2B] mb-3">Photos from Real Pest Control Jobs</h2><p class="text-[15px] sm:text-[16px] leading-[1.75] text-[#3F4D46] mb-6">Drains, kitchens, offices, server rooms, terraces, lawns and garden walls: the places pests hide and where our technicians treat. Tap any photo to see it full size.</p><ul class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">${photos.map(tile).join('')}</ul></section>`;
  return jump + videos + pics;
}

/** Banners are cropped to the section, so a phone needs a file wider than its screen to stay sharp. */
export const HERO_SIZES = '(max-width: 767px) 170vw, 100vw';
/** Real width of the full-size banner file, for srcset */
const heroFullWidth = (src: string) => (src.startsWith('/assets/cleaning/') ? 1440 : 1920);
/** responsive hero: every /assets/*.webp hero has -480 / -800 copies (scripts: hero variants) */
export const heroVariant = (src: string, w: 480 | 800 | 1280) =>
  /^\/assets\/.+\.webp$/.test(src) && !/-(480|800)\.webp$/.test(src) ? src.replace(/\.webp$/, `-${w}.webp`) : src;
export const heroSrcsetValue = (src: string) =>
  /^\/assets\/.+\.webp$/.test(src) && !/-(480|800)\.webp$/.test(src)
    ? `${heroVariant(src, 480)} 480w, ${heroVariant(src, 800)} 800w, ${heroVariant(src, 1280)} 1280w, ${src} ${heroFullWidth(src)}w`
    : '';
const heroSrcset = (src: string) => {
  const v = heroSrcsetValue(src);
  return v ? ` srcset="${esc(v)}" sizes="${HERO_SIZES}"` : '';
};

// ---- City-focused replacements for old theme blocks (logos, stock service cards, empty pest-name boxes) ----
const OFFICIAL_LOGOS = [
  { href: 'https://www.dm.gov.ae/', src: '/assets/logo-dubai-municipality-official-600.webp', w: 600, h: 106, alt: 'Dubai Municipality', max: 'max-w-[300px]' },
  { href: 'https://www.shjmun.gov.ae/', src: '/assets/logo-sharjah-municipality-official-440.webp', w: 440, h: 155, alt: 'Sharjah City Municipality', max: 'max-w-[220px]' },
  { href: 'https://www.npmapestworld.org/', src: '/assets/logo-npma-official-460.webp', w: 460, h: 142, alt: 'NPMA – National Pest Management Association', max: 'max-w-[230px]' },
];
const logosHtml = () =>
  `<div class="grid grid-cols-3 items-center gap-4 sm:gap-10 my-8 rounded-2xl bg-white border border-[#E3EAE4] px-4 sm:px-10 py-6 sm:py-8">${OFFICIAL_LOGOS.map(
    (l) =>
      `<a href="${l.href}" target="_blank" rel="noopener noreferrer" aria-label="${esc(l.alt)} (opens in a new tab)" class="flex items-center justify-center"><img src="${l.src}" alt="${esc(l.alt)} logo" width="${l.w}" height="${l.h}" loading="lazy" decoding="async" class="w-full ${l.max} h-auto object-contain"></a>`
  ).join('')}</div>`;

const LOCAL_PESTS: Record<string, { name: string; href: string; topic: string; pick: number; text: (c: string) => string }> = {
  'general pests': { name: 'General Pest Control', href: '/pest-control/', topic: 'spray', pick: 0, text: (c) => `Complete pest control for ${c} homes, villas, apartments and offices: free inspection, targeted treatment and prevention advice.` },
  cockroach: { name: 'Cockroach Control', href: '/cockroach-pest-control/', topic: 'cockroach', pick: 2, text: (c) => `German and American cockroaches thrive in ${c} kitchens, bathrooms and drains. We treat their hiding places with gel baits and targeted sprays.` },
  ants: { name: 'Ant Control', href: '/ant-pest-control/', topic: 'ant', pick: 3, text: (c) => `Ant trails in ${c} kitchens and gardens are traced back to the nest, so the whole colony is treated, not just the ants you see.` },
  'bed bugs': { name: 'Bed Bug Treatment', href: '/bed-bug-pest-control/', topic: 'bedbug', pick: 5, text: (c) => `Bed bugs spread through ${c} apartments, hotels and staff accommodation. We inspect beds, furniture and cracks, then treat every hiding place.` },
  bees: { name: 'Honey Bee Removal', href: '/honey-bee-control-services/', topic: 'bee', pick: 2, text: (c) => `Bee swarms on ${c} villas and buildings are removed safely by trained handlers in full protective equipment.` },
  lizards: { name: 'Lizard Control', href: '/lizard-pest-control-dubai/', topic: 'lizard', pick: 4, text: (c) => `Lizard control for ${c} homes: we reduce the insects they feed on and seal the gaps they use to get indoors.` },
  wasps: { name: 'Wasp Control', href: '/wasp-control-services/', topic: 'wasp', pick: 3, text: (c) => `Wasp nests near ${c} doors, balconies and gardens are located and removed safely to stop painful stings.` },
  mosquitoes: { name: 'Mosquito Control', href: '/pest-mosquito-control/', topic: 'mosquito', pick: 1, text: (c) => `Mosquito treatment for ${c} gardens, pools and drains, targeting the resting spots and standing water where they breed.` },
  snake: { name: 'Snake Control', href: '/snake-control/', topic: 'snake', pick: 2, text: (c) => `Snake sightings at ${c} villas, farms and sites are handled by trained staff with safe capture and removal.` },
  termite: { name: 'Termite Control', href: '/termite-control/', topic: 'termite', pick: 0, text: (c) => `Subterranean termites damage doors, frames and wooden floors in ${c}. We check for mud tubes and treat the soil and affected wood.` },
  rats: { name: 'Rat & Rodent Control', href: '/rat-pest-control-service/', topic: 'rodent', pick: 3, text: (c) => `Rats and mice in ${c} homes, restaurants and warehouses are controlled with bait stations, trapping and entry-point proofing.` },
  cats: { name: 'Stray Cat Control', href: '/cat-pest-control/', topic: 'cat', pick: 0, text: (c) => `Humane stray cat management for ${c} residential buildings, compounds and commercial premises.` },
};
const pestPic = (topic: string, pick: number) => {
  const list = CARD_IMAGES[topic] || CARD_IMAGES.spray;
  return list[pick] || list[0];
};
function localPestsHtml(names: string[], city: string, linked = true) {
  const items = names.map((n) => LOCAL_PESTS[n.trim().toLowerCase()]).filter(Boolean);
  return `<section class="my-12" aria-label="Pests we control in ${esc(city)}"><h2 class="font-display font-semibold text-[24px] sm:text-[30px] leading-tight text-[#0B3B2B] mb-2 text-balance">Pests We Control in ${esc(city)}</h2><p class="text-[15px] sm:text-[16px] leading-[1.75] text-[#3F4D46] mb-6">Every treatment starts with a free inspection of your ${esc(city)} property, then a plan for the exact pest you have.</p><ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">${items
    .map((it) => {
      const ph = pestPic(it.topic, it.pick);
      const tag = linked ? `a href="${it.href}"` : 'div';
      return `<li><${tag} class="group flex h-full gap-4 rounded-2xl border border-[#E3EAE4] bg-white p-3 pr-4 hover:border-[#9BD43A] hover:shadow-[0_14px_30px_-22px_rgba(11,59,43,0.5)] transition-[box-shadow,border-color]"><img src="${esc(ph.f.replace('.webp', '-480.webp'))}" alt="${esc(it.name)} in ${esc(city)} – ${esc(ph.alt)}" width="480" height="300" loading="lazy" decoding="async" class="w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-xl object-cover"><span class="min-w-0 flex flex-col"><span class="font-display font-semibold text-[16px] leading-snug text-[#0B3B2B] group-hover:text-[#2E7D32]">${esc(it.name)} in ${esc(city)}</span><span class="mt-1 text-[13px] leading-snug text-[#5A6A62]">${esc(it.text(city))}</span>${linked ? '<span class="mt-auto pt-2 text-[12.5px] font-semibold text-[#2E7D32]">Learn more <span aria-hidden="true">&rarr;</span></span>' : ''}</span></${linked ? 'a' : 'div'}></li>`;
    })
    .join('')}</ul></section>`;
}
function resComHtml(city: string) {
  const cards = [
    {
      h: `Residential Pest Control Service in ${city}`,
      x: `Villas, apartments and townhouses in ${city}: we inspect kitchens, bathrooms, drains, gardens and entry points, treat the pests you have and show you how to keep them out. Family- and pet-friendly products, flexible timings.`,
      href: '/residential-pest-control/',
      img: '/assets/jobs/villa-entrance-steps-pest-spray',
      alt: `Al Jazeerah technician spraying villa entrance steps – residential pest control in ${city}`,
    },
    {
      h: `Commercial Pest Control Service in ${city}`,
      x: `Offices, restaurants, hotels, warehouses and buildings in ${city}: scheduled treatments, bait stations and ULV fogging planned around your working hours, with service reports for inspections and audits.`,
      href: '/commercial-pest-control/',
      img: '/assets/team/office-ulv-fogging-pest-treatment-dubai',
      alt: `ULV fogging treatment in an office – commercial pest control in ${city}`,
    },
  ];
  return `<div class="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 my-10">${cards
    .map(
      (c) =>
        `<div class="group flex flex-col rounded-2xl border border-[#E3EAE4] bg-white overflow-hidden hover:shadow-[0_14px_34px_-18px_rgba(11,59,43,0.35)] hover:border-[#CFE3B8] transition-[box-shadow,border-color] duration-300"><div class="relative aspect-[16/10] overflow-hidden bg-[#EEF2EE]"><img src="${c.img}.webp" srcset="${c.img}-${c.img.includes('/team/') ? '400' : '450'}.webp ${c.img.includes('/team/') ? '400' : '450'}w, ${c.img}.webp ${c.img.includes('/team/') ? '800' : '900'}w" sizes="(min-width:768px) 560px, 92vw" alt="${esc(c.alt)}" width="800" height="500" loading="lazy" decoding="async" class="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"></div><div class="flex-1 p-5 sm:p-7"><h3 class="font-display font-semibold text-[19px] sm:text-[21px] leading-snug text-[#0B3B2B] mb-2">${esc(c.h)}</h3><p class="text-[14.5px] sm:text-[15px] leading-relaxed text-[#4E5D55]">${esc(c.x)}</p></div></div>`
    )
    .join('')}</div>`;
}
const isPestNameCard = (b: Block) => b.t === 'card' && !b.x && !b.href && !!LOCAL_PESTS[b.h.trim().toLowerCase()];
const isStockServiceCard = (b: Block) =>
  b.t === 'card' &&
  /^(Residential|Commercial) Pest Control( Service)?( (in )?[A-Z][\w ]*)?$|^Pest Prevention Service$|^Cockroach Control Service$/i.test(b.h.trim());

/** swap old theme blocks for real, city-focused ones */
function localizeBlocks(blocks: Block[], city: string, withResCom: boolean): Block[] {
  const out: Block[] = [];
  let resComDone = false;
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    if (b.t === 'h' && /^approved by$/i.test(b.x.trim()) && blocks[i + 1]?.t === 'img') {
      out.push(b);
      while (blocks[i + 1]?.t === 'img') i++;
      out.push({ t: 'raw', html: logosHtml() });
      continue;
    }
    if (isStockServiceCard(b)) {
      while (i + 1 < blocks.length && isStockServiceCard(blocks[i + 1])) i++;
      if (withResCom && !resComDone) {
        out.push({ t: 'raw', html: resComHtml(city) });
        resComDone = true;
      }
      continue;
    }
    if (isPestNameCard(b)) {
      const names: string[] = [];
      while (i < blocks.length && (isPestNameCard(blocks[i]) || (blocks[i].t === 'card' && /^\s*0?5\d[\d\s]{7,}$/.test((blocks[i] as { h: string }).h)))) {
        if (isPestNameCard(blocks[i])) names.push((blocks[i] as { h: string }).h);
        i++;
      }
      i--;
      if (withResCom && !resComDone) {
        out.push({ t: 'raw', html: resComHtml(city) });
        resComDone = true;
      }
      out.push({ t: 'raw', html: localPestsHtml(names, city, !withResCom) });
      continue;
    }
    out.push(b);
  }
  return out;
}

/** Old content jumps from H1 to H3/H4: renumber so every level is used in order (looks do not change, only the tag). */
function fixHeadingLevels(html: string) {
  const open: { from: number; to: number }[] = [];
  return html.replace(/<h([1-6])(\b[^>]*)>([\s\S]*?)<\/h\1>/g, (_all, l: string, attrs: string, inner: string) => {
    const from = Number(l);
    while (open.length && open[open.length - 1].from >= from) open.pop();
    const to = from === 1 ? 1 : Math.max(2, (open[open.length - 1]?.to ?? 1) + 1);
    open.push({ from, to });
    return `<h${to}${attrs}>${inner}</h${to}>`;
  });
}

/** Full page markup (hero + article + related). `manifest` may be empty on first paint. */
export function renderContentHtml(data: ContentData, manifest: ManifestEntry[] = []): string {
  const blocks = [...data.blocks];
  // first H1 lives in the hero
  const h1Idx = blocks.findIndex((b) => b.t === 'h' && b.l === 1);
  let h1 = data.h1 || (h1Idx >= 0 ? (blocks[h1Idx] as { x: string }).x : data.title);
  if (h1Idx >= 0 && (blocks[h1Idx] as { x: string }).x === h1) blocks.splice(h1Idx, 1);
  // a leading eyebrow ("Effective & Free Site Inspection") becomes the hero kicker
  let kicker = '';
  const svc = data.kind === 'service';
  if (!svc && blocks[0]?.t === 'h' && blocks[0].x.split(/\s+/).length <= 6 && h1Idx <= 1) {
    kicker = blocks[0].x;
    blocks.shift();
  }
  // intro paragraph moves into the hero
  let intro = '';
  const pIdx = blocks.findIndex((b) => b.t === 'p');
  if (pIdx >= 0 && pIdx <= (svc ? 0 : 2)) {
    intro = (blocks[pIdx] as { x: string }).x;
    blocks.splice(pIdx, 1);
  }
  // the page title again as the first heading, or an old "Recent Posts" label with nothing under it
  const same = (x: string) => x.trim().toLowerCase().replace(/[?.!]+$/, '');
  for (let i = blocks.length - 1; i >= 0; i--) {
    const b = blocks[i];
    if (b.t !== 'h') continue;
    const next = blocks[i + 1];
    if (same(b.x) === same(h1) || (/^recent posts$/i.test(b.x.trim()) && (!next || next.t === 'h'))) blocks.splice(i, 1);
  }
  // photos without alt text are described by the section they sit in
  let section = h1;
  let nth = 0;
  blocks.forEach((b, i) => {
    if (b.t === 'h') {
      section = b.x.replace(/<[^>]+>/g, '').trim() || section;
      nth = 0;
    } else if (b.t === 'img' && !b.alt?.trim()) {
      nth++;
      blocks[i] = { ...b, alt: nth > 1 ? `${section} – photo ${nth}` : section };
    }
  });
  // hero image: explicit hero, otherwise first large standalone image
  const heroSrc = data.banner || data.hero || '/assets/hero-technicians.webp';
  const me = manifest.find((m) => m.p === data.path);
  if (PEST_KEYWORD[data.path]) {
    h1 = PEST_H1[data.path] || h1;
    intro = keywordIntro(intro, PEST_KEYWORD[data.path], 'Looking for {kw}?');
  } else if (data.kind === 'location') {
    h1 = locationH1(h1, me);
    intro = keywordIntro(intro, locationKeyword(me), 'Need {kw}?');
  }

  {
    const city = (data.kind === 'location' && (me?.c || me?.a)) || 'Dubai';
    const localized = localizeBlocks(blocks, city, data.kind === 'location' && !!me?.hub);
    blocks.splice(0, blocks.length, ...(data.kind === 'service' ? localized.filter((b) => b.t !== 'stat') : localized));
  }
  if (PEST_GUIDES[data.path]) {
    const o = blocks.findIndex((b) => b.t === 'h' && /^other services$/i.test(b.x.trim()));
    if (o >= 0) {
      let e = o + 1;
      while (e < blocks.length && blocks[e].t === 'card' && (blocks[e] as { href?: string }).href) e++;
      blocks.splice(o, e - o);
    }
  }
  if (data.path === AMC_PATH) {
    // yearly contract section: straight after the opening, before the per-industry details
    const at = blocks.findIndex((b) => b.t === 'h' && b.l === 2);
    blocks.splice(Math.max(at, 0), 0, { t: 'raw', html: amcSectionHtml() });
  }
  const wantStrip = !NO_INLINE_CONTACT.has(data.path) && data.kind !== 'listing';
  // pages with side photos keep their text/photo pairs intact: the strip follows the article there
  const placed = wantStrip && !PAGE_SIDE_PHOTOS[data.path]?.length && addInlineContact(blocks, h1);
  let body = withSidePhotos(blocks, data.path);
  if (wantStrip && !placed && blocks.length > 3) body += inlineContact(h1);
  body += PAGE_SIDE_PHOTOS[data.path] ? pestGuideHtml(data.path, 'bottom') : pestGuideHtml(data.path);
  if (data.path === '/contact/') body += contactDetailsHtml();
  body += officeMapHtml(data.path);
  if (data.path === '/gallery/') body += galleryHtml();
  if (data.kind === 'listing') {
    const isCat = data.path.startsWith('/category/');
    const posts = manifest
      .filter((m) => m.k === 'post' && m.p !== '/blog/' && (!isCat || (m.cats || []).includes(data.path)))
      .sort((a, b) => (b.dt || '').localeCompare(a.dt || ''));
    body += blogListing(posts);
    body += linkGrid(
      'Browse by topic',
      manifest
        .filter((m) => m.p.startsWith('/category/') && m.p !== data.path)
        .map((m) => [m.p, m.h || m.t] as [string, string])
    );
  }

  const hero =
    data.kind === 'service'
      ? serviceHero(data, h1, intro)
      : `<section class="relative w-full overflow-hidden bg-[#04281A] pt-16 lg:pt-24">
<img src="${esc(heroVariant(heroSrc, 800))}"${heroSrcset(heroSrc)} alt="" width="800" height="450" fetchpriority="high" decoding="async" class="absolute inset-0 w-full h-full max-md:h-[420px] max-md:[mask-image:linear-gradient(to_bottom,black_55%,transparent)] object-cover ${heroSrc.includes('/al-jazeerah-team') ? 'object-top ' : ''}select-none pointer-events-none">
<div aria-hidden="true" class="absolute inset-0 bg-gradient-to-t from-[#031F14]/90 via-[#04281A]/55 to-[#04281A]/45"></div>
<div aria-hidden="true" class="absolute inset-0 bg-[#04281A]/45 md:bg-transparent md:bg-gradient-to-r md:from-[#031F14]/75 md:via-[#031F14]/45 md:to-transparent"></div>
<div class="relative z-10 w-full max-w-[1200px] mx-auto px-5 sm:px-10 py-12 sm:py-16 lg:py-20">
${kicker ? `<p class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B4F042] mb-4"><span class="w-1.5 h-1.5 rounded-full bg-[#B4F042]"></span>${esc(kicker)}</p>` : ''}
<h1 class="font-display font-bold text-white text-[clamp(1.9rem,5.2vw,3.4rem)] leading-[1.08] tracking-[-0.01em] text-balance">${esc(h1)}</h1>
${data.date && data.kind === 'post' ? `<p class="mt-3 text-sm text-white/70">${esc(niceDate(data.date))}</p>` : ''}
${intro ? `<p class="mt-5 text-[15.5px] sm:text-[17px] leading-relaxed text-white/85 [&_a]:text-[#B4F042] [&_a]:underline">${safeInline(intro)}</p>` : ''}
<div class="mt-7 flex flex-col sm:flex-row sm:flex-wrap gap-3">
<a href="tel:${PHONE_TEL}" class="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-6 rounded-full bg-[#B4F042] hover:bg-[#A3E130] text-[#07251B] text-sm font-bold">${PHONE_ICON}Call ${PHONE_DISPLAY}</a>
${waBtn(h1)}
<button type="button" data-quote="${esc(h1)}" class="inline-flex items-center justify-center min-h-[50px] px-6 rounded-full border border-white/30 text-white text-sm font-semibold hover:bg-white/10 cursor-pointer">Get a Free Inspection</button>
</div>
</div>
</section>`;

  return fixHeadingLevels(`<div class="w-full bg-[#F7F9F6]">
${hero}
<div class="w-full max-w-[1200px] mx-auto px-5 sm:px-10 py-12 sm:py-16 [content-visibility:auto] [contain-intrinsic-size:auto_3000px]">
<article class="w-full">${body}</article>
${callStrip((data.kind === 'location' && (me?.c || me?.a)) || 'Dubai')}
${relatedLinks(data, manifest)}
</div>
</div>`);
}

export const contentFileFor = (path: string) =>
  `/content/${path.replace(/^\/|\/$/g, '').replace(/\//g, '__') || 'index'}.json`;
