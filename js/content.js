/* Editorial content for the visual catalogue: the six display categories and the "Explore by Space" collections.
   Product data still lives only in data/catalog.json. Here we just point at product ids and catalogue links.
   Images: assets/categories/*.webp and assets/spaces/*.webp (each has a -sm version for cards). */

export const CATS = [
  { id: 'lighting', name: 'Lighting Solutions', img: 'assets/categories/cat-lighting', brands: 'Panasonic Lighting', link: '#/products/lighting',
    line: 'Illuminate every corner with thoughtfully selected lighting for modern homes and commercial spaces.',
    items: ['LED & decorative lamps', 'COB lights & spotlights', 'LED panel lights', 'Surface & recessed lights', 'Battens & tube lights', 'Strip & rope lights', 'Outdoor & decorative lights'],
    range: [['COB Spotlights', 'Focused architectural lighting', '#/products/lighting/cob', 'pan-17'], ['LED Lamps', 'Energy-efficient illumination', '#/products/lighting/bulbs', 'pan-98'], ['Panel Lights', 'Clean, uniform light', '#/products/lighting/panel', 'pan-9'], ['Strip & Rope Lights', 'Cove and accent glow', '#/products/lighting/rope', 'pan-78']] },
  { id: 'switches', name: 'Switches & Sockets', img: 'assets/categories/cat-switches', brands: 'Legrand', link: '#/products/switches',
    line: 'Premium modular switches, sockets and plates that look as good as the walls they sit on.',
    items: ['Modular switches', 'Electrical sockets', 'USB charging sockets', 'Fan regulators', 'Switch plates', 'Modular accessories'],
    range: [['Legrand Lyncus', 'Silent, minimalist switches', '#/products/switches?q=lyncus', 'leg-677200'], ['Legrand Myrius', 'IMD designer plates', '#/products/switches?q=myrius', 'leg-679200']] },
  { id: 'pipes', name: 'Conduit Pipes & Fittings', img: 'assets/categories/cat-pipes', brands: 'Anchor by Panasonic · Jindal Poly Tubes', link: '#/products/pipes',
    line: 'Durable PVC conduit, casing and fittings for neat, safe wiring behind every wall.',
    items: ['PVC conduit pipes', 'Casing & capping', 'Junction boxes', 'Bends & couplers', 'PVC trunking', 'Pipe accessories'],
    uses: [
      ['Residential construction', ['Conduit inside walls before plastering', 'Ceiling conduit routing', 'Junction boxes and bends', 'Wiring routes from the DB to every room'], 'jp-conduit'],
      ['Commercial offices', ['Exposed ceiling conduit', 'Routes above false ceilings', 'Office lighting and power points', 'Feeds to distribution and control panels'], 'jp-bends'],
      ['Parking & utility areas', ['Surface-mounted conduit', 'Junction boxes', 'Feeds to battens and ceiling lights', 'Distribution infrastructure'], 'jp-couplers'],
      ['Shops & showrooms', ['Routes for display lighting', 'Track-light power connections', 'Switch and socket points', 'Signage and display connections'], 'jp-casing']
    ],
    range: [['Conduit Pipes', 'Rigid PVC electrical conduit', '#/product/jp-conduit', 'jp-conduit'], ['Casing & Capping', 'Surface wiring channels', '#/product/jp-casing', 'jp-casing'], ['PVC Bends', 'Clean changes of direction', '#/product/jp-bends', 'jp-bends'], ['Couplers', 'Joint pipe runs securely', '#/product/jp-couplers', 'jp-couplers']] },
  { id: 'protection', name: 'Electrical Protection & Distribution Boards', short: 'Protection & Distribution Boards', img: 'assets/categories/cat-protection', brands: 'Legrand', link: '#/products/protection',
    line: 'Safe, efficient and scalable distribution for homes, shops and commercial buildings.',
    items: ['Distribution boards', 'MCBs', 'RCCBs', 'IP65 cabinets', 'DB accessories'],
    range: [['DX3 MCBs', 'Everyday circuit protection', '#/products/protection/mcbs', 'leg-408590'], ['DX3 RCCBs', 'Shock protection', '#/products/protection/rccbs', 'leg-411851'], ['Dizly Boards', 'Distribution boards in matt white', '#/products/protection/distribution-boards', 'leg-spn-20'], ['Plexo3 Cabinets', 'IP65 for harsh locations', '#/products/protection/enclosures', 'leg-601833']] },
  { id: 'outdoor', name: 'Outdoor & Street Lighting', hidden: true, short: 'Outdoor Lighting', img: 'assets/categories/cat-outdoor', brands: 'Panasonic Lighting', link: '#/products/lighting/outdoor',
    line: 'Light up façades, gardens, and streets with lighting built for the outdoors.',
    items: ['Flood lights', 'Street lights', 'Gate & bulkhead lights', 'Wall-mounted outdoor lights', 'Step lights', 'Façade lighting'],
    range: [['Street Lights', 'Roads, pathways and campuses', '#/product/pan-56', 'pan-56'], ['Flood Lights', 'Façades, signs and grounds', '#/product/pan-55', 'pan-55'], ['Elevation Lights', 'Grazing light on walls', '#/product/pan-67', 'pan-67'], ['Step Lights', 'Safe, soft light on stairs', '#/product/pan-61', 'pan-61']] }
];

