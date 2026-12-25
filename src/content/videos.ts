// Real job videos filmed by our technicians (WhatsApp originals, re-encoded for the web).
// Plain data only: also loaded by scripts/prerender.mjs through Node type stripping.
export interface JobVideo {
  id: string;
  title: string;
  caption: string;
  src: string;
  poster: string;
  portrait: boolean;
  seconds: number;
}

const v = (id: string, title: string, caption: string, portrait: boolean, seconds: number): JobVideo => ({
  id,
  title,
  caption,
  src: `/assets/videos/${id}.mp4`,
  poster: `/assets/videos/${id}.webp`,
  portrait,
  seconds,
});

export const JOB_VIDEOS: Record<string, JobVideo> = {
  officeReception: v('office-reception-disinfection-fogging-dubai', 'Office reception disinfection fogging', 'ULV fogging treatment of an office reception and waiting area in Dubai.', false, 27),
  restaurant: v('restaurant-pest-control-fogging-dubai', 'Restaurant pest control treatment', 'Treating a restaurant dining area to control crawling and flying insects.', false, 23),
  corridor: v('building-corridor-pest-treatment-dubai', 'Building corridor treatment', 'Pest treatment of a residential building corridor and lift lobby.', false, 21),
  beachfrontVilla: v('beachfront-villa-terrace-pest-control-dubai', 'Beachfront villa terrace treatment', 'Treating the garden and terrace of a beachfront villa in Dubai.', true, 37),
  villaEntrance: v('villa-entrance-pest-spraying-dubai', 'Villa entrance pest spraying', 'Outdoor pest spraying around a villa entrance and pool area.', true, 32),
  officeLobby: v('office-lobby-ulv-fogging-dubai', 'Office lobby ULV fogging', 'Cold fogging an office lobby to treat insects in hidden corners.', false, 18),
  garden: v('garden-mosquito-fogging-dubai', 'Garden mosquito fogging', 'Fogging a villa lawn and plants where mosquitoes rest and breed.', false, 23),
};

export const ALL_VIDEOS: JobVideo[] = Object.values(JOB_VIDEOS);

/** Which job videos each pest page shows (most relevant first) */
const V = JOB_VIDEOS;
export const PAGE_VIDEOS: Record<string, JobVideo[]> = {
  '/pest-control/': [V.officeReception, V.beachfrontVilla, V.restaurant],
  '/cockroach-pest-control/': [V.restaurant, V.corridor, V.officeLobby],
  '/ant-pest-control/': [V.villaEntrance, V.corridor, V.garden],
  '/bed-bug-pest-control/': [V.corridor, V.officeReception, V.villaEntrance],
  '/termite-control/': [V.villaEntrance, V.beachfrontVilla, V.corridor],
  '/rat-pest-control-service/': [V.restaurant, V.corridor, V.villaEntrance],
  '/pest-mosquito-control/': [V.garden, V.beachfrontVilla, V.villaEntrance],
  '/flies-pest-control/': [V.restaurant, V.garden, V.officeLobby],
  '/bird-pest-control-dubai/': [V.beachfrontVilla, V.villaEntrance, V.garden],
  '/honey-bee-control-services/': [V.garden, V.villaEntrance, V.beachfrontVilla],
  '/lizard-pest-control-dubai/': [V.villaEntrance, V.garden, V.corridor],
  '/wasp-control-services/': [V.beachfrontVilla, V.garden, V.villaEntrance],
  '/snake-control/': [V.garden, V.villaEntrance, V.beachfrontVilla],
};
/** gallery shows them all (used for VideoObject structured data) */
PAGE_VIDEOS['/gallery/'] = ALL_VIDEOS;

