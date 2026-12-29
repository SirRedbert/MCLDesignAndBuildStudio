export const services = [
  { icon: 'architecture', title: 'Architecture & Planning', description: 'Concept development, space planning, schematic design, design development and architectural documentation.' },
  { icon: 'interior', title: 'Interior Design & Fit-Out', description: 'Interior space planning, finish direction, detailing and fit-out coordination for residential and commercial spaces.' },
  { icon: 'build', title: 'Design & Build', description: 'Coordinated design and construction delivery, with scope, cost, schedule and responsibilities defined at commencement.' },
  { icon: 'construction', title: 'Construction & Renovation', description: 'Construction implementation, renovation and improvement works, subject to technical and regulatory requirements.' },
  { icon: 'coordination', title: 'Project Coordination', description: 'Coordination of consultants, suppliers, trades and site activities to support design intent and project objectives.' },
  { icon: 'commercial', title: 'Commercial & Specialty Spaces', description: 'Retail, office, hospitality and event-oriented environments, including fit-outs and purpose-built spaces.' },
] as const

export const stages = [
  ['Discover', 'Understand client, site, objectives, constraints, budget parameters and intended outcomes.'],
  ['Define', 'Translate the brief into scope, design direction, deliverables and preliminary program.'],
  ['Design', 'Develop concepts and technical documentation, coordinating disciplines and client decisions.'],
  ['Plan', 'Align scope, cost, schedule, procurement, responsibilities and implementation requirements.'],
  ['Deliver', 'Coordinate construction or fit-out, monitor progress and resolve issues through agreed channels.'],
  ['Close Out', 'Review completed works, address agreed punch-list items and organize handover documentation.'],
] as const

export const categories = ['All', 'Residential', 'Hospitality', 'Commercial', 'Workplace', 'Interiors'] as const

export type Project = {
  slug: string
  name: string
  category: Exclude<(typeof categories)[number], 'All'>
  image: string
  alt: string
  photoCredit?: string
  description?: string
  facts?: [string, string][]
  gallery?: { src: string; alt: string; layout?: 'feature' | 'landscape' | 'portrait' }[]
}

