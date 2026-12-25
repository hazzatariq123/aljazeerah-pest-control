// Expertise / process / pricing guides shown at the bottom of every pest page.
// Plain data only (this file is also loaded by scripts/prerender.mjs through Node type stripping).
//
// STARTING PRICES — fill in the minimum starting quote in AED for each page.
// While a value is null the page explains how the quote works without a number;
// as soon as a number is set, "Starting from AED …" appears on that page and in its structured data.
export const STARTING_PRICES: Record<string, number | null> = {
  '/pest-control/': null,
  '/cockroach-pest-control/': null,
  '/ant-pest-control/': null,
  '/bed-bug-pest-control/': null,
  '/termite-control/': null,
  '/rat-pest-control-service/': null,
  '/pest-mosquito-control/': null,
  '/flies-pest-control/': null,
  '/bird-pest-control-dubai/': null,
  '/honey-bee-control-services/': null,
  '/lizard-pest-control-dubai/': null,
  '/wasp-control-services/': null,
  '/snake-control/': null,
};

export interface PestGuide {
  /** short service name used in headings, e.g. "Cockroach Control" */
  name: string;
  /** lower-case pest noun used in sentences, e.g. "cockroach" */
  noun: string;
  expertise: string[];
  process: { step: string; text: string }[];
  /** what the final price depends on (sentence fragment) */
  priceFactors: string;
  /** one extra pest-specific pricing sentence */
  priceNote: string;
}