const BASE_SPACES = [
  { id: 'living', name: 'Living Room', img: 'assets/spaces/space-living', show3d: 'drawing',
    tag: 'Layered warmth for the room you live in most.',
    intro: 'A great living room uses three layers of light: a statement chandelier, soft cove light in the ceiling, and focused COB downlights that pick out art and seating. Finish it with switches that match the walls.',
    picks: [['Chandelier candle lamps', 'pan-103'], ['Deep-recess COB downlights', 'pan-17'], ['Deep recessed COB, 4 finishes', 'pan-28'], ['Tiltable COB for artwork', 'pan-18'], ['Low-glare COB downlight', 'pan-19'], ['Honeycomb Tri-CCT downlight', 'pan-27'], ['Cove strip light', 'pan-78'], ['Designer switches', 'leg-679200'], ['Light dimmer', 'leg-677236'], ['Fan regulator', 'leg-677239'], ['USB charger', 'leg-677289'], ['TV socket', 'leg-677260']],
    cats: ['lighting', 'switches'] },
  { id: 'bedroom', name: 'Bedroom', img: 'assets/spaces/space-bedroom', show3d: 'aesthetic',
    tag: 'Calm, cosy light from bedside to ceiling.',
    intro: 'Bedrooms need light that relaxes, not glares: low-glare COB downlights, slim pendants over the bedside tables, a backlit headboard wall and reading spots you can switch on without leaving the bed.',
    picks: [['Suspended COB pendants', 'pan-37'], ['Cylindrical surface COB', 'pan-38'], ['Backlit headboard strip', 'pan-78'], ['RGB strip light', 'pan-77'], ['Ceiling cove light', 'pan-74'], ['Low-glare COB downlight', 'pan-19'], ['Swivel downlight', 'pan-32'], ['Reading spot light', 'pan-51'], ['Dual-colour downlight', 'pan-44'], ['Night-light lamp', 'pan-102'], ['Surface panel light', 'pan-9'], ['Matiz colour panel', 'pan-10'], ['Silent switches', 'leg-677201'], ['Light dimmer', 'leg-677236'], ['Fan regulator', 'leg-677239'], ['USB charger', 'leg-677289'], ['Skirting light', 'leg-677248']],
    cats: ['lighting', 'switches'] },
  { id: 'kitchen', name: 'Kitchen', img: 'assets/spaces/space-kitchen',
    tag: 'Bright where you work, warm where you gather.',
    intro: 'Strip lights under the wall cabinets light the counter without shadows, recessed downlights give even overall light, and pendants over the island make it the heart of the home. Add sockets wherever the appliances go.',
    picks: [['Under-cabinet strip light', 'pan-78'], ['Cabinet striker downlight', 'pan-21'], ['Mini surface downlight', 'pan-46'], ['Spot light for shelves', 'pan-51'], ['Recessed COB downlights', 'pan-28'], ['Modular COB downlight', 'pan-39'], ['Deep downlight', 'pan-29'], ['Junction box downlight', 'pan-36'], ['Surface panel light', 'pan-9'], ['Mini batten (1 ft)', 'pan-85'], ['Allzy switches', 'leg-681101'], ['6/16A sockets', 'leg-677229'], ['MCB', 'leg-408612'], ['RCBO shock protection', 'leg-411324']],
    cats: ['lighting', 'switches'] },
  { id: 'bathroom', name: 'Bathroom', img: 'assets/spaces/space-bathroom',
    tag: 'Spa-like light with fittings made for wet areas.',
    intro: 'A backlit mirror gives shadow-free light for grooming, concealed downlights brighten the shower, and a warm strip in the niche adds a hotel-spa glow.',
    picks: [['Mirror light', 'pan-71'], ['Concealed downlight', 'pan-30'], ['Deep junction downlight', 'pan-23'], ['Cylindrical surface COB', 'pan-38'], ['Niche & vanity strip light', 'pan-78'], ['Rope light', 'pan-73'], ['Step panel', 'pan-12'], ['Low-glare COB downlight', 'pan-19'], ['Radar panel light', 'pan-8'], ['Shaver socket', 'leg-677258'], ['Switch 16A', 'leg-677209'], ['Fan regulator', 'leg-677239'], ['RCCB shock protection', 'leg-411851'], ['RCBO', 'leg-411325'], ['MCB', 'leg-408592'], ['Bell push', 'leg-679220']],
    cats: ['lighting', 'switches'] },
  { id: 'hotel', name: 'Hotels & Hospitality', img: 'assets/spaces/space-hotel', show3d: 'lobby',
    tag: 'Make a grand first impression, all night long.',
    intro: 'Lobbies and restaurants combine dramatic decorative pieces with hard-working architectural light: linear COB over reception, track spots on art, up-down lights on columns and high-output downlights in tall ceilings.',
    picks: [['Linear COB light', 'pan-20'], ['Track spot lights', 'pan-50'], ['Column up-down light', 'pan-65'], ['High-ceiling COB downlight', 'pan-33'], ['Swivel COB downlight', 'pan-16'], ['Tiltable COB', 'pan-18'], ['Tri-CCT deep recessed COB', 'pan-24'], ['Backlit feature wall strip', 'pan-78'], ['Dyna wall light', 'pan-70'], ['Mirror light', 'pan-71'], ['Key-card switch', 'leg-677253'], ['DND indicator', 'leg-677256'], ['Shaver socket', 'leg-677258'], ['Light dimmer', 'leg-677236'], ['TPN distribution board', 'leg-tpn-20'], ['Isolator', 'leg-406509']],
    cats: ['lighting', 'switches', 'protection'] },
  { id: 'office', name: 'Offices & Workspaces', img: 'assets/spaces/space-office',
    tag: 'Even, glare-free light for focused work.',
    intro: 'Offices need uniform light at the desk: panel and base lights in the ceiling grid, suspended linear lights over workstations, and battens for service areas, all fed from properly protected distribution boards.',
    picks: [['Desk power and USB outlet', 'leg-incara-disq80'], ['Pop-up desk box', 'leg-incara-popup'], ['Meeting-room table box', 'leg-incara-flipup'], ['Base light (office panel)', 'pan-13'], ['Base light 1x1', 'pan-14'], ['LED panel light', 'pan-11'], ['Step panel', 'pan-12'], ['Rimless surface panel', 'pan-9'], ['Linear COB light', 'pan-20'], ['LED batten', 'pan-84'], ['Hyper batten', 'pan-82'], ['Pro batten', 'pan-83'], ['Aluminium batten', 'pan-86'], ['Downlight', 'pan-43'], ['Tri-CCT downlight', 'pan-40'], ['Modular switches', 'leg-573400'], ['6/16A sockets', 'leg-677229'], ['Network socket RJ45', 'leg-677265'], ['USB charger', 'leg-677289'], ['TPN distribution board', 'leg-tpn-20'], ['MCB', 'leg-408592'], ['RCCB', 'leg-411852'], ['Time switch', 'leg-412631']],
    cats: ['lighting', 'switches', 'protection'] },
  { id: 'outdoor', name: 'Outdoor Spaces', img: 'assets/spaces/space-outdoor', show3d: 'outdoor',
    tag: 'Gardens, façades and entrances that glow after dark.',
    intro: 'Uplight trees and stone walls, mark paths and steps for safety, light the gate and entrance, and string warm lights over the terrace. Every outdoor fitting here is rated for the weather.',
    picks: [['Flood light', 'pan-55'], ['Aluminium flood light', 'pan-53'], ['Street light', 'pan-56'], ['Sensor street light', 'pan-59'], ['Bulkhead light', 'pan-62'], ['Step light', 'pan-61'], ['Garden up-down light', 'pan-66'], ['Up-down wall light', 'pan-69'], ['K-type up-down light', 'pan-64'], ['Façade elevation light', 'pan-67'], ['Elevation light (2 way)', 'pan-68'], ['Decorative string light', 'pan-79'], ['Rope light', 'pan-73'], ['Dyna wall light', 'pan-70'], ['IP65 cabinet', 'leg-601833'], ['RCBO', 'leg-411324'], ['Isolator', 'leg-406500'], ['PVC conduit', 'jp-conduit']],
    cats: ['outdoor'] },
  { id: 'construction', name: 'Construction & Infrastructure', img: 'assets/spaces/space-construction', show3d: 'street',
    tag: 'Everything that goes behind the walls, done right.',
    intro: 'For builders and contractors: PVC conduit and fittings for neat, safe cable runs, distribution boards for every floor, and street and area lighting to finish the site.',
    picks: [['PVC conduit pipes', 'jp-conduit'], ['Pressure pipe', 'jp-pressure'], ['PVC bends', 'jp-bends'], ['Couplers', 'jp-couplers'], ['Casing & capping', 'jp-casing'], ['SPN distribution board IP20', 'leg-spn-20'], ['SPN distribution board IP42', 'leg-spn-42'], ['TPN distribution board IP20', 'leg-tpn-20'], ['TPN distribution board IP42', 'leg-tpn-42'], ['DP MCB', 'leg-408633'], ['TP MCB', 'leg-408655'], ['SP MCB', 'leg-408592'], ['RCCB', 'leg-411852'], ['RCBO', 'leg-411324'], ['Isolator', 'leg-406509'], ['IP65 cabinet 36 module', 'leg-601833'], ['IP65 cabinet 18 module', 'leg-601835'], ['Time switch', 'leg-412631'], ['Flood light', 'pan-55'], ['Street light', 'pan-56'], ['LED batten', 'pan-84']],
    cats: ['pipes', 'protection', 'outdoor'] }
];

