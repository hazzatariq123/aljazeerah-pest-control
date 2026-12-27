/**
 * Internal-link plan (silo structure). Every page links UP to its main page, DOWN to its own sub pages
 * and SIDEWAYS only to close relatives, so no page carries the same long list of links.
 *
 *   Home (Dubai) ─ Dubai areas            Sharjah / Ajman / Abu Dhabi ─ their areas + city guides
 *   /pest-control/ ─ pest services ─ guides about that pest
 *   /commercial-pest-control/ ─ business sectors      /residential-pest-control/ ─ villas + home guides
 *   /cleaning/ ─ general cleaning, elevator cleaning ─ their services
 *
 * Text uses [anchor](/path/) for links.
 */
import type { ManifestEntry } from './renderContent.ts';

export type Link = [href: string, label: string];

export const PEST_LINKS: Link[] = [
  ['/cockroach-pest-control/', 'Cockroach Control'],
  ['/bed-bug-pest-control/', 'Bed Bug Treatment'],
  ['/termite-control/', 'Termite Control'],
  ['/rat-pest-control-service/', 'Rat & Rodent Control'],
  ['/ant-pest-control/', 'Ant Control'],
  ['/pest-mosquito-control/', 'Mosquito Control'],
  ['/flies-pest-control/', 'Flies Control'],
  ['/bird-pest-control-dubai/', 'Bird Control'],
  ['/honey-bee-control-services/', 'Honey Bee Removal'],
  ['/wasp-control-services/', 'Wasp Control'],
  ['/lizard-pest-control-dubai/', 'Lizard Control'],
  ['/snake-control/', 'Snake Control'],
  ['/cat-pest-control/', 'Stray Cat Control'],
];

const COMMERCIAL_LINKS: Link[] = [
  ['/office-pest-control/', 'Office Pest Control'],
  ['/restaurant-pest-control/', 'Restaurant Pest Control'],
  ['/cafeteria-pest-control/', 'Cafeteria Pest Control'],
  ['/bakery-pest-control/', 'Bakery Pest Control'],
  ['/supermarket-pest-control/', 'Supermarket Pest Control'],
  ['/pest-control-in-shops/', 'Shop Pest Control'],
  ['/pest-control-in-salon/', 'Salon Pest Control'],
  ['/hotel-pest-control/', 'Hotel Pest Control'],
  ['/hospital-pest-control/', 'Hospital Pest Control'],
  ['/school-pest-control/', 'School Pest Control'],
  ['/university-pest-control/', 'University Pest Control'],
  ['/mosque-pest-control/', 'Mosque Pest Control'],
  ['/warehouse-pest-control/', 'Warehouse Pest Control'],
  ['/factory-pest-control/', 'Factory Pest Control'],
];

/** main pages that list their own sub pages */
export const CHILD_GRIDS: Record<string, { title: string; links: Link[] }> = {
  '/pest-control/': { title: 'Pest control services by pest', links: PEST_LINKS },
  '/commercial-pest-control/': { title: 'Commercial pest control by type of business', links: COMMERCIAL_LINKS },
  '/cleaning/': {
    title: 'Choose your cleaning service',
    links: [
      ['/cleaning/general-cleaning/', 'General Cleaning'],
      ['/cleaning/elevator-cleaning/', 'Elevator Cleaning'],
    ],
  },
  '/cleaning/general-cleaning/': {
    title: 'General cleaning services',
    links: [
      ['/cleaning/general-cleaning/villa-cleaning/', 'Villa Cleaning'],
      ['/cleaning/general-cleaning/glass-cleaning/', 'Glass Cleaning'],
      ['/cleaning/general-cleaning/water-tank-cleaning/', 'Water Tank Cleaning'],
    ],
  },
  '/cleaning/elevator-cleaning/': {
    title: 'Elevator care services',
    links: [
      ['/cleaning/elevator-cleaning/elevator-polishing/', 'Elevator Polishing'],
      ['/cleaning/elevator-cleaning/paper-removal/', 'Paper Removal'],
    ],
  },
};

/** the picture cards of all pests are links only on these pages (plus the city main pages) */
export const PEST_CARD_LINK_PAGES = new Set(['/about/', '/residential-pest-control/']);