// Real job photos (WhatsApp originals from the team, converted to webp; "-450" = small version)
export interface JobPhoto {
  src: string;
  small: string;
  alt: string;
}
const ph = (id: string, alt: string): JobPhoto => ({
  src: `/assets/jobs/${id}.webp`,
  small: `/assets/jobs/${id}-450.webp`,
  alt,
});
const P = {
  driveway: ph('villa-driveway-perimeter-spraying', 'Technician spraying the hedge line along a villa driveway'),
  steps: ph('villa-entrance-steps-pest-spray', 'Spraying the entrance steps of a villa'),
  manhole: ph('courtyard-manhole-pest-treatment', 'Treating a courtyard and manhole covers'),
  pathEdge: ph('villa-pathway-edge-ant-treatment', 'Treating the edges of a villa pathway'),
  sidePassage: ph('side-passage-drain-pest-treatment', 'Treating a side passage and its drain cover'),
  grassEdge: ph('artificial-grass-wall-edge-spraying', 'Spraying where artificial grass meets the garden wall'),
  floorDrain: ph('floor-drain-cockroach-treatment', 'Close-up of a floor drain being treated'),
  greenWall: ph('garden-green-wall-pest-spraying', 'Spraying a garden corner with a green wall'),
  hedge: ph('garden-hedge-backpack-spraying', 'Backpack sprayer treatment of a garden hedge'),
  wallBase: ph('courtyard-wall-base-spraying', 'Treating the base of a courtyard wall'),
  bathroomDrain: ph('bathroom-floor-drain-treatment', 'Treating a bathroom floor drain'),
  office: ph('office-interior-pest-control', 'Pest control treatment inside an office'),
  greenWall2: ph('green-wall-insect-treatment', 'Treating behind green wall panels'),
  extWall: ph('exterior-wall-base-termite-treatment', 'Treating the base of an exterior wall'),
  fenceLine: ph('lawn-fence-line-spraying', 'Spraying the lawn along a fence line'),
  pathEdge2: ph('pathway-edge-crawling-insect-treatment', 'Treating pathway edges for crawling insects'),
  gardenCorner: ph('garden-corner-pest-spraying', 'Spraying a garden corner and plant pot'),
  technician: ph('certified-technician-al-jazeerah-uniform', 'Al Jazeerah technician in company uniform at work'),
  kitchen: ph('kitchen-counter-pest-control-protective-suit', 'Technician in a protective suit treating a kitchen counter'),
  outdoorPath: ph('outdoor-pathway-perimeter-treatment', 'Perimeter treatment along an outdoor pathway'),
  terrace: ph('terrace-seating-area-spraying', 'Spraying a terrace seating area'),
  lawn: ph('villa-lawn-mosquito-treatment', 'Treating a villa lawn'),
  bathtub: ph('bathtub-drain-pest-treatment', 'Treating a bathtub drain'),
  utility: ph('utility-room-water-tank-area-spraying', 'Spraying a utility room next to the water tank'),
};

/** Every job photo (gallery page) */
export const ALL_JOB_PHOTOS: JobPhoto[] = Object.values(P);

/** Team photos (public/assets/team, 800w + "-400" small) */
const tp = (id: string, alt: string): JobPhoto => ({ src: `/assets/team/${id}.webp`, small: `/assets/team/${id}-400.webp`, alt });
export const TEAM_PHOTOS: JobPhoto[] = [
  tp('al-jazeerah-pest-control-team-dubai', 'Al Jazeerah pest control team in company uniform with sprayers and treatment products'),
  tp('al-jazeerah-technicians-with-equipment-dubai', 'Our technicians with professional spraying equipment and approved products'),
  tp('technicians-hospital-pest-control-dubai', 'Two technicians with pressure sprayers ready to treat a hospital site in Dubai'),
  tp('hospital-entrance-drain-treatment-dubai', 'Spraying a drain cover at a hospital entrance in Dubai'),
  tp('office-ulv-fogging-pest-treatment-dubai', 'ULV fogging treatment in a Dubai office'),
  tp('office-pest-inspection-under-desks-dubai', 'Technician inspecting under office workstations'),
  tp('pest-control-technician-floor-drain-treatment-dubai', 'Floor drain and trap treatment'),
  tp('server-room-pest-monitoring-dubai', 'Pest monitoring in a server room'),
  tp('rodent-bait-station-placement-dubai', 'Placing a rodent bait station'),
  tp('ulv-cold-fogging-office-disinfection-dubai', 'Cold fogging disinfection of an office'),
];

/** Which job photos each pest page shows */
export const PAGE_PHOTOS: Record<string, JobPhoto[]> = {
  '/pest-control/': [P.technician, P.driveway, P.office, P.kitchen],
  '/cockroach-pest-control/': [P.floorDrain, P.bathroomDrain, P.bathtub, P.kitchen],
  '/ant-pest-control/': [P.pathEdge, P.pathEdge2, P.extWall, P.wallBase],
  '/bed-bug-pest-control/': [P.kitchen, P.bathroomDrain, P.utility, P.steps],
  '/termite-control/': [P.extWall, P.wallBase, P.sidePassage, P.manhole],
  '/rat-pest-control-service/': [P.utility, P.sidePassage, P.manhole, P.extWall],
  '/pest-mosquito-control/': [P.lawn, P.fenceLine, P.hedge, P.greenWall],
  '/flies-pest-control/': [P.kitchen, P.floorDrain, P.bathtub, P.utility],
  '/bird-pest-control-dubai/': [P.terrace, P.outdoorPath, P.driveway, P.steps],
  '/honey-bee-control-services/': [P.hedge, P.gardenCorner, P.greenWall, P.lawn],
  '/lizard-pest-control-dubai/': [P.wallBase, P.extWall, P.steps, P.grassEdge],
  '/wasp-control-services/': [P.terrace, P.hedge, P.greenWall2, P.driveway],
  '/snake-control/': [P.outdoorPath, P.fenceLine, P.lawn, P.pathEdge2],
};