/* Further spaces. `soon: true` keeps a space hidden everywhere until its photograph is added
   (assets/spaces/<file>.webp and -sm.webp); then delete `soon: true` and it appears in every menu, grid and the showroom. */
const MORE_SPACES = [
  { id: 'dining', name: 'Dining Room', img: 'assets/spaces/space-dining', soon: true,
    tag: 'A warm pool of light over the table.',
    intro: 'Dining rooms are lit around the table: a chandelier or a cluster of pendants hung low over it, dimmable cove light for the mood, and premium switches placed where hosts can reach them.',
    picks: [['Chandelier candle lamps', 'pan-103'], ['Suspended COB pendants', 'pan-37'], ['Cylindrical surface COB', 'pan-38'], ['Deep-recess COB downlights', 'pan-17'], ['Honeycomb Tri-CCT downlight', 'pan-27'], ['Tri-CCT deep recessed COB', 'pan-24'], ['Modular COB downlight', 'pan-39'], ['Cove strip light', 'pan-78'], ['String light', 'pan-79'], ['Dura Max lamp', 'pan-96'], ['Premium switches', 'leg-k4001'], ['Designer switches', 'leg-679200'], ['Light dimmer', 'leg-677236'], ['Fan regulator', 'leg-677239']],
    cats: ['lighting', 'switches'] },
  { id: 'balcony', name: 'Balcony & Terrace', img: 'assets/spaces/space-balcony', soon: true,
    tag: 'Weather-ready light for evenings outside.',
    intro: 'Balconies and terraces need fittings built for rain and dust: wall lights and bulkheads, rope light along the edge, and conduit that keeps the wiring protected outdoors.',
    picks: [['Bulkhead wall light', 'pan-62'], ['Garden up-down light', 'pan-66'], ['K-type up-down light', 'pan-64'], ['Aluminium up-down light', 'pan-65'], ['Elevation wall light', 'pan-67'], ['Elevation light (2 way)', 'pan-68'], ['Dyna wall light', 'pan-70'], ['Rope light', 'pan-73'], ['Rope light, 120 LED', 'pan-74'], ['Step light', 'pan-61'], ['Decorative string light', 'pan-79'], ['Flood light', 'pan-55'], ['Radar lamp', 'pan-100'], ['Sockets', 'leg-681122'], ['MCB', 'leg-408612'], ['PVC conduit', 'jp-conduit'], ['Casing & capping', 'jp-casing']],
    cats: ['outdoor', 'pipes'] },
  { id: 'staircase', name: 'Staircase & Passage', img: 'assets/spaces/space-staircase', soon: true,
    tag: 'Safe steps, softly lit.',
    intro: 'Step lights and strip lights under each tread make stairs safe at night, wall lights wash the stairwell, and two-way switches let you control the light from the top and the bottom.',
    picks: [['Step light', 'pan-61'], ['Under-tread strip light', 'pan-78'], ['Rope light', 'pan-73'], ['Garden up-down light', 'pan-66'], ['Elevation wall light', 'pan-68'], ['Elevation light (4 way)', 'pan-67'], ['Radar panel light', 'pan-8'], ['Radar lamp', 'pan-100'], ['Mini surface downlight', 'pan-45'], ['Spot light', 'pan-51'], ['Step panel', 'pan-12'], ['Downlight', 'pan-43'], ['Two-way switches', 'leg-677201'], ['Two-way switches (Myrius)', 'leg-679201'], ['Skirting light', 'leg-677248'], ['Sensor switch', 'leg-677251'], ['Bell push', 'leg-679220']],
    cats: ['lighting', 'switches'] },
  { id: 'retail', name: 'Retail & Showrooms', img: 'assets/spaces/space-retail', soon: true,
    tag: 'Light that sells the product.',
    intro: 'Shops use track and spot lights to make merchandise stand out, panel and linear lights for even general light, and plenty of sockets and well-protected circuits for displays and signage.',
    picks: [['Track spot lights', 'pan-50'], ['Surface spot lights', 'pan-49'], ['Small surface spot', 'pan-48'], ['Tiltable COB', 'pan-18'], ['High-output COB downlight', 'pan-33'], ['Swivel COB downlight', 'pan-16'], ['Linear COB light', 'pan-20'], ['Modular COB downlight', 'pan-39'], ['LED panel light', 'pan-11'], ['Base light', 'pan-13'], ['Step panel', 'pan-12'], ['Junction box downlight', 'pan-36'], ['Display strip light', 'pan-78'], ['Dyna wall light', 'pan-70'], ['Modular switches', 'leg-573400'], ['6/16A sockets', 'leg-677229'], ['USB charger', 'leg-677289'], ['MCB', 'leg-408592'], ['TPN distribution board', 'leg-tpn-20'], ['Time switch', 'leg-412631'], ['RCBO', 'leg-411324']],
    cats: ['lighting', 'switches', 'protection'] },
  { id: 'basement', name: 'Basement & Parking', img: 'assets/spaces/space-basement', soon: true,
    tag: 'Bright, safe and built to last.',
    intro: 'Parking levels and basements need rugged battens and flood lights, surface conduit runs with junction boxes, and distribution boards and IP65 cabinets that stand up to dust and damp.',
    picks: [['LED batten', 'pan-84'], ['Hyper batten', 'pan-82'], ['Pro batten', 'pan-83'], ['Aluminium batten', 'pan-86'], ['Batten 36W', 'pan-87'], ['Flood light', 'pan-55'], ['Aluminium flood light', 'pan-53'], ['Bulkhead light', 'pan-62'], ['Radar panel light', 'pan-8'], ['Hyper LED lamp', 'pan-94'], ['Emergency lamp', 'pan-99'], ['PVC conduit', 'jp-conduit'], ['PVC bends', 'jp-bends'], ['Couplers', 'jp-couplers'], ['Casing & capping', 'jp-casing'], ['TPN distribution board IP20', 'leg-tpn-20'], ['TPN distribution board IP42', 'leg-tpn-42'], ['IP65 cabinet', 'leg-601833'], ['Isolator', 'leg-406509'], ['TP MCB', 'leg-408655'], ['Time switch', 'leg-412631']],
    cats: ['lighting', 'pipes', 'protection'] },
  { id: 'schools', name: 'Schools & Institutions', img: 'assets/spaces/space-schools', soon: true,
    tag: 'Even, efficient light for learning.',
    intro: 'Classrooms and corridors need uniform, glare-free panel and batten lighting, durable switches and sockets, and RCCB protection for safety.',
    picks: [['LED panel light', 'pan-11'], ['Base light', 'pan-13'], ['Base light 1x1', 'pan-14'], ['Rimless surface panel', 'pan-9'], ['Step panel', 'pan-12'], ['Batten 2 ft', 'pan-92'], ['LED batten', 'pan-84'], ['Ace batten 20W', 'pan-89'], ['Downlight', 'pan-43'], ['Tri-CCT downlight', 'pan-40'], ['Emergency lamp', 'pan-99'], ['Allzy switches', 'leg-681101'], ['Fan step regulator', 'leg-681140'], ['Sockets', 'leg-681122'], ['USB charger', 'leg-677289'], ['MCB', 'leg-408592'], ['RCCB shock protection', 'leg-411851'], ['SPN distribution board', 'leg-spn-20'], ['PVC conduit', 'jp-conduit']],
    cats: ['lighting', 'switches', 'protection'] },
  { id: 'factories', name: 'Factories & Warehouses', img: 'assets/spaces/space-factories', soon: true,
    tag: 'High-output light for big spaces.',
    intro: 'Warehouses and workshops use high-wattage battens and flood lights, conduit along walls and ceilings, and robust protection in IP65 cabinets.',
    picks: [['Hyper batten', 'pan-82'], ['Pro batten', 'pan-83'], ['LED batten', 'pan-84'], ['Aluminium batten', 'pan-86'], ['Ace batten 22W', 'pan-88'], ['Aluminium flood light', 'pan-54'], ['Aluminium flood light 100W', 'pan-53'], ['Flood light', 'pan-55'], ['Street light 100W', 'pan-57'], ['Hyper LED lamp 70W', 'pan-94'], ['Hyper LED lamp', 'pan-95'], ['Bulkhead light', 'pan-62'], ['PVC conduit', 'jp-conduit'], ['PVC bends', 'jp-bends'], ['Couplers', 'jp-couplers'], ['IP65 cabinet 36 module', 'leg-601833'], ['IP65 cabinet 54 module', 'leg-601837'], ['TPN distribution board', 'leg-tpn-42'], ['TPN MCB', 'leg-408675'], ['TP MCB', 'leg-408655'], ['Isolator 63A', 'leg-406511'], ['Isolator 125A', 'leg-406514'], ['RCCB, 4-pole', 'leg-411876'], ['Motor starter', 'leg-677271']],
    cats: ['lighting', 'pipes', 'protection'] }
];
const ORDER = ['living', 'bedroom', 'kitchen', 'bathroom', 'dining', 'balcony', 'staircase', 'hotel', 'office', 'retail', 'basement', 'schools', 'factories', 'outdoor', 'construction'];
export const ALL_SPACES = [...BASE_SPACES, ...MORE_SPACES].sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
export const SPACES = ALL_SPACES.filter(s => !s.soon);

