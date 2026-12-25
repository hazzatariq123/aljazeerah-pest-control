// Al Jazeerah offices: Google Maps business listings (from the share links the owner provided).
// Embeds use Google's key-less "output=embed" URL; "directions" opens the real listing.
export interface Office {
  city: string;
  name: string;
  area: string;
  query: string;
  directions: string;
  phone: string;
  tel: string;
}

export const OFFICES: Record<'dubai' | 'sharjah', Office> = {
  dubai: {
    city: 'Dubai',
    name: 'Al Jazeerah Pest Control Dubai',
    area: 'Warsan First, England Cluster, Dubai',
    query: 'Al Jazeerah Pest Control Dubai - Warsan First - England Cluster - Dubai',
    directions: 'https://maps.app.goo.gl/Wtt94r6f4vgoSroF9',
    phone: '04 450 3654',
    tel: '+97144503654',
  },
  sharjah: {
    city: 'Sharjah',
    name: 'Al Jazeerah Pest Control Sharjah',
    area: 'Muwaileh Commercial, Industrial Area, Sharjah',
    query: 'Al Jazeerah Pest Control Sharjah - Muwaileh Commercial - Industrial Area - Sharjah',
    directions: 'https://maps.app.goo.gl/u3ohWz1bfyj9zYNr9',
    phone: '06 535 8500',
    tel: '+97165358500',
  },
};

export const mapEmbedUrl = (o: Office) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(o.query)}&z=15&output=embed`;