export const projects: Project[] = [
  {
    slug: 'gallery-mira-nila', name: 'Gallery Mira Nila', category: 'Hospitality',
    image: '/images/presentation-015.jpg', alt: 'Gallery Mira Nila presentation photograph showing a glass facade behind mature trees',
    description: 'Gallery Mira Nila is a 415 sqm multi-purpose events space in Cubao, Quezon City. The studio’s scope covered design and construction.',
    facts: [
      ['Type', 'Events venue / multi-purpose events space'],
      ['Location', 'Cubao, Quezon City'],
      ['Floor area', '415 sqm'],
      ['Scope', 'Design and construction'],
      ['Source status', 'Construction completed in profile'],
    ],
  },
  {
    slug: 'cleo-by-the-blue-leaf', name: 'Cleo by The Blue Leaf', category: 'Hospitality',
    image: '/images/presentation-008.jpg', alt: 'Presentation photograph of a detailed interior ceiling at Cleo by The Blue Leaf',
    gallery: [
      { src: '/images/cleo-lounge-wide.webp', alt: 'Cleo lounge with mustard chairs, dark sofas, and marble-topped tables', layout: 'feature' },
      { src: '/images/cleo-lounge-angle.webp', alt: 'Alternate view of the lounge showing globe lighting and dark slatted walls' },
      { src: '/images/cleo-lounge-arches.webp', alt: 'Lounge seating beside three illuminated arched display niches', layout: 'landscape' },
      { src: '/images/cleo-dressing-room.webp', alt: 'Dressing room with an illuminated arched mirror and checkerboard flooring', layout: 'landscape' },
      { src: '/images/cleo-workspace.webp', alt: 'Workspace with arched interior windows, a shared desk, and dark built-in cabinets' },
      { src: '/images/cleo-sitting-room.webp', alt: 'Sitting room with blue armchairs, a dark sofa, and mirrored wall panels' },
      { src: '/images/cleo-private-vanity.webp', alt: 'Bathroom with an oval mirror, marble vanity, and frameless glass shower' },
      { src: '/images/cleo-pedestal-basin.webp', alt: 'Pedestal basin under a brass pendant beside an arched window' },
      { src: '/images/cleo-pink-vanity.webp', alt: 'Rose-toned washroom with a long vanity and checkerboard floor' },
      { src: '/images/cleo-dark-washroom.webp', alt: 'Dark-paneled washroom with a white double vanity and checkerboard floor' },
      { src: '/images/cleo-dressing-vanity.webp', alt: 'Dressing vanity with pink stools, cove lighting, and a checkerboard floor' },
      { src: '/images/cleo-event-foyer.webp', alt: 'Event foyer with sculpted ceiling details, curved columns, and an illuminated feature wall', layout: 'feature' },
      { src: '/images/cleo-mirrored-corridor.webp', alt: 'Mirrored corridor with dark wall paneling, patterned tile, and a chandelier' },
      { src: '/images/cleo-lounge-tables.webp', alt: 'Lounge with marble-topped tables, dark sofas, and arched display niches', layout: 'feature' },
      { src: '/images/cleo-arched-display.webp', alt: 'Two mustard armchairs beneath three illuminated arched display niches', layout: 'landscape' },
      { src: '/images/cleo-sitting-room-wide.webp', alt: 'Wide view of the sitting room with blue armchairs, tall windows, and a mirrored wall', layout: 'landscape' },
    ],
  },
  { slug: 'sedano-resthouse', name: 'Sedaño Resthouse', category: 'Residential', image: '/images/presentation-009.jpg', alt: 'Presentation photograph of the Sedaño Resthouse exterior with dark-framed windows' },
  {
    slug: 'mendoza-residences', name: 'Mendoza Residences', category: 'Residential',
    image: '/images/presentation-010.jpg', alt: 'Presentation photograph of the Mendoza Residences facade',
    gallery: [{ src: '/images/mendoza-residences-interior.webp', alt: 'Tall windows and pendant lights above the stair at Mendoza Residences' }],
  },
  { slug: 'gajitos-mendoza-residences', name: 'Gajitos–Mendoza Residences', category: 'Residential', image: '/images/presentation-011.jpg', alt: 'Presentation photograph of the Gajitos–Mendoza Residences exterior' },
  { slug: 'filomena-residences', name: 'Filomena Residences', category: 'Residential', image: '/images/presentation-012.jpg', alt: 'Presentation photograph of the Filomena Residences exterior' },
  {
    slug: 'west-gallery-place', name: 'West Gallery Place', category: 'Interiors',
    image: '/images/presentation-013.jpg', alt: 'Presentation photograph of an interior at West Gallery Place',
    gallery: [
      { src: '/images/west-gallery-place-media-wall.webp', alt: 'Built-in cabinetry and media wall at West Gallery Place' },
      { src: '/images/west-gallery-place-desk.webp', alt: 'Built-in desk beneath a curtained window at West Gallery Place' },
      { src: '/images/west-gallery-place-living-room.webp', alt: 'Living room with a gray sofa, orange armchair, and illuminated display shelves' },
      { src: '/images/west-gallery-place-display-shelves.webp', alt: 'Detail of the living room media wall with lit shelving and vertical wood trim' },
      { src: '/images/west-gallery-place-kitchen-overview.webp', alt: 'Open kitchen viewed from the dining area, with counter seating and glossy cabinets' },
      { src: '/images/west-gallery-place-breakfast-counter.webp', alt: 'Kitchen breakfast counter with three upholstered stools and a white countertop' },
      { src: '/images/west-gallery-place-bedroom.webp', alt: 'Bedroom with an illuminated wall panel behind the bed and a built-in window desk' },
      { src: '/images/west-gallery-place-bunk-room.webp', alt: 'Built-in bunk bed with stair access and an adjacent desk' },
      { src: '/images/west-gallery-place-window-desk.webp', alt: 'Closer view of the white built-in desk and cabinetry beneath a curtained window' },
      { src: '/images/west-gallery-place-bathroom-vanity.webp', alt: 'Bathroom vanity with a dark countertop, large mirror, and gray wall tiles' },
      { src: '/images/west-gallery-place-kitchen-cabinetry.webp', alt: 'U-shaped kitchen with glossy white upper cabinets and taupe base cabinets' },
      { src: '/images/west-gallery-place-appliance-counter.webp', alt: 'Appliance counter with glossy black upper cabinets and a reflective wall panel' },
    ],
  },
  { slug: 'akaba-pop-up-store', name: 'Akaba Pop-Up Store', category: 'Commercial', image: '/images/presentation-014.jpg', alt: 'Presentation photograph of the Akaba Pop-Up Store’s angular exterior' },
  {
    slug: 'saluta-residences', name: 'Saluta Residences', category: 'Residential',
    image: '/images/saluta-residences-exterior.webp',
    alt: 'Saluta Residences exterior with woven wall panels, a covered balcony, and a broad sloped roof',
    photoCredit: 'Studio-supplied photo',
    description: 'Additional project details are not yet available.',
  },
  {
    slug: 'zafranco-comercial', name: 'Zafranco Comercial', category: 'Commercial',
    image: '/images/zafranco-comercial-rendering.webp',
    alt: 'Architectural rendering of Zafranco Comercial showing a two-story facade with wood accents and a recessed balcony',
    photoCredit: 'Architectural rendering',
    description: 'Additional project details are not yet available.',
  },
  {
    slug: 'fortpalm-spring', name: 'Fortpalm Spring', category: 'Residential',
    image: '/images/fortpalm-spring-interior.webp',
    alt: 'Fortpalm Spring living area with a sofa, a dining table, and a desk beside a curtained window',
    photoCredit: 'Studio-supplied photo',
    description: 'Additional project details are not yet available.',
  },
  {
    slug: 'velazco-residences', name: 'Velazco Residences', category: 'Residential',
    image: '/images/velazco-residences-rendering.webp',
    alt: 'Architectural rendering of Velazco Residences with stacked balconies, wood cladding, and a wide roof overhang',
    photoCredit: 'Architectural rendering',
    description: 'Additional project details are not yet available.',
  },
]