/* Where each product type is used (shown on the products page). */
export const APPLICATIONS = [
  ['LED battens', 'Garages, shops, corridors', '#/products/lighting/battens'],
  ['COB spotlights', 'Living rooms, showrooms, hotels', '#/products/lighting/cob'],
  ['Rope lights', 'Ceilings, balconies, façades', '#/products/lighting/rope'],
  ['Flood lights', 'Parking, grounds, construction', '#/products/lighting/outdoor'],
  ['Modular switches', 'Every room and workspace', '#/products/switches'],
  ['MCBs and DBs', 'Electrical rooms, homes, offices', '#/products/protection'],
  ['PVC conduits', 'Walls, ceilings, parking, commercial spaces', '#/products/pipes'],
  ['Casing & capping', 'Surface wiring installations', '#/product/jp-casing']
];

export const NAV_CATS = CATS.filter(c => !c.hidden);
export const cat = id => CATS.find(c => c.id === id);
export const space = id => SPACES.find(s => s.id === id);
export const catOfRoute = (dataCat, sub) => (dataCat === 'lighting' && sub === 'outdoor') ? cat('outdoor') : cat(dataCat);

/** Downloadable brand catalogues shown on the Conduit Pipes page. Replace the file in assets/catalogues/ to update. */
export const CATALOGUES = {
  anchor: { href: 'assets/catalogues/anchor-conduit-catalogue.pdf', label: 'Download Anchor catalogue (PDF)' },
  jindal: { href: 'assets/catalogues/jindal-conduit-catalogue.pdf', label: 'Download Jindal catalogue (PDF)' }
};