/** one hand-written paragraph per page: links to its main page and its closest relatives */
export const SILO_TEXT: Record<string, string> = {
  // pest services
  '/pest-control/':
    'Tell us what kind of property you have and we plan the treatment around it. Families can start with [residential pest control](/residential-pest-control/), businesses with [commercial pest control and yearly contracts](/commercial-pest-control/). If the place also needs a deep clean, our team offers [cleaning services](/cleaning/) too.',
  '/cockroach-pest-control/':
    'Cockroaches often share kitchens and drains with [ants](/ant-pest-control/) and [flies](/flies-pest-control/), so ask us to check for them in the same visit. If you run a food business, see how we handle [pest control for restaurants](/restaurant-pest-control/). Not sure what you have? Our [general pest control in Dubai](/pest-control/) starts with a free inspection.',
  '/ant-pest-control/':
    'Food crumbs and moisture that bring ants also attract [cockroaches](/cockroach-pest-control/), and what looks like winged ants can be a sign of [termites](/termite-control/). For gardens and compounds, look at our [villa pest control](/villa-pest-control/). For several pests at once, choose [general pest control](/pest-control/).',
  '/bed-bug-pest-control/':
    'Bed bugs travel in luggage and furniture, which is why guest rooms need extra care: see [pest control for hotels](/hotel-pest-control/). At home, we can treat them as part of a full [residential pest control](/residential-pest-control/) visit. For any other insect, go back to our [pest control services](/pest-control/).',
  '/termite-control/':
    'Termites are easy to confuse with [ants](/ant-pest-control/), so an inspection comes first. Houses with gardens and wooden doors are most at risk, and our [villa pest control](/villa-pest-control/) page explains how we protect them. See all our [pest control services in Dubai](/pest-control/) for other problems.',
  '/rat-pest-control-service/':
    'Rats and mice follow food and storage, so shops, stores and logistics sites need a regular plan. Read about [warehouse pest control](/warehouse-pest-control/) and [supermarket pest control](/supermarket-pest-control/). Rodents also attract [snakes](/snake-control/) to outdoor areas. For a mixed problem, start with [general pest control](/pest-control/).',
  '/pest-mosquito-control/':
    'Mosquitoes breed in standing water, and so can some [flies](/flies-pest-control/) in blocked drains. Pools, plants and gardens need special attention, as explained on our [villa pest control](/villa-pest-control/) page. A neglected roof tank should also be cleaned: see [water tank cleaning](/cleaning/general-cleaning/water-tank-cleaning/). All treatments are listed under [pest control in Dubai](/pest-control/).',
  '/flies-pest-control/':
    'Flies are a hygiene risk wherever food is served, so we have separate plans for [cafeterias](/cafeteria-pest-control/) and [bakeries](/bakery-pest-control/). If you also see insects at night in the kitchen, check our [cockroach control](/cockroach-pest-control/). Other pests are covered in our [pest control services](/pest-control/).',
  '/bird-pest-control-dubai/':
    'Birds nest on roofs, ledges and AC units, and large open buildings give them plenty of space: see [factory pest control](/factory-pest-control/) and [mosque pest control](/mosque-pest-control/). Droppings on facades and windows can be removed with our [glass cleaning](/cleaning/general-cleaning/glass-cleaning/). For insects inside the building, use our [pest control service](/pest-control/).',
  '/honey-bee-control-services/':
    'Not sure if it is a bee or a wasp? Look at our [wasp control](/wasp-control-services/) page before you go near the nest. For school grounds and play areas, read about our [school pest control](/school-pest-control/). For everything else, see [all pest control services](/pest-control/).',
  '/wasp-control-services/':
    'A round, waxy comb usually belongs to bees, and those need [honey bee removal](/honey-bee-control-services/) instead. Balconies, trees and garden sheds are common nest spots, so ask for a wasp check during your [villa pest control](/villa-pest-control/) visit. See the full list of [pest control services](/pest-control/).',
  '/lizard-pest-control-dubai/':
    'Lizards come indoors to hunt insects. Reducing [ants](/ant-pest-control/) and [mosquitoes](/pest-mosquito-control/) takes away their food and helps the result last. We include this in our [residential pest control](/residential-pest-control/) and in [general pest control](/pest-control/).',
  '/snake-control/':
    'Snakes come close to buildings when there is prey, so [rat and rodent control](/rat-pest-control-service/) is part of long-term prevention. Farms, plots and storage yards should also read about [warehouse pest control](/warehouse-pest-control/). For insects and other pests, see our [pest control services](/pest-control/).',
  '/cat-pest-control/':
    'Stray cats gather where there is open waste and [rodents](/rat-pest-control-service/), so we look at both. This service is part of our [pest control in Dubai](/pest-control/) for compounds, towers and [residential buildings](/residential-pest-control/).',

  // home + business main pages
  '/residential-pest-control/':
    'Living in a house with a garden, pool or maid’s room? Our [villa pest control](/villa-pest-control/) page covers outdoor areas too. For a fresh start after the treatment, book [general cleaning](/cleaning/general-cleaning/). You can also compare every treatment on our [pest control services](/pest-control/) page.',
  '/villa-pest-control/':
    'A villa plan can combine [termite control](/termite-control/), [mosquito control](/pest-mosquito-control/) and [ant control](/ant-pest-control/). Moving in or preparing for guests? Add [villa cleaning](/cleaning/general-cleaning/villa-cleaning/). Apartments and townhouses are covered under [residential pest control](/residential-pest-control/).',
  '/commercial-pest-control/':
    'Need one treatment rather than a yearly contract? Choose from our [pest control services](/pest-control/). For shared buildings we also look after the lifts with [elevator cleaning](/cleaning/elevator-cleaning/).',

  // business sectors
  '/office-pest-control/':
    'Pantries and false ceilings can hide [cockroaches](/cockroach-pest-control/) and [mice](/rat-pest-control-service/). Ask about a yearly contract on our [commercial pest control](/commercial-pest-control/) page, and about [glass cleaning](/cleaning/general-cleaning/glass-cleaning/) for partitions and windows.',
  '/restaurant-pest-control/':
    'Kitchens need regular [cockroach control](/cockroach-pest-control/) and [fly control](/flies-pest-control/). If you also run a canteen or a pastry kitchen, see our plans for [cafeterias](/cafeteria-pest-control/) and [bakeries](/bakery-pest-control/). All of them can be put under one [commercial pest control contract](/commercial-pest-control/).',
  '/cafeteria-pest-control/':
    'Cafeterias face the same risks as [restaurants](/restaurant-pest-control/), mainly [cockroaches](/cockroach-pest-control/) and flies. If your canteen is inside a [school](/school-pest-control/), a [hospital](/hospital-pest-control/) or an [office](/office-pest-control/), those pages cover the rest of the building. See our [commercial pest control](/commercial-pest-control/) for yearly plans.',
  '/bakery-pest-control/':
    'Flour and sugar attract [ants](/ant-pest-control/) and [rodents](/rat-pest-control-service/), so storage is always inspected first. If your products are sold in-store, read about [supermarket pest control](/supermarket-pest-control/) as well. Ongoing visits are planned under [commercial pest control](/commercial-pest-control/).',
  '/supermarket-pest-control/':
    'Loading bays and back stores are where [rodent control](/rat-pest-control-service/) matters most. We treat the shop floor and your [warehouse](/warehouse-pest-control/) on the same schedule, and smaller outlets can use our [pest control for shops](/pest-control-in-shops/). Contracts are explained under [commercial pest control](/commercial-pest-control/).',
  '/pest-control-in-shops/':
    'Stock rooms and packaging can hide [cockroaches](/cockroach-pest-control/) and rodents. Larger food stores should look at [supermarket pest control](/supermarket-pest-control/), and beauty businesses at [salon pest control](/pest-control-in-salon/). See [commercial pest control](/commercial-pest-control/) for regular visits.',
  '/pest-control-in-salon/':
    'Warm, damp wash areas attract [cockroaches](/cockroach-pest-control/) and [ants](/ant-pest-control/). If your salon is inside a hotel or a mall, compare it with our [hotel pest control](/hotel-pest-control/) and [shop pest control](/pest-control-in-shops/). Yearly plans are part of [commercial pest control](/commercial-pest-control/).',
  '/hotel-pest-control/':
    'Guest rooms are checked for [bed bugs](/bed-bug-pest-control/), and hotel kitchens follow the same plan as our [restaurant pest control](/restaurant-pest-control/). To keep lobbies and lifts presentable, ask for [elevator polishing](/cleaning/elevator-cleaning/elevator-polishing/). Contracts are covered under [commercial pest control](/commercial-pest-control/).',
  '/hospital-pest-control/':
    'Patient areas need careful, planned work against [cockroaches](/cockroach-pest-control/) and [flies](/flies-pest-control/). Hospital kitchens can follow our [cafeteria pest control](/cafeteria-pest-control/) plan. For clinics and larger sites, see [commercial pest control](/commercial-pest-control/) with scheduled visits.',
  '/school-pest-control/':
    'Outdoor play areas are checked for [bees](/honey-bee-control-services/) and [mosquitoes](/pest-mosquito-control/), classrooms for crawling insects. Colleges and campuses have their own [university pest control](/university-pest-control/) plan. Holiday and term-time visits are arranged through [commercial pest control](/commercial-pest-control/).',
  '/university-pest-control/':
    'Student housing is inspected for [bed bugs](/bed-bug-pest-control/), and food courts follow our [cafeteria pest control](/cafeteria-pest-control/) plan. Younger age groups are covered under [school pest control](/school-pest-control/). Ask about a campus contract on our [commercial pest control](/commercial-pest-control/) page.',
  '/mosque-pest-control/':
    'Domes, ledges and courtyards often need [bird control](/bird-pest-control-dubai/), and carpets and wooden fittings are checked for [termites](/termite-control/). Ablution areas also benefit from [water tank cleaning](/cleaning/general-cleaning/water-tank-cleaning/). See [commercial pest control](/commercial-pest-control/) for regular visits.',
  '/warehouse-pest-control/':
    'Stored goods need [rat and rodent control](/rat-pest-control-service/) first, and open plots may need [snake control](/snake-control/). Production sites are covered under [factory pest control](/factory-pest-control/). Visits and reports can be fixed in a [commercial pest control contract](/commercial-pest-control/).',
  '/factory-pest-control/':
    'High roofs and open gates bring [birds](/bird-pest-control-dubai/) and [rodents](/rat-pest-control-service/) inside. Raw materials and finished goods can be protected with our [warehouse pest control](/warehouse-pest-control/). For yearly plans, see [commercial pest control](/commercial-pest-control/).',

  // cleaning
  '/cleaning/':
    'Cleaning works best together with prevention. If you have seen insects or droppings, book [pest control](/pest-control/) first and the cleaning after it.',
  '/cleaning/general-cleaning/':
    'General cleaning is one part of our [cleaning services](/cleaning/). Homes that also need a treatment can combine it with [residential pest control](/residential-pest-control/).',
  '/cleaning/general-cleaning/villa-cleaning/':
    'Before you move in, you can also book [water tank cleaning](/cleaning/general-cleaning/water-tank-cleaning/) and [villa pest control](/villa-pest-control/). For apartments and offices, see [general cleaning](/cleaning/general-cleaning/).',
  '/cleaning/general-cleaning/glass-cleaning/':
    'Windows can be cleaned on their own or as part of a full [villa cleaning](/cleaning/general-cleaning/villa-cleaning/). Business premises can add it to [office pest control](/office-pest-control/) visits. Go back to [general cleaning](/cleaning/general-cleaning/) for the other options.',
  '/cleaning/general-cleaning/water-tank-cleaning/':
    'A clean tank is one part of a healthy home. You can combine it with [villa cleaning](/cleaning/general-cleaning/villa-cleaning/), and if there is standing water around the property, ask about [mosquito control](/pest-mosquito-control/). More options are on our [general cleaning](/cleaning/general-cleaning/) page.',
  '/cleaning/elevator-cleaning/':
    'Lifts are used by everyone in the building, so we include them in our wider [cleaning services](/cleaning/). Building managers can add them to a [commercial pest control](/commercial-pest-control/) contract.',
  '/cleaning/elevator-cleaning/elevator-polishing/':
    'Stickers and old notices should come off before polishing, which is what our [paper removal](/cleaning/elevator-cleaning/paper-removal/) service is for. For regular upkeep, see [elevator cleaning](/cleaning/elevator-cleaning/).',
  '/cleaning/elevator-cleaning/paper-removal/':
    'Once the paper is gone, [elevator polishing](/cleaning/elevator-cleaning/elevator-polishing/) brings back the shine. For regular upkeep, see [elevator cleaning](/cleaning/elevator-cleaning/).',

  // company pages
  '/about/':
    'We work in homes and in businesses. Read more about [residential pest control](/residential-pest-control/), [commercial pest control](/commercial-pest-control/) and our [cleaning services](/cleaning/), or [contact our team](/contact/) for a free inspection.',
  '/contact/':
    'We cover Dubai and the other emirates. For local details, see [pest control in Sharjah](/pest-control-sharjah/), [pest control in Ajman](/pest-control-ajman/) and [pest control in Abu Dhabi](/pest-control-abu-dhabi/), or look through our [pest control services](/pest-control/) before you call.',
  '/gallery/':
    'These photos show our own team at work. Find out more about our [pest control services](/pest-control/), our work for [businesses](/commercial-pest-control/) and the people [behind the company](/about/).',
  '/blog/':
    'Reading is a good start, but an active infestation needs treatment. See our [pest control services in Dubai](/pest-control/) for the pest you are dealing with.',
};

