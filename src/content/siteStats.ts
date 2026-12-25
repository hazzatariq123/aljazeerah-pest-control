// Company figures shown in the stats band on every content page and in the home hero.
// Edit here only: these replace the old theme's demo counters ("Training competition", "Fewer admin hours"...).
export const GOOGLE_RATING = '4.0';
/** Dubai Google Business Profile (where the rating/reviews live) */
export const GOOGLE_REVIEWS_URL = 'https://maps.app.goo.gl/Wtt94r6f4vgoSroF9';
/** Photo & video gallery of real jobs */
export const GALLERY_PATH = '/gallery/';

export const SITE_STATS: { n: string; l: string; href?: string }[] = [
  { n: '10K+', l: 'Projects Completed' },
  { n: `${GOOGLE_RATING}★`, l: 'Google Rating', href: GOOGLE_REVIEWS_URL },
  { n: '35', l: 'Expert Technicians', href: GALLERY_PATH },
  { n: '95%', l: 'Success Rate' },
];

/** attributes for a stat tile link (external ones open in a new tab) */
export const statLinkAttrs = (href: string) =>
  /^https?:/.test(href) ? ` href="${href}" target="_blank" rel="noopener noreferrer"` : ` href="${href}"`;

/** Official social profiles (as linked from the live site) */
export const SOCIAL_LINKS = [
  { name: 'Facebook', href: 'https://www.facebook.com/aljazeerahpestcontroldubaisharjah/' },
  { name: 'Instagram', href: 'https://www.instagram.com/aljazeerahllc/' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@aljazeerahpestdubai' },
]