export const PEST_GUIDES: Record<string, PestGuide> = {
  '/pest-control/': {
    name: 'Pest Control',
    noun: 'pest',
    expertise: [
      'Al Jazeerah Pest Control has protected homes, villas, offices, restaurants and warehouses in Dubai for more than a decade. Our 35 in-house technicians are trained and certified, and every treatment we use is approved by Dubai Municipality, so your property stays safe and fully compliant.',
      'Dubai’s heat, air-conditioned interiors and dense buildings give pests food, water and shelter all year. That is why we never use one spray for every problem. We identify the exact pest, find where it breeds and how it gets in, and then choose the treatment that removes it at the source: gel baits for cockroaches, colony baits for ants, bait stations for rodents and larvicides for mosquitoes.',
    ],
    process: [
      { step: 'Free site inspection', text: 'A technician checks kitchens, bathrooms, drains, store rooms, gardens and entry points, identifies every pest present and finds the conditions that attract them.' },
      { step: 'Clear treatment plan and quote', text: 'You get a written plan that explains what we will treat, which approved products we will use, how long it takes and what it costs, before any work starts.' },
      { step: 'Targeted treatment', text: 'We treat the nests, harbourages and entry routes, not just the visible pests, using methods matched to each species and safe for families, pets and staff when used as directed.' },
      { step: 'Prevention advice and follow-up', text: 'We show you which gaps to seal and which habits to change, and we schedule a follow-up visit where the pest’s life cycle needs one.' },
    ],
    priceFactors: 'the type of pest, the size of your apartment, villa or business premises, how far the infestation has spread, and whether you need a one-time treatment or regular scheduled visits',
    priceNote: 'Treating several pests in the same visit usually costs less than booking them separately, and businesses can choose a regular service plan for year-round protection.',
  },
  '/cockroach-pest-control/': {
    name: 'Cockroach Control',
    noun: 'cockroach',
    expertise: [
      'Cockroaches are the most common pest we treat in Dubai. Two species cause most problems: the small German cockroach, which lives inside kitchens, cabinets and appliances, and the larger American cockroach, which travels up from drains, sewer lines and shafts. Each needs a different treatment, and our technicians know how to tell them apart in the first minutes of an inspection.',
      'Spraying alone rarely solves a cockroach problem, because the eggs are protected in a hard case and hatch after the spray has dried. Our certified team combines gel baiting in cracks and hinges, growth regulators that stop young roaches from breeding, and drain and shaft treatments, all using Dubai Municipality-approved products.',
    ],
    process: [
      { step: 'Inspection and species check', text: 'We look behind the fridge and cooker, under sinks, inside cabinet hinges, in bathroom and floor drains and around pipe openings to find where the roaches hide and breed.' },
      { step: 'Gel baiting and crack treatment', text: 'Bait is placed exactly where cockroaches feed, so they carry it back to their hiding places and the colony is reduced from the inside.' },
      { step: 'Drain and entry-point treatment', text: 'Floor drains, gully traps and pipe gaps are treated to stop American cockroaches coming up from the building’s drainage system.' },
      { step: 'Follow-up treatment', text: 'Because cockroach eggs hatch over the following weeks, we recommend a follow-up visit to catch the next generation before it can breed.' },
    ],
    priceFactors: 'the size of your apartment, villa, restaurant or office, the cockroach species, how heavy the infestation is, and whether a follow-up treatment is needed',
    priceNote: 'Kitchens in restaurants and food businesses usually need a regular treatment schedule, which we price as a plan rather than as single visits.',
  },
  '/ant-pest-control/': {
    name: 'Ant Control',
    noun: 'ant',
    expertise: [
      'Ants are hard to remove because the ants you see are only a small part of the colony. In Dubai homes we mostly deal with tiny pharaoh and ghost ants that nest inside walls and kitchen units, and black garden ants that come in from villa gardens and terraces. Our technicians identify the species first, because the wrong treatment can make an ant problem worse.',
      'Spraying pharaoh ants, for example, can make the colony split into several new nests. That is why our certified team relies on slow-acting baits that worker ants carry back to the nest and share with the queen, combined with targeted treatment of the outside trails and entry points. All products are approved by Dubai Municipality.',
    ],
    process: [
      { step: 'Trail and nest inspection', text: 'We follow the ant trails to find where they enter, where they feed and, wherever possible, where the nest is located.' },
      { step: 'Species-matched baiting', text: 'Baits are chosen to match what that species eats, sugar or protein, and placed along the trails so workers carry them back to the colony.' },
      { step: 'Perimeter and entry treatment', text: 'For garden ants we treat the outside perimeter, door thresholds and wall gaps so new ants cannot walk straight back in.' },
      { step: 'Check and prevention advice', text: 'We check the result, advise on food storage and moisture, and repeat the baiting if part of the colony survives.' },
    ],
    priceFactors: 'the ant species, the number of rooms or the garden area affected, how many nests are active, and whether the colony is inside the walls or outside',
    priceNote: 'Indoor colonies of tiny ants often need a second baiting visit, which we include in your quote when it is needed so there are no surprises.',
  },
  '/bed-bug-pest-control/': {
    name: 'Bed Bug Treatment',
    noun: 'bed bug',
    expertise: [
      'Bed bugs are one of the hardest pests to remove without professional help. They hide in mattress seams, bed frames, headboards, sofa joints, curtains and behind skirting boards, and they travel into Dubai homes in luggage, second-hand furniture and laundry. A single missed hiding place is enough for them to return.',
      'Our technicians are trained to find every harbourage, not just the bed. We treat the whole room with Dubai Municipality-approved products and plan a second treatment because bed bug eggs are protected and hatch after the first visit. This two-stage approach is what makes the result last.',
    ],
    process: [
      { step: 'Room-by-room inspection', text: 'We check mattresses, bed frames, headboards, sofas, curtains, furniture joints and wall gaps to map exactly how far the bed bugs have spread.' },
      { step: 'Preparation checklist', text: 'Before treatment we give you a simple checklist, such as washing bedding on a hot cycle and clearing items from under the bed, so the treatment can reach every hiding place.' },
      { step: 'Full treatment of affected rooms', text: 'Every seam, crack and joint where bed bugs can hide is treated, including furniture and areas next to the beds.' },
      { step: 'Second treatment', text: 'A follow-up visit about two weeks later kills the bugs that hatch from eggs after the first treatment.' },
    ],
    priceFactors: 'the number of bedrooms and beds, the amount of upholstered furniture, how far the bed bugs have spread, and whether a second treatment is required',
    priceNote: 'Because a second treatment is usually essential for bed bugs, we quote the complete programme up front instead of a single visit.',
  },
  '/termite-control/': {
    name: 'Termite Control',
    noun: 'termite',
    expertise: [
      'Termites cause silent damage. In Dubai, subterranean termites travel underground and through mud tubes into door frames, skirting, cupboards, wooden floors and even electrical cabling, and the damage is often found only when wood sounds hollow or starts to crumble.',
      'Our technicians are trained to read the signs: mud tubes on walls, discarded wings near windows, blistered paint and hollow timber. We use Dubai Municipality-approved soil treatments that create a protective barrier around the building, together with targeted treatment of infested wood.',
    ],
    process: [
      { step: 'Termite inspection', text: 'We inspect the building and its surroundings for mud tubes, damaged wood, swarmers and moisture problems, and confirm how the termites are getting in.' },
      { step: 'Treatment plan', text: 'We explain where the barrier will be applied, which wood needs direct treatment, and what you need to do before and after the work.' },
      { step: 'Treatment of soil and infested wood', text: 'The treatment is applied around the foundation and into affected wood so termites already inside the building are killed and new ones cannot cross the barrier.' },
      { step: 'Monitoring and moisture advice', text: 'We check the treated areas and advise on leaks, irrigation and wood stored against walls, which attract termites back.' },
    ],
    priceFactors: 'the size and type of the property, the length of the perimeter that needs a barrier, and how much wood is already damaged',
    priceNote: 'Treating termites early costs far less than replacing damaged doors, floors and cupboards later, so we quote straight after the inspection.',
  },
  '/rat-pest-control-service/': {
    name: 'Rat & Rodent Control',
    noun: 'rat and mouse',
    expertise: [
      'Rats and mice damage food, gnaw through cables and pipes, and spread disease through their droppings and urine. In Dubai we deal mostly with roof rats that climb through ceilings, shafts and gardens, Norway rats that live near drains and refuse areas, and house mice that squeeze through gaps the width of a pencil.',
      'Our technicians are trained in rodent behaviour, which matters because rats avoid new objects and quickly learn to avoid poorly placed traps. We combine tamper-resistant bait stations, traps placed on the routes rodents actually use, and proofing of the gaps they use to get in. All products are Dubai Municipality-approved and placed safely away from children and pets.',
    ],
    process: [
      { step: 'Rodent survey', text: 'We look for droppings, gnaw marks, grease marks and runways to find the nests, feeding areas and entry points.' },
      { step: 'Baiting and trapping', text: 'Tamper-resistant bait stations and traps are placed along active runways inside and outside the property.' },
      { step: 'Proofing entry points', text: 'We identify and seal or advise on sealing the gaps around pipes, doors, vents and ceiling voids that rodents use to enter.' },
      { step: 'Monitoring visits', text: 'We return to check the stations, remove activity and confirm that the rodents are gone before closing the job.' },
    ],
    priceFactors: 'the size of the property, the number of bait stations needed, whether the rodents are rats or mice, how many entry points must be proofed, and the number of monitoring visits',
    priceNote: 'Warehouses, restaurants and buildings with ongoing outside pressure usually need a regular bait station programme, which we price as a plan.',
  },
  '/pest-mosquito-control/': {
    name: 'Mosquito Control',
    noun: 'mosquito',
    expertise: [
      'Mosquitoes in Dubai breed in surprisingly small amounts of standing water: plant saucers, AC drip trays, blocked gutters, pool covers, fountains and garden irrigation. Some species bite during the day as well as at night, so a single fogging is never enough to keep a villa or garden comfortable.',
      'Our technicians are trained to find and remove breeding sites first, because every source we remove stops hundreds of new mosquitoes. We then treat breeding water with larvicides, treat the shaded resting areas adults use, and use misting or fogging where needed. All products are approved by Dubai Municipality.',
    ],
    process: [
      { step: 'Breeding-site inspection', text: 'We check the garden, terraces, drains, water features and AC units for standing water and larvae.' },
      { step: 'Source removal and larviciding', text: 'Breeding water is removed where possible and treated where it cannot be, stopping larvae from becoming adults.' },
      { step: 'Adult mosquito treatment', text: 'We treat the shaded plants, walls and corners where adult mosquitoes rest, using misting or fogging where the area needs it.' },
      { step: 'Prevention plan', text: 'We tell you which water sources to empty or cover each week and recommend a treatment schedule during the hotter, humid months.' },
    ],
    priceFactors: 'the size of the garden or outdoor area, the number of water features and breeding sites, the treatment method needed, and how often you want the area treated',
    priceNote: 'Villas with large gardens usually get the best results from a seasonal plan of regular visits rather than a single treatment.',
  },
  '/flies-pest-control/': {
    name: 'Flies Control',
    noun: 'fly',
    expertise: [
      'Flies are more than a nuisance: they land on waste and then on food, spreading bacteria in kitchens, restaurants and shops. In Dubai we treat house flies around bins and outdoor areas, fruit flies in kitchens and bars, and drain flies that breed in the organic film inside drains.',
      'Our technicians are trained to find where flies breed, because killing adult flies without removing the breeding source brings them back within days. We combine drain cleaning and treatment, fly baits and targeted treatment of the surfaces where flies rest, using Dubai Municipality-approved products.',
    ],
    process: [
      { step: 'Breeding-source inspection', text: 'We check bins, drains, grease traps, food storage and waste areas to find where the flies are breeding.' },
      { step: 'Source treatment', text: 'Drains and waste areas are cleaned or treated so the larvae cannot develop into new adult flies.' },
      { step: 'Adult fly control', text: 'We apply fly baits and treat the walls, ceilings and surfaces where flies rest between feeding.' },
      { step: 'Hygiene and prevention advice', text: 'We advise on bin management, door screens and cleaning routines that stop flies from coming back.' },
    ],
    priceFactors: 'the type of fly, the size of the kitchen, restaurant or property, the number of drains and waste areas, and how often the area needs treatment',
    priceNote: 'Restaurants and food businesses usually choose a regular service plan, priced as a plan rather than as single visits.',
  },
  '/bird-pest-control-dubai/': {
    name: 'Bird Control',
    noun: 'bird',
    expertise: [
      'Pigeons and mynas nest on Dubai balconies, AC units, ledges, solar panels and window frames. Their droppings stain buildings, block drains, damage paint and metal, and can carry bacteria and parasites such as bird mites.',
      'Our technicians use humane bird proofing that keeps birds away without harming them: bird netting for balconies and courtyards, stainless steel spikes for ledges and signs, and other deterrents chosen for each surface. We also clean and sanitise droppings and nesting material safely, because nests left behind attract birds back.',
    ],
    process: [
      { step: 'Site survey', text: 'We identify where the birds land, roost and nest, and measure the balconies, ledges or areas that need proofing.' },
      { step: 'Cleaning and sanitising', text: 'Droppings and nests are removed and the area is cleaned and sanitised before any proofing is fitted.' },
      { step: 'Humane proofing', text: 'Netting, spikes or other deterrents are installed neatly so they protect the area without spoiling the look of the building.' },
      { step: 'Final check', text: 'We check that all landing and nesting points are covered and explain how to keep the proofing in good condition.' },
    ],
    priceFactors: 'the area of netting needed in square metres, the length of ledges to be spiked, how high and accessible the area is, and how much cleaning is required',
    priceNote: 'Balcony netting is priced by size, so a quick photo or a free site visit lets us give you an accurate quote.',
  },
  '/honey-bee-control-services/': {
    name: 'Honey Bee Removal',
    noun: 'honey bee',
    expertise: [
      'Honey bees sometimes settle in wall cavities, roof spaces, AC units, garden trees and villa boundaries in Dubai. A swarm is usually calm, but a disturbed colony can sting many times, which is dangerous for children, pets and anyone allergic to stings.',
      'Our trained technicians handle bees humanely and safely, wearing full protective suits. We remove the bees and, importantly, the honeycomb as well, because comb left inside a wall melts, attracts other insects and draws new swarms to the same place. We then seal the entry point so the bees cannot return.',
    ],
    process: [
      { step: 'Assessment', text: 'We check whether it is a passing swarm or an established colony, where the comb is, and how to reach it safely.' },
      { step: 'Safe, humane removal', text: 'The bees are removed by protected technicians, with the area kept clear of family members, staff and pets.' },
      { step: 'Comb removal and cleaning', text: 'Honeycomb and wax are removed and the area is cleaned so the scent does not attract new swarms.' },
      { step: 'Sealing the entry point', text: 'Gaps in walls, roofs or units are sealed or we advise you on how to close them.' },
    ],
    priceFactors: 'whether it is a swarm or an established colony, where the bees are located, how difficult the nest is to reach, and how much comb must be removed',
    priceNote: 'Colonies inside walls or ceilings take more work than a swarm on a tree, so we confirm the final price once we have seen the location.',
  },
  '/lizard-pest-control-dubai/': {
    name: 'Lizard Control',
    noun: 'lizard',
    expertise: [
      'The small lizards and geckos that come into Dubai homes are attracted by one thing: insects. They follow the flies, moths and cockroaches that gather around lights, gardens and kitchens, and they enter through gaps around doors, windows, AC pipes and vents.',
      'That is why our technicians treat the cause, not just the lizards. We reduce the insects they feed on, apply approved, non-toxic repellents around entry points and outdoor walls, and show you which gaps to seal. This keeps lizards out of the house without harming children or pets.',
    ],
    process: [
      { step: 'Entry-point inspection', text: 'We find where the lizards are getting in and which insects are attracting them.' },
      { step: 'Insect control', text: 'We treat the flies, cockroaches and other insects that lizards feed on, removing their reason to come inside.' },
      { step: 'Repellent treatment', text: 'Approved repellents are applied around doors, windows, walls and outdoor areas where lizards gather.' },
      { step: 'Sealing advice', text: 'We point out the gaps around frames, pipes and vents to seal so new lizards cannot get in.' },
    ],
    priceFactors: 'the size of the apartment or villa, the outdoor area to be treated, the insect problem that attracts the lizards, and the number of entry points',
    priceNote: 'Combining lizard control with a general insect treatment usually gives the longest-lasting result and costs less than separate visits.',
  },
  '/wasp-control-services/': {
    name: 'Wasp Control',
    noun: 'wasp',
    expertise: [
      'Wasps and hornets, including the large oriental hornet found in the UAE, build nests under roofs and eaves, inside AC units, in garden trees, sheds and wall cavities. Unlike bees, they can sting many times, and they defend their nest aggressively when disturbed.',
      'Our trained technicians remove wasp nests safely in full protective equipment. We treat the nest first so the wasps are inactive, remove it completely, and treat the area so returning wasps cannot rebuild. Trying to knock down a nest yourself is one of the most common causes of multiple stings.',
    ],
    process: [
      { step: 'Nest location and assessment', text: 'We find the nest, identify the species and decide the safest way to reach it.' },
      { step: 'Nest treatment', text: 'An approved treatment is applied directly into the nest so the wasps inside are killed before removal.' },
      { step: 'Complete nest removal', text: 'The nest is removed and disposed of safely, with the area kept clear of people and pets.' },
      { step: 'Prevention', text: 'We treat the surrounding area and advise on sealing gaps so new queens do not build in the same place.' },
    ],
    priceFactors: 'the number and size of the nests, how high or hidden they are, the wasp or hornet species, and whether access equipment is needed',
    priceNote: 'Nests in roof spaces, AC units or high eaves take more time and equipment than a nest in a garden tree, which we include in your quote.',
  },
  '/snake-control/': {
    name: 'Snake Control',
    noun: 'snake',
    expertise: [
      'Snakes in Dubai are most often found in villa gardens, near desert edges, in construction areas and around storage spaces. Some UAE snakes are venomous, such as the saw-scaled viper and the Arabian horned viper, so a snake should never be handled or cornered by anyone without training.',
      'Our trained handlers respond quickly, capture and remove snakes safely with the right equipment, and check the property for others. We then make the area less attractive to snakes by dealing with the rodents they hunt and the cover they hide in.',
    ],
    process: [
      { step: 'Emergency response', text: 'Call us and keep children and pets away from the snake. Our handlers come to you as quickly as possible.' },
      { step: 'Safe capture and removal', text: 'The snake is captured with professional tools and removed from the property without risk to your family.' },
      { step: 'Property check', text: 'We check gardens, storage areas, drains and gaps for other snakes and signs of where they are sheltering.' },
      { step: 'Prevention', text: 'We advise on clearing debris, sealing gaps and controlling rodents, the main reasons snakes come close to homes.' },
    ],
    priceFactors: 'whether it is an emergency call-out, the time of the call, the size of the property, and whether a full check and prevention treatment are needed',
    priceNote: 'Rodent control and gap sealing can be added to the visit, which is often the best way to stop snakes returning.',
  },
};