// ---------------------------------------------------------------- blog guides

type Silo = { id: string; re: RegExp; up: string; text: string };
const word = (w: string) => new RegExp(`(^|[-/])(${w})(?=[-/])`);
/** first match wins; `up` is the page every guide in the group supports */
const POST_SILOS: Silo[] = [
  { id: 'cleaning', re: word('cleaning'), up: '/cleaning/', text: 'Want it done for you? See our [cleaning services in Dubai](/cleaning/).' },
  { id: 'cockroach', re: word('cockroach|cockroaches|roach|roaches'), up: '/cockroach-pest-control/', text: 'Seeing them at your place already? Our [cockroach control service](/cockroach-pest-control/) starts with a free inspection.' },
  { id: 'bedbug', re: /bed-bugs?/, up: '/bed-bug-pest-control/', text: 'If you have bites or marks on the mattress, our [bed bug treatment in Dubai](/bed-bug-pest-control/) page explains what happens next.' },
  { id: 'termite', re: word('termites?'), up: '/termite-control/', text: 'To protect doors, frames and floors, see how our [termite control service](/termite-control/) works.' },
  { id: 'mosquito', re: word('mosquito'), up: '/pest-mosquito-control/', text: 'For gardens, drains and pool areas, see our [mosquito control service](/pest-mosquito-control/).' },
  { id: 'bee', re: word('bee'), up: '/honey-bee-control-services/', text: 'Never touch a swarm yourself. Our team does safe [honey bee removal](/honey-bee-control-services/).' },
  { id: 'wasp', re: word('wasps?'), up: '/wasp-control-services/', text: 'Found a nest? Keep away from it and ask for our [wasp control service](/wasp-control-services/).' },
  { id: 'bird', re: word('birds?'), up: '/bird-pest-control-dubai/', text: 'For netting, spikes and nest removal, see our [bird control in Dubai](/bird-pest-control-dubai/).' },
  { id: 'snake', re: word('snakes?'), up: '/snake-control/', text: 'If you see one, keep your distance and call our [snake control team](/snake-control/).' },
  { id: 'lizard', re: word('lizards?'), up: '/lizard-pest-control-dubai/', text: 'To keep them out of your rooms, see our [lizard control service](/lizard-pest-control-dubai/).' },
  { id: 'rodent', re: word('rats?|rodents?|mice'), up: '/rat-pest-control-service/', text: 'If you hear scratching or find droppings, our [rat and rodent control](/rat-pest-control-service/) team can inspect the property.' },
  { id: 'ant', re: word('ants?'), up: '/ant-pest-control/', text: 'If the trail keeps coming back, our [ant control service](/ant-pest-control/) treats the nest itself.' },
  { id: 'fly', re: word('fly|flies|gnats'), up: '/flies-pest-control/', text: 'For kitchens, bins and outdoor seating, see our [fly control service](/flies-pest-control/).' },
  { id: 'sharjah', re: word('sharjah'), up: '/pest-control-sharjah/', text: 'For local service and areas, see our [pest control in Sharjah](/pest-control-sharjah/) page.' },
  { id: 'ajman', re: word('ajman'), up: '/pest-control-ajman/', text: 'For local service and areas, see our [pest control in Ajman](/pest-control-ajman/) page.' },
  { id: 'abudhabi', re: word('abu-dhabi'), up: '/pest-control-abu-dhabi/', text: 'For local service and areas, see our [pest control in Abu Dhabi](/pest-control-abu-dhabi/) page.' },
  { id: 'business', re: /office-pest|commercial|on-property-and-business|public-storage|perimeter|monthly/, up: '/commercial-pest-control/', text: 'For workplaces and shared buildings, see our [commercial pest control](/commercial-pest-control/) and yearly contracts.' },
  { id: 'home', re: /-home\/|at-home|home-pest|living|in-house|apartments|newborn|babies|pregnan|for-pets|garden|town-square/, up: '/residential-pest-control/', text: 'For flats, villas and family homes, see our [residential pest control](/residential-pest-control/).' },
  { id: 'general', re: /./, up: '/pest-control/', text: 'To see the treatments we offer, visit our [pest control services in Dubai](/pest-control/).' },
];
const siloOf = (path: string) => POST_SILOS.find((s) => s.re.test(path)) as Silo;

