// Builds src/data/areas.json (city -> [[path, area name]]) from the content manifest,
// used by the "Areas we serve" section on the /pest-control/ landing page.
import fs from 'node:fs';

const raw = JSON.parse(fs.readFileSync('public/content/index.json', 'utf8'));
const manifest = Array.isArray(raw) ? raw : raw.pages;
const ORDER = ['Dubai', 'Sharjah', 'Abu Dhabi', 'Ajman'];

const cities = {};
for (const m of manifest) {
  if (m.k !== 'location' || !m.c) continue;
  const city = ORDER.includes(m.c) ? m.c : 'Other Emirates';
  (cities[city] ||= { hub: null, areas: [] });
  if (m.hub) cities[city].hub = m.p;
  else cities[city].areas.push([m.p, city === 'Other Emirates' ? `${m.a || m.h}, ${m.c}` : m.a || m.h]);
}
const out = [...ORDER, 'Other Emirates']
  .filter((c) => cities[c])
  .map((c) => ({
    city: c,
    hub: cities[c].hub,
    areas: cities[c].areas.sort((a, b) => a[1].localeCompare(b[1])),
  }));
fs.writeFileSync('src/data/areas.json', JSON.stringify(out));
console.log('areas.json:', out.map((c) => `${c.city} ${c.areas.length}`).join(', '));
