export type PageRoute =
  | 'home'
  | 'services'
  | 'portfolio'
  | 'reviews'
  | 'contact'
  | 'privacy'
  | 'terms';

export type ServiceId = 'repairs' | 'installations' | 'maintenance';

export const BUSINESS = {
  name: 'S & S Roofing',
  type: 'Roofing contractor',
  address: '5306 Calistoga St, San Antonio, TX 78228, USA',
  serviceArea: 'San Antonio',
  phoneDisplay: '(210) 838-6617',
  phoneHref: 'tel:+12108386617',
  email: '[Add email]',
  whatsappHref: 'https://wa.me/12108386617',
  whatsappNote: '(confirm with owner)',
  googleMapsUrl:
    'https://maps.google.com/?cid=1038040435692398164&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=5306+Calistoga+St,+San+Antonio,+TX+78228,+USA&t=&z=14&ie=UTF8&iwloc=&output=embed',
  serviceAreaMapEmbedUrl:
    'https://maps.google.com/maps?q=San+Antonio,+TX&t=&z=10&ie=UTF8&iwloc=&output=embed',
  replyPromise: '[How fast do you reply? Confirm with owner]',
  yearsPlaceholder: '[Add years in business]',
  licensePlaceholder: '[License or insurance details, confirm with owner]',
  differentiatorPlaceholder: '[What sets this business apart: confirm with owner]',
  serviceAreaPlaceholder: '[Confirm service area]',
  reviewsPlaceholder: '[Add real customer reviews]',
  hours: [
    { day: 'Monday', time: '8:00 AM to 5:00 PM' },
    { day: 'Tuesday', time: '8:00 AM to 5:00 PM' },
    { day: 'Wednesday', time: '8:00 AM to 5:00 PM' },
    { day: 'Thursday', time: '8:00 AM to 5:00 PM' },
    { day: 'Friday', time: '8:00 AM to 5:00 PM' },
    { day: 'Saturday', time: 'Closed' },
    { day: 'Sunday', time: 'Closed' },
  ],
};

export const IMAGES = {
  hero: '/src/assets/images/hero_roofing_craft_1796650160785.jpg',
  repairs: '/src/assets/images/service_roof_repairs_1796650161760.jpg',
  installations: '/src/assets/images/service_roof_installation_1796650182130.jpg',
  maintenance: '/src/assets/images/service_roof_maintenance_1796650162906.jpg',
  metalRoof: '/src/assets/images/work_metal_roofing_1796650165547.jpg',
  commercialFlat: '/src/assets/images/work_commercial_flat_1796650166851.jpg',
};