const posts = (manifest: ManifestEntry[]) =>
  manifest
    .filter((m) => m.k === 'post' && m.p !== '/blog/')
    .sort((a, b) => (b.dt || '').localeCompare(a.dt || '') || a.p.localeCompare(b.p));
const asLink = (m: ManifestEntry): Link => [m.p, m.h || m.t];

/** guides next to this one inside its own topic (a ring, so every guide is linked by others) */
export function siblingPosts(path: string, manifest: ManifestEntry[], n = 4): Link[] {
  const group = posts(manifest).filter((m) => siloOf(m.p).id === siloOf(path).id);
  const i = group.findIndex((m) => m.p === path);
  return Array.from({ length: Math.min(n, group.length - 1) }, (_, k) => asLink(group[(i + 1 + k) % group.length]));
}

/** newest guides that support a main or service page */
export const guidesFor = (path: string, manifest: ManifestEntry[], n = 4): Link[] =>
  posts(manifest)
    .filter((m) => siloOf(m.p).up === path)
    .slice(0, n)
    .map(asLink);

/** sentence that sends the reader from a guide to its service page */
export const postUpText = (path: string) => siloOf(path);

// ---------------------------------------------------------------- areas

/** areas in map order (neighbours next to each other); anything not listed follows in A-Z order */
const AREA_WALK: Record<string, string> = {
  Dubai:
    'Jebel Ali Beach|Jebel Ali Industrial Area|Jebel Ali|Jebel Ali Village|Al Furjan|Discovery Gardens|Al Nakheel|Dubai Investment Park|Dubai South|Damac Hills 2|Remraam|Mudon|Damac Hills|Damac Hills 1|Al Qudra|Arabian Ranches|Motor City|Dubai Sports City|Production City|JVT|JVC|Dubai Science Park|Al Barsha|Barsha Heights|Tecom|The Greens|The Views|Emaar Building|The Springs|The Meadows|Jumeirah Park|JLT|Marina|JBR|Bluewaters Island|Palm Jumeirah|Dubai Media City|Dubai Internet City|Umm Suqeim|Al Safa|Al Quoz|Al Khail Gate|Dubai Hills Estate|Al Barari|Living Legends Villa|Living Legends Villas|Majan|The Villa|Dubai Silicon Oasis|Rimal|Al Athbah|Khawaneej|Al Mizhar|Mirdif|Al Warqa|International City|Warsan 1|International City Phase 2|Warsan 2|Warsan 3|Warsan 4|Al Aweer|Ras Al Khor|Nad Al Sheba|Nad Al Hamar|Rashidiya|Dubai Festival City|Dubai Creek Harbour|Al Jaddaf|Dubai Design District|Business Bay|Downtown|City Walk|Al Wasl|Jumeirah|Satwa|Zabeel Area|Oud Metha|Al Karama|Al Mankhool|Bur Dubai|Deira|Al Nahda|Al Qusais|Muhaisnah|Muhaisnah 1|Muhaisnah 2|Muhaisnah 3|Muhaisnah 4',
  Sharjah:
    'Al Nahda|Al Taawun|Al Mamzar|Al Khan|Al Qasba|Al Majaz|Corniche Al Buhaira|Al Layyeh|Al Khezamia|Al Qasimia|Al Wahda|King Faisal Street|Abu Shagara|Bu Tina|Al Nud|Al Mansura|Al Majarra|Al Nabba|Al Ghubaiba|Rolla|Al Musalla|Maysaloon|Al Sharq|Al Rifa|Al Ramla|Al Sabkha|Al Ghafiya|Al Yarmook|Samnan|Al Azra|Halwan Suburb|Mughaidar Suburb|Al Hazana|Al Taaruf|Sharjah Industrial Area|Muwaileh|University City|Al Suyoh|Al Barashi|Emirates Industrial City',
  Ajman:
    'Ajman Corniche|Ajman Corniche Residences|Ajman Marina|Al Zorah|Al Rashidiya|Ajman One Towers|Horizon Towers|Falcon Towers|Al Khor Towers|Conqueror Tower|City Towers|Al Bustan|Al Nuaimiya|Al Karama|Al Sawan|Al Rawda|Al Mowaihat|Sheikh Ammar Road|Al Hamidiya|Ajman Free Zone|Ajman Industrial Area|Ajman Pearl Towers|Garden City|Emirates City|Al Yasmeen|Al Zahra|Ajman Uptown|Manama',
  'Abu Dhabi':
    'Al Mina|Tourist Club Area|Al Zahiyah|Maryah Island|Al Reem Island|Najmat Abu Dhabi|Saadiyat Island|Electra Street|Hamdan Street|Al Markaziyah|Al Danah|Corniche Area|Al Khalidiyah|Al Marina|Al Bateen|Nareel Island|Al Manaseer|Al Karamah|Al Rawdah|Al Mushrif|Al Musalla|Muroor Road|Airport Road|Defense Street|Al Maqtaa|Bain Al Jessrain|Zayed City|Khalifa City A|Masdar City|Al Raha Beach|Al Zeina|Yas Island|Yas Acres|West Yas|Al Falah City|Bloom Gardens|Khalifa City B|Shakhbout City|Mohammed Bin Zayed City|Mussafah|Baniyas|Al Wathba|Al Shamkha|Al Reef|Hydra Village|Al Bahia|Al Samha|Al Ghadeer|Khalifa Port|Al Dhafrah',
};
const walkIndex = (city: string, area: string) => {
  const i = (AREA_WALK[city] || '').split('|').indexOf(area);
  return i < 0 ? 999 : i;
};

