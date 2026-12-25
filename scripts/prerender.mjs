/**
 * Post-build: write a real index.html for every URL so each page ships its own <title>,
 * meta description, canonical, structured data and (for migrated content pages) full body HTML.
 * Also writes sitemap.xml, robots.txt and 404.html.
 *
 * Run after `vite build`:  node scripts/prerender.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { SECTOR_LINKS } from '../src/data/sectors.ts';
import { renderContentHtml, notFoundHtml, heroSrcsetValue, heroVariant, HERO_SIZES } from '../src/content/renderContent.ts';
import { PEST_GUIDES, STARTING_PRICES } from '../src/content/pestGuides.ts';
import { PAGE_VIDEOS, ALL_JOB_PHOTOS, TEAM_PHOTOS } from '../src/content/videos.ts';
import { OFFICES } from '../src/content/offices.ts';
import { GOOGLE_REVIEWS_URL, SOCIAL_LINKS } from '../src/content/siteStats.ts';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const SITE = 'https://aljazeerahpestcontrol.ae';
const LOGO = '/assets/aistudio/logo-1-2__1__44df3417.webp';

const tpl = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
const manifest = JSON.parse(fs.readFileSync(path.join(DIST, 'content', 'index.json'), 'utf8'));
const seo = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'data', 'seoMeta.json'), 'utf8'));
const routesSrc = fs.readFileSync(path.join(ROOT, 'src', 'data', 'routes.ts'), 'utf8');
const servicePaths = [...routesSrc.matchAll(/: '(\/[^']*)'/g)].map((m) => m[1]);

const attr = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
const fileFor = (p) => `${p.replace(/^\/|\/$/g, '').replace(/\//g, '__') || 'index'}.json`;

// 1200x630 JPG share pictures (WhatsApp, Facebook): one per banner, made from the same photos
const ogFor = (banner) => {
  const f = `/assets/og/${path.basename(banner || '', '.webp')}.jpg`;
  return fs.existsSync(path.join(DIST, f)) ? f : '/assets/og/hero-technicians.jpg';
};
function withHead(html, { title, description, pathname, extraHead = '', robots = '', banner = '' }) {
  const url = SITE + pathname;
  let out = html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${attr(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${attr(description)}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${attr(title)}" />`)
    .replace(
      /<meta property="og:description" content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${attr(description)}" />`
    );
  const head = `    <link rel="canonical" href="${attr(url)}" />\n    <meta property="og:url" content="${attr(url)}" />\n    <meta property="og:image" content="${SITE}${ogFor(banner)}" />\n    <meta property="og:image:width" content="1200" />\n    <meta property="og:image:height" content="630" />\n${
    robots ? `    <meta name="robots" content="${robots}" />\n` : ''
  }${extraHead}`;
  return out.replace('</head>', `${head}  </head>`);
}

const stripHomePreload = (html) =>
  html.replace(/\s*<link rel="preload" as="image" href="\/assets\/hero-technicians[^>]*>/, '');

function write(pathname, html) {
  const dir = path.join(DIST, ...pathname.split('/').filter(Boolean));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
}

const BUSINESS_ID = `${SITE}/#business`;
const WEBSITE_ID = `${SITE}/#website`;
const BUSINESS = {
  '@type': ['LocalBusiness', 'ProfessionalService'],
  '@id': BUSINESS_ID,
  name: 'Al Jazeerah Pest Control Services',
  alternateName: 'Al Jazeerah Pest Control LLC',
  description:
    'Dubai Municipality-approved pest control company serving homes and businesses across Dubai: cockroach, bed bug, termite, rodent, ant, mosquito, bird and snake control, plus cleaning services. Free site inspection and 24/7 service.',
  url: SITE + '/',
  logo: SITE + LOGO,
  image: SITE + '/assets/hero-technicians.webp',
  telephone: ['+971557207420', OFFICES.dubai.tel],
  email: 'info@aljazeerahpestcontrol.ae',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'England Cluster, International City (Warsan First)',
    addressLocality: 'Dubai',
    addressCountry: 'AE',
  },
  hasMap: OFFICES.dubai.directions,
  sameAs: [GOOGLE_REVIEWS_URL, ...SOCIAL_LINKS.map((l) => l.href)],
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '00:00',
    closes: '23:59',
  },
  areaServed: [
    { '@type': 'City', name: 'Dubai' },
    { '@type': 'City', name: 'Sharjah' },
    { '@type': 'City', name: 'Ajman' },
    { '@type': 'City', name: 'Abu Dhabi' },
  ],
  department: {
    '@type': 'LocalBusiness',
    name: 'Al Jazeerah Pest Control Services – Sharjah',
    telephone: OFFICES.sharjah.tel,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Muwaileh Commercial, Industrial Area',
      addressLocality: 'Sharjah',
      addressCountry: 'AE',
    },
    hasMap: OFFICES.sharjah.directions,
  },
  knowsAbout: ['Pest control', 'Termite control', 'Bed bug treatment', 'Cockroach control', 'Rodent control', 'Mosquito control', 'Bird control', 'Disinfection'],
};
const WEBSITE = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: SITE + '/',
  name: 'Al Jazeerah Pest Control Services',
  inLanguage: 'en',
  publisher: { '@id': BUSINESS_ID },
};
const PAGE_TYPE = { '/about/': 'AboutPage', '/contact/': 'ContactPage', '/gallery/': 'CollectionPage', '/blog/': 'CollectionPage' };
/** one graph per page: business + website + this WebPage (everything else references the business by @id) */
function siteGraph({ pathname, title, description, image, isHome = false }) {
  const url = SITE + pathname;
  const page = {
    '@type': PAGE_TYPE[pathname] || (pathname.startsWith('/category/') ? 'CollectionPage' : 'WebPage'),
    '@id': `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: 'en',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': BUSINESS_ID },
    ...(image ? { primaryImageOfPage: { '@type': 'ImageObject', url: SITE + image } } : {}),
  };
  return { '@context': 'https://schema.org', '@graph': isHome ? [BUSINESS, WEBSITE, page] : [BUSINESS, WEBSITE, page] };
}

const jsonLd = (obj) => `    <script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>\n`;

// Static header shell shown until React mounts (same height/look as the real fixed navbar)
const HEADER_SHELL = `<header class="fixed top-0 inset-x-0 z-40 bg-white border-b border-[#E4E9E4]"><div class="max-w-[1440px] mx-auto px-4 sm:px-10 lg:px-16 h-16 lg:h-24 flex items-center"><a href="/"><img src="${LOGO.replace('.webp', '-448.webp')}" alt="Al Jazeerah Pest Control Services" class="h-10 sm:h-12 lg:h-14 w-auto" width="448" height="127"></a></div></header>`;

// Plain links to the main pages in every static page, so crawlers find them without running JS (React draws the real footer).
const FOOTER_SHELL = (() => {
  const col = (title, links) =>
    `<div><p class="font-display text-[18px] text-white mb-3">${title}</p><ul class="space-y-2 text-sm text-white/80">${links.map(([h, t]) => `<li><a href="${h}">${attr(t)}</a></li>`).join('')}</ul></div>`;
  const services = manifest.filter((m) => m.k === 'service').map((m) => [m.p, PEST_GUIDES[m.p]?.name || m.p.split('/').filter(Boolean).pop().replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase())]);
  return `<footer class="bg-[#04281A] px-5 sm:px-10 py-14"><nav aria-label="Site pages" class="max-w-[1200px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">${[
    col('Company', [['/', 'Home'], ['/about/', 'About Us'], ['/gallery/', 'Gallery'], ['/blog/', 'Blog'], ['/contact/', 'Contact Us'], ['/privacy-policy/', 'Privacy Policy'], ['/terms-and-conditions/', 'Terms and Conditions']]),
    col('Services', services),
    col('Sectors', SECTOR_LINKS.map((s) => [s.href, `${s.label} Pest Control`])),
    col('Locations', [['/', 'Pest Control Dubai'], ...manifest.filter((m) => m.hub).map((m) => [m.p, `Pest Control ${m.c}`])]),
  ].join('')}</nav></footer>`;
})();

// width/height on every image, so the page does not jump while photos load
const sizeCache = new Map();
function webpSize(src) {
  if (sizeCache.has(src)) return sizeCache.get(src);
  let size = null;
  try {
    const b = Buffer.alloc(32);
    const fd = fs.openSync(path.join(DIST, decodeURIComponent(src)), 'r');
    fs.readSync(fd, b, 0, 32, 0);
    fs.closeSync(fd);
    const type = b.toString('latin1', 12, 16);
    if (type === 'VP8 ') size = [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
    else if (type === 'VP8L') size = [1 + (((b[22] & 0x3f) << 8) | b[21]), 1 + (((b[24] & 0xf) << 10) | (b[23] << 2) | (b[22] >> 6))];
    else if (type === 'VP8X') size = [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  } catch {
    /* not a local webp: leave the tag as it is */
  }
  sizeCache.set(src, size);
  return size;
}
const withImgSizes = (html) =>
  html.replace(/<img\b(?![^>]*\bwidth=)[^>]*\bsrc="(\/assets\/[^"]+\.webp)"[^>]*>/g, (tag, src) => {
    const s = webpSize(src);
    return s ? tag.replace('<img', `<img width="${s[0]}" height="${s[1]}"`) : tag;
  });

let count = 0;

// 1) Home + templated service pages: per-URL head tags (body rendered by the SPA)
const inManifest = new Set(manifest.map((m) => m.p));
for (const p of ['/', ...servicePaths]) {
  const meta = seo[p];
  if (!meta || inManifest.has(p)) continue; // service pages with live content are rendered in step 2
  let html = withHead(tpl, {
    title: meta.title,
    description: meta.description,
    pathname: p,
    extraHead: jsonLd(siteGraph({ pathname: p, title: meta.title, description: meta.description, image: '/assets/hero-technicians.webp', isHome: p === '/' })),
  });
  if (p === '/') {
    // static home markup (React hydrates it): H1 + hero paint without waiting for JS
    const { renderHome } = await import(pathToFileURL(path.join(ROOT, 'dist-ssr', 'entry-home.js')).href);
    const homeHtml = renderHome().replace(/^(?:<link [^>]*>)+/, '');
    html = html.replace('<div id="root"></div>', `<div id="root" data-ssr="home">${homeHtml}</div>`);
    fs.writeFileSync(path.join(DIST, 'index.html'), html);
  } else {
    write(p, html);
  }
  count++;
}

// 2) Migrated content pages: full prerendered body
for (const m of manifest) {
  const file = path.join(DIST, 'content', fileFor(m.p));
  if (!fs.existsSync(file)) continue;
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (data.kind !== 'listing') data.kind = m.k;
  const body = renderContentHtml(data, manifest);

  let extraHead = '';
  // (service pages: index.html's inline script already preloads the responsive hero)
  if (m.k !== 'service') {
    const hero = [data.banner, data.hero].find((h) => h && h.startsWith('/assets/')) || '/assets/hero-technicians.webp';
    const set = heroSrcsetValue(hero);
    extraHead += `    <link rel="preload" as="image" href="${attr(heroVariant(hero, 800))}"${set ? ` imagesrcset="${attr(set)}" imagesizes="${HERO_SIZES}"` : ''} fetchpriority="high" />\n`;
  }
  extraHead += jsonLd(siteGraph({ pathname: m.p, title: data.title || m.t, description: data.description || m.d, image: data.hero && data.hero.startsWith('/assets/') ? data.hero : m.img }));
  const crumbs = [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' }];
  if (m.k === 'location' && m.c && !m.hub) {
    const hub = manifest.find((x) => x.hub && x.c === m.c);
    if (hub) crumbs.push({ '@type': 'ListItem', position: 2, name: `Pest Control ${m.c}`, item: SITE + hub.p });
  } else if (m.k === 'post') {
    crumbs.push({ '@type': 'ListItem', position: 2, name: 'Blog', item: SITE + '/blog/' });
  } else if (m.k === 'service') {
    const hubP = m.p.startsWith('/cleaning/') ? '/cleaning/' : '/pest-control/';
    if (m.p !== hubP) crumbs.push({ '@type': 'ListItem', position: 2, name: hubP === '/cleaning/' ? 'Cleaning' : 'Pest Control', item: SITE + hubP });
  }
  crumbs.push({ '@type': 'ListItem', position: crumbs.length + 1, name: m.h || m.t, item: SITE + m.p });
  extraHead += jsonLd({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs });
  const faqs = (data.blocks || []).filter((b) => b.t === 'faq').flatMap((b) => b.items);
  if (faqs.length) {
    extraHead += jsonLd({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    });
  }
  const guide = PEST_GUIDES[m.p];
  if (guide) {
    const price = STARTING_PRICES[m.p];
    extraHead += jsonLd({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `${guide.name} in Dubai`,
      serviceType: guide.name,
      description: data.description || m.d,
      url: SITE + m.p,
      areaServed: { '@type': 'City', name: 'Dubai' },
      provider: { '@id': BUSINESS_ID },
      ...(price
        ? { offers: { '@type': 'Offer', priceCurrency: 'AED', price, priceSpecification: { '@type': 'PriceSpecification', minPrice: price, priceCurrency: 'AED' } } }
        : {}),
    });
  }
  if (m.k === 'location' && m.c) {
    const place = !m.hub && m.a ? m.a : m.c;
    extraHead += jsonLd({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: place === m.c ? `Pest Control in ${m.c}` : `Pest Control in ${place}, ${m.c}`,
      serviceType: 'Pest control',
      description: data.description || m.d,
      url: SITE + m.p,
      areaServed: place === m.c ? { '@type': 'City', name: m.c } : { '@type': 'Place', name: `${place}, ${m.c}`, containedInPlace: { '@type': 'City', name: m.c } },
      provider: { '@id': BUSINESS_ID },
    });
  }
  for (const v of PAGE_VIDEOS[m.p] || []) {
    extraHead += jsonLd({
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: v.title,
      description: v.caption,
      thumbnailUrl: SITE + v.poster,
      contentUrl: SITE + v.src,
      uploadDate: '2026-12-21T00:00:00+04:00',
      publisher: { '@id': BUSINESS_ID },
      duration: `PT${v.seconds}S`,
    });
  }
  if (m.k === 'post') {
    extraHead += jsonLd({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: m.h || m.t,
      datePublished: data.date || undefined,
      image: data.hero ? SITE + data.hero : undefined,
      mainEntityOfPage: SITE + m.p,
      dateModified: data.date || undefined,
      description: data.description || m.d,
      author: { '@type': 'Organization', name: 'Al Jazeerah Pest Control Services', url: SITE + '/' },
      publisher: { '@id': BUSINESS_ID },
    });
  }

  let html = withHead(stripHomePreload(tpl), {
    title: data.title || m.t,
    description: data.description || m.d,
    pathname: m.p,
    extraHead,
    robots: m.p === '/thank-you/' ? 'noindex, follow' : '',
    banner: data.banner || data.hero,
  });
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root">${HEADER_SHELL}<main class="flex-1"><div data-prerendered="${attr(m.p)}">${withImgSizes(body)}</div></main>${FOOTER_SHELL}</div>`
  );
  write(m.p, html);
  count++;
}