export interface ServiceItem {
  id: ServiceId;
  formValue: string;
  title: string;
  shortTitle: string;
  oneLine: string;
  detailedSummary: string;
  whatWeFix: string[];
  cutawaySystemName: string;
  cutawayZoneDescription: string;
  cutawayRoomImpact: string;
  image: string;
  imageAlt: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'repairs',
    formValue: 'Roof Repairs',
    title: 'Roof Repairs',
    shortTitle: 'Repairs',
    oneLine:
      'We trace active leaks, replace wind-lifted shingles, and reseal chimney and valley flashing before moisture reaches your drywall.',
    detailedSummary:
      'San Antonio hail, driving rain, and high summer UV wear out flashing joints, pipe boots, and exposed slopes first. We inspect the water path from the roof surface down into the attic decking so the repair fixes the source, not just the ceiling stain.',
    whatWeFix: [
      'Active roof leaks and moisture entry points around chimneys, skylights, and valleys',
      'Missing, cracked, or wind-creased architectural and 3-tab shingles',
      'Damaged step flashing, counter flashing, and cracked rubber pipe boots',
      'Localized soft roof decking replacement prior to resealing',
    ],
    cutawaySystemName: 'Flashing, Valleys & Moisture Path',
    cutawayZoneDescription:
      'Highlights chimney step flashing, roof valleys, shingle courses, and the attic ceiling line directly underneath where leaks first appear.',
    cutawayRoomImpact:
      'Protects attic insulation, ceiling drywall, and interior rooms below from hidden water intrusion.',
    image: IMAGES.repairs,
    imageAlt: 'Residential pitched roof showing charcoal architectural shingles and metal valley and chimney flashing',
  },
  {
    id: 'installations',
    formValue: 'Roof Installations',
    title: 'Roof Installations',
    shortTitle: 'Installations',
    oneLine:
      'We strip worn materials to the deck, verify structural sheathing, and install complete weather-tight shingle, metal, or flat roofing assemblies.',
    detailedSummary:
      'Whether replacing an aging residential roof or fitting out a commercial low-slope structure, every layer matters. From solid wood decking and synthetic underlayment to starter strips, drip edge, and ridge caps, the full roof system is installed to hold up against South Texas weather.',
    whatWeFix: [
      'Full tear-off and replacement with architectural asphalt shingles',
      'Standing-seam metal roofing panels and concealed fastener trim',
      'Synthetic underlayment, ice-and-water barrier in valleys, and new drip edge',
      'Commercial low-slope TPO and flat roof system replacements',
    ],
    cutawaySystemName: 'Full Structural Roof Assembly',
    cutawayZoneDescription:
      'Illuminates the entire upper envelope: ridge cap, outer shingle or metal layer, synthetic underlayment, wood roof deck, and structural rafters.',
    cutawayRoomImpact:
      'Creates a continuous weather shield across every room of the home or commercial building.',
    image: IMAGES.installations,
    imageAlt: 'Crisp newly installed dark slate architectural shingle roofline with clean drip edge on a Texas limestone home',
  },
  {
    id: 'maintenance',
    formValue: 'Roof Maintenance',
    title: 'Roof Maintenance',
    shortTitle: 'Maintenance',
    oneLine:
      'Scheduled inspections clear drainage paths, check attic ventilation, and catch minor sealant fatigue before seasonal storms turn it into structural damage.',
    detailedSummary:
      'Most expensive roof failures start as small, fixable wear around vents, eaves, and gutter lines. Routine maintenance keeps heat moving out of the attic and rainwater moving cleanly off the roof edge.',
    whatWeFix: [
      'Annual and post-storm roof surface and attic moisture inspections',
      'Ridge vent, soffit intake, and exhaust ventilation checks to cut attic heat buildup',
      'Perimeter drip edge, fascia inspection, and gutter drainage clearance',
      'Preventive resealing of exposed fastener heads, vents, and plumbing penetrations',
    ],
    cutawaySystemName: 'Ventilation, Eaves & Perimeter Drainage',
    cutawayZoneDescription:
      'Lights up the soffit air intake, continuous attic airflow channel, ridge vent exhaust, and perimeter fascia and gutter drainage line.',
    cutawayRoomImpact:
      'Lowers trapped attic heat over living spaces and keeps rainwater away from exterior walls and foundations.',
    image: IMAGES.maintenance,
    imageAlt: 'Well-maintained Texas ranch home roofline with clean gutters, intact fascia, and balanced ridge ventilation',
  },
];

export interface WorkCapability {
  id: string;
  title: string;
  category: 'Repairs' | 'Installations' | 'Maintenance' | 'Commercial';
  serviceId: ServiceId;
  scope: string;
  summary: string;
  image: string;
  imageAlt: string;
}