const areaLabel = (m: ManifestEntry): Link => [m.p, `Pest Control ${m.a || m.h}`];
const HUB_CITIES = new Set(['Dubai', 'Sharjah', 'Ajman', 'Abu Dhabi']);
/** Al Ain belongs to the emirate of Abu Dhabi; the smaller emirates have no page of their own */
const hubCity = (m: ManifestEntry) => (m.c === 'Al Ain' ? 'Abu Dhabi' : m.c);
const groupOf = (m: ManifestEntry) => (HUB_CITIES.has(m.c || '') ? (m.c as string) : 'the UAE');

/** six nearest areas: three before and three after this one on the walk */
export function nearbyAreas(me: ManifestEntry, manifest: ManifestEntry[], n = 6): { group: string; links: Link[] } {
  const group = groupOf(me);
  const ring = manifest
    .filter((m) => m.k === 'location' && !m.hub && groupOf(m) === group)
    .sort(
      (a, b) =>
        walkIndex(group, a.a || '') - walkIndex(group, b.a || '') ||
        (group === 'the UAE' ? (a.c || '~').localeCompare(b.c || '~') : 0) ||
        (a.a || '').localeCompare(b.a || '') ||
        a.p.localeCompare(b.p)
    );
  const i = ring.findIndex((m) => m.p === me.p);
  const half = Math.floor(n / 2);
  const out: Link[] = [];
  for (let d = -half; d <= half; d++) if (d) out.push(areaLabel(ring[(i + d + ring.length) % ring.length]));
  return { group, links: out };
}

