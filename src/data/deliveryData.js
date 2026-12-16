export const DELIVERY_STAGES = [
  {
    id: 'vision',
    number: '01',
    phase: 'Discovery',
    title: 'Understanding the Vision',
    summary:
      'Understand client objectives, design aspirations, functional requirements, and intended outcomes.',
    focus: 'Establishing shared clarity on site context, operational purpose, and creative ambition.',
    deliverables: [
      'Client consultations',
      'Project requirement assessment',
      'Initial concept discussions',
      'Site information review',
      'Preliminary feasibility considerations',
    ],
  },
  {
    id: 'conceptual',
    number: '02',
    phase: 'Concept',
    title: 'Conceptual Design',
    summary: 'Develop creative ideas into preliminary architectural concepts.',
    focus: 'Translating imagination into visual studies, spatial relationships, and 3D architectural massing.',
    deliverables: [
      'Artistic sketches',
      'Architectural concept development',
      'Preliminary spatial arrangements',
      'Three-dimensional visualization',
      'Design option evaluation',
    ],
  },
  {
    id: 'engineering',
    number: '03',
    phase: 'Engineering',
    title: 'Engineering Development',
    summary: 'Evaluate and develop the concept against engineering and construction requirements.',
    focus: 'Aligning creative geometry with structural systems, material behavior, and buildability.',
    deliverables: [
      'Structural concept evaluation',
      'Engineering coordination',
      'Material selection',
      'Construction feasibility studies',
      'Technical design development',
    ],
  },
  {
    id: 'detailed',
    number: '04',
    phase: 'Planning',
    title: 'Detailed Design and Planning',
    summary: 'Develop project-specific technical information according to the agreed scope.',
    focus: 'Producing fabrication details, execution sequences, and coordinated documentation for site.',
    deliverables: [
      'Detailed drawings',
      'Technical specifications',
      'Construction methodology',
      'Material schedules',
      'Fabrication details',
      'Project execution planning',
    ],
  },
  {
    id: 'construction',
    number: '05',
    phase: 'Execution',
    title: 'Construction and Fabrication',
    summary: 'Translate the approved design into physical construction through coordinated execution.',
    focus: 'Managing off-site fabrication, on-site assembly, quality inspections, and workplace safety.',
    deliverables: [
      'Site preparation',
      'Material procurement',
      'Fabrication and installation',
      'Construction coordination',
      'Workmanship',
      'Quality inspections',
      'Safety management',
    ],
  },
  {
    id: 'handover',
    number: '06',
    phase: 'Completion',
    title: 'Completion and Handover',
    summary: 'Verify the finished work against applicable project requirements.',
    focus: 'Final quality sign-off, completion checks, documentation, and smooth client transition.',
    deliverables: [
      'Final inspections',
      'Completion of outstanding works',
      'Quality verification',
      'Required documentation',
      'Client handover',
    ],
  },
];

export const DELIVERY_PHASES = [
  {
    id: 'phase-1',
    roman: 'I',
    title: 'Brief & Conceptual Vision',
    subtitle: 'Aligning client aspirations, site conditions, and early spatial concepts.',
    stageIds: ['vision', 'conceptual'],
  },
  {
    id: 'phase-2',
    roman: 'II',
    title: 'Engineering & Technical Planning',
    subtitle: 'Validating structural feasibility, materials, and execution documentation.',
    stageIds: ['engineering', 'detailed'],
  },
  {
    id: 'phase-3',
    roman: 'III',
    title: 'Execution & Handover',
    subtitle: 'Coordinating fabrication, on-site construction, quality checks, and handover.',
    stageIds: ['construction', 'handover'],
  },
];

export const QSS_PILLARS = [
  {
    title: 'Quality Management',
    points: [
      'Clear technical requirements',
      'Appropriate design coordination',
      'Material suitability',
      'Construction workmanship',
      'Inspection and verification',
      'Resolution of technical issues',
    ],
  },
  {
    title: 'Construction Safety',
    points: [
      'Identifying construction hazards',
      'Planning safe working methods',
      'Appropriate personal protective equipment',
      'Safe access and lifting arrangements',
      'Site coordination',
      'Compliance with applicable safety requirements',
    ],
  },
  {
    title: 'Sustainable Design Considerations',
    points: [
      'Efficient material selection',
      'Natural lighting',
      'Passive environmental design',
      'Energy-conscious building concepts',
      'Durable construction systems',
      'Reduced material wastage',
      'Maintainability',
    ],
    principle:
      'Our principle: Innovative architecture should be visually inspiring, technically responsible, and built with consideration for the future.',
  },
];