/* Price-free Legrand catalogues, shown as a download block on the product category pages. */
export const CAT_CATALOGUES = {
  switches: [
    { label: 'Lyncus', href: 'assets/catalogues/legrand-lyncus-catalogue.pdf' },
    { label: 'Allzy', href: 'assets/catalogues/legrand-allzy-catalogue.pdf' },
    { label: 'Arteor', href: 'assets/catalogues/legrand-arteor-catalogue.pdf' },
    { label: 'Arteor Advance', href: 'assets/catalogues/legrand-arteor-advance-catalogue.pdf' },
    { label: 'Incara', href: 'assets/catalogues/legrand-incara-catalogue.pdf' }
  ],
  protection: [
    { label: 'DPX3 Moulded Case Circuit Breakers', href: 'assets/catalogues/legrand-dpx3-catalogue.pdf' }
  ]
};

/* Switches landing: one card per Legrand series, shown as a complete fitted plate (official Legrand photos).
   A range page filters the catalogue by family and shows its plate finishes. */
const R = 'assets/legrand/ranges/';
export const SWITCH_RANGES = [
  { id: 'arteor-advance', family: 'Arteor Advance', img: R + 'aa-hero.jpg', line: 'Floating-rocker design in Classic, Decor, Statement and Elite plates.',
    pdf: 'assets/catalogues/legrand-arteor-advance-catalogue.pdf', galleryTitle: 'Plate finishes',
    gallery: [['Classic', 'aa-classic-1'], ['Classic', 'aa-classic-2'], ['Classic', 'aa-classic-3'], ['Decor', 'aa-decor-1'], ['Decor', 'aa-decor-2'], ['Decor', 'aa-decor-3'], ['Statement', 'aa-statement-1'], ['Statement', 'aa-statement-2'], ['Elite Classic', 'aa-elite-classic-1'], ['Elite Classic', 'aa-elite-classic-2'], ['Elite Classic', 'aa-elite-classic-3'], ['Elite Decor', 'aa-elite-decor-1'], ['Elite Decor', 'aa-elite-decor-2'], ['Elite Decor', 'aa-elite-decor-3'], ['Elite Solid Aluminium', 'aa-elite-aluminium'], ['Elite Midnight Blue', 'aa-elite-midnight-blue']] },
  { id: 'living-now', family: 'Living Now', img: R + 'livingnow-hero.jpg', line: 'Slim, flat plates in 15 cover finishes, with smart-home options.',
    galleryTitle: 'Cover plate finishes',
    gallery: ['Aura', 'Black', 'Copper', 'Gold', 'Moon', 'Night', 'Oak', 'Optic', 'Pixel', 'Sand', 'Sky', 'Space', 'Steel', 'Walnut', 'White'].map(n => [n, 'ln-' + n.toLowerCase()]) },
  { id: 'arteor', family: 'Arteor', img: R + 'arteor-hero.jpg', line: 'Square plates in a wide choice of colours and finishes.',
    pdf: 'assets/catalogues/legrand-arteor-catalogue.pdf', galleryTitle: 'In the range',
    gallery: [['Arteor', 'arteor-2'], ['Arteor', 'arteor-3'], ['Arteor', 'arteor-4'], ['Arteor', 'arteor-5']] },
  { id: 'myrius', family: 'Myrius', img: R + 'myrius-hero.jpg', line: 'Designer plates, including anti-bacterial options.',
    galleryTitle: 'In the range', gallery: [['Myrius', 'myrius-2']] },
  { id: 'mylinc', family: 'Mylinc', img: R + 'mylinc-hero.jpg', line: 'Modern plates, including wood and metal-look finishes.',
    galleryTitle: 'Plate finishes', gallery: [['Brushed Platinum', 'mylinc-brushed-platinum'], ['Rustic Walnut', 'mylinc-rustic-walnut'], ['Urban', 'mylinc-urban'], ['White', 'mylinc-white']] },
  { id: 'lyncus', family: 'Lyncus', img: R + 'lyncus-hero.jpg', line: 'Silent, minimalist switches for everyday homes.',
    pdf: 'assets/catalogues/legrand-lyncus-catalogue.pdf', galleryTitle: 'In the range', gallery: [['Lyncus', 'lyncus-2'], ['Lyncus', 'lyncus-3']] },
  { id: 'allzy', family: 'Allzy', img: R + 'allzy-hero.jpg', line: 'Everyday modular switches, sockets and USB chargers.',
    pdf: 'assets/catalogues/legrand-allzy-catalogue.pdf', galleryTitle: 'In the range', gallery: [['Allzy', 'allzy-2'], ['Allzy', 'allzy-3'], ['Allzy', 'allzy-4']] }
];

/* Switches landing: complete boards, fitted and on the wall. */
export const SWITCH_BOARDS = [
  { img: 'assets/switches/board-white.jpg', title: 'White board', line: 'Three switches, a light dimmer and a power socket on one plate.' },
  { img: 'assets/switches/board-grey.jpg', title: 'Grey board with USB', line: 'Four switches, a power socket and a USB Type-A and Type-C charger.' }
];