export const WORK_CAPABILITIES: WorkCapability[] = [
  {
    id: 'architectural-shingle-replacement',
    title: 'Architectural Shingle Roof Systems',
    category: 'Installations',
    serviceId: 'installations',
    scope: 'Residential tear-off and installation',
    summary:
      'Complete deck inspection, synthetic underlayment, new flashing, and dimensional shingle installation built for South Texas heat and wind.',
    image: IMAGES.hero,
    imageAlt: 'Texas limestone and stucco home with a charcoal architectural shingle roof surrounded by oak trees',
  },
  {
    id: 'standing-seam-metal',
    title: 'Standing-Seam Metal Roofing',
    category: 'Installations',
    serviceId: 'installations',
    scope: 'Residential and custom property upgrades',
    summary:
      'Precision-bent metal panels with clean eaves and ridge detailing for long-term durability and strong storm shedding.',
    image: IMAGES.metalRoof,
    imageAlt: 'Dark charcoal standing-seam metal roof installed on a Texas limestone residential property',
  },
  {
    id: 'valley-chimney-leak-repair',
    title: 'Chimney, Valley & Storm Leak Repairs',
    category: 'Repairs',
    serviceId: 'repairs',
    scope: 'Targeted leak diagnostics and flashing replacement',
    summary:
      'Rebuilding compromised metal valleys, chimney step flashing, and damaged shingle courses to stop active interior leaks.',
    image: IMAGES.repairs,
    imageAlt: 'Close-up of clean metal valley flashing and chimney step flashing integrated into dark charcoal shingles',
  },
  {
    id: 'commercial-tpo-flat',
    title: 'Commercial Low-Slope & Flat Roofing',
    category: 'Commercial',
    serviceId: 'installations',
    scope: 'Property managers and commercial buildings',
    summary:
      'Heat-welded flat roof membranes, perimeter metal coping, and rooftop curb sealing for offices, retail buildings, and warehouses.',
    image: IMAGES.commercialFlat,
    imageAlt: 'Commercial low-slope building with clean white TPO flat roof membrane and dark metal perimeter coping',
  },
  {
    id: 'preventive-roof-care',
    title: 'Seasonal Roof Maintenance & Ventilation',
    category: 'Maintenance',
    serviceId: 'maintenance',
    scope: 'Homeowners and multi-unit properties',
    summary:
      'Routine inspection of pipe boots, ridge vents, soffit airflow, and perimeter drainage to catch minor wear early.',
    image: IMAGES.maintenance,
    imageAlt: 'Single-story Texas ranch house with clean roofline, gutters, and balanced ridge vent',
  },
  {
    id: 'steep-slope-trim-detailing',
    title: 'Eave, Drip Edge & Ridge Detailing',
    category: 'Repairs',
    serviceId: 'repairs',
    scope: 'Perimeter weatherproofing and trim repair',
    summary:
      'Tightening roof edges, replacing bent drip edge metal, and sealing wind-exposed gables to protect underlying fascia boards.',
    image: IMAGES.installations,
    imageAlt: 'Upward architectural view of a dark shingle roof edge, metal drip edge, and clean fascia trim',
  },
];

export const PROCESS_STEPS = [
  {
    title: 'First Call & Site Visit',
    customerExpectation:
      'You tell us what you are seeing or planning, and we schedule a direct on-roof and attic check at your San Antonio property.',
  },
  {
    title: 'Clear Written Quote',
    customerExpectation:
      'You get a plain-language scope listing materials, areas being repaired or replaced, and a straight price with no surprise line items.',
  },
  {
    title: 'Protected Job Site',
    customerExpectation:
      'Landscaping and walkways are shielded before work starts, old material is hauled off cleanly, and the crew keeps the site orderly each day.',
  },
  {
    title: 'Final Walkthrough',
    customerExpectation:
      'We magnet-sweep the yard for stray nails, walk the finished work with you, and answer every question before closing out the job.',
  },
];

export const SERVICE_AREAS = [
  'San Antonio (Central & Downtown)',
  'Northwest San Antonio (78228 & surrounding)',
  'Leon Valley',
  'Alamo Heights',
  'Castle Hills',
  'Balcones Heights',
  'Stone Oak',
  'Helotes',
  'Shavano Park',
  'Live Oak & Universal City',
];

export const NAV_ANCHORS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#our-work' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];