/** areas in emirates without a main page, shown on the closest city page */
export function outerAreas(city: string, manifest: ManifestEntry[]): { title: string; links: Link[] } {
  const pick = (cs: (string | undefined)[]) =>
    manifest.filter((m) => m.k === 'location' && !m.hub && cs.includes(m.c)).map((m) => [m.p, `Pest Control ${m.a}`] as Link);
  if (city === 'Abu Dhabi') return { title: 'Pest control in Al Ain', links: pick(['Al Ain']) };
  if (city === 'Ajman') return { title: 'Also covered in the northern emirates', links: pick(['Umm Al Quwain', 'Ras Al Khaimah', 'Al Muntazah', undefined]) };
  if (city === 'Sharjah') return { title: 'Also covered on the east coast', links: pick(['Fujairah']) };
  return { title: '', links: [] };
}

const hash = (s: string) => {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h;
};
const PEST_ANCHOR: Link[] = [
  ['/cockroach-pest-control/', 'cockroach control'],
  ['/bed-bug-pest-control/', 'bed bug treatment'],
  ['/termite-control/', 'termite control'],
  ['/rat-pest-control-service/', 'rat and mouse control'],
  ['/ant-pest-control/', 'ant control'],
  ['/pest-mosquito-control/', 'mosquito control'],
  ['/flies-pest-control/', 'fly control'],
  ['/bird-pest-control-dubai/', 'bird control'],
  ['/lizard-pest-control-dubai/', 'lizard control'],
  ['/wasp-control-services/', 'wasp nest removal'],
  ['/honey-bee-control-services/', 'honey bee removal'],
  ['/snake-control/', 'snake removal'],
];
/** short paragraph for an area page: its city page, two treatments, and homes or businesses */
export function areaText(me: ManifestEntry, manifest: ManifestEntry[]): string {
  const h = hash(me.p);
  const a = me.a || 'your area';
  const city = hubCity(me);
  const hub = manifest.find((m) => m.hub && m.c === city);
  const upCity = hub ? `[pest control in ${city}](${hub.p})` : '[pest control company in Dubai](/)';
  const p1 = PEST_ANCHOR[h % 12];
  const p2 = PEST_ANCHOR[(h + 1 + ((h >>> 5) % 11)) % 12];
  const l = ([href, t]: Link) => `[${t}](${href})`;
  const biz = /industrial|free zone|port|internet city|media city|design district|science park|production city|business bay|investment park/i.test(a);
  const villa = /villa|ranches|springs|meadows|hills|mudon|garden|khawaneej|mizhar|barari|yas acres|reef/i.test(a);
  const sector = biz
    ? 'Offices, shops and warehouses can ask for a [commercial pest control](/commercial-pest-control/) plan.'
    : villa
      ? 'For houses with gardens, read about our [villa pest control](/villa-pest-control/).'
      : (h >>> 3) % 3 === 0
        ? 'Shops, offices and restaurants can ask for a [commercial pest control](/commercial-pest-control/) plan.'
        : 'Families in flats and houses can read about our [residential pest control](/residential-pest-control/).';
  const wide = hub ? `For the other areas we cover nearby, see ${upCity}.` : me.c === 'Dubai' ? `${a} is one of the communities we cover as a ${upCity}.` : `We are a ${upCity} and also visit ${a}.`;
  const v = [
    `Know which pest you have in ${a}? Go straight to ${l(p1)} or ${l(p2)}. ${sector} ${wide}`,
    `${wide} The treatment depends on the pest, for example ${l(p1)} or ${l(p2)}. ${sector}`,
    `${sector} For one specific problem in ${a}, see ${l(p1)} and ${l(p2)}. ${wide}`,
    `Our ${a} visits start with an inspection, then the right treatment, such as ${l(p1)} or ${l(p2)}. ${wide} ${sector}`,
  ];
  return v[(h >>> 7) % 4];
}