// 3) 404 page (served with a real 404 status by Cloudflare's "404-page" handling)
fs.writeFileSync(
  path.join(DIST, '404.html'),
  withHead(stripHomePreload(tpl), {
    title: 'Page Not Found | Al Jazeerah Pest Control',
    description: 'The page you are looking for could not be found.',
    pathname: '/404/',
    robots: 'noindex, follow',
  }).replace(
    '<div id="root"></div>',
    `<div id="root">${HEADER_SHELL}<main class="flex-1"><div data-prerendered="/404/">${notFoundHtml()}</div></main></div>`
  )
);

// 4) sitemap.xml (+ images), robots.txt, llms.txt
const today = new Date().toISOString().slice(0, 10);
const byPath = new Map(manifest.map((m) => [m.p, m]));
const urls = [...new Set(['/', ...servicePaths, ...manifest.filter((m) => m.p !== '/thank-you/').map((m) => m.p)])];
const xml = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const imagesFor = (u) => {
  if (u === '/') return ['/assets/hero-technicians.webp'];
  if (u === '/gallery/') return [...TEAM_PHOTOS, ...ALL_JOB_PHOTOS].map((p) => p.src);
  const m = byPath.get(u);
  const file = path.join(DIST, 'content', fileFor(u));
  let hero = '';
  if (fs.existsSync(file)) hero = JSON.parse(fs.readFileSync(file, 'utf8')).hero || '';
  return [hero || m?.img].filter((x) => x && x.startsWith('/assets/'));
};
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls
  .map((u) => {
    const m = byPath.get(u);
    const lastmod = m?.k === 'post' && /^\d{4}-\d{2}-\d{2}$/.test(m.dt || '') ? m.dt : today;
    const imgs = imagesFor(u).map((i) => `<image:image><image:loc>${xml(SITE + i)}</image:loc></image:image>`).join('');
    return `  <url><loc>${xml(SITE + u)}</loc><lastmod>${lastmod}</lastmod>${imgs}</url>`;
  })
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap);
fs.writeFileSync(
  path.join(DIST, 'robots.txt'),
  `# Al Jazeerah Pest Control Services - ${SITE}
User-agent: *
Allow: /
Disallow: /thank-you/

Sitemap: ${SITE}/sitemap.xml
`
);