/** Photos placed beside the first text sections of each pest page (page-specific alt + caption) */
export interface SidePhoto {
  photo: JobPhoto;
  alt: string;
  caption: string;
}
const sp = (photo: JobPhoto, alt: string, caption: string): SidePhoto => ({ photo, alt, caption });
export const PAGE_SIDE_PHOTOS: Record<string, SidePhoto[]> = {
  '/pest-control/': [
    sp(P.hedge, 'Al Jazeerah pest control technician spraying a villa garden hedge in Dubai', 'Garden and hedge treatment at a Dubai villa'),
    sp(P.floorDrain, 'Pest control treatment of a floor drain in a Dubai property', 'Drains are treated because many pests enter through them'),
  ],
  '/cockroach-pest-control/': [
    sp(P.sidePassage, 'Cockroach control treatment of a side passage drain cover in Dubai', 'Treating drain covers where American cockroaches come up'),
    sp(P.utility, 'Cockroach treatment in a utility room next to the water tank in Dubai', 'Utility rooms and service areas are classic cockroach hiding spots'),
  ],
  '/ant-pest-control/': [
    sp(P.grassEdge, 'Ant control treatment where artificial grass meets the garden wall in Dubai', 'Treating the garden edges where ant trails enter the house'),
    sp(P.steps, 'Ant pest control spray along villa entrance steps in Dubai', 'Door thresholds and steps are treated to stop ants walking inside'),
  ],
  '/bed-bug-pest-control/': [
    sp(P.office, 'Bed bug inspection and treatment inside an office in Dubai', 'Offices, furniture and seating are inspected for bed bugs'),
    sp(P.technician, 'Certified Al Jazeerah bed bug control technician in Dubai', 'Trained technicians in company uniform carry out every treatment'),
  ],
  '/termite-control/': [
    sp(P.grassEdge, 'Termite treatment along the base of a garden wall in Dubai', 'Treating the ground along walls where termites travel'),
    sp(P.pathEdge, 'Termite control treatment along villa pathway edges in Dubai', 'Perimeter treatment around the villa to block termite entry'),
  ],
  '/rat-pest-control-service/': [
    sp(P.kitchen, 'Rodent control technician in protective suit treating a kitchen in Dubai', 'Kitchens and food areas are checked for rat and mouse activity'),
    sp(P.outdoorPath, 'Rat control treatment along an outdoor pathway in Dubai', 'Treating outdoor runways that rats use to reach the building'),
  ],
  '/pest-mosquito-control/': [
    sp(P.gardenCorner, 'Mosquito control spraying a garden corner and plant pot in Dubai', 'Plant pots and shaded corners are common mosquito resting spots'),
    sp(P.greenWall2, 'Mosquito treatment behind green wall panels in a Dubai garden', 'Treating dense greenery where adult mosquitoes rest during the day'),
  ],
  '/flies-pest-control/': [
    sp(P.bathroomDrain, 'Fly control treatment of a bathroom floor drain in Dubai', 'Drain flies breed in the film inside drains, so drains are treated'),
    sp(P.sidePassage, 'Flies pest control treatment of an outdoor drain area in Dubai', 'Outdoor drains and waste areas are treated to stop fly breeding'),
  ],
  '/bird-pest-control-dubai/': [
    sp(P.technician, 'Al Jazeerah bird control technician at work in Dubai', 'Our technicians survey every balcony, ledge and roof area first'),
    sp(P.lawn, 'Bird control service at a villa garden in Dubai', 'Gardens and terraces are checked for roosting and nesting birds'),
  ],
  '/honey-bee-control-services/': [
    sp(P.greenWall2, 'Honey bee control technician checking green wall panels in Dubai', 'Bees often settle in dense greenery and wall cavities'),
    sp(P.driveway, 'Bee control service along a villa driveway hedge in Dubai', 'Hedges and trees around villas are checked for swarms and hives'),
  ],
  '/lizard-pest-control-dubai/': [
    sp(P.pathEdge, 'Lizard control repellent treatment along villa pathway edges in Dubai', 'Repellent treatment along walls and paths where lizards gather'),
    sp(P.sidePassage, 'Lizard pest control in a villa side passage in Dubai', 'Side passages and drains are treated for the insects lizards feed on'),
  ],
  '/wasp-control-services/': [
    sp(P.gardenCorner, 'Wasp control technician treating a garden corner in Dubai', 'Garden corners, plants and eaves are checked for wasp nests'),
    sp(P.steps, 'Wasp control service at a villa entrance in Dubai', 'Entrances and roof edges are common places for wasps to build'),
  ],
  '/snake-control/': [
    sp(P.manhole, 'Snake control check of a courtyard and manhole covers in Dubai', 'Drains and manholes are checked because snakes use them for shelter'),
    sp(P.grassEdge, 'Snake prevention treatment along a garden wall in Dubai', 'Garden edges and walls are checked for gaps where snakes hide'),
  ],
};