/** visible breadcrumb and BreadcrumbList schema */
export function crumbsFor(path: string, manifest: ManifestEntry[]): Link[] {
  const me = manifest.find((m) => m.p === path);
  const out: Link[] = [['/', 'Home']];
  if (!me) return out;
  if (me.k === 'location' && !me.hub) {
    const hub = manifest.find((m) => m.hub && m.c === hubCity(me));
    if (hub) out.push([hub.p, `Pest Control ${hub.c}`]);
  } else if (me.k === 'post' || path.startsWith('/category/')) {
    out.push(['/blog/', 'Blog']);
  } else if (me.k === 'service' || path === '/cat-pest-control/') {
    if (!path.startsWith('/cleaning/')) {
      if (path !== '/pest-control/') out.push(['/pest-control/', 'Pest Control']);
    } else {
      if (path !== '/cleaning/') out.push(['/cleaning/', 'Cleaning']);
      if (/^\/cleaning\/general-cleaning\/./.test(path)) out.push(['/cleaning/general-cleaning/', 'General Cleaning']);
      if (/^\/cleaning\/elevator-cleaning\/./.test(path)) out.push(['/cleaning/elevator-cleaning/', 'Elevator Cleaning']);
    }
  } else if (me.k === 'sector') {
    if (path === '/villa-pest-control/') out.push(['/residential-pest-control/', 'Residential']);
    else if (path !== '/residential-pest-control/' && path !== '/commercial-pest-control/') out.push(['/commercial-pest-control/', 'Commercial']);
  }
  return out;
}