// llms.txt (https://llmstxt.org): plain-language summary + key links for AI assistants
const line = (m) => `- [${(m.h || m.t).replace(/[\[\]]/g, '')}](${SITE}${m.p}): ${(m.d || '').replace(/\s+/g, ' ').trim()}`;
const pick = (fn) => manifest.filter(fn).sort((x, y) => (x.h || x.t).localeCompare(y.h || y.t));
const pestServices = pick((m) => m.k === 'service' && !m.p.startsWith('/cleaning/'));
const cleaning = pick((m) => m.k === 'service' && m.p.startsWith('/cleaning/'));
const hubs = pick((m) => m.k === 'location' && m.hub);
const dubaiAreas = pick((m) => m.k === 'location' && !m.hub && m.c === 'Dubai');
const otherAreas = pick((m) => m.k === 'location' && !m.hub && m.c !== 'Dubai');
const sectors = pick((m) => m.k === 'sector');
const company = ['/about/', '/contact/', '/gallery/', '/blog/'].map((p) => byPath.get(p)).filter(Boolean);
const posts = manifest.filter((m) => m.k === 'post').sort((x, y) => (y.dt || '').localeCompare(x.dt || '')).slice(0, 40);
const llms = `# Al Jazeerah Pest Control Services

> Dubai Municipality-approved pest control company in Dubai, UAE. In-house team of 35 trained technicians, 10,000+ projects completed, 4.0★ on Google. Free site inspection, same-day and 24/7 emergency service for homes, villas, apartments, offices, restaurants, hotels and warehouses.

- Phone / WhatsApp: +971 55 720 7420
- Dubai office phone: ${OFFICES.dubai.phone}
- Sharjah office phone: ${OFFICES.sharjah.phone}
- Email: info@aljazeerahpestcontrol.ae
- Dubai office: England Cluster, International City (Warsan First), Dubai – ${OFFICES.dubai.directions}
- Sharjah office: Muwaileh Commercial, Industrial Area, Sharjah – ${OFFICES.sharjah.directions}
- Google reviews: ${GOOGLE_REVIEWS_URL}
${SOCIAL_LINKS.map((l) => `- ${l.name}: ${l.href}`).join('\n')}
- Approvals: Dubai Municipality, Sharjah City Municipality; NPMA (National Pest Management Association)
- Pricing: starting prices are quoted after a free inspection; the final price depends on the property size, pest and level of infestation. Written quote before any work, no hidden fees, flexible payment plans.

## Pest control services in Dubai
${pestServices.map(line).join('\n')}

## Cleaning services
${cleaning.map(line).join('\n')}

## Company
${company.map(line).join('\n')}

## Pest control by emirate
${hubs.map(line).join('\n')}

## Pest control areas in Dubai
${dubaiAreas.map((m) => `- [${m.a || m.h || m.t}](${SITE}${m.p})`).join('\n')}

## Sectors
${sectors.map(line).join('\n')}

## Optional
${otherAreas.map((m) => `- [${m.a || m.h || m.t}, ${m.c}](${SITE}${m.p})`).join('\n')}
${posts.map(line).join('\n')}
`;
fs.writeFileSync(path.join(DIST, 'llms.txt'), llms);

console.log(`prerendered ${count} pages, sitemap ${urls.length} URLs, llms.txt ${llms.length} chars`);