const NAMES: Record<string, string> = {
  '/pest-control/': 'Pest Control',
  '/cleaning/': 'Cleaning',
  '/cleaning/general-cleaning/': 'General Cleaning',
  '/cleaning/general-cleaning/villa-cleaning/': 'Villa Cleaning',
  '/cleaning/general-cleaning/glass-cleaning/': 'Glass Cleaning',
  '/cleaning/general-cleaning/water-tank-cleaning/': 'Water Tank Cleaning',
  '/cleaning/elevator-cleaning/': 'Elevator Cleaning',
  '/cleaning/elevator-cleaning/elevator-polishing/': 'Elevator Polishing',
  '/cleaning/elevator-cleaning/paper-removal/': 'Paper Removal',
  '/residential-pest-control/': 'Residential Pest Control',
  '/commercial-pest-control/': 'Commercial Pest Control',
  '/villa-pest-control/': 'Villa Pest Control',
  '/about/': 'About Us',
  '/contact/': 'Contact Us',
  '/gallery/': 'Gallery',
  '/blog/': 'Blog',
};
for (const [h, l] of [...PEST_LINKS, ...COMMERCIAL_LINKS]) NAMES[h] = l;
/** short name of the page itself, last item of the breadcrumb */
export const crumbName = (me: ManifestEntry | undefined, fallback: string) =>
  !me ? fallback : NAMES[me.p] || (me.k === 'location' ? `Pest Control ${me.hub ? me.c : me.a || me.h}` : me.h || me.t);
